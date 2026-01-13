using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Models;
using BACKEND.Services.DTOs;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace BACKEND.Services
{
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _authRepo;

        public AuthService(IAuthRepository authRepo)
        {
            _authRepo = authRepo;
        }

       public async Task<AuthResult> LoginAsync(LoginRequest request)
         {
             var user = await _authRepo.GetUserByUsernameAsync(request.Username);

             if (user == null)
                return new AuthResult { IsSuccess = false, Message = "Invalid username or password" };

             
             var encodedPassword = Convert.ToBase64String(Encoding.UTF8.GetBytes(request.Password));
             if (user.Password != request.Password)
                return new AuthResult { IsSuccess = false, Message = "Invalid username or password" };
                
                var accessToken = GenerateJwtToken(user);
                var refreshToken = Guid.NewGuid().ToString();

                
                await _authRepo.UpdateTokenAsync(user.Id, accessToken);

                return new AuthResult
                {
                    IsSuccess = true,
                    AccessToken = accessToken,
                    RefreshToken = refreshToken,
                    Message = "Login successful"
                };
            }


        public async Task<AuthResult> RefreshAsync(TokenRequest request)
        {   
            var user = await _authRepo.GetUserByUsernameAsync(request.Username);

            if (user == null || string.IsNullOrEmpty(user.TokenValue))
                return new AuthResult { IsSuccess = false, Message = "Invalid refresh request" };

            
            var newAccessToken = GenerateJwtToken(user);
            var newRefreshToken = Guid.NewGuid().ToString();

            await _authRepo.UpdateTokenAsync(user.Id, newAccessToken);

            return new AuthResult
            {
                IsSuccess = true,
                AccessToken = newAccessToken,
                RefreshToken = newRefreshToken,
                Message = "Token refreshed"
            };
        }


        public async Task LogoutAsync(LogoutRequest request)
        {
            await _authRepo.InvalidateTokenAsync(request.Username);
        }

        private string GenerateJwtToken(JWTConfigs user)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(user.Secret ?? "default_secret"));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Role, user.Role ?? "User")
            };

            var token = new JwtSecurityToken(
                issuer: user.Issuer,
                audience: user.Audience,
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(user.ExpiryMinutes),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
