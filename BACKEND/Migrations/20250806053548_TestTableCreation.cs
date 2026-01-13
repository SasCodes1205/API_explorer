using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BACKEND.Migrations
{
    /// <inheritdoc />
    public partial class TestTableCreation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BinGateDistance",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "City",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Company",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Country",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Currency",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Customer",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "CustomerGroup",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "FilterTemplate",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "FormGridColumn",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "ListValue",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Module",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "ProductBinDetail",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "ProductConversion",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Products",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "ProductWarehouseDetail",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Region",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "SalesPerson",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "SalesUnit",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "State",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "StockAdjustment",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "StockTake",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "UserRole",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Vendor",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "Warehouse",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "WarehouseBinDetail",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "WarehouseGates",
                schema: "awms");

            migrationBuilder.DropTable(
                name: "WarehouseUsers",
                schema: "awms");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "awms");

            migrationBuilder.CreateTable(
                name: "BinGateDistance",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    BinId = table.Column<int>(type: "int", nullable: false),
                    GateId = table.Column<long>(type: "bigint", nullable: false),
                    Distance = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    LineNo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Status = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BinGateDistance", x => new { x.TenantId, x.WarehouseId, x.BinId, x.GateId });
                });

            migrationBuilder.CreateTable(
                name: "City",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    CityId = table.Column<short>(type: "smallint", nullable: false),
                    RegionId = table.Column<short>(type: "smallint", nullable: false),
                    CityName = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_City", x => new { x.TenantId, x.CityId, x.RegionId });
                });

            migrationBuilder.CreateTable(
                name: "Company",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    CompanyId = table.Column<int>(type: "int", nullable: false),
                    Address = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    CompanyCode = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    CompanyLogo = table.Column<byte[]>(type: "varbinary(max)", nullable: true),
                    CompanyName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    DocStatus = table.Column<int>(type: "int", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    Fax = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Phone1 = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Phone2 = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    ReleasedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ReleasedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Status = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Company", x => new { x.TenantId, x.CompanyId });
                });

            migrationBuilder.CreateTable(
                name: "Country",
                schema: "awms",
                columns: table => new
                {
                    CountryId = table.Column<short>(type: "smallint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CountryCode = table.Column<string>(type: "nvarchar(3)", maxLength: 3, nullable: false),
                    Country = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Country", x => x.CountryId);
                });

            migrationBuilder.CreateTable(
                name: "Currency",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    Symbol = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Currency", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Customer",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BuildingNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    City = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ContactNo1 = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ContactNo2 = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ContactPersonName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Country = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    Currency = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    CustomerCode = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    CustomerGroup = table.Column<long>(type: "bigint", nullable: false),
                    CustomerName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    CustomerType = table.Column<long>(type: "bigint", nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Fax = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    LatLong = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    LocationMap = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Mobile = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    PartialDelivery = table.Column<bool>(type: "bit", nullable: false),
                    PostalCode = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    PreferredWarehouse = table.Column<long>(type: "bigint", nullable: false),
                    PrintAddress = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    SalesPerson = table.Column<long>(type: "bigint", nullable: false),
                    SalesUnit = table.Column<long>(type: "bigint", nullable: false),
                    SearchTag = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    State = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    StreetName = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    UnderDelivery = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Customer", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "CustomerGroup",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CustomerGroup", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "FilterTemplate",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    FilterColumns = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FilterCriteria = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    TemplateId = table.Column<long>(type: "bigint", nullable: false),
                    TemplateName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FilterTemplate", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "FormGridColumn",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ColumnDisplayName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ColumnName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ColumnType = table.Column<long>(type: "bigint", nullable: false),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    DefaultWidth = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    FixedPosition = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    FormId = table.Column<long>(type: "bigint", nullable: false),
                    GridId = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    IsHidden = table.Column<long>(type: "bigint", nullable: false),
                    IsResize = table.Column<bool>(type: "bit", nullable: false),
                    IsSortEnabled = table.Column<bool>(type: "bit", nullable: false),
                    IsSystemRequired = table.Column<long>(type: "bigint", nullable: false),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    SequenceId = table.Column<long>(type: "bigint", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FormGridColumn", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ListValue",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ActionMethod = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    ListValueId = table.Column<long>(type: "bigint", nullable: false),
                    ListValueName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    RetrieveMethod = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ServiceName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    UpdateMethod = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ListValue", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Module",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    FormId = table.Column<long>(type: "bigint", nullable: false),
                    MethodName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    ModuleName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    ServiceName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    SingleViewMethodName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Module", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ProductBinDetail",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    ProductId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    BinId = table.Column<long>(type: "bigint", nullable: false),
                    IsDefault = table.Column<bool>(type: "bit", nullable: true),
                    LineNo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProductBinDetail", x => new { x.TenantId, x.ProductId, x.WarehouseId, x.BinId });
                });

            migrationBuilder.CreateTable(
                name: "ProductConversion",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BookNo = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Comment = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    ConversionDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ConversionRate = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ConvertedQty = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CostPerUnit = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    FiscalPostDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    HasBatch = table.Column<bool>(type: "bit", nullable: false),
                    HasLot = table.Column<bool>(type: "bit", nullable: false),
                    HasSerial = table.Column<bool>(type: "bit", nullable: false),
                    LastCostPerUnit = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    LineProductName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    LineUOM = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    ModifiedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OnHandQty = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    OutputProductName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OutputUOM = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    PostBusinessUnit = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    QtyToConvert = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    RemarkDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    RemarkUserId = table.Column<long>(type: "bigint", nullable: false),
                    RemarksCount = table.Column<int>(type: "int", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    WarehouseName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProductConversion", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Products",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    ProductId = table.Column<long>(type: "bigint", nullable: false),
                    BatchGenerationMode = table.Column<int>(type: "int", nullable: true),
                    BoxPerPallet = table.Column<int>(type: "int", nullable: true),
                    CompanyId = table.Column<int>(type: "int", nullable: false),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUser = table.Column<long>(type: "bigint", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    DocStatus = table.Column<int>(type: "int", nullable: false),
                    EachBarcodeTemplate = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    EachPerBox = table.Column<int>(type: "int", nullable: true),
                    GINBoxBarcodeTemplate = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    GINBoxHeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINBoxLength = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINBoxMaxWeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINBoxPerPallet = table.Column<int>(type: "int", nullable: true),
                    GINBoxWidth = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINEachPerBox = table.Column<int>(type: "int", nullable: true),
                    GINExpiryToleranceDays = table.Column<int>(type: "int", nullable: true),
                    GINPalletBarcodeTemplate = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    GINPalletHeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINPalletLength = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINPalletMaxWeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GINPalletWidth = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNBoxBarcodeTemplate = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    GRNBoxHeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNBoxLength = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNBoxMaxWeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNBoxWidth = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNExpiryToleranceDays = table.Column<int>(type: "int", nullable: true),
                    GRNPalletBarcodeTemplate = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    GRNPalletHeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNPalletLength = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNPalletMaxWeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GRNPalletWidth = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    GenericBarcode = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    GenericName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    InternalOvershipTolerance = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    InternalPartialDelivery = table.Column<bool>(type: "bit", nullable: true),
                    InventoryUOM = table.Column<long>(type: "bigint", nullable: true),
                    IsBarcodeProduct = table.Column<bool>(type: "bit", nullable: false),
                    IsBatchProduct = table.Column<bool>(type: "bit", nullable: true),
                    IsEachBarcodeRequired = table.Column<bool>(type: "bit", nullable: true),
                    IsGINBoxBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGINFreeBoxPacking = table.Column<bool>(type: "bit", nullable: true),
                    IsGINPalletBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGINValidateExpiry = table.Column<bool>(type: "bit", nullable: true),
                    IsGRNBoxBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGRNPalletBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGRNValidateExpiry = table.Column<bool>(type: "bit", nullable: true),
                    IsReservationAllowed = table.Column<bool>(type: "bit", nullable: false),
                    IsSerialProduct = table.Column<bool>(type: "bit", nullable: true),
                    IsUseGenericBarcode = table.Column<bool>(type: "bit", nullable: true),
                    LowestBarcodeLevel = table.Column<int>(type: "int", nullable: true),
                    ManufacturerId = table.Column<int>(type: "int", nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUser = table.Column<long>(type: "bigint", nullable: true),
                    NoOfDecimals = table.Column<int>(type: "int", nullable: true),
                    PackQtyPerEach = table.Column<int>(type: "int", nullable: true),
                    ProductCode = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    ProductGroup = table.Column<int>(type: "int", nullable: true),
                    ProductImage = table.Column<byte[]>(type: "varbinary(max)", nullable: true),
                    PtoIConversionRate = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    PurchaseOvershipTolerance = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    PurchasePartialDelivery = table.Column<bool>(type: "bit", nullable: true),
                    PurchaseUOM = table.Column<long>(type: "bigint", nullable: true),
                    ReleasedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ReleasedUser = table.Column<long>(type: "bigint", nullable: true),
                    SalesOvershipTolerance = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    SalesPartialDelivery = table.Column<bool>(type: "bit", nullable: true),
                    SalesUOM = table.Column<long>(type: "bigint", nullable: true),
                    SerialGenerationMode = table.Column<int>(type: "int", nullable: true),
                    Status = table.Column<int>(type: "int", nullable: false),
                    StoIConversionRate = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    StockMovementMethod = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => new { x.TenantId, x.ProductId });
                });

            migrationBuilder.CreateTable(
                name: "ProductWarehouseDetail",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    ProductId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    LineNo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MaximumLevel = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    ReorderLevel = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    SafetyLevel = table.Column<decimal>(type: "decimal(36,6)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProductWarehouseDetail", x => new { x.TenantId, x.ProductId, x.WarehouseId });
                });

            migrationBuilder.CreateTable(
                name: "Region",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    CountryId = table.Column<short>(type: "smallint", nullable: false),
                    RegionId = table.Column<short>(type: "smallint", nullable: false),
                    RegionName = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Region", x => new { x.TenantId, x.CountryId, x.RegionId });
                });

            migrationBuilder.CreateTable(
                name: "SalesPerson",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SalesPerson", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "SalesUnit",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SalesUnit", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "State",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Code = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: true),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Status = table.Column<long>(type: "bigint", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_State", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "StockAdjustment",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AdjustmentGroup = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    BookNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Comment = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    CommentedBy = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    CommentedDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CostPerUnit = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    DefaultUOM = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    DueDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ExtendedDescription = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    FiscalPostDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OnHandQty = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    PostBusinessUnit = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PreparedBy = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ProductLineReason = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ProductName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    QtyToAdjust = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Rack = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Reason = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    ReservedQty = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    StockAdjustmentDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    Units = table.Column<int>(type: "int", nullable: false),
                    Warehouse = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StockAdjustment", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "StockTake",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ActiveStatus = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    BookNo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    CreatedBy = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    DueDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    GenerateStockSheetFor = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    ModifiedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    Reason = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Stage = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Status = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    StockTakeDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    Units = table.Column<int>(type: "int", nullable: false),
                    Warehouse = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StockTake", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "UserRole",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    RoleId = table.Column<long>(type: "bigint", nullable: false),
                    RoleName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserRole", x => new { x.TenantId, x.WarehouseId, x.RoleId });
                });

            migrationBuilder.CreateTable(
                name: "Vendor",
                schema: "awms",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ContactName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ContactNo1 = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ContactNo2 = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUserId = table.Column<long>(type: "bigint", nullable: false),
                    Currency = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Fax = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Mobile = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ModifiedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModifiedUserId = table.Column<long>(type: "bigint", nullable: false),
                    OrgId = table.Column<short>(type: "smallint", nullable: false),
                    SearchTag = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TenantId = table.Column<int>(type: "int", nullable: false),
                    VendorCode = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    VendorGroup = table.Column<long>(type: "bigint", nullable: false),
                    VendorName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    VendorType = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Vendor", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Warehouse",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    City = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    CompanyId = table.Column<int>(type: "int", nullable: false),
                    Country = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    CreatedDateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedUser = table.Column<long>(type: "bigint", nullable: false),
                    DocStatus = table.Column<int>(type: "int", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    Fax = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    FullAddress = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    IsGINBoxBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGINCheckingEnabled = table.Column<bool>(type: "bit", nullable: false),
                    IsGINPackingEnabled = table.Column<bool>(type: "bit", nullable: false),
                    IsGINPalletBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGRNBoxBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGRNEachBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGRNPackingRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsGRNPalletBarcodeRequired = table.Column<bool>(type: "bit", nullable: false),
                    IsQuarantine = table.Column<bool>(type: "bit", nullable: false),
                    IsReservationAllowed = table.Column<bool>(type: "bit", nullable: false),
                    IsWIP = table.Column<bool>(type: "bit", nullable: false),
                    Leader = table.Column<long>(type: "bigint", nullable: true),
                    LotBookNo = table.Column<long>(type: "bigint", nullable: true),
                    ModifiedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiedUser = table.Column<long>(type: "bigint", nullable: true),
                    Phone1 = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Phone2 = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Region = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ReleasedDateTime = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ReleasedUser = table.Column<long>(type: "bigint", nullable: true),
                    Status = table.Column<int>(type: "int", nullable: false),
                    WarehouseCode = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    WarehouseName = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Warehouse", x => new { x.TenantId, x.WarehouseId });
                });

            migrationBuilder.CreateTable(
                name: "WarehouseBinDetail",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    BinId = table.Column<int>(type: "int", nullable: false),
                    BarcodId = table.Column<long>(type: "bigint", nullable: true),
                    BarcodeNo = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: true),
                    Bin = table.Column<string>(type: "nvarchar(128)", maxLength: 128, nullable: false),
                    ColumnNo = table.Column<int>(type: "int", nullable: true),
                    Height = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    Length = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    LineNo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MaxWeight = table.Column<decimal>(type: "decimal(36,6)", nullable: true),
                    RowNo = table.Column<int>(type: "int", nullable: true),
                    Status = table.Column<int>(type: "int", nullable: false),
                    Width = table.Column<decimal>(type: "decimal(36,6)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_WarehouseBinDetail", x => new { x.TenantId, x.WarehouseId, x.BinId });
                });

            migrationBuilder.CreateTable(
                name: "WarehouseGates",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    GateId = table.Column<long>(type: "bigint", nullable: false),
                    GateName = table.Column<long>(type: "bigint", nullable: false),
                    LineNo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Status = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_WarehouseGates", x => new { x.TenantId, x.WarehouseId, x.GateId });
                });

            migrationBuilder.CreateTable(
                name: "WarehouseUsers",
                schema: "awms",
                columns: table => new
                {
                    TenantId = table.Column<long>(type: "bigint", nullable: false),
                    WarehouseId = table.Column<long>(type: "bigint", nullable: false),
                    Role = table.Column<int>(type: "int", nullable: false),
                    UserId = table.Column<long>(type: "bigint", nullable: false),
                    LineNo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ReplacementUserId = table.Column<long>(type: "bigint", nullable: true),
                    Status = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_WarehouseUsers", x => new { x.TenantId, x.WarehouseId, x.Role, x.UserId });
                });
        }
    }
}
