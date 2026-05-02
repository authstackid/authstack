using Codesense.AuthKit.Models;
using Codesense.AuthKit.Storage.InMemory;

namespace Codesense.AuthKit.Tests.Storage;

public class InMemoryUserStoreTests
{
    private readonly InMemoryUserStore _sut = new();

    private static User MakeUser(string id = "user-1", string email = "test@example.com") => new()
    {
        UserId = id,
        Email = email,
        DisplayName = "Test User",
        Providers = ["google"],
        CreatedAt = DateTimeOffset.UtcNow.ToString("O"),
        LastLoginAt = DateTimeOffset.UtcNow.ToString("O")
    };

    [Fact]
    public async Task GetAsync_NonExistent_ReturnsNull()
    {
        var result = await _sut.GetAsync("unknown");
        Assert.Null(result);
    }

    [Fact]
    public async Task SaveAndGetAsync_ReturnsUser()
    {
        var user = MakeUser();
        await _sut.SaveAsync(user);

        var result = await _sut.GetAsync("user-1");
        Assert.NotNull(result);
        Assert.Equal("user-1", result.UserId);
        Assert.Equal("test@example.com", result.Email);
    }

    [Fact]
    public async Task GetByEmailAsync_NonExistent_ReturnsNull()
    {
        var result = await _sut.GetByEmailAsync("nobody@example.com");
        Assert.Null(result);
    }

    [Fact]
    public async Task GetByEmailAsync_CaseInsensitive_ReturnsUser()
    {
        await _sut.SaveAsync(MakeUser(email: "Test@Example.COM"));

        var result = await _sut.GetByEmailAsync("test@example.com");
        Assert.NotNull(result);
    }

    [Fact]
    public async Task SaveAsync_OverwritesExisting()
    {
        var user = MakeUser();
        await _sut.SaveAsync(user);

        user.DisplayName = "Updated";
        await _sut.SaveAsync(user);

        var result = await _sut.GetAsync("user-1");
        Assert.Equal("Updated", result!.DisplayName);
    }
}
