using BACKEND.Models;
using Microsoft.EntityFrameworkCore;
using BACKEND.Services.DTOs;

namespace BACKEND.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Module> Modules { get; set; } = null!;
        public DbSet<EndPoint> EndPoints { get; set; } = null!;
        public DbSet<EndPointAttribute> EndPointAttributes { get; set; } = null!;
        public DbSet<EndPointAttributeDetail> EndPointAttributeDetails { get; set; } = null!;
        public DbSet<JWTConfigs> JWTConfigs { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Module
            modelBuilder.Entity<Module>()
                .ToTable("Module", "queue")
                .HasKey(m => m.FormId);

            // EndPoint
            modelBuilder.Entity<EndPoint>()
                .ToTable("EndPoints", "queue")
                .HasKey(e => e.EndPointId);

            // EndPointAttribute
            modelBuilder.Entity<EndPointAttribute>()
            .HasKey(a => new { a.EndPointId, a.AttributeId });  


            // EndPointAttributeDetail
            modelBuilder.Entity<EndPointAttributeDetail>()
                .ToTable("EndPointAttributeDetail", "queue")
                .HasKey(d => d.AttributeDetailId);

            modelBuilder.Entity<EndPointAttributeDetail>()
                .HasOne(d => d.ParentAttribute)
                .WithMany(a => a.AttributeDetails)
                .HasForeignKey(d => new { d.EndPointId, d.ParentAttributeId }) // composite FK
                .HasPrincipalKey(a => new { a.EndPointId, a.AttributeId })
                .OnDelete(DeleteBehavior.Cascade);



            // JWTConfigs
            modelBuilder.Entity<JWTConfigs>()
                .ToTable("JWTConfigs", "queue")
                .HasKey(j => j.Id);

            // Relationships
            modelBuilder.Entity<Module>()
                .HasMany(m => m.EndPoints)
                .WithOne(e => e.Module!)
                .HasForeignKey(e => e.FormId)
                .HasPrincipalKey(m => m.FormId);

            modelBuilder.Entity<EndPoint>()
                .HasMany(e => e.Attributes)
                .WithOne(a => a.EndPoint!)
                .HasForeignKey(a => a.EndPointId)
                .HasPrincipalKey(e => e.EndPointId);
        }
    }
}
