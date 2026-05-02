using Codesense.AuthKit.Storage.InMemory;

namespace Codesense.AuthKit.Tests.Storage;

public class InMemoryAuthStateStoreTests
{
    private readonly InMemoryAuthStateStore _sut = new();

    [Fact]
    public async Task GetAsync_NonExistent_ReturnsNull()
    {
        var result = await _sut.GetAsync("unknown");
        Assert.Null(result);
    }

    [Fact]
    public async Task CreateAndGetAsync_ReturnsPendingState()
    {
        await _sut.CreateAsync("state-token-1");

        var result = await _sut.GetAsync("state-token-1");
        Assert.NotNull(result);
        Assert.Equal("state-token-1", result.StateToken);
        Assert.Null(result.UserId);
        Assert.Null(result.RefreshToken);
        Assert.True(result.Ttl > DateTimeOffset.UtcNow.ToUnixTimeSeconds());
    }

    [Fact]
    public async Task CompleteAsync_SetsUserIdAndRefreshToken()
    {
        await _sut.CreateAsync("state-token-1");
        await _sut.CompleteAsync("state-token-1", "user-1", "refresh-abc");

        var result = await _sut.GetAsync("state-token-1");
        Assert.Equal("user-1", result!.UserId);
        Assert.Equal("refresh-abc", result.RefreshToken);
    }

    [Fact]
    public async Task CompleteAsync_NonExistent_DoesNotThrow()
    {
        await _sut.CompleteAsync("unknown", "user-1", "refresh-abc"); // should not throw
    }

    [Fact]
    public async Task DeleteAsync_RemovesState()
    {
        await _sut.CreateAsync("state-token-1");
        await _sut.DeleteAsync("state-token-1");

        var result = await _sut.GetAsync("state-token-1");
        Assert.Null(result);
    }

    [Fact]
    public async Task GetAsync_AfterTtlExpiry_ReturnsNull()
    {
        // Create a state token and then manually expire it by overwriting it
        // via the private field — we do this through the public API: create, complete,
        // then leverage a subclass that injects a past TTL.
        var sut = new ExpiredAuthStateStore();
        await sut.CreateAsync("expired-token");

        var result = await sut.GetAsync("expired-token");
        Assert.Null(result);
    }
}

/// <summary>Test-only subclass that creates auth states with an already-past TTL.</summary>
file class ExpiredAuthStateStore : InMemoryAuthStateStore
{
    public new Task CreateAsync(string stateToken)
    {
        // Use reflection to inject a state with a TTL in the past
        var statesField = typeof(InMemoryAuthStateStore)
            .GetField("_states", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance)!;
        var states = (System.Collections.Concurrent.ConcurrentDictionary<string, Codesense.AuthKit.Models.AuthState>)statesField.GetValue(this)!;
        states[stateToken] = new Codesense.AuthKit.Models.AuthState
        {
            StateToken = stateToken,
            Ttl = DateTimeOffset.UtcNow.AddMinutes(-1).ToUnixTimeSeconds(), // already expired
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        return Task.CompletedTask;
    }
}
