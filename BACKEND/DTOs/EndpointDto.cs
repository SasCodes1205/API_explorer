using System.Collections.Generic;
using BACKEND.Services.DTOs;

//using System.Text.Json.Serialization;

namespace BACKEND.Services.DTOs
{
    public class EndPointDto
    {
        public int EndPointId { get; set; }
        public string Method { get; set; } = string.Empty;
        public string FormName { get; set; } = string.Empty;
        public int FormId { get; set; }
        public int Version { get; set; }
        public string Url { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? Body { get; set; } 


        //[JsonIgnore]
        public List<EndPointAttributeDto> Attributes { get; set; } = new();
    }
}
