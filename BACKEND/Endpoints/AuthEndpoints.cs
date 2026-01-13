using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Models;
using BACKEND.Services.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace BACKEND.Endpoints
{
    public static class AuthEndpoints
    {
        public static void MapAuthEndpoints(this WebApplication app)
        {
            var group = app.MapGroup("/api/auth").WithTags("Authentication");

            group.MapPost("/login", async ([FromBody] LoginRequest request, [FromServices] IAuthService authService) =>
            {
                if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
                    return Results.BadRequest(new { message = "Username and password are required." });

                var result = await authService.LoginAsync(request);
                return result.IsSuccess ? Results.Ok(result) : Results.Unauthorized();
            });

            group.MapPost("/token", async ([FromBody] TokenRequest request, [FromServices] IAuthService authService) =>
            {
                if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.RefreshToken))
                    return Results.BadRequest(new { message = "Username and refresh token are required." });

                var result = await authService.RefreshAsync(request);
                return result.IsSuccess ? Results.Ok(result) : Results.Unauthorized();
            });

            group.MapPost("/logout", async ([FromBody] LogoutRequest request, [FromServices] IAuthService authService) =>
            {
                if (string.IsNullOrWhiteSpace(request.Username))
                    return Results.BadRequest(new { message = "Username is required." });

                await authService.LogoutAsync(request);
                return Results.Ok(new { message = "Logged out successfully." });
            });

        }
    }
}
