
//auto generated scaffold
using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace BACKEND.Models;

public partial class EntutionqueueContext : DbContext
{
    public EntutionqueueContext()
    {
    }

    public EntutionqueueContext(DbContextOptions<EntutionqueueContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Module> Modules { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        => optionsBuilder.UseSqlServer("Server=192.168.80.9;Database=ENTUTIONQUEUE;User Id=sa;Password=asd@123;TrustServerCertificate=true;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Module>(entity =>
        {
            entity
                .HasNoKey()
                .ToTable("Module", "queue");

            entity.Property(e => e.CreateUrl).HasMaxLength(500);
            entity.Property(e => e.CssName).HasMaxLength(50);
            entity.Property(e => e.FilterType).HasMaxLength(30);
            entity.Property(e => e.ModuleName).HasMaxLength(50);
            entity.Property(e => e.ParentName).HasMaxLength(50);
            entity.Property(e => e.ShortName).HasMaxLength(10);
            entity.Property(e => e.SqlAutoComplete).HasMaxLength(500);
            entity.Property(e => e.SqlGlobal).HasMaxLength(500);
            entity.Property(e => e.SqlSearchEngine).HasMaxLength(500);
            entity.Property(e => e.SqlStatus).HasMaxLength(250);
            entity.Property(e => e.SqlUserFilter).HasMaxLength(1000);
            entity.Property(e => e.Url).HasMaxLength(500);
            entity.Property(e => e.ViewUrl).HasMaxLength(500);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
