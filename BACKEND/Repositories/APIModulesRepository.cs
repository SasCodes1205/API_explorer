using BACKEND.Data;
using BACKEND.Models;
using BACKEND.Services.DTOs;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BACKEND.Repositories
{
    public class APIModulesRepository : IAPIModulesRepository
    {
        private readonly AppDbContext _context;

        public APIModulesRepository(AppDbContext context)
        {
            _context = context;
        }

        // get all modules
        public async Task<IEnumerable<Module>> GetAllModulesAsync()
        {
            var query = from m in _context.Modules
                        join e in _context.EndPoints on m.FormId equals e.FormId into ModuleEndpoints
                        where ModuleEndpoints.Any()
                        select new Module
                        {
                            FormId = m.FormId,
                            ModuleName = m.ModuleName
                        };

            return await query.Distinct().ToListAsync();
        }


        // get modules by formId
        public async Task<Module?> GetModuleByIdAsync(int FormId)
        {
            var query = from m in _context.Modules
                        where m.FormId == FormId
                        join e in _context.EndPoints on m.FormId equals e.FormId into ModuleEndpoints
                        select new Module
                        {
                            FormId = m.FormId,
                            ModuleName = m.ModuleName,
                            EndPoints = ModuleEndpoints.Select(e => new EndPoint
                            {
                                EndPointId = e.EndPointId,
                                Method = e.Method,
                                FormName = e.FormName,
                                FormId = e.FormId,
                                Version = e.Version,
                                Url = e.Url,
                                Description = e.Description,
                                Body = e.Body,
                                Attributes = (from a in _context.EndPointAttributes
                                              where a.EndPointId == e.EndPointId
                                              select new EndPointAttribute
                                              {
                                                  AttributeId = a.AttributeId,
                                                  AttributeName = a.AttributeName,
                                                  DataType = a.DataType,
                                                  IsRequired = a.IsRequired,
                                                  Description = a.Description,
                                                  EndPointId = a.EndPointId
                                              }).ToList()
                            }).ToList()
                        };

            return await query.FirstOrDefaultAsync();
        }

    // get endpoints by formId
    public async Task<IEnumerable<EndPointDto>> GetEndpointsByFormIdAsync(int FormId)
        {
            var query = from e in _context.EndPoints
                        where e.FormId == FormId
                        select new EndPointDto
                        {
                            EndPointId = e.EndPointId,
                            Method = e.Method,
                            FormName = e.FormName,
                            FormId = e.FormId,
                            Version = e.Version,
                            Url = e.Url,
                            Description = e.Description,
                            Body = e.Body,
                            Attributes = (from a in _context.EndPointAttributes
                                        where a.EndPointId == e.EndPointId
                                        select new EndPointAttributeDto
                                        {
                                            AttributeId = a.AttributeId,
                                            AttributeName = a.AttributeName,
                                            DataType = a.DataType,
                                            IsRequired = a.IsRequired,
                                            Description = a.Description,
                                            AttributeDetails = a.DataType.ToLower() == "object"
                                                ? (from d in _context.EndPointAttributeDetails
                                                    where d.ParentAttributeId == a.AttributeId
                                                    select new EndPointAttributeDetailDto
                                                    {
                                                        AttributeDetailId = d.AttributeDetailId,
                                                        ParentAttributeId = d.ParentAttributeId,
                                                        EndPointId = d.EndPointId,
                                                        AttributeDetailName = d.AttributeDetailName,
                                                        Description = d.Description,
                                                        IsRequired = d.IsRequired,
                                                        DataType = d.DataType
                                                    }).ToList()
                                                : null
                                        }).ToList()
                        };

            return await query.ToListAsync();
        }



        //get endpoint details by endpointId
        public async Task<EndPointDto?> GetEndpointDetailsAsync(int endPointId)
        {
            var query = from e in _context.EndPoints
                        where e.EndPointId == endPointId
                        select new EndPointDto
                        {
                            EndPointId = e.EndPointId,
                            Method = e.Method,
                            FormName = e.FormName,
                            FormId = e.FormId,
                            Version = e.Version,
                            Url = e.Url,
                            Description = e.Description,
                            Body = e.Body,
                            Attributes = (from a in _context.EndPointAttributes
                                        where a.EndPointId == e.EndPointId
                                        select new EndPointAttributeDto
                                        {
                                            AttributeId = a.AttributeId,
                                            AttributeName = a.AttributeName,
                                            DataType = a.DataType,
                                            IsRequired = a.IsRequired,
                                            Description = a.Description,
                                            AttributeDetails = a.DataType.ToLower() == "object"
                                                ? (from d in _context.EndPointAttributeDetails
                                                    where d.ParentAttributeId == a.AttributeId
                                                    select new EndPointAttributeDetailDto
                                                    {
                                                        AttributeDetailId = d.AttributeDetailId,
                                                        ParentAttributeId = d.ParentAttributeId,
                                                        EndPointId = d.EndPointId,
                                                        AttributeDetailName = d.AttributeDetailName,
                                                        Description = d.Description,
                                                        IsRequired = d.IsRequired,
                                                        DataType = d.DataType
                                                    }).ToList()
                                                : null
                                        }).ToList()
                        };

            return await query.FirstOrDefaultAsync();
        }


        // get only modules with endpoints
        public async Task<IEnumerable<Module>> GetOnlyModulesWithEndPointsAsync()
        {
            var modules = await (from m in _context.Modules
                                 join e in _context.EndPoints
                                     on m.FormId equals e.FormId
                                 select m)
                                .Distinct()
                                .ToListAsync();

            return modules;
        }

        //add or update endpoint
      public async Task<EndPoint?> AddOrUpdateEndpointAsync(EndPointDto dto)
        {
            EndPoint endpoint;

            if (dto.EndPointId > 0) // update existing
            {
                endpoint = await _context.EndPoints
                    .Include(e => e.Attributes)
                        .ThenInclude(a => a.AttributeDetails)
                    .FirstOrDefaultAsync(e => e.EndPointId == dto.EndPointId);

                if (endpoint == null)
                    throw new Exception("Endpoint not found");

                // Update endpoint properties
                endpoint.Method = dto.Method;
                endpoint.FormName = dto.FormName;
                endpoint.FormId = dto.FormId;
                endpoint.Version = dto.Version;
                endpoint.Url = dto.Url;
                endpoint.Description = dto.Description;
                endpoint.Body = dto.Body;

                // Remove existing attributes and their details
                foreach (var attr in endpoint.Attributes)
                {
                    _context.EndPointAttributeDetails.RemoveRange(attr.AttributeDetails);
                }
                _context.EndPointAttributes.RemoveRange(endpoint.Attributes);
                await _context.SaveChangesAsync();

                // Add new attributes and details
                if (dto.Attributes != null)
                {
                    endpoint.Attributes = dto.Attributes.Select(a => new EndPointAttribute
                    {
                        AttributeName = a.AttributeName,
                        DataType = a.DataType,
                        IsRequired = a.IsRequired,
                        Description = a.Description,
                        AttributeDetails = a.AttributeDetails?.Select(d => new EndPointAttributeDetail
                        {
                            AttributeDetailName = d.AttributeDetailName,
                            Description = d.Description,
                            IsRequired = d.IsRequired,
                            DataType = d.DataType,
                            ParentAttributeId = a.AttributeId,
                            EndPointId = dto.EndPointId
                        }).ToList() ?? new List<EndPointAttributeDetail>()
                    }).ToList();
                }

                _context.EndPoints.Update(endpoint);
            }
            else // Add new endpoint
            {
                endpoint = new EndPoint
                {
                    Method = dto.Method,
                    FormName = dto.FormName,
                    FormId = dto.FormId,
                    Version = dto.Version,
                    Url = dto.Url,
                    Description = dto.Description,
                    Body = dto.Body,
                    Attributes = dto.Attributes?.Select(a => new EndPointAttribute
                    {
                        AttributeName = a.AttributeName,
                        DataType = a.DataType,
                        IsRequired = a.IsRequired,
                        Description = a.Description,
                        AttributeDetails = a.AttributeDetails?.Select(d => new EndPointAttributeDetail
                        {
                            AttributeDetailName = d.AttributeDetailName,
                            Description = d.Description,
                            IsRequired = d.IsRequired,
                            DataType = d.DataType
                        }).ToList() ?? new List<EndPointAttributeDetail>()
                    }).ToList() ?? new List<EndPointAttribute>()
                };

                _context.EndPoints.Add(endpoint);
            }

            await _context.SaveChangesAsync();
            return endpoint;
        }


        // delete endpoint by endpointId
        public async Task<bool> DeleteEndpointAsync(int endPointId)
        {
            var endpoint = await _context.EndPoints
                .Include(e => e.Attributes)
                .FirstOrDefaultAsync(e => e.EndPointId == endPointId);
            if (endpoint == null)
                return false;

            _context.EndPoints.Remove(endpoint);
            await _context.SaveChangesAsync();
            return true;
        }



        // Get details for attributes where the parent is an object
        public async Task<List<EndPointAttributeDetail>> GetAttributeDetailsForObjectsAsync(int endPointId)
        {
            var query =
                from a in _context.EndPointAttributes
                where a.EndPointId == endPointId && a.DataType.ToLower() == "object"
                join d in _context.EndPointAttributeDetails
                    on new { a.EndPointId, a.AttributeId }
                    equals new { d.EndPointId, AttributeId = d.ParentAttributeId }
                select new EndPointAttributeDetail
                {
                    AttributeDetailId = d.AttributeDetailId,
                    EndPointId = d.EndPointId,
                    ParentAttributeId = d.ParentAttributeId,
                    AttributeDetailName = d.AttributeDetailName,
                    Description = d.Description,
                    IsRequired = d.IsRequired,
                    DataType = d.DataType
                };

            return await query.ToListAsync();
        }

        //get all endpoints (for admin dashboard )
        public async Task<IEnumerable<EndPointDto>> GetAllEndpointsAsync()
        {
            var query = from e in _context.EndPoints
                        select new EndPointDto
                        {
                            EndPointId = e.EndPointId,
                            Method = e.Method,
                            FormName = e.FormName,
                            FormId = e.FormId,
                            Version = e.Version,
                            Url = e.Url,
                            Description = e.Description,
                            Body = e.Body,
                        };


            return await query.ToListAsync(); 
        }
    }
    }

