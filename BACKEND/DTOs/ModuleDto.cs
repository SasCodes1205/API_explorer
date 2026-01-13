using BACKEND.Services.DTOs;

using System.Collections.Generic;

namespace BACKEND.Services.DTOs
{
    public class ModuleDto
    {
        public string ModuleName { get; set; } = string.Empty;
        public int   FormId { get; set; }

        public List<EndPointDto> EndPoints { get; set; } = new();
    }
}
