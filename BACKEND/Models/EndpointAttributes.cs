using BACKEND.Data;
using BACKEND.Repositories;
using BACKEND.Services;
using BACKEND.Endpoints;
using BACKEND.Models;
using BACKEND.Services.DTOs;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BACKEND.Models
{
    [Table("EndPointAttributes", Schema = "queue")]
    public class EndPointAttribute
    {
        [Key]
        public int AttributeId { get; set; }

        [Required]
        public int EndPointId { get; set; }

        [Required, MaxLength(100)]
        public string AttributeName { get; set; } = string.Empty;

        [Required, MaxLength(50)]
        public string DataType { get; set; } = string.Empty;

        [Required]
        public bool IsRequired { get; set; }

        [Required, MaxLength(250)]
        public string Description { get; set; } = string.Empty;

        public EndPoint? EndPoint { get; set; } // navigation
        public List<EndPointAttributeDetail> AttributeDetails { get; set; } = new();

    }
}
