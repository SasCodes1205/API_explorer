
using BACKEND.Services.DTOs;



namespace BACKEND.Services.DTOs
{
    public class EndPointResponseDto
    {
        public int EndPointId { get; set; }
        public string Method { get; set; }
        public string FormName { get; set; }
        public int FormId { get; set; }
        public int Version { get; set; }
        public string Url { get; set; }
        public string Description { get; set; }
        public string Body { get; set; }
        public List<EndPointAttributeDto> Attributes { get; set; }
    }
}