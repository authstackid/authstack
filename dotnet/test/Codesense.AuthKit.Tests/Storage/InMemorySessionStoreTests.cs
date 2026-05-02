using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Storage.InMemory;
using Microsoft.Extensions.Options;

namespace Codesense.AuthKit.Tests.Storage;

public class InMemorySessionStoreTests
{
    private readonly InMemorySessionStore _sut = new(Options.Create(new OAuthOptions
    {
        RefreshTokenDays = 30
    }));

    [Fact]
    public async Task CreateAsync_ReturnsSessionWithExpiry()
    {
        var session = await _sut.CreateAsync("user-1", "token-abc", "google");

        Assert.Equal("user-1", session.UserId);
        Assert.Equal("token-abc", session.RefreshToken);
        Assert.Equal("google", session.Provider);
        Assert.NotEmpty(session.ExpiresAt);

        var expiry = DateTimeOffset.Parse(session.ExpiresAt);
        Assert.True(expiry > DateTimeOffset.UtcNow.AddDays(29));
    }

    [Fact]
    public async Task GetAsync_NonExistent_ReturnsNull()
    {
        var result = await _sut.GetAsync("unknown");
        Assert.Null(result);
    }

    [Fact]
    public async Task GetAsync_AfterCreate_ReturnsSession()
    {
        await _sut.CreateAsync("user-1", "token-abc", "github");

        var result = await _sut.GetAsync("token-abc");
        Assert.NotNull(result);
        Assert.Equal("user-1", result.UserId);
        Assert.Equal("github", result.Provider);
    }

    [Fact]
    public async Task DeleteAsync_RemovesSession()
    {
        await _sut.CreateAsync("user-1", "token-abc", "microsoft");
        await _sut.DeleteAsync("token-abc");

        var result = await _sut.GetAsync("token-abc");
        Assert.Null(result);
    }

    [Fact]
    public async Task DeleteAsync_NonExistent_DoesNotThrow()
    {
        await _sut.DeleteAsync("unknown"); // should not throw
    }
}
