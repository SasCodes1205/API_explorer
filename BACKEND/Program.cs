using Microsoft.EntityFrameworkCore;
using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Models;
using BACKEND.Services.DTOs;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000") // Allow React app
                  .AllowAnyMethod() // Allow any HTTP method (GET, POST, PUT, DELETE, etc.)
                  .AllowAnyHeader() // Allow any headers
                  .AllowCredentials(); // Allow credentials (if needed)
        });
});

// Add DB context
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnectionMsSQL")));


// Register Auth services & repos
builder.Services.AddScoped<IAuthRepository, AuthRepository>();
builder.Services.AddScoped<IAuthService, AuthService>();

// Register APIModules services & repos 
builder.Services.AddScoped<IAPIModulesRepository, APIModulesRepository>();
builder.Services.AddScoped<IAPIModulesService, APIModulesService>();
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.Preserve;
        options.JsonSerializerOptions.MaxDepth = 64; 
    });

var app = builder.Build();
app.UseCors("AllowReactApp");

// Map endpoints
app.MapAuthEndpoints();
app.MapAPIModulesEndpoints();


// if (app.Environment.IsDevelopment())
// {
//     app.UseSwagger();
//     app.UseSwaggerUI();
// }

app.Run();
