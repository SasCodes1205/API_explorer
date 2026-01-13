using BACKEND.Services.DTOs;

public class EndPointAttributeDto
{
    public int AttributeId { get; set; }
    public string AttributeName { get; set; } = string.Empty;
    public string DataType { get; set; } = string.Empty;
    public bool IsRequired { get; set; }
    public string Description { get; set; } = string.Empty;
    public List<EndPointAttributeDetailDto>? AttributeDetails { get; set; }


}
