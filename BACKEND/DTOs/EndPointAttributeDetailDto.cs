using BACKEND.Services.DTOs;
namespace BACKEND.Services.DTOs
{
    public class EndPointAttributeDetailDto
    {
        public int AttributeDetailId { get; set; }
        public int EndPointId { get; set; }
        public int ParentAttributeId { get; set; }
        public string AttributeDetailName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public bool IsRequired { get; set; }
        public string DataType { get; set; } = string.Empty;
    }
}

