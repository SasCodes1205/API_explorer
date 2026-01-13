using BACKEND.Models;
using System.Collections.Generic;
using System.Threading.Tasks;
using BACKEND.Services.DTOs;

namespace BACKEND.Repositories
{
    public interface IAPIModulesRepository
    {
        Task<IEnumerable<Module>> GetAllModulesAsync();
        Task<Module?> GetModuleByIdAsync(int FormId);
        Task<IEnumerable<EndPointDto>> GetEndpointsByFormIdAsync(int formId);
        Task<EndPointDto?> GetEndpointDetailsAsync(int endPointId);
        Task<IEnumerable<Module>> GetOnlyModulesWithEndPointsAsync();
        Task<EndPoint?> AddOrUpdateEndpointAsync(EndPointDto dto);
        Task<bool> DeleteEndpointAsync(int endPointId);
        Task<List<EndPointAttributeDetail>> GetAttributeDetailsForObjectsAsync(int endPointId);
        Task<IEnumerable<EndPointDto>> GetAllEndpointsAsync();
    }
}
