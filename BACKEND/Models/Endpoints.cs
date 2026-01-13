using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BACKEND.Models
{
    [Table("EndPoints", Schema = "queue")]
    public class EndPoint
    {
        [Key]
        public int EndPointId { get; set; }

        [Required, MaxLength(10)]
        public string Method { get; set; } = string.Empty;

        [Required, MaxLength(50)]
        public string FormName { get; set; } = string.Empty;

        [Required]
        public int FormId { get; set; }  

        [Required]
        public int Version { get; set; }

        [Required, MaxLength(200)]
        public string Url { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Description { get; set; }

        public string? Body { get; set; } = string.Empty;

        // Navigation
        public Module? Module { get; set; }
        public ICollection<EndPointAttribute>? Attributes { get; set; }
    }
}
