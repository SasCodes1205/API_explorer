using BACKEND.Services.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;
using BACKEND.Models; 

namespace BACKEND.Services
{
    public interface IAPIModulesService
    {
        Task<IEnumerable<ModuleDto>> GetAllModulesAsync();
        Task<ModuleDto?> GetModuleByIdAsync(int FormId);
        Task<IEnumerable<EndPointDto>> GetEndpointsByFormIdAsync(int FormId);
        Task<EndPointDto?> GetEndpointDetailsAsync(int endPointId);

        Task<IEnumerable<ModuleDto>> GetOnlyModulesWithEndPointsAsync();

        // Task<IEnumerable<EndPointDto>> AddOrUpdateEndpointAsync(int FormId);
        Task<EndPoint> AddOrUpdateEndpointAsync(EndPointDto dto);
        Task<bool> DeleteEndpointAsync(int endPointId);
        Task<List<EndPointAttributeDetailDto>> GetAttributeDetailsForObjectsAsync(int endPointId);

        Task<IEnumerable<EndPointDto>> GetAllEndpointsAsync();
    }
}
