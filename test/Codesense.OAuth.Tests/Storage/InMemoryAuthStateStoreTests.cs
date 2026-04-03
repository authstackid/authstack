using Codesense.OAuth.Storage.InMemory;

namespace Codesense.OAuth.Tests.Storage;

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
}
