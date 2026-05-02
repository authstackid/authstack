using System.Security.Cryptography;
using System.Text;
using Amazon.DynamoDBv2.Model;
using Codesense.AuthKit.Models;
using Codesense.AuthKit.Storage.Dynamo.Entities;

namespace Codesense.AuthKit.Storage.Dynamo;

internal class DynamoUserStore(DynamoAuthDb db) : IUserStore
{
    public async Task<User?> GetAsync(string userId)
    {
        var entity = await db.GetAsync<UserEntity>(userId);
        return entity is null ? null : ToModel(entity);
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        var results = await db.QueryIndexAsync<UserEntity>("email-index", "email", email);
        var entity = results.FirstOrDefault();
        return entity is null ? null : ToModel(entity);
    }

    public Task SaveAsync(User user) =>
        db.SaveAsync(ToEntity(user));
    
    public async Task<(User user, bool isNew)> GetOrCreateAsync(string email, Func<User> factory)
    {
        var normalizedEmail = email.ToLowerInvariant();

        // SHA-256 hash of the email is used as part of the sentinel partition key.
        // We deliberately avoid putting the raw email in the key because DynamoDB partition
        // key values appear in plaintext in CloudTrail logs and DynamoDB Streams — hashing
        // ensures no PII is exposed in those audit trails.
        var emailHash = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(normalizedEmail))).ToLowerInvariant();

        // "uhash#" is a synthetic partition key prefix used to reserve an email address
        // atomically within the users table itself — no separate table is required.
        //
        // How it works:
        //   1. TransactWriteItems atomically writes this sentinel + the real user record.
        //   2. The ConditionExpression "attribute_not_exists(userId)" on the sentinel ensures
        //      only the first concurrent request succeeds; all others get TransactionCanceledException.
        //   3. Because sentinels have no 'email' attribute they are invisible to GetByEmailAsync
        //      (which queries the email GSI) and are never returned by GetAsync (callers only
        //      ever pass real UUID keys, which never start with "uhash#").
        var sentinelKey = "uhash#" + emailHash;
        var newUser = factory();
        var usersTable = db.TablePrefix + "users";

        try
        {
            await db.RawClient.TransactWriteItemsAsync(new TransactWriteItemsRequest
            {
                TransactItems =
                [
                    new TransactWriteItem
                    {
                        Put = new Put
                        {
                            TableName = usersTable,
                            Item = new Dictionary<string, AttributeValue>
                            {
                                ["userId"] = new AttributeValue { S = sentinelKey },
                                ["ownerId"] = new AttributeValue { S = newUser.UserId }
                            },
                            ConditionExpression = "attribute_not_exists(userId)"
                        }
                    },
                    new TransactWriteItem
                    {
                        Put = new Put
                        {
                            TableName = usersTable,
                            Item = UserToAttributeMap(newUser),
                            ConditionExpression = "attribute_not_exists(userId)"
                        }
                    }
                ]
            });

            return (newUser, true);
        }
        catch (TransactionCanceledException)
        {
            // Email already registered. Read the sentinel to find the winning userId.
            var sentinelResponse = await db.RawClient.GetItemAsync(new GetItemRequest
            {
                TableName = usersTable,
                Key = new Dictionary<string, AttributeValue>
                {
                    ["userId"] = new AttributeValue { S = sentinelKey }
                }
            });

            if (sentinelResponse.Item.TryGetValue("ownerId", out var ownerAttr))
            {
                var existing = await GetAsync(ownerAttr.S);
                if (existing is not null)
                    return (existing, false);
            }

            // Sentinel missing or stale — fall back to GSI query.
            var byEmail = await GetByEmailAsync(normalizedEmail);
            return (byEmail ?? throw new InvalidOperationException(
                $"Email '{normalizedEmail}' is reserved but no user record was found."), false);
        }
    }

    private static Dictionary<string, AttributeValue> UserToAttributeMap(User u) => new()
    {
        ["userId"] = new AttributeValue { S = u.UserId },
        ["email"] = new AttributeValue { S = u.Email },
        ["displayName"] = new AttributeValue { S = u.DisplayName },
        ["providers"] = new AttributeValue
        {
            L = u.Providers.Select(p => new AttributeValue { S = p }).ToList(),
            IsLSet = true
        },
        ["createdAt"] = new AttributeValue { S = u.CreatedAt },
        ["lastLoginAt"] = new AttributeValue { S = u.LastLoginAt }
    };

    private static User ToModel(UserEntity e) => new()
    {
        UserId = e.UserId,
        Email = e.Email,
        DisplayName = e.DisplayName,
        Providers = e.Providers,
        CreatedAt = e.CreatedAt,
        LastLoginAt = e.LastLoginAt
    };

    private static UserEntity ToEntity(User u) => new()
    {
        UserId = u.UserId,
        Email = u.Email,
        DisplayName = u.DisplayName,
        Providers = u.Providers,
        CreatedAt = u.CreatedAt,
        LastLoginAt = u.LastLoginAt
    };
}
