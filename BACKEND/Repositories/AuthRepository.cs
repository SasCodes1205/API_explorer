using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Models;
using BACKEND.Services.DTOs;
using Microsoft.EntityFrameworkCore;

namespace BACKEND.Repositories
{
    public class AuthRepository : IAuthRepository
    {
        private readonly AppDbContext _context;

        public AuthRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<JWTConfigs?> GetUserByUsernameAsync(string username)
        {
            return await _context.JWTConfigs.FirstOrDefaultAsync(u => u.Username == username);
        }

        public async Task UpdateTokenAsync(int userId, string tokenValue)
        {
            var user = await _context.JWTConfigs.FindAsync(userId);
            if (user != null)
            {
                user.TokenValue = tokenValue;
                await _context.SaveChangesAsync();
            }
        }

        public async Task InvalidateTokenAsync(string username)
        {
            var user = await _context.JWTConfigs.FirstOrDefaultAsync(u => u.Username == username);
            if (user != null)
            {
                user.TokenValue = null;
                await _context.SaveChangesAsync();
            }
        }
    }
}
