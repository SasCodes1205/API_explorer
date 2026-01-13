using BACKEND.Services;
using Microsoft.AspNetCore.Builder;
using BACKEND.Services.DTOs;
using BACKEND.Models; 

namespace BACKEND.Endpoints
{
    public static class APIModulesEndpoints
    {
        public static void MapAPIModulesEndpoints(this WebApplication app)
        {
            var group = app.MapGroup("/api/modules").WithTags("Modules");

            //GET all modules 
            // workingggggg -- postman  tests
            group.MapGet("/", async (IAPIModulesService service) =>
             {
                 var modules = await service.GetAllModulesAsync();
                 return modules.Any() ? Results.Ok(modules) : Results.NotFound();
             });

            group.MapGet("/ping", () => "pong");

            // GET a specific module by FormId
            // WORKING YAYAYAYYYYY (postman tests)
            group.MapGet("/{FormId:int}", async (int FormId, IAPIModulesService service) =>
            {
                var module = await service.GetModuleByIdAsync(FormId);
                return module != null ? Results.Ok(module) : Results.NotFound();
            });
            //GET all endpoints associated with a specific form ID
            //working!!! (postman tests)
            group.MapGet("/{FormId:int}/endpoints", async (int FormId, IAPIModulesService service) =>
            {
                var endpoints = await service.GetEndpointsByFormIdAsync(FormId);
                return Results.Ok(endpoints);
            });

            //GET single endpoint by EndpointId
            //WORKING :) --  postman tests
            group.MapGet("/endpoints/{EndPointId:int}", async (int EndPointId, IAPIModulesService service) =>
            {
                var endpoint = await service.GetEndpointDetailsAsync(EndPointId);
                return endpoint != null ? Results.Ok(endpoint) : Results.NotFound();
            });

            //add / update endpoints
            group.MapPost("/endpoints", async (EndPointDto dto, IAPIModulesService service) =>
               {
                   var result = await service.AddOrUpdateEndpointAsync(dto);
                   return result != null ? Results.Ok(result) : Results.BadRequest("Could not save endpoint");
               });

            // delete endpoint by EndpointId
            group.MapDelete("/endpoints/{endPointId:int}", async (int endPointId, IAPIModulesService service) =>
            {
                var result = await service.DeleteEndpointAsync(endPointId);
                return result ? Results.Ok(new { EndPointId = endPointId }) : Results.NotFound();
            });
            

            group.MapGet("/endpoints/{endPointId:int}/object", async (int endPointId, IAPIModulesService service) =>
            {
                var details = await service.GetAttributeDetailsForObjectsAsync(endPointId);
                return details.Any() ? Results.Ok(details) : Results.NotFound();
            });

            // get all endpoints for admin dashboard
            group.MapGet("/admin-endpoints", async (IAPIModulesService service) =>
            {
                var endpoints = await service.GetAllEndpointsAsync();
                return Results.Ok(endpoints); 
            });




        }
    }
}
