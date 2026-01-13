using BACKEND.Services.DTOs;
using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Models;


namespace BACKEND.Services
{
    public interface IAuthService
    {
        Task<AuthResult> LoginAsync(LoginRequest request);
        
        Task<AuthResult> RefreshAsync(TokenRequest request);
        
        Task LogoutAsync(LogoutRequest request);
    }
}

