using BACKEND.Models;
using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Services.DTOs;


namespace BACKEND.Repositories
{
    public interface IAuthRepository
    {
        Task<JWTConfigs?> GetUserByUsernameAsync(string username);
        Task UpdateTokenAsync(int userId, string tokenValue);
        Task InvalidateTokenAsync(string username);
    }
}
