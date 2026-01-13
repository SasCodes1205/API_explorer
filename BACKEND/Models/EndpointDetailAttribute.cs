using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BACKEND.Models
{
    [Table("EndPointAttributeDetail", Schema = "queue")]
    public class EndPointAttributeDetail
    {
        [Key]
        public int AttributeDetailId { get; set; }

        [Required]
        public int EndPointId { get; set; }

        [Required]
        public int ParentAttributeId { get; set; }

        [Required, MaxLength(100)]
        public string AttributeDetailName { get; set; } = string.Empty;

        [MaxLength(250)]
        public string Description { get; set; } = string.Empty;

        [Required]
        public bool IsRequired { get; set; }

        [Required, MaxLength(50)]
        public string DataType { get; set; } = string.Empty;

        // Navigation
        public EndPointAttribute? ParentAttribute { get; set; }

    }
}
