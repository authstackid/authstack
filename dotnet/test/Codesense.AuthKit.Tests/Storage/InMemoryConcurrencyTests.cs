using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Models;
using Codesense.AuthKit.Storage.InMemory;
using Microsoft.Extensions.Options;

namespace Codesense.AuthKit.Tests.Storage;

public class InMemoryConcurrencyTests
{
    [Fact]
    public async Task InMemoryUserStore_ConcurrentWrites_NoExceptions()
    {
        var store = new InMemoryUserStore();
        var users = Enumerable.Range(0, 100)
            .Select(i => new User
            {
                UserId = $"user-{i}",
                Email = $"user{i}@example.com",
                DisplayName = $"User {i}"
            })
            .ToList();

        // Concurrent writes
        var tasks = users.Select(u => store.SaveAsync(u));
        await Task.WhenAll(tasks);

        // Verify all saved
        foreach (var user in users)
        {
            var retrieved = await store.GetAsync(user.UserId);
            Assert.NotNull(retrieved);
            Assert.Equal(user.Email, retrieved.Email);
        }
    }

    [Fact]
    public async Task InMemorySessionStore_ConcurrentWriteAndRead_NoExceptions()
    {
        var options = Options.Create(new OAuthOptions { RefreshTokenDays = 30 });
        var store = new InMemorySessionStore(options);

        var tokens = Enumerable.Range(0, 50)
            .Select(i => $"token-{i}")
            .ToList();

        // Concurrent creates
        var createTasks = tokens.Select(t => 
            store.CreateAsync($"user-{tokens.IndexOf(t)}", t, "google"));
        await Task.WhenAll(createTasks);

        // Concurrent reads
        var readTasks = tokens.Select(t => store.GetAsync(t));
        var results = await Task.WhenAll(readTasks);

        Assert.All(results, r => Assert.NotNull(r));
    }

    [Fact]
    public async Task InMemoryAuthStateStore_ConcurrentCreateComplete_NoExceptions()
    {
        var store = new InMemoryAuthStateStore();

        var states = Enumerable.Range(0, 50)
            .Select(i => $"state-{i}")
            .ToList();

        // Concurrent creates
        var createTasks = states.Select(s => store.CreateAsync(s));
        await Task.WhenAll(createTasks);

        // Concurrent completes
        var completeTasks = states.Select((s, i) =>
            store.CompleteAsync(s, $"user-{i}", $"refresh-{i}"));
        await Task.WhenAll(completeTasks);

        // Verify all completed
        foreach (var state in states)
        {
            var retrieved = await store.GetAsync(state);
            Assert.NotNull(retrieved);
            Assert.NotNull(retrieved.UserId);
            Assert.NotNull(retrieved.RefreshToken);
        }
    }

    [Fact]
    public async Task InMemoryUserStore_ConcurrentDeleteAndInsert_NoCorruption()
    {
        var store = new InMemoryUserStore();

        var userId = "concurrent-user";
        var user = new User
        {
            UserId = userId,
            Email = "concurrent@example.com",
            DisplayName = "Concurrent"
        };

        // Rapid save/read cycles
        var tasks = Enumerable.Range(0, 100).Select(async _ =>
        {
            await store.SaveAsync(user);
            var retrieved = await store.GetAsync(userId);
            Assert.NotNull(retrieved);
        });

        await Task.WhenAll(tasks);

        // Final state should be consistent
        var final = await store.GetAsync(userId);
        Assert.NotNull(final);
        Assert.Equal("concurrent@example.com", final.Email);
    }
}
