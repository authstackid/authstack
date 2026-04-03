using Codesense.OAuth.Configuration;
using Codesense.OAuth.Models;
using Codesense.OAuth.Services;
using Microsoft.Extensions.Options;

namespace Codesense.OAuth.Tests.Services;

public class AuthServiceTests
{
    private readonly AuthService _sut;

    public AuthServiceTests()
    {
        var options = Options.Create(new OAuthOptions
        {
            JwtSecret = "test-secret-must-be-at-least-32-chars!!",
            JwtIssuer = "test-issuer",
            AccessTokenMinutes = 15
        });
        _sut = new AuthService(options);
    }

    [Fact]
    public void CreateStateToken_ReturnsNonEmptyToken()
    {
        var token = _sut.CreateStateToken("google");
        Assert.NotEmpty(token);
    }

    [Fact]
    public void ValidateStateToken_ValidToken_ReturnsProvider()
    {
        var token = _sut.CreateStateToken("google");
        var payload = _sut.ValidateStateToken(token);
        Assert.Equal("google", payload.Provider);
        Assert.Null(payload.ExtState);
    }

    [Fact]
    public void ValidateStateToken_WithExtState_ReturnsExtState()
    {
        var token = _sut.CreateStateToken("github", extState: "ext-abc123");
        var payload = _sut.ValidateStateToken(token);
        Assert.Equal("github", payload.Provider);
        Assert.Equal("ext-abc123", payload.ExtState);
    }

    [Fact]
    public void ValidateStateToken_InvalidToken_Throws()
    {
        Assert.Throws<InvalidOperationException>(() =>
            _sut.ValidateStateToken("not.a.valid.token"));
    }

    [Fact]
    public void ValidateStateToken_TamperedToken_Throws()
    {
        var token = _sut.CreateStateToken("google");
        var tampered = token[..^4] + "XXXX";
        Assert.Throws<InvalidOperationException>(() =>
            _sut.ValidateStateToken(tampered));
    }

    [Fact]
    public void IssueAccessToken_ReturnsNonEmptyToken()
    {
        var user = new User
        {
            UserId = "user-1",
            Email = "test@example.com",
            DisplayName = "Test User"
        };

        var token = _sut.IssueAccessToken(user);
        Assert.NotEmpty(token);
    }

    [Fact]
    public void IssueAccessToken_ContainsExpectedClaims()
    {
        var user = new User
        {
            UserId = "user-1",
            Email = "test@example.com",
            DisplayName = "Test User"
        };

        var token = _sut.IssueAccessToken(user);

        // Decode without validation to inspect claims
        var handler = new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler();
        var jwt = handler.ReadJwtToken(token);

        Assert.Equal("user-1", jwt.Claims.First(c => c.Type == "sub").Value);
        Assert.Equal("test@example.com", jwt.Claims.First(c => c.Type == "email").Value);
    }

    [Fact]
    public void CreateRefreshToken_ReturnsUniqueTokens()
    {
        var t1 = _sut.CreateRefreshToken();
        var t2 = _sut.CreateRefreshToken();
        Assert.NotEmpty(t1);
        Assert.NotEqual(t1, t2);
    }

    [Fact]
    public void CreateRefreshToken_IsUrlSafe()
    {
        var token = _sut.CreateRefreshToken();
        Assert.DoesNotContain("+", token);
        Assert.DoesNotContain("/", token);
        Assert.DoesNotContain("=", token);
    }
}
