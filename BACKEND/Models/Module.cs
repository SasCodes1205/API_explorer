using System.Collections.Generic;

namespace BACKEND.Models
{
    public partial class Module
    {
        public int FormId { get; set; }   // Changed to int to match EndPoint.FormId
        public short MenuId { get; set; }
        public short ModuleId { get; set; }
        public string ModuleName { get; set; } = null!;
        public byte ModuleCategory { get; set; }
        public byte? Category { get; set; }
        public byte ButtonTemplate { get; set; }
        public string ParentName { get; set; } = null!;
        public short ParentDisplayOrder { get; set; }
        public short ChildDisplayOrder { get; set; }
        public bool AllowInterCompany { get; set; }
        public bool AllowAccess { get; set; }
        public bool AllowPrint { get; set; }
        public string Url { get; set; } = null!;
        public string CreateUrl { get; set; } = null!;
        public string ViewUrl { get; set; } = null!;
        public string SqlAction { get; set; } = null!;
        public string SqlPaging { get; set; } = null!;
        public string SqlReport { get; set; } = null!;
        public string SqlStatus { get; set; } = null!;
        public string? SqlActive { get; set; }
        public string SqlAutoComplete { get; set; } = null!;
        public string SqlGlobal { get; set; } = null!;
        public bool IsCustomize { get; set; }
        public bool IsActive { get; set; }
        public bool AllowPosting { get; set; }
        public bool AllowBook { get; set; }
        public bool? AllowWorkflow { get; set; }
        public string SqlPermission { get; set; } = null!;
        public string ShortName { get; set; } = null!;
        public bool AllowView { get; set; }
        public bool AllowRelease { get; set; }
        public bool AllowReverse { get; set; }
        public bool IsRequired { get; set; }
        public byte? SecondaryStatus { get; set; }
        public byte? DateFilter { get; set; }
        public bool AllowUserFilter { get; set; }
        public string SqlUserFilter { get; set; } = null!;
        public string CssName { get; set; } = null!;
        public string FilterType { get; set; } = null!;
        public string? SqlSearchEngine { get; set; }
        public byte IsStandardReport { get; set; }
        public bool AllowRowVersion { get; set; }
        public bool AllowBulkPrint { get; set; }
        public bool IsScheduleReport { get; set; }
        public bool IsAddOn { get; set; }

        // Navigation property
        public ICollection<EndPoint>? EndPoints { get; set; }
    }
}
