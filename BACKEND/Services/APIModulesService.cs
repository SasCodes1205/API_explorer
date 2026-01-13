using BACKEND.Repositories;
using BACKEND.Services.DTOs;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using BACKEND.Models;
using System.Security;

namespace BACKEND.Services
{
    public class APIModulesService : IAPIModulesService
    {
        private readonly IAPIModulesRepository _repository;

        public APIModulesService(IAPIModulesRepository repository)
        {
            _repository = repository;
        }

        // Mapping helpers

        // endpoint and its attributes
        private EndPointDto MapEndPoint(Models.EndPoint e) => new EndPointDto
        {
            EndPointId = e.EndPointId,
            Method = e.Method,
            FormName = e.FormName,
            FormId = (int)e.FormId,
            Version = e.Version,
            Url = e.Url,
            Description = e.Description,
            Body = e.Body,
            Attributes = e.Attributes?.Select(a => new EndPointAttributeDto
            {
                AttributeId = a.AttributeId,
                AttributeName = a.AttributeName,
                DataType = a.DataType,
                IsRequired = a.IsRequired,
                Description = a.Description
            }).ToList() ?? new List<EndPointAttributeDto>()
        };

        //Module details
        private ModuleDto MapModule(Models.Module m) => new ModuleDto
        {
            ModuleName = m.ModuleName,
            FormId = (int)m.FormId,
            EndPoints = m.EndPoints?.Select(MapEndPoint).ToList() ?? new List<EndPointDto>()
        };


        public async Task<IEnumerable<ModuleDto>> GetAllModulesAsync()
        {
            var modules = await _repository.GetAllModulesAsync();
            return modules.Select(MapModule);
        }

        public async Task<ModuleDto?> GetModuleByIdAsync(int FormId)
        {
            var module = await _repository.GetModuleByIdAsync(FormId);
            return module == null ? null : MapModule(module);
        }

       public async Task<IEnumerable<EndPointDto>> GetEndpointsByFormIdAsync(int FormId)
        {
            var endpoints = await _repository.GetEndpointsByFormIdAsync(FormId);
            return endpoints.ToList(); 
        }




       public async Task<EndPointDto?> GetEndpointDetailsAsync(int endPointId)
        {
            return await _repository.GetEndpointDetailsAsync(endPointId);
        }


        public async Task<IEnumerable<ModuleDto>> GetOnlyModulesWithEndPointsAsync()
        {
            var modules = await _repository.GetOnlyModulesWithEndPointsAsync();
            return modules.Select(MapModule);
        }


        public async Task<EndPoint> AddOrUpdateEndpointAsync(EndPointDto dto)
        {
            return await _repository.AddOrUpdateEndpointAsync(dto);
        }

        public async Task<bool> DeleteEndpointAsync(int endPointId)
        {
            return await _repository.DeleteEndpointAsync(endPointId);
        }

         public async Task<List<EndPointAttributeDetailDto>> GetAttributeDetailsForObjectsAsync(int endPointId)
        {
            var details = await _repository.GetAttributeDetailsForObjectsAsync(endPointId);

            return details.Select(d => new EndPointAttributeDetailDto
            {
                AttributeDetailId = d.AttributeDetailId,
                EndPointId = d.EndPointId,
                ParentAttributeId = d.ParentAttributeId,
                AttributeDetailName = d.AttributeDetailName,
                Description = d.Description,
                IsRequired = d.IsRequired,
                DataType = d.DataType
            }).ToList();
        }

        public async Task<IEnumerable<EndPointDto>> GetAllEndpointsAsync()
        {
            return await _repository.GetAllEndpointsAsync();
        }


    }
}
