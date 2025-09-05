import { FunctionUtils } from 'app/Utils';
import { BaseServiceAPI, DefaultImageUrl, MakingChargesType, Payment_Method, Status_Array } from 'app/constants/AllConstrants';
import { Address, BankDetails,Common,EwayDetails,ExchangeProduct,GroupingDetailsModel,HsnGrouping,JewelleryClassIdCatagoryAllDetails,JewellerySubCatagoryAllDetails,PurchaseEwayDetails,RetailerBalanceSheetDetails,UpiDetails } from '../_models/index';
import { EmiDetails } from './emi';
import { BatchNumber_Details } from './poInvoice';

export class IndustryType {
    public IndustryID: number;
    public IndustryName: string;
    public IndustryBusinessDescription: string;
}
export class Metrics {
    public ID: number;
    public Type: number;
    public MetricUnit: string;
    public Description: string;
}

export class MetricsType {
    Id: number;
    Name: string;
}

export class MetricsUnit {
    Id: number;
    Name: string;
}


export class Product {
    public ID: number;
    public ProductCode: string;
    public Description: string;
    public ManufactureId: number;
    public ManufName: string;
    public Name: string;
    public CountryID: number;
    public IndsType: number;
    public Type: number;
    public ProductCategoryId: number;
    public ProductSubCategoryId: number;
    public ProductClassId: number;
    public ProductAttributeId: number;
    public MetricId: number ; //TODO:Metric Id Need to be integrate dynamically
    public MetricUnitId: number;
    public Metricavlunit: number;
    public NoofunitperPacket: number;
    public IsVisible: boolean;
    IsPackaged: number = 0;
    MetricType: number;
    ModelNo:string;
    ProductSize:string;
    ProductColour:string;
    ExpiryAlertDate:number;
    IsVerified:boolean;
    public LowStock_Levels : number;
    IsBatchwiseProduct:boolean;
    IsInclusive:boolean;

}

export class ProductCost {
    public Id: number;
    public ProductId: string;
    public CountryId: number = 101;
    public MRP: number = 0;
    public MRPPerUnit: number;
    public PurchaseCost: number = 0;
    public PurchaseCostPerUnit: number;
    public SellPrice=0;
    public ActualSellPrice: number;
    public Discount: number = 0;
    public CGSTPercentage: number = 0;
    public SGSTPercentage: number = 0;;
    public IGSTPercentage: number = 0;;
    public GSTPercentage: number = 0;;
    public Maximumsellingprice: number;
    public isbargening: number = 0;
    BasicPrice:number = 0;
    BasePrice:number=0; 
    ActualBasePrice:number = 0;
    HSNCode:string;
    GstTypeId:number =6;
    Cess:number=0;
    NonGst_Tax:number = 0;
    SellBasePrice=0;
}

export class OrgProductCost extends ProductCost {

    public OrgId: number;
    public MinimumProfitlossPercentage: number= 20;
    public Minimumsellingprice: number;
}

export class ProductType {
    public id: string;
    public Name: string;
    public Descriptions: string;
    public IndustryID: number;
}
export class ProductCategory {
    public Id: number;
    public Name: string;
    public Description: string;
    public IndTypeID: number;
}

export class ProductSubCategory {
    public ID: number;
    public ProductCategoryID: number;
    public Name: string;
    public IndsType: number;
    public Desc: string;
}


export class Manufacturer {
    public ID: number;
    public Name: string;
    public Description: string;
    public Industryid: number[];
}
export class Warehouse {
    public ID: number;
    public OrgID: number;
    public Address: Address;
    public WareHouseName: string;
    public IsActive = true;
    EmailId: string;
    ContactPersonName: string;
    ContactNo: string;
}
export class AddressDetails {
    public Id: number;
    public Address1: string;
    public Address2: string;
    public City: number;
    public CityName: string;
    public StateId: number;
    public StateName: string;
    public CountryId: number;
    public CountryName: string;
    public DistrictId: number;
    public DistrictName: string;
    public Pin: number;
    constructor(data) {
        this.Id = data.Id;
        this.Address1 = data.Address1;
        this.Address2 = data.Address2;
        this.City = data.City;
        this.CityName = data.CityName;
        this.CountryId = data.CountryId;
        this.CountryName = data.CountryName;
        this.StateId = data.StateId;
        this.StateName = data.StateName;
        this.DistrictId = data.DistrictId;
        this.DistrictName = data.DistrictName;
        this.Pin =  data.Pin == 0 ? null : data.Pin;
    }
}

export class Eway{
    public EwayBillNo: string;
    public EwayBillDate: string;
    public DeliveryNote: string;
    public DeliveryNoteDate: string;
    public Description: string;
    public BuyerOrderNo: string;
    public BuyerOrderDate: string;
    public DispatchDocNo: string;

    constructor(data:any){
        this.EwayBillNo = data.EwayBillNo;
        this.EwayBillDate = data.EwayBillDate;
        this.DeliveryNote = data.DeliveryNote;
        this.DeliveryNoteDate = data.DeliveryNoteDate;
        this.Description = data.Description;
        this.BuyerOrderNo = data.BuyerOrderNo;
        this.BuyerOrderDate = data.BuyerOrderDate;
        this.DispatchDocNo = data.DispatchDocNo;
        
    }
   
}
export class PurchaseEway{
    public EwayBillNo: string;
    public EwayBillDate: Date;
    public DeliveryNote: string;
    public DeliveryNoteDate: Date;
    public Description: string;
    public BuyerOrderNo: string;
    public BuyerOrderDate: Date;
    public DispatchDocNo: string;

    constructor(data:any){
        this.EwayBillNo = data.PurchaseEwayBillNo;
        this.EwayBillDate = data.PurchaseEwayBillDate;
        this.DeliveryNote = data.PurchaseDeliveryNote;
        this.DeliveryNoteDate = data.PurchaseDeliveryNoteDate;
        this.Description = data.Description;
        this.BuyerOrderNo = data.PurchaseBuyerOrderNo;
        this.BuyerOrderDate = data.purchaseBuyerOrderDate;
        this.DispatchDocNo = data.DispatchDocNo;
        
    }
   
}
export class WarehouseDetails {
    ID: number;
    OrgID: number;
    Address: Address;
    WareHouseName: string;
    IsActive: boolean;
    Active: string;
    ContactPersonName: string;
    ContactNo: string;
    EmailId: string;
    IsDbClick: boolean;
    totalRowCount: number;
    IsNewWarehouse:boolean;
    ImagePath:string;
    WarehouseImageUrl: string;
    constructor(data
    ) {
        this.IsNewWarehouse = false;
        this.ID = data.ID;
        this.OrgID = data.OrgID;
        this.WareHouseName = data.WareHouseName;
        this.ContactPersonName = data.ContactPersonName;
        this.EmailId = data.EmailId;
        this.ContactNo = data.ContactNo;
        this.IsActive = data.IsActive;
        this.IsDbClick = false;
        this.Address = new AddressDetails(data.Address);
        /*
        this.IsActive = !!+data.IsActive;
        this.IsActive = !!+data.IsActive;
        */
        this.Active = data.IsActive ? 'Yes' : 'No';
        this.totalRowCount = data.totalRowCount;
        this.ImagePath = data.ImagePath;
        this.WarehouseImageUrl = ((this.ImagePath) ? (BaseServiceAPI.BaseImageApi + this.ImagePath):(DefaultImageUrl.WarehouseImageUrl)) ;
    }
}

export class Rack {
    public Rackid: number;
    public WarehouseID: number;
    public Rackname: string;
    public NoofRows: number;
    public NoofColumns: number;
}
export class RackDetails {
    Rackid: number;
    WarehouseID: number;
    Rackname: string;
    NoofRows: number;
    NoofColumns: number;
    constructor(data) {
        this.Rackid = data.Rackid;
        this.WarehouseID = data.WarehouseID
        this.Rackname = data.Rackname;
        this.NoofRows = data.NoofRows;
        this.NoofColumns = data.NoofColumns;
    }
}

export class ProductClass {
    public Id: number;
    public Name: string;
}
export class ProductAttribute {
    public Id: number;
    public Name: string;
}

export class CustomFieldName{
    
    CustomFieldName : string;
   }
export class Discount {
  ProductId: number;
  Discount: number;
  Amount: number;

  constructor(Data) {
    this.ProductId = Data.ProductId || 0;
    this.Discount = Data.Discount || 0;
    this.Amount = Data.Amount || 0;
  }
}

export class ProductDetails {
    ProductId: number;
    OrgCostId: number;
    ProdCostId: number;
    ProductCode: string;
    ProductType:number;
    IsPackaged:boolean;
    Isbargening:boolean;
    Name: string;
    CountryId:number;
    ManufactureId:number;
    ManufactureName:number;
    Description: string;
    PurchaseCost: number;
    PurchaseCostPerUnit:number;
    ProductCategoryId:number;
    ProductSubCategoryId:number;
    ProductClassId:number;
    ProductAttributeId:number;
    Product_CategoryName:string;
    Product_SubCategoryName:string;
    SellPrice: number;
    ActualSellPrice:number;
    IsVisible: boolean;
    IsGlobal: boolean;
    IsVerified: boolean;
    NoOfUnitPerPacket:number;
    ProductImagePath: string;
    IsDbClick: boolean;
    ProductImageUrl: string;
    totalRowCount: number;
    GSTPercentage:number;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    MinimumProfitlossPercentage:number;
    Maximumsellingprice:number;
    Minimumsellingprice:number;
    Discount:number;
    MetricId:number;
    MetricUnit:string;
    MetricUnitId:number;
    Metricavailableunit:any;
    IsNewProduct: boolean;
    MRP:number;
    MRPPerUnit:number;
    IndustryType:number;
    HSNCode:string;
    ModelNo:string;
    ProductSize:string;
    ProductColour:string;
    ExpiryAlertDate:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    BasePrice:number;
    LowStock_Levels : number;
    TotalQuantity_Available:number;
    IsBatchwiseProduct: boolean;
    IsInclusive: boolean;
    constructor(data
    ) {
        this.ProductId = data.ProductId;
        this.IsBatchwiseProduct = data.IsBatchwiseProduct;
        this.IsInclusive = data.IsInclusive;
        this.OrgCostId = data.OrgCostId;
        this.ProdCostId = data.ProdCostId;
        this.ProductCode = data.ProductCode;
        this.Name = data.Name;
        this.CountryId = data.CountryId;
        this.ManufactureId = data.ManufactureId;
        this.ManufactureName = data.ManufactureName;
        this.ProductType = data.ProductType;
        this.IsPackaged = !!data.IsPackaged;
        this.Isbargening = !!data.Isbargening;
        this.Description = data.Description;
        this.PurchaseCost = data.PurchaseCost;
        this.PurchaseCostPerUnit = data.PurchaseCostPerUnit;
        this.ProductCategoryId = data.ProductCategoryId;
        this.ProductSubCategoryId = data.ProductSubCategoryId;
        this.ProductClassId = data.ProductClassId;
        this.ProductAttributeId = data.ProductAttributeId;
        this.Product_CategoryName = data.Product_CategoryName;
        this.Product_SubCategoryName = data.Product_SubCategoryName;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket;
        this.SellPrice = data.SellPrice;
        this.ActualSellPrice = data.ActualSellPrice;
        this.IsVisible = false;
        this.IsGlobal = !!+data.IsGlobal;
        this.IsVerified = !!+data.IsVerified;
        this.ProductImagePath = data.ImagePath;
        this.GSTPercentage = data.GSTPercentage;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.MinimumProfitlossPercentage = data.MinimumProfitlossPercentage;
        this.Maximumsellingprice = data.Maximumsellingprice;
        this.Minimumsellingprice = data.Minimumsellingprice;
        this.Discount = data.Discount;
        this.MetricId = data.MetricId;
        this.MetricUnit = data.MetricUnit;
        this.MetricUnitId = data.MetricUnitId;
        this.Metricavailableunit = data.Metricavailableunit;
        this.totalRowCount = data.totalRowCount;
         this.ProductImageUrl = ((data.ImagePath) ? (BaseServiceAPI.BaseImageApi + data.ImagePath):(DefaultImageUrl.ProductImageUrl)) ;
        this.IsDbClick = false;
        this.IsNewProduct = false;
        this.MRP = data.MRP;
        this.MRPPerUnit = data.MRPPerUnit;
        this.IndustryType = data.IndustryType;
        this.HSNCode = data.HSNCode;
        this.ModelNo = data.ModelNo;
        this.ProductSize = data.ProductSize;
        this.ProductColour = data.ProductColour;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.Cess = data.Cess;
        this.NonGst_Tax = data.NonGst_Tax;
        this.GstTypeId = data.GstTypeId;
        this.BasePrice = data.BasePrice;
        this.LowStock_Levels = data.LowStock_Levels;
        this.TotalQuantity_Available = data.TotalQuantity_Available;
    }
}

export class GenerateBarCodeFinalData {
    productName : string;
    productCode : string;
    BatchBarcode : string;
    line1InputData : string;
    line2InputData : string;
    line3InputData : string;
    line4InputData : string;
    line4InputDataLeft : string;
    line4InputDataRight : string;
    line5InputData : string;
    line5InputDataLeft : string;
    line5InputDataRight : string;
    EXPDATE : string;
    MFGDATE : string;
    ProductSize : string;
    Net_weight : string;
    noOfLabels : number;
    noOfPages : number;
    MRP : number;
    SalePrice : number;
}
export class ProductAndCostDetails {
    ProductId: number;
    OrgCostId: number;
    ProductCode: string;
    Name: string;
    Description: string;
    PurchaseCost: number;
    SellPrice: number;
    IsVisible: boolean;
    IsGlobal: boolean;
    IsVerified: boolean;
    GSTPercentage: number;
    ProdCostId: number;
    ItemCost = 0;
    POQuantity = 1;
    IsQtyEdit = false;
    IsToleranceEdit = false;
    TolerancePercentage = 0;
    TotalTax: number = 0;
    SubTotal: number = 0;
    Discount = 0;
    TaxRate: number = 0;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    ImagePath: string;
    ProductImageUrl: string;
    PackedQty: number = 1;
    LooseQty: number = 0;
    IsPackedQtyEdit: boolean;
    IsLooseQtyEdit: boolean;
    noOfUnitPerPacket: number;
    PurchaseCostPerUnit: number;
    IsPackaged: number;
    constructor(data
    ) {
        this.ProductId = data.ProductId;
        this.OrgCostId = data.OrgCostId;
        this.ProductCode = data.ProductCode;
        this.Name = data.Name;
        this.Description = data.Description;
        this.PurchaseCost = data.PurchaseCost;
        this.SellPrice = data.SellPrice;
        this.IsVisible = false;
        this.IsGlobal = !!+data.IsGlobal;
        this.IsVerified = !!+data.IsVerified;
        this.GSTPercentage = data.GSTPercentage;
        this.ProdCostId = data.ProdCostId;
        this.IsQtyEdit = false;
        this.IsToleranceEdit = false;
        this.ItemCost = (this.PurchaseCost * this.POQuantity);
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.IsLooseQtyEdit = false;
        this.IsPackedQtyEdit = false;
        this.ImagePath = data.ImagePath;
        this.noOfUnitPerPacket = (data.NoOfUnitPerPacket > 0) ? data.NoOfUnitPerPacket : 1;
        this.IsPackaged = data.IsPackaged;
        this.PurchaseCostPerUnit = data.PurchaseCostPerUnit;
        this.Discount = data.Discount;
        if (data.ImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ImagePath;
        else
            this.ProductImageUrl = DefaultImageUrl.ProductImageUrl
    }
}



export class Suppliers {
    id: number;
    SupplierName: string;
    TinNo: string;
    GSTNo: string;
    GSTTypeID: number;
    ContactNo: string;
    EmailId: string;
    Address: Address;
    ContactPersonName: string;
}
export class GstRegUnregType {

    GSTType_ID: number;
    GSTType: string;
    constructor(data) {
      this.GSTType_ID = data.GSTType_ID;
      this.GSTType = data.GSTType;
    }
}

export class SuppliersDetails {
    id: string;
    SupplierName: string;
    TinNo: string;
    GSTNo: string;
    ContactNo: string;
    EmailId: string;
    Address: Address;
    IsDbClick: boolean;
    SupplierImagePath: string;
    SupplierImageUrl: string;
    ContactPersonName: string;
    CreditBalance: number;
    CreatedOn: Date;
    Status: number;
    totalRowCount: number;
    IsNewSupplier: boolean;
    GSTType:string;
    GSTTypeID:number;
    constructor(data
    ) {
        this.IsNewSupplier = false;
        this.id = data.id;
        this.SupplierName = data.SupplierName;
        this.TinNo = data.TinNo;
        this.GSTNo = data.GSTNo;
        this.ContactNo = data.ContactNo;
        this.EmailId = data.EmailId;
        this.Address = new AddressDetails(data.Address);
        this.IsDbClick = false;
        this.SupplierImagePath = data.SupplierImagePath;
        this.ContactPersonName = data.ContactPersonName;
        this.CreditBalance = data.CreditBalance;
        this.CreatedOn = data.CreatedOn;
        this.Status = data.Status;
        this.totalRowCount = data.totalRowCount;
        this.GSTType = data.GSTType;
        this.GSTTypeID = data.GSTTypeID;
        if (data.SupplierImagePath)
            this.SupplierImageUrl = BaseServiceAPI.BaseImageApi + data.SupplierImagePath;
        else
            this.SupplierImageUrl = DefaultImageUrl.SupplierImageUrl;
    }
}

export class PurchaseOrder {
    public Orderno: string;
    public Organizationid: number;
    public Supplierid: string;
    public Orderdate;
    ShipToPoAddress:Address;
  //  CGST_Amount:number =0;
  //  SGST_Amount:number=0;
  //  IGST_Amount:number=0;
  //  GST_Amount:number;
  //  CESS_Amount:number;
 //   Base_price:number;
    IsInclusive:boolean;
    // IsInclusive:boolean=false;
    public Details: PODetails[];
    RoundUp:number;
    TDS:number;
    TCS:number;
    DiscountOnTotal:number;
    IsGstType:number;
}
export class PurchaseTransactionDetail {
    Supplier_TotalCredit: number;
    InvoiceDate: string;
    InvoiceNo: string;
    constructor(data) {
        this.Supplier_TotalCredit = data.Supplier_TotalCredit;
        this.InvoiceDate = data.InvoiceDate;
        this.InvoiceNo = data.InvoiceNo;
    }

}

export class PurchaseOrderDetails {
    Orderno: string;
    ProductID: string;
    ProductName: string;
    ProductDesc: string;
    Orderqty: number;
    Receiveqty: number;
    TolerancePercentage: number;
    Status: string;
    IsCanceled: boolean;
    OrderPrice: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    GSTPercentage: number;
}

export class PurchaseOrders {
    OrderNo: string;
    OrderDate: Date;
    Status: string;
    ContactPerson: string;
    ContactNo: string;
    SupplierName: string;
    SupplierEmailId: string;
    SupplierAddress: Address;
    ModifiedBy: string;
    CreatedBy: string;
    ModifiedOn: Date;
    TotalDeliveredQuantity: number;
    TotalItemQuantity: number;
    TotalOrderPrice: number;
    totalRowCount: number;
    TotalOrder_Packed_Quantity:number;
    TotalOrder_Loose_Quantity:number;
    TotalDeliver_Packed_Quantity:number;
    TotalDeliver_Loose_Quantity:number;
    SupplierImage: string;
    SupplierImageUrl:string;
    Total_Item:number;
    ShipAddress:Address;
    TotalCGST_Amount:number;
    TotalSGST_Amount: number;
    TotalIGST_Amount: number;
    TotalGST_Amount: number;
    Cessamount: number;
    Nongsttaxamount:number;

}


export class PurchaseOrdersDetails {
    OrderNo: string;
    OrderDate: Date;
    Status: string;
    ContactPerson: string;
    ContactNo: string;
    SupplierName: string;
    GSTNo:string;
    SupplierEmailId: string;
    SupplierAddress: Address;
    ModifiedBy: string;
    CreatedBy: string;
    ModifiedOn: Date;
    TotalDeliveredQuantity: number;
    TotalItemQuantity: number;
    TotalOrderPrice: number;
    totalRowCount: number;
    SupplierImage: string;
    SupplierImageUrl: string;
    StatusCode: number;
    TotalOrder_Packed_Quantity:number;
    TotalOrder_Loose_Quantity:number;
    TotalDeliver_Packed_Quantity:number;
    TotalDeliver_Loose_Quantity:number;
    Total_Item:number;
    ShipAddress:Address;
    TotalCGST_Amount:number;
    TotalSGST_Amount: number;
    TotalIGST_Amount: number;
    TotalGST_Amount: number;
    Cessamount: number;
    Nongsttaxamount:number;
    constructor(data) {
        this.OrderNo = data.Orderno;
        this.OrderDate = new Date(data.Orderdate);
        this.Status = data.Status;
        this.ContactPerson = data.ContactPerson;
        this.ContactNo = data.ContactNo;
        this.SupplierName = data.SupplierName;
        this.GSTNo = data.GSTNo;
        this.SupplierEmailId = data.SupplierEmailId;
        this.SupplierAddress = data.SupplierAddress;
        this.ModifiedBy = data.ModifiedBy;
        this.CreatedBy = data.CreateddBy;
        this.ModifiedOn = data.ModifiedOn;
        this.TotalDeliveredQuantity = data.Total_Delivered_Quantity;
        this.TotalItemQuantity = data.Total_Item_Quantity;
        this.TotalOrderPrice = data.Total_Order_Price;
        this.totalRowCount = data.totalRowCount;
        this.TotalOrder_Packed_Quantity = data.TotalOrder_Packed_Quantity;
        this.TotalOrder_Loose_Quantity = data.TotalOrder_Loose_Quantity;
        this.TotalDeliver_Packed_Quantity = data.TotalDeliver_Packed_Quantity;
        this.TotalDeliver_Loose_Quantity = data.TotalDeliver_Loose_Quantity;
        this.Total_Item = data.Total_Item;
        this.TotalCGST_Amount = data.TotalCGST_Amount;
        this.TotalSGST_Amount = data.TotalSGST_Amount;
        this.TotalIGST_Amount = data.TotalIGST_Amount;
        this.TotalGST_Amount = data.TotalGST_Amount;
        this.Cessamount = data.Cessamount;
        this.Nongsttaxamount = data.Nongsttaxamount;
        this.ShipAddress = new AddressDetails(data.ship_to);
        this.SupplierImage = data.SupplierImage;
        if (data.SupplierImage)
            this.SupplierImageUrl = BaseServiceAPI.BaseImageApi + data.SupplierImage;
        else
            this.SupplierImageUrl = DefaultImageUrl.SupplierImageUrl;
    }
}

export class PurchaseDetails {
    Orderno: string;
    Organizationid: number;
    Supplierid: number;
    Orderdate: Date;
    Details: PurchaseOrderDetails[];
    SubTotalCost = 0;
    TotalCost = 0;
    Discount = 20;
    constructor(data: any) {
        this.Orderno = data.id;
        this.Organizationid = data.Organizationid;
        this.Supplierid = data.Supplierid;
        this.Orderdate = new Date(data.Orderdate);
    }
}
export class PODetails {
    Batchno: string;
    Orderno: string;
    ProductID: string;
    ProductName: string;
    ProductDesc: string;
    ProductCode: string;
    Orderqty = 1;
    Receiveqty = 0;
    TolerancePercentage = 0;
    Status = Status_Array[0];
    IsCanceled = false;
    OrderPrice: number;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    GSTPercentage: number;
    ProductImagePath: string;
    DiscountPer: number;
    DiscountAmount:number;
    NoOfUnitPerPacket: number;
    TotalOrder_Packed_Quantity: number;
    TotalOrder_Loose_Quantity: number;
    TotalDeliver_Packed_Quantity=0;
    TotalDeliver_Loose_Quantity = 0;
    IsPackaged:number;
    NonGst_Tax:number;
    GstTypeId:number;
    GstTypeName:string;
    HSNCode:number;
    CESS_Percentage:number;
    Base_price:number;
    CGST_Amount:number =0;
    SGST_Amount:number =0;
    IGST_Amount:number=0;
    GST_Amount:number;
    CESS_Amount:number;
    Tax_Amount: number;
    Subtotal =0;
    MRP:number;
    ProductSize:string;
    FreeProdQty:number;
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName:string;
    ProductClassId: number;
    ProductClassName:string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    constructor(data
    ) {
        this.ProductCategory = data.ProductCategory;
        this.ProductSubCategory = data.ProductSubCategory;
        this.ProductSubCategoryName = data.ProductSubCategoryName;
        this.ProductClassId = data.ProductClassId;
        this.ProductClassName = data.ProductClassName;
        this.JwelleryRatePerGram = data.JwelleryRatePerGram;
        this.Net_weight = data.Net_weight;
        this.Making_charges = data.Making_charges;
        this.Gross_weight = data.Gross_weight;
        this.Additionalcharge = data.Additionalcharge;
        this.ProductStoneCategory = data.ProductStoneCategory;
        this.ProductStoneSubCategory = data.ProductStoneSubCategory;
        this.ProductStoneClassId = data.ProductStoneClassId;
        this.Stone_Weight = data.Stone_Weight;
        this.StoneRate = data.StoneRate;
        //   this.Orderno = data.Orderno;
        this.Length_ft = data.Length_ft;
        this.Length_inch = data.Length_inch;
        this.Width_ft = data.Width_ft;
        this.Width_inch = data.Width_inch;
        this.Unit_Sqft = data.Unit_Sqft;
        this.Total_Sqft = data.Total_Sqft;
        this.ProductSize = data.ProductSize;
        this.FreeProdQty = data.FreeProdQty;
        this.MRP = data.MRP;
        this.Batchno = data.Batchno;
        this.ProductID = data.ProductID;
        this.ProductName = data.ProductName;
        this.ProductCode = data.ProductCode;
        //  this.Orderqty = data.Orderqty;
        // this.Receiveqty = data.Receiveqty;
        this.TolerancePercentage = data.TolerancePercentage;
        //  this.Status = data.Status;
        //  this.IsCanceled = data.IsCanceled;
        this.OrderPrice = data.OrderPrice;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.CESS_Percentage = data.Cess;
        this.ProductDesc = data.ProductDesc;
        this.ProductImagePath = data.ProductImagePath;
        this.DiscountPer = data.Discount;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket,
        this.Orderqty = this.NoOfUnitPerPacket;
        this.IsPackaged = data.IsPackaged;
        this.NonGst_Tax = data.NonGst_Tax;
        this.GstTypeId = data.GstTypeId;
        this.GstTypeName = data.GstTypeName;
        this.HSNCode = data.HSNCode;

    }
}
export class POList {

    Orderno: string;
    ProductID: number;
    ProductName: string;
    Orderqty = 1;
    ReceiveQty = 0;
    DeliveredQty: number;
    TolerancePercentage = 0;
    Status = '';
    IsCanceled = false;
    OrderPrice: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    GSTPercentage: number;
    ActualPrice = 0;
    ProductDesc: string;
    IsSelected: boolean;
}

export class POListDetails {
    Orderno: string;
    ProductID: number;
    ProductName: string;
    ProductCode: string;
    Orderqty = 1;
    ReceiveQty = 0;
    DeliveredQty: number;
    TolerancePercentage = 0;
    Status = '';
    IsCanceled:boolean;
    OrderPrice: number;
    ActualPrice = 0;
    ProductDesc: string;
    IsSelected: boolean;
    StatusArray: string[] = Status_Array;
    IsDbClick: boolean;
    Rate: number;
    ProductImagePath: string;
    ProductImageUrl: string;
    DeliveredStatus: string;
    TolerenceMessage: string;
    IsTolerangeMsg: boolean;
    StatusCode: number;
    ReceivedPackedQuantity: number;
    ReceivedLooseQuantity: number;
    distroyQty: number;
    NoOfUnitPerPacket: number;
    IsManufactureDateInValid:boolean;
    IsExpiryDateInValid:boolean;
    IsManufactureExpiryVisible:boolean;
    IsBatchNoVisible:boolean;
    Batchno:string;
    ManufactureDate:Date = null;
    ExpiryDate:Date = null;
    IsPackaged:number;
    TotalOrder_Packed_Quantity:number;
    TotalOrder_Loose_Quantity:number;
    TotalDeliver_Packed_Quantity:number;
    TotalDeliver_Loose_Quantity:number;
    damageQty:number;
    damagePackedQty:number;
    damageLooseQty:number;
    comment:string;
    reportDate:Date;
    damageImgsData:File[];
    IsImageUploaded:boolean;
    IsDamageReported:boolean;
    damageImgPreviewUrl:any[]= [];
    HSNCode:number;
    ExpiryAlertDate:number;
    CESS_Percentage:number;
    NonGst_Tax:number;
    GstTypeId:number;
    GstTypeName:string;
    Actual_BasePrice:number;
    CGST_Amount:number = 0;
    IGST_Amount:number = 0;
    SGST_Amount:number = 0;
    GST_Amount:number = 0;
    Cess_Amount:number = 0;
    Tax_Amount:number = 0;
    CGST_Percentage:number;
    SGST_Percentage:number;
    IGST_Percentage:number;
    GST_Percentage:number;
    Discount_Percentage: number;
    SubTotal=0;
    Discount_Amount=0;
    SelectedDiscountAmount=0;
    PackedRate:number;
    PackedBaseRate:number;
    BasicRate:number;
    totalRowCount:number;
    IsTaxEdit:boolean;
    Discount_PerQty=0;
    MetricUnitShortName:string;
  //  UnitRate:number;
  //  UnitBaseRate:number;
    constructor(data
    ) {
        this.Orderno = data.Orderno;
        this.ProductID = data.ProductID;
        this.ProductName = data.productName;
        this.Orderqty = data.Orderqty;
        this.DeliveredQty = data.Receiveqty;
        this.TolerancePercentage = data.TolerancePercentage;
        this.Status = data.Status;
        this.GstTypeId = data.GstTypeId;
        this.GstTypeName = data.GstTypeName;
        this.CGST_Percentage = data.CGSTPercentage;
        this.SGST_Percentage = data.SGSTPercentage;
        this.IGST_Percentage = data.IGSTPercentage;
        this.GST_Percentage = data.GSTPercentage;
        this.CESS_Percentage = data.CESS_Percentage;
        this.NonGst_Tax = data.NonGst_Tax;
        let totalTax = 0;
        switch(this.GstTypeId){
            case 4:{
              totalTax = this.CESS_Percentage + this.NonGst_Tax;
              break;
            }
            case 5:{
              totalTax =this.CESS_Percentage;
              break;
            }
            default:{
              totalTax =this.GST_Percentage + this.CESS_Percentage ;
              break;
            }
          }
      //  const totalTax = this.GST_Percentage + this.CESS_Percentage + this.NonGst_Tax;
        this.DeliveredStatus = data.Status;
        this.IsCanceled = data.IsCanceled;
        this.OrderPrice = data.OrderPrice;
        this.ProductDesc = data.productDesc;
        this.IsSelected = false;
        this.IsDbClick = false;
        this.TolerenceMessage = '';
        this.IsTolerangeMsg = false;
        this.NoOfUnitPerPacket =  data.NoOfUnitPerPacket || 1;
        const receiveQty = this.Orderqty - this.DeliveredQty;
        this.ReceiveQty = (receiveQty > 0) ? receiveQty:0;
        this.ProductCode = data.ProductCode;
        this.Discount_Amount = data.Discount;
        let rate = this.OrderPrice / this.Orderqty;
        rate = FunctionUtils.roundDecimal(rate, 2);
        this.Rate = rate;
        this.BasicRate = ((this.Rate * 100)/(100+totalTax));
        this.PackedRate = this.Rate * this.NoOfUnitPerPacket;
        this.PackedRate  = FunctionUtils.roundDecimal(this.PackedRate,2);
        this.PackedBaseRate =this.BasicRate * this.NoOfUnitPerPacket;
        this.PackedBaseRate = FunctionUtils.roundDecimal(this.PackedBaseRate,2);
        this.ActualPrice = this.ReceiveQty * rate;
        this.ActualPrice = FunctionUtils.roundDecimal(this.ActualPrice, 2);
        this.Actual_BasePrice =this.BasicRate * this.ReceiveQty;
        this.Actual_BasePrice = FunctionUtils.roundDecimal(this.Actual_BasePrice,2);
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
        this.ProductImagePath = data.ProductImagePath;
        if (data.ProductImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ProductImagePath;
        else
        this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;
     
        this.TotalOrder_Packed_Quantity  = data.TotalOrder_Packed_Quantity;
        this.TotalOrder_Loose_Quantity = data.TotalOrder_Loose_Quantity;
        this.TotalDeliver_Packed_Quantity = data.TotalDeliver_Packed_Quantity;
        this.TotalDeliver_Loose_Quantity = data.TotalDeliver_Loose_Quantity;
        this.ReceivedPackedQuantity  = (Math.floor(this.ReceiveQty / this.NoOfUnitPerPacket));
        this.ReceivedLooseQuantity =  (this.ReceiveQty % this.NoOfUnitPerPacket);
        this.IsManufactureDateInValid = false;
        this.IsExpiryDateInValid = false;
        this.IsManufactureExpiryVisible = false;
        this.IsPackaged = data.IsPackaged;
        this.damageQty = 0;
        this.damagePackedQty = 0;
        this.damageLooseQty = 0;
        this.HSNCode = data.HSNCode;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.totalRowCount = data.totalRowCount;
       
      //  this.looseQty
    }


}

export class AddToInventory {
    Batchno: string;
    Orderno: string;
    Orgid: number;
    BillNo: string;
    BillDate: Date = null;
    OrderNo: string;
    OrderDate: Date = null;
    ReceivedDate: Date = null;
    IsTaxable= true;
    IsInclusive = false;
    Supplierid:string;
    productDetails: AddToInventoryProductDetails[] = [];
    RoundUp:number;
    TDS:number;
    TCS:number;
    IsGstType:number;
    SubTotal:number;
    TotalAmount:number;
    DiscountOnTotal:number;
    PurchaseServiceTypeDetails : BillingServicesTypeDetails[]=[];
    purchaseEwayBills:PurchaseEwayDetails;
}

export class AddToInventoryProductDetails {
    ProductID: number;
    ActualPrice: number;
    MRP: number;
    FreeProdQty: number;
    ProductSize: string;
    Actual_BasePrice:number;
    DeliveryStatus: string;
    Batchno:string;
    Tolerence_Breach_Message: string = '';
    TotalReceiveqty: number;
    TotalPackedQty: number;
    TotalLooseQty: number;
    Manufacture_Date:Date;
    Expiry_Date:Date;
    CGST_Percentage:number;
    SGST_Percentage:number;
    IGST_Percentage:number;
    GST_Percentage:number;
    CESS_Percentage:number;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    GST_Amount:number;
    Cess_Amount:number;
    Tax_Amount:number;
    SubTotal:number;
    Discount:number;
    NonGst_Tax:number;
    Discount_Percentage:number;
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName:string;
    ProductClassId: number;
    ProductClassName:string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    Rate:number;
    Base_Rate:number;
    WarehouseDetails: ProductWarehouseDetails[] = [];
    SerialNo: SerialNumberDetails[] = [];
    batchLotNos: BatchNumberDetails[] = [];
    ProductWarehouseDetailsWithBatchlot: ProductWarehouseDetailsWithBatchlot[] = [];
    remainingBatchNoQty:number;
    
}

export class ProductWarehouseDetails {
    Receiveqty: number;
    WarehouseID: number;
    RackID: number;
    RowNo: number;
    ColumnNo: number;
    batchLotNos: BatchNumberDetails[] = [];

}
export class ProductWarehouseDetailsWithBatchlot {
    Receiveqty: number;
    WarehouseID: number;
    WareHouseName:string;
    RackID: number;
    Rackname:string;
    RowNo: number;
    ColumnNo: number;
    BatchnoLotNo:string;
    PurchaseId:number;
    ProductId:number;
    PurchaseDetail_Quantity:number; 
    Mfg_Date :Date;
    Exp_Date :Date;
    Batch_WarehouseId:number;    

}
export class BatchNumberDetails {
    BatchnoLotNo:string;
    PurchaseId:number;
    ProductId:number;
    PurchaseDetail_Quantity:number; 
    Mfg_Date :Date;
    Exp_Date :Date;  
    Batch_WarehouseId:number;
}
export class OpeningStBatchNumberDetails {
    Id:number;
    BatchwiseOpStQty:number;
    BatchnoLotNo :string;
    Show_Mfg_Date :Date;
    Mfg_Date :Date;
    Exp_Date :Date;  
    Show_Exp_Date :Date;  
}
export class SerialNumberDetails {
    ProdutSerialNo:string;
    
}
export class ProductSerialNo{
    serialNo:string;
    constructor(data){
      this.serialNo=data.ProdutSerialNo; 
    }
  }
export class PoListWarehouseDetails {
    index = 0;
    productId: number;
    items: WarehouseRack[] = [];
    productWarehouse: ProductWarehouseDetails[] = [];
    remainingQty = 0;
    receiveQty: number;
    savedItem: number;
    IsAddWarehouse: boolean;
    addedItem: number;
    noOfUnitPerPacket:number;
    remaningpackedQty:number;
    remaninglooseQty:number;
    IsPackage:number;
    receivedPackedQty:number;
    receivedLooseQty:number;
    addedPackedQty:number;
    addedLooseQty:number;
    savedPackedQty:number;
    savedLooseQty:number;
    SerialNo: SerialNumberDetails[] = [];
}
export class WarehouseRack {
    index: number;
    id = 0;
    warehouse: string;
    rack: string;
    row: number;
    cols: number;
    receiveQty: number;
    packedQty:number;
    looseQty:number;


}
export class SerialNo {
    ProdutSerialNo : string;
}
export class CustomFields {
    CustomFieldName : string;
    CustomFieldValue : string;
    // constructor(data){
    //     this.CustomFieldName = data.CustomFieldName; 
    //     this.CustomFieldValue = data.CustomFieldValue; 
    //   }
}
export class  CustomFieldsData{
    CustomFieldName : string;
    CustomFieldValue : string;
    constructor(data){
        this.CustomFieldName = data.CustomFieldName; 
        this.CustomFieldValue = data.CustomFieldValue; 
      }
    
}
export class Pager {
    totalItems: number;
    currentPage: number;
    pageSize: number;
    totalPages: number;
    startPage: number;
    endPage: number;
    startIndex: number;
    endIndex: number;
    pages: number[];
}
export class PendingPOInventory {
    Id: number;
    Sale_Price: number = 0;
    Sale_BasePrice:number=0;
    pnl_min_percent: number = 0;
    pnl_Max_percent: number = 0;;
    pnl_min_Amount: number = 0;
    pnl_max_Amount: number = 0;
    disc_min_percent: number = 0;
    disc_max_percent: number = 0;
    disc_min_amount: number = 0;
    disc_max_amount: number = 0;
    RoundUp:number;
}
export class PendingPOItemsDetails {
    Id:number;
    total_Sale_Price: number = 0;
    total_Sale_BasePrice:number=0;
    total_pnl_min_percent: number = 0;
    total_pnl_Max_percent: number = 0;;
    total_pnl_min_Amount: number = 0;
    total_pnl_max_Amount: number = 0;
    total_disc_min_percent: number = 0;
    total_disc_max_percent: number = 0;
    total_disc_min_amount: number = 0;
    total_disc_max_amount: number = 0;
}
export class PendingPOInventoryDetailsModel {
    Id: number;
    Orderno: string;
    ProductId: number;
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    BillNo: string;
    BuyingCost: number;
    BatchId: string;
    ReceiveQty: number;
    ProductImagePath: string;
    ProductImageUrl: string;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    GSTPercentage: number;
    Isbargening: number;
    NoOfUnitPerPacket:number;
    MRP:number;
    Manufacture_Date:string;
    Expiry_Date:string;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    totalRowCount:number;
    ItemCost: number;
    BuyingCostWithoutGst:number = 0;
    ItemCostWithoutGst:number = 0;
    PackedCost:number;
    buying_BaseCost:number;
    Purchase_BaseCost:number;
    Purchase_BaseCostPerUnit:number;
    CGST_Amount:number;
    IGST_Amount: number;
    SGST_Amount: number;
    GST_Amount: number;
    Cess_Amount: number;
    Tax_Amount: number;
    total_Sale_Price: number = 0;
    total_pnl_min_percent: number = 0;
    total_pnl_Max_percent: number = 0;
    totalTax: number=0;
    total_pnl_min_Amount: number = 0;
    total_pnl_max_Amount: number = 0;
    total_disc_min_percent: number = 0;
    total_disc_max_percent: number = 0;
    total_disc_min_amount: number = 0;
    total_disc_max_amount: number = 0;
    ExpiryAlertDate:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    IsTaxable:boolean;
}
export class PendingPOInventoryDetails {
    Id: number;
    Orderno: string;
    ProductId: number;
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    BillNo: string;
    BuyingCost: number;
    BatchId: string;
    ReceiveQty: number;
    ProductImagePath: string;
    ProductImageUrl: string;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    GSTPercentage: number;
    Isbargening: number;
    NoOfUnitPerPacket:number;
    MRP:number;
    Manufacture_Date:string;
    Expiry_Date:string;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    totalRowCount:number;
    ItemCost: number;
    PackedCost:number;
    HSNCode:number;
    PurchaseCost:number;
    PurchaseCostPerUnit:number;
    ExpiryAlertDate:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    IsPackaged:number;
    buying_BaseCost:number;
    Purchase_BaseCost:number;
    Purchase_BaseCostPerUnit:number;
    CGST_Amount:number;
    IGST_Amount: number;
    SGST_Amount: number;
    GST_Amount: number;
    Cess_Amount: number;
    Tax_Amount: number;
    IsTaxable:boolean;
    constructor(data: any) {
        this.Id = data.Id;
        this.Orderno = data.Orderno;
        this.ProductId = data.ProductID;
        this.ProductCode = data.ProductCode;
        this.ProductName = data.ProductName;
        this.ProductDesc = data.ProductDesc;
        this.BillNo = data.BillNo;
        this.BuyingCost = data.buyingCost;
        this.BatchId = (data.BatchId == 'NULL' || data.BatchId == 'Null') ? '' :data.BatchId ;
        this.ReceiveQty = data.Receiveqty;
        this.ProductImagePath = data.ProductImagePath;
        this.CGSTPercentage = data.CGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.Isbargening = data.Isbargening;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket || 0;
        this.MRP = data.MRP;
        this.PurchaseCost = data.PurchaseCost;
        this.PurchaseCostPerUnit = data.PurchaseCostPerUnit;
        this.Manufacture_Date = data.Manufacture_Date;
        this.Expiry_Date = data.Expiry_Date;
        this.Total_Packed_Quantity = data.Total_Packed_Quantity;
        this.Total_Loose_Quantity = data.Total_Loose_Quantity;
        this.totalRowCount = data.totalRowCount;
        this.HSNCode = data.HSNCode;
        this.ItemCost = this.PurchaseCostPerUnit;
        this.PackedCost = this.PurchaseCost;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.Cess = data.Cess;
        this.NonGst_Tax = data.NonGst_Tax;
        this.GstTypeId = data.GstTypeId;
      this.IsPackaged = data.IsPackaged;
      this.buying_BaseCost = data.buying_BaseCost;
      this.Purchase_BaseCost = data.Purchase_BaseCost;
      this.Purchase_BaseCostPerUnit = data.Purchase_BaseCostPerUnit;
      this.CGST_Amount = data.CGST_Amount;
      this.IGST_Amount = data.IGST_Amount;
      this.SGST_Amount = data.SGST_Amount;
      this.GST_Amount = data.GST_Amount;
      this.Cess_Amount = data.Cess_Amount;
      this.Tax_Amount = data.Tax_Amount;
      this.IsTaxable = data.IsTaxable;



        if (data.ProductImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ProductImagePath;
        else
            this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;
    }
}
export class InventoryWarehouse {
    BatchId: string;
    WarehouseName: string;
    WarehouseContactNo: string;
    WarehouseEmailId: string;
    WarehouseManagerName: string;
    Sale_Price: number;
    Receive_Qty: number;
    RackName: string;
    Rack_Column: number;
    Rack_Row: number;
    Approved_Status: boolean;
    WarehouseAddress: Address;
    PackedSalePrice:number;

}
export class InventoryWarehouseDetails {
    BatchLotNos: BatchNumber_Details[] = [];
    BatchBarcode: string;
    BatchId: string;
    WarehouseName: string;
    WarehouseContactNo: string;
    WarehouseEmailId: string;
    WarehouseManagerName: string;
    Warehouse_ID: number;
    Sale_Price: number;
    Receive_Qty: number;
    RackName: string;
    Rack_Column: number;
    Rack_Row: number;
    IsShowBar: boolean;
    Approved_Status: boolean;
    WarehouseAddress: Address;
    PackedSalePrice:number;
    TotalReceive_Packed_Quantity:number;
    TotalReceive_Loose_Quantity:number;
    constructor(data: any) {
        this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
        this.BatchId = (data.BatchId == 'NULL' || data.BatchId == 'Null') ? '' :data.BatchId ;
        this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
        this.WarehouseName = data.WarehouseName;
        this.IsShowBar = false;
        this.WarehouseContactNo = data.WarehouseContactNo;
        this.WarehouseEmailId = data.WarehouseEmailId;
        this.WarehouseManagerName = data.WarehouseManagerName;
        this.Warehouse_ID = data.Warehouse_ID;
        this.Sale_Price = data.Sale_Price || 0;
        this.Receive_Qty = data.Received_Qty;
        this.RackName = data.RackName;
        this.Rack_Column = data.Rack_Column;
        this.Rack_Row = data.Rack_Row;
        this.Approved_Status = data.Approved_Status;
        this.TotalReceive_Packed_Quantity = data.TotalReceive_Packed_Quantity;
        this.TotalReceive_Loose_Quantity = data.TotalReceive_Loose_Quantity;
        this.WarehouseAddress = new AddressDetails(data.WarehouseAddress);
        this.BatchLotNos = data.BatchLotNos;
    }
}
export class InventoryJewelleryDetails {
    ProductSubcategory: string;
    Net_weight: number;
    Gross_weight: number;
    
    constructor(data: any) {
        this.ProductSubcategory = data.ProductSubcategory;
        this.Net_weight = data.Net_weight;
        this.Gross_weight = data.Gross_weight;
       }
}


export class Inventory {
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    LatestPrice: number;
    TotalQuantity_Available: number;
    TotalQuantity_inTransit: number;
    CGSTPercentage: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    SGSTPercentage: number;
    WarehouseDetails: InventoryWarehouseDetails[] = [];
}
export class InventoryDetailsWithTotal{
    Total_StockValue : number;
    TotalOutofStockValue : number;
    InventoryDetails : InventoryDetails[];
    constructor(data: any){
        this.Total_StockValue = data.Total_StockValue;
        this.TotalOutofStockValue = data.TotalOutofStockValue;
        const inventoryDetails = [];
        if(data.getinveDetails){
            data.getinveDetails.forEach(item => {
                inventoryDetails.push(new InventoryDetails(item))
            });
            this.InventoryDetails = inventoryDetails;
           }
        else{
            this.InventoryDetails =[];
        }
    }

}
export class InventoryDetails {
    ProductId:number;
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    LatestPrice: number;
    TotalQuantity_Available: number;
    TotalQuantity_inTransit: number;
    CGSTPercentage: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    SGSTPercentage: number;
    WarehouseDetails: InventoryWarehouseDetails[] = [];
    JwelleryNetweigth: InventoryJewelleryDetails[] = [];
    Gross_weight:number;
    Net_weight:number;
    ProductImagePath: string;
    ProductImageUrl: string;
    StatusCode: number;
    totalRowCount: number;
    NoOfUnitPerPacket:number;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    Product_Stock_Value:number;
    TotalIntransit_Packed_Quantity:number;
    TotalIntransit_Loose_Quantity:number;
    HSNCode:number;
    IsSelectedCheckBox:boolean;
    Total_Sqft:number;
    ManufacturerName:string;
    constructor(data: any) { 
        this.ProductId= data.ProductId;
        this.ProductCode = data.ProductCode;
        this.ProductName = data.ProductName;
        this.ProductDesc = data.ProductDesc;
        this.LatestPrice = data.LatestPrice;
        this.TotalQuantity_Available = data.TotalQuantity_Available;
        this.CGSTPercentage = data.CGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket || 1;
        this.TotalQuantity_inTransit = data.TotalQuantity_inTransit;
        this.TotalIntransit_Loose_Quantity = data.TotalIntransit_Loose_Quantity;
        this.Total_Packed_Quantity = data.Total_Packed_Quantity;
        this.Total_Loose_Quantity = data.Total_Loose_Quantity;
        this.TotalIntransit_Packed_Quantity = data.TotalIntransit_Packed_Quantity;
        this.Product_Stock_Value = data.Product_Stock_Value;
        this.HSNCode = data.HSNCode;
        this.Total_Sqft = data.Total_Sqft;
        this.Gross_weight = data.Gross_weight;
        this.Net_weight = data.Net_weight;
        // this.IsSelectedCheckBox = true;
        const warehouseDetails = [];
        if(data.WarehouseDetails && data.WarehouseDetails.length){
        data.WarehouseDetails.forEach(item => {
            warehouseDetails.push(new InventoryWarehouseDetails(item))
        });
        this.WarehouseDetails = warehouseDetails;
    }
        const JwelleryDetails = [];
        if(data.JwelleryNetweigth && data.JwelleryNetweigth.length){
        data.JwelleryNetweigth.forEach(item => {
            JwelleryDetails.push(new InventoryJewelleryDetails(item))
        });
        this.JwelleryNetweigth = JwelleryDetails;
    }
        this.ProductImagePath = data.ProductImagePath;
        if (data.ProductImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ProductImagePath;
        else
            this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;

        this.totalRowCount = data.totalRowCount;
        this.ManufacturerName = data.ManufacturerName;
    }

}
export class InventorySearchProduct {
    ProductId: number;
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    LatestPrice: number;
    TotalQuantity: number;
    CGSTPercentage: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    SGSTPercentage: number;
    BatchId: string;
    Sale_Price: number;

}


export class SerialNumberSearchProductDetails{
    ProdutSerialNo : string;
    ProductCode : string;
    ProductName : string;
    ProductDescription : string;
   
    ProductSerialNoDetails : ProductSerialNoDetails[] = [];
    IsHide:boolean;
    constructor(data: any) {
        this.ProdutSerialNo = data.ProdutSerialNo;
        this.ProductCode = data.ProductCode;
        this.ProductName = data.ProductName;
        this.ProductDescription = data.ProductDescription;
        this.ProductSerialNoDetails = data.ProductSerialNoDetails;
       
        if(this.ProductSerialNoDetails && this.ProductSerialNoDetails.length){
            const proarry = [];
            this.ProductSerialNoDetails.forEach(pro => proarry.push(new ProductSerialNoDetails(pro)));
            this.ProductSerialNoDetails = proarry;
        }else{
          this.ProductSerialNoDetails =[];
        }
    }
}
export class ProductSerialNoDetails {
    TransactionId : number;
    Type : string;
    TransactionDate : string;
    TransactionValue : number;
    SupplierId : string;
    constructor(data: any) {
        this.TransactionId = data.TransactionId;
        this.Type = data.Type;
        this.TransactionDate = data.TransactionDate;
        this.TransactionValue = data.TransactionValue;
        this.SupplierId = data.SupplierId;
    }
}

export class InventorySearchProductDetailsFirstAPI {
        
    ProductImageUrl: string;
    BatchLotNo: string;
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    Sale_Price: number;
    ManufactureDate:Date;
    ExpiryDate:Date;
    HSNCode:number;
    Sale_BasePrice:number;
    BrandName: string;
    TotalReceiveqty:number;
    BatchId: string;
    ProductId: number;
    isBatchWise: boolean;
    MRP: number;

    constructor(data: any) {
        this.MRP = data.MRP;
        this.isBatchWise = data.IsBatchwise;
        this.ProductId = data.ProductId;
        this.BatchId = data.BatchId;
        this.BatchLotNo = data.BatchLotNo;
        this.ProductCode = data.ProductCode;
        this.ProductName = data.ProductName;
        this.ProductDesc = data.ProductDesc;
        this.ManufactureDate = data.Manufacturedate;
        this.ExpiryDate = data.Expdate;
        this.HSNCode = data.HSNCode;
        this.Sale_Price = data.Sale_Price;
        this.Sale_BasePrice = data.Sale_BasePrice;
        this.BrandName = data.ManufecturName ;
        this.TotalReceiveqty =data.TotalReceiveqty;
        if (data.ProductImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ProductImagePath;
        else
            this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;
        
    }

}
export class InventorySearchProductDetails {
    BatchKey: number;
    BatchLotNo: string;
    BatchBarcode: string;
    ProductId: number;
    ProductCode: string;
    ProductName: string;
    ProductDesc: string;
    LatestPrice: number;
    TotalQuantity: number;
    CGSTPercentage: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    SGSTPercentage: number;
    BatchId: string;
    Sale_Price: number;
    ProductImagePath: string;
    ProductImageUrl: string;
    Discount: number;
    IsPackaged:number;
    NoOfUnitPerPacket:number;
    PackedSalePrice: number;
   totalPackedQty:number;
   totalLooseQty:number;
   ManufactureDate:Date;
   ExpiryDate:Date;
   BillNo:string;
   HSNCode:number;
   MRP:number;
   Cess:number;
   GstTypeId:number;
   NonGst_Tax:number;
   ExpiryAlertDate: number;
   Sale_BasePrice:number;
   totalTax:number;
   BrandName: string;
    ModelNo : string;
    ProductColour : string;
    productSize : string;
    MetricUnitShortName:string;
   SerialNoDetails: SerialNumberDetails[] = [];
   SerialNoDetailsBilling: ProductSerialNo[] = [];
//    jewellery 
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName: string;
    ProductClassId: number;
    ProductClassName: string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    lstSubCategoryData:JewelleryCatagory[]
    lstClassData:JewelleryCatagory[]
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    //jewellery end
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    TotalReceiveqty:number;
    Total_Loose_Quantity:number;
    Total_Packed_Quantity:number;
    constructor(data: any) {
        this.ProductCategory = 77;
        this.ProductStoneCategory = 78;
        // this.ProductSubCategory = 1083;
        // this.ProductSubCategoryName = 'Gold';
        // this.ProductClassId = 46;
        // this.ProductClassName = '22 Carat';
        // this.lstSubCategoryData = [];
        // this.lstClassData = [];
        this.StoneRate = 0;
        this.Stone_Weight = 0;
        this.Net_weight = 0;
        this.Making_charges = 0;
        this.Gross_weight = 0;
        this.Additionalcharge = 0;
        this.Length_ft = 0;
        this.Length_inch = 0;
        this.Width_ft = 0;
        this.Width_inch = 0;
        this.Unit_Sqft = 0;
        this.Total_Sqft = 0;
        // this.JwelleryRatePerGram = data.Sale_BasePrice;
        this.BillNo = data.BillNo;
        this.BatchKey = data.BatchKey;
        this.BatchLotNo = data.BatchLotNo;
        this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
        this.BatchId = (data.BatchId == 'NULL' || data.BatchId == 'Null') ? '' :data.BatchId ;
        this.ProductId = data.ProductId;
        this.ProductCode = data.ProductCode;
        this.ProductName = data.ProductName;
        this.ProductDesc = data.ProductDesc;
        this.LatestPrice = data.LatestPrice;
        this.TotalQuantity = data.TotalReceiveqty;
        this.CGSTPercentage = data.CGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
       // this.GSTPercentage = data.GSTPercentage;
       this.GSTPercentage =((this.IGSTPercentage)?this.IGSTPercentage:(this.CGSTPercentage + this.SGSTPercentage));
        this.Sale_Price = data.Sale_Price;
        this.Discount = data.Discount;
        this.IsPackaged = data.IsPackaged;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket || 1;
        this.ProductImagePath = data.ProductImagePath;
        this.PackedSalePrice = this.Sale_Price * this.NoOfUnitPerPacket;
        this.ManufactureDate = data.Manufacturedate;
        this.ExpiryDate = data.Expdate;
        this.HSNCode = data.HSNCode;
        this.MRP = data.MRP;
        this.Cess = data.Cess;
        this.NonGst_Tax = data.NonGst_Tax;
        this.GstTypeId = data.GstTypeId;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.Sale_BasePrice = data.Sale_BasePrice;
        this.totalPackedQty = data.Total_Packed_Quantity;
        this.totalLooseQty= data.Total_Loose_Quantity;
        this.TotalReceiveqty =data.TotalReceiveqty;
        this.Total_Loose_Quantity =data.Total_Loose_Quantity;
        this.Total_Packed_Quantity =data.Total_Packed_Quantity;
        this.BrandName = data.ManufecturName ;
        this.ModelNo = data.ModelNo;
        this.ProductColour = data.ProductColour;
        this.productSize = data.ProductSize;
        this.PackedSalePrice = FunctionUtils.roundDecimal(this.PackedSalePrice,2);
        this.SerialNoDetails = data.ProductSerialNo;
        this.SerialNoDetailsBilling = data.ProductSerialNo;
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
        if(this.SerialNoDetails && this.SerialNoDetails.length){
            const proarry = [];
            this.SerialNoDetails.forEach(pro => proarry.push(new ProductSerialNo(pro)));
            this.SerialNoDetails = proarry;
        }else{
          this.SerialNoDetails =[];
        }

        if(this.SerialNoDetailsBilling && this.SerialNoDetailsBilling.length){
            const proarry = [];
            this.SerialNoDetailsBilling.forEach(pro => proarry.push(new ProductSerialNo(pro)));
            this.SerialNoDetailsBilling = proarry;
        }else{
          this.SerialNoDetailsBilling =[];
        }
       

        if (data.ProductImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ProductImagePath;
        else
            this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;
    }

}

export class BillingItem {
    ProductId: string;
    ProductName: string;
    ProductDesc: string;
    ProductQty: number;
    ProductCode: string;
    Rate: number;
    TotalPrice: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    Discount: number;
    TaxPrice: number;
    Subtotal: number;
    TotalQuantity: number;
    IsClick: boolean;
    BatchId: string;
    IsQtyEdit: boolean;
    ProductImagePath: string;
    ProductImageUrl: string;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    Cess:number;
    GstTypeId:number;
    NonGst_Tax:number;
    ExpiryAlertDate: number;

}
export class BillingItemDetails {
    BatchKey: number;
    BatchLotNo: string;
    BatchBarcode: string;
    ProductID: number;
    ProductName: string;
    ProductDesc: string;
    Quantity: number;
    ProductCode: string;
    Rate: number;
    Amount: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    Discount_per: number;
    GST_Amount: number;
    Subtotal: number;
    TotalQuantity: number;
    IsClick: boolean;
    BatchId: string;
    IsQtyEdit: boolean;
    ProductImagePath: string;
    ProductImageUrl: string;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    Discount_Amount:number=0;
    SelectedDiscountAmount:number = 0;
    IsPackaged:number;
    PackedSalePrice:number;
    PackedBaseSalePrice:number;
    PackedQty:number = 0;
    LooseQty:number = 1;
    PackedQtyD:number = 0;
    LooseQtyD:number = 0;
    NoOfUnitPerPacket:number;
    IsPackedQtyEdit:boolean;
    IsLooseQtyEdit:boolean;
    AmountWithDiscount:number;
    HSNCode:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    Tax_Amount:number;
    ExpiryAlertDate: number;
    Cess_Amount:number;
    NonGst_TaxAmount:number;
    IsRateEdit:boolean;
    IsMrpEdit:boolean;
    IsSizeEdit:boolean;
    suggest_price:number;
    BasePrice:number;
    Base_Amount:number;
    Base_Rate:number;
    InclusiveAmount:number;
    totalTax:number;
    IsTaxEdit:boolean;
    Discount_PerQty:number =0;
    reverse_Amount:number;
    MRP:number;
    BrandName: string;
    ModelNo : string;
    ProductColour : string;
    productSize : string;
    ProductSize : string;
    Manufacturedate : string;
    Expdate : string;
    ManufecturName : string;
    MetricUnitShortName:string;
    serialNo:SerialNo[]= [];
    CustomFields: CustomFieldsData[] = [];
    IsFreeQtyClick: boolean;
    FreeProdQty: number;
    IsProductSizeEdit: boolean;
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName: string;
    ProductClassId: number;
    ProductClassName: string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    ProductSubCategoryEdit:boolean;
    ProductClassNameEdit:boolean;
    ProductNet_weightEdit:boolean;
    ProductMaking_chargesEdit:boolean;
    ProductGross_weightEdit:boolean;
    ProductAdditionalchargeEdit:boolean;
    lstSubCategoryData:JewellerySubCatagoryAllDetails[]
    lstClassData:JewelleryClassIdCatagoryAllDetails[]
    lstStoneSubCategoryData:JewellerySubCatagoryAllDetails[]
    lstStoneClassData:JewelleryClassIdCatagoryAllDetails[]
    IsStoneEdit:boolean;
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    StoneRateEdit: boolean;
    Stone_WeightEdit: boolean;
    MakingChargesType:Common[];
    MakingChargesId:number;
    IsMakingChargesFlat:boolean;
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    Length_ftEdit:boolean;
    Length_inchEdit:boolean;
    Width_ftEdit:boolean;
    Width_inchEdit:boolean;
    Unit_SqftEdit:boolean;
    IsTaxable:boolean;
    TotalReceiveqty:number;
    Total_Loose_Quantity:number;
    Total_Packed_Quantity:number;
    // Taxable_Amount?: number;
    itemDiscounts?: {percent: number;amount: number;}[];
     DiscountBreakdown?: { percent: number, amount: number }[];
    constructor(data) {
        this.PackedQty = data.PackedQty || 0;
        this.LooseQty = data.LooseQty || 1;
        this.PackedQtyD = data.PackedQty;
        this.LooseQtyD = data.LooseQty;
        this.BatchKey = data.BatchKey;
        this.BatchLotNo = data.BatchLotNo ? data.BatchLotNo : '';
        this.ProductCategory = data.ProductCategory;
        this.ProductSubCategory = data.ProductSubCategory;
        this.ProductSubCategoryName = data.ProductSubCategoryName;
        this.ProductClassId = data.ProductClassId;
        this.ProductClassName = data.ProductClassName;
        this.Net_weight = data.Net_weight;
        this.Making_charges = data.Making_charges;
        this.Gross_weight = data.Gross_weight;
        this.Additionalcharge = data.Additionalcharge;
        this.ProductSubCategoryEdit = false;
        this.ProductClassNameEdit = false;
        this.ProductNet_weightEdit = false;
        this.ProductMaking_chargesEdit = false;
        this.ProductGross_weightEdit = false;
        this.ProductAdditionalchargeEdit = false;
        this.IsStoneEdit = false;
        this.StoneRateEdit = false;
        this.Stone_WeightEdit = false;
        this.IsMakingChargesFlat = false;
        this.MakingChargesId= data.ProductStoneCategory;
        this.IsTaxable= data.IsTaxable;
        this.ProductStoneCategory = data.ProductStoneCategory;
        this.ProductStoneSubCategory = data.ProductStoneSubCategory;
        this.ProductStoneClassId = data.ProductStoneClassId;
        this.Stone_Weight = data.Stone_Weight;
        this.StoneRate = data.StoneRate;
        // this.JwelleryRatePerGram = data.JwelleryRatePerGram;
        this.Length_ftEdit = false;
        this.Length_inchEdit = false;
        this.Width_ftEdit = false;
        this.Width_inchEdit = false;
        this.Unit_SqftEdit = false;
        this.Length_ft = data.Length_ft;
        this.Length_inch = data.Length_inch;
        this.Width_ft = data.Width_ft;
        this.Width_inch = data.Width_inch;
        this.Unit_Sqft = data.Unit_Sqft;
        this.Total_Sqft = data.Total_Sqft;
        this.ProductID = data.ProductId ? data.ProductId : data.ProductID;
        this.ProductName = data.ProductName;
        this.ProductDesc = data.ProductDesc;
        this.CGSTPercentage = data.CGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.Discount_per = data.Discount ? data.Discount : data.Discount_Per;
        this.Discount_Amount = data.Discount_Amount ? data.Discount_Amount : 0;
        this.Rate = data.Sale_Price != undefined ? data.Sale_Price : data.Rate;
        this.MRP = data.MRP;
        this.BrandName = data.BrandName ;
        this.ModelNo = data.ModelNo;
        this.ManufecturName = data.ManufecturName;
        this.ProductColour = data.ProductColour;
        this.productSize = data.productSize;
        this.ProductSize = data.ProductSize;
        this.Discount_PerQty = data.Discount_PerQty ? data.Discount_PerQty : 0;
        this.Manufacturedate = data.ManufactureDate;
        this.Expdate = data.ExpiryDate ;
        this.IsMrpEdit = false;
        this.IsSizeEdit = false;
        this.TotalQuantity = data.TotalQuantity;
        this.ProductCode = data.ProductCode;
        this.ProductCode = data.ProductCode;
        this.IsQtyEdit = false;
        this.IsPackedQtyEdit = false;
        this.IsLooseQtyEdit = false;
        this.IsRateEdit = false;
        this.BatchId = (data.BatchId == 'NULL' || data.BatchId == 'Null') ? '' :data.BatchId ;
        this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
        this.IsClick = true;
        this.ProductImagePath = data.ProductImagePath;
        this.ProductImageUrl = data.ProductImageUrl;
        this.IsPackaged = data.IsPackaged;
        this.PackedSalePrice = data.PackedSalePrice;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket;
        this.HSNCode = data.HSNCode;
        this.Cess = data.Cess;
        this.NonGst_Tax = data.NonGst_Tax;
        this.GstTypeId = data.GstTypeId;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.suggest_price = this.Rate;
        this.Base_Rate = data.Sale_BasePrice != undefined ? data.Sale_BasePrice : data.Base_Rate ;
        this.InclusiveAmount = data.Amount ? data.Amount : data.InclusiveAmount;
        this.Quantity = data.Quantity ? data.Quantity : 1;
        this.TotalReceiveqty =data.TotalReceiveqty;
        this.Total_Loose_Quantity =data.Total_Loose_Quantity;
        this.Total_Packed_Quantity =data.Total_Packed_Quantity;
        this.IsFreeQtyClick = false;
        this.FreeProdQty = data.FreeProdQty;
        this.IsProductSizeEdit = false;
        this.totalTax =  data.totalTax;
        this.reverse_Amount = data.reverse_Amount;
        this.PackedBaseSalePrice = this.Base_Rate * this.NoOfUnitPerPacket;
        this.PackedBaseSalePrice = FunctionUtils.roundDecimal(this.PackedBaseSalePrice,2);
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
        this.serialNo = data.SerialnoId ? data.SerialnoId : data.SerialNo;
        if(this.serialNo && this.serialNo.length){
            const proarry = [];
            this.serialNo.forEach(pro => proarry.push(new ProductSerialNo(pro)));
            this.serialNo = proarry;
        }else{
          this.serialNo =[];
        }
        if(this.lstSubCategoryData && this.lstSubCategoryData.length){
            const proarry = [];
            this.lstSubCategoryData.forEach(pro => proarry.push(new JewellerySubCatagoryAllDetails(pro)));
            this.lstSubCategoryData = proarry;
        }else{
          this.lstSubCategoryData =[];
        }
        if(this.MakingChargesType && this.MakingChargesType.length){
            const proarry = [];
            this.MakingChargesType.forEach(pro => proarry.push(new JewellerySubCatagoryAllDetails(pro)));
            this.MakingChargesType = proarry;
        }else{
          this.MakingChargesType =[];
        }
        console.log('hberuifbejbnfihhfufh YTKKJ,----------',this.lstSubCategoryData)
        this.lstClassData =[];
        this.lstStoneSubCategoryData =[];
        this.lstStoneClassData =[];
        this.CustomFields = data.CustomFields;
        if(this.CustomFields && this.CustomFields.length){
            const proarry = [];
            this.CustomFields.forEach(pro => proarry.push(new CustomFieldsData(pro)));
            this.CustomFields = proarry;
        }else{
          this.CustomFields =[];
        }

    }

}
export class BillingItemDetailsMdl {
    BatchKey: number;
    BatchLotNo: string;
    BatchBarcode: string;
    ProductID: number;
    ProductName: string;
    ProductDesc: string;
    Quantity: number;
    ProductCode: string;
    Rate: number;
    Amount: number;
    GSTPercentage: number;
    IGSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    Discount_per: number;
    GST_Amount: number;
    Subtotal: number;
    TotalQuantity: number;
    IsClick: boolean;
    BatchId: string;
    IsQtyEdit: boolean;
    ProductImagePath: string;
    ProductImageUrl: string;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    Discount_Amount:number;
    SelectedDiscountAmount:number = 0;
    IsPackaged:number;
    PackedSalePrice:number;
    PackedBaseSalePrice:number;
    PackedQty:number ;
    LooseQty:number ;
    NoOfUnitPerPacket:number;
    IsPackedQtyEdit:boolean;
    IsLooseQtyEdit:boolean;
    AmountWithDiscount:number;
    HSNCode:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    Tax_Amount:number;
    ExpiryAlertDate: number;
    Cess_Amount:number;
    NonGst_TaxAmount:number;
    IsRateEdit:boolean;
    IsMrpEdit:boolean;
    IsSizeEdit:boolean;
    suggest_price:number;
    BasePrice:number;
    Base_Amount:number;
    Base_Rate:number;
    InclusiveAmount:number;
    totalTax:number;
    IsTaxEdit:boolean;
    Discount_PerQty=0;
    reverse_Amount:number;
    MRP:number;
    BrandName: string;
    ModelNo : string;
    ProductColour : string;
    productSize : string;
    ProductSize : string;
    Manufacturedate : string;
    Expdate : string;
    ManufecturName : string;
    MetricUnitShortName:string;
    serialNo:SerialNo[]= [];
    CustomFields: CustomFieldsData[] = [];
    IsFreeQtyClick: boolean;
    FreeProdQty: number;
    IsProductSizeEdit: boolean;
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName: string;
    ProductClassId: number;
    ProductClassName: string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    ProductSubCategoryEdit:boolean;
    ProductClassNameEdit:boolean;
    ProductNet_weightEdit:boolean;
    ProductMaking_chargesEdit:boolean;
    ProductGross_weightEdit:boolean;
    ProductAdditionalchargeEdit:boolean;
    lstSubCategoryData:JewellerySubCatagoryAllDetails[]
    lstClassData:JewelleryClassIdCatagoryAllDetails[]
    lstStoneSubCategoryData:JewellerySubCatagoryAllDetails[]
    lstStoneClassData:JewelleryClassIdCatagoryAllDetails[]
    IsStoneEdit:boolean;
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    StoneRateEdit: boolean;
    Stone_WeightEdit: boolean;
    MakingChargesType:Common[];
    MakingChargesId:number;
    IsMakingChargesFlat:boolean;
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    Length_ftEdit:boolean;
    Length_inchEdit:boolean;
    Width_ftEdit:boolean;
    Width_inchEdit:boolean;
    Unit_SqftEdit:boolean;
    TotalReceiveqty:number;
    Total_Loose_Quantity:number;
    Total_Packed_Quantity:number;
    IsTaxable:boolean;
    PackedQtyD:number = 0;
    LooseQtyD:number = 0;
}
export class BillingSearchProduct {
    title: string;
    items: Inventory[];
}

export class Billing {
    TransactionId: string ;
    BillingUserType:number;
    RetailerUserId: string ;
    CustmerId:number = 0;
    CustomerAddress:Address;
    RetailerName:string;
    RetailerAddress:Address;
    RetailerEmailId:string;
    RetailerMobileNo:string;
    RetailerImage:string;
    OrgName:string;
    OrgAddress:Address;
    ShipAddress:Address;
    OrgEmail:string;
    OrgPhone:string;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    DistributerName:string;
    DistributorUserId: string;
    Orgid: number;
    TransactionDate: string;
    TotalAmount: number;
    Promocode: string ;
    Total_CGST:number;
    Total_IGST:number;
    Total_SGST:number;
    Total_GST:number;
    Total_Discount:number;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    productDetails: BillingProductDetails[];
    Sub_Total:number;
    IsTaxable= true;
    IsGstType=true;
    ServiceTypeDetails:BillingServicesTypeDetails[]=[];
    IsInclusive:boolean;
    placeofsupplyId:number;
    Total_NonGST_Tax:number;
    Total_Cess:number;
    RoundUp:number;
    Eway:EwayDetails;
    DiscountOnTotal:number;
    ExchageproductDetails:ExchangeProduct[]=[];
    TotalExchangeAmount: number;
    OrderNo: string;
    OrderDate: string = null;
    TDS:number;
    TCS:number;
    ReverseTax:number;
    discountOnEachInPercent:number;
    dicountOnEachIsChecked : boolean;
    flagRoundOff : boolean;
    totalDiscountChecked : boolean;
    totalDiscountInPercent : number;
    totalDiscountInAmount : number;
    tdsIsChecked : boolean;
    tdsInPercent : number;
    tdsInAmount : number;
    tcsIsChecked  : boolean;
    flagCheckbox : boolean;
    IsInterState : boolean;
    IsNonGst : boolean;
    TotalWithoutRoundOff : number;
    tcsInPercent : number;
    tcsInAmount : number;
    discountOnEachInAmount : number;
    draftNo : string ;
    draftDate : Date;
    itemNumber : number;
    lastIndexOfDraft : string;
    MultiDiscountOnBill?: {Discount: number;Amount: number;}[];
    DiscountBreakdown?: {percent: number;amount: number;}[];

}
export class BillingEditModel {
    // TransactionId: string = '';
    BillingUserType:number;
    RetailerUserId: string = '';
    CustmerId:number = 0;
    CustomerAddress:Address;
    RetailerName:string;
    RetailerAddress:Address;
    RetailerEmailId:string;
    RetailerMobileNo:string;
    RetailerImage:string;
    OrgName:string;
    OrgAddress:Address;
    ShipAddress:Address;
    OrgEmail:string;
    OrgPhone:string;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    DistributerName:string;
    DistributorUserId: string;
    Orgid: number;
    TransactionDate: number;
    TotalAmount: number;
    ReverseTax: number;
    Promocode: string = '';
    Total_CGST:number;
    Total_IGST:number;
    Total_SGST:number;
    Total_GST:number;
    Total_Discount:number;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    productDetails: BillingItemDetails[];
    Sub_Total:number;
    IsTaxable= true;
    IsGstType=true;
    ServiceTypeDetails:BillingServicesTypeDetails[]=[];
    IsInclusive:boolean;
    placeofsupplyId:number;
    Total_NonGST_Tax:number;
    Total_Cess:number;
    RoundUp:number;
    Eway:EwayDetails;
    DiscountOnTotal:number;
    ExchageproductDetails:ExchangeProduct[]=[];
    TotalExchangeAmount: number;
    flagRoundOff : boolean;
    OrderNo: string;
    OrderDate: string = null;
    TDS:number;
    TCS:number;
    discountOnEachInPercent:number;
    dicountOnEachIsChecked : boolean;
    totalDiscountChecked : boolean;
    totalDiscountInPercent : number;
    totalDiscountInAmount : number;
    tdsIsChecked : boolean;
    tdsInPercent : number;
    tdsInAmount : number;
    tcsIsChecked  : boolean;
    IsNonGst  : boolean;
    IsInterState  : boolean;
    flagCheckbox  : boolean;
    TotalWithoutRoundOff : number;
    tcsInPercent : number;
    tcsInAmount : number;
    discountOnEachInAmount : number;

    constructor(data){
        // this.TransactionId = data.TransactionId || '';
        this.BillingUserType = data.BillingUserType;
        this.RetailerUserId = data.RetailerUserId;
        this.CustmerId = data.CustmerId;
        this.CustomerAddress = data.CustomerAddress;
        this.RetailerName = data.RetailerName;
        this.RetailerAddress = data.RetailerAddress;
        this.RetailerEmailId = data.RetailerEmailId;
        this.RetailerMobileNo = data.RetailerMobileNo;
        this.RetailerImage = data.RetailerImage;
        this.OrgName = data.OrgName;
        this.OrgAddress = data.OrgAddress;
        this.ShipAddress = data.ShipAddress;
        this.OrgEmail = data.OrgEmail;
        this.OrgPhone = data.OrgPhone;
        this.CreatedBy = data.CreatedBy;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.DistributerName = data.DistributerName;
        this.DistributorUserId = data.DistributorUserId;
        this.Orgid = data.Orgid;
        this.TransactionDate = data.TransactionDate;
        this.TotalAmount = data.TotalAmount;
        this.ReverseTax = data.ReverseTax;
        this.flagRoundOff = data.flagRoundOff;
        this.Promocode = data.Promocode;
        this.Total_CGST = data.Total_CGST;
        this.Total_IGST = data.Total_IGST;
        this.Total_SGST = data.Total_SGST;
        this.Total_GST = data.Total_GST;
        this.TotalWithoutRoundOff = data.TotalWithoutRoundOff;
        this.flagCheckbox = data.flagCheckbox;
        this.IsNonGst = data.IsNonGst;
        this.IsInterState = data.IsInterState;
        this.Total_Discount = data.Total_Discount;
        this.Total_Packed_Quantity = data.Total_Packed_Quantity;
        this.Total_Loose_Quantity = data.Total_Loose_Quantity;
        this.productDetails = data.productDetails;
        if(data.productDetails){
            const productDetails = [];
            data.productDetails.forEach(item => {
                productDetails.push(new BillingItemDetails(item))
            });
            this.productDetails = productDetails;
           }
        else{
            this.productDetails =[];
        }
        this.Sub_Total = data.Sub_Total;
        this.IsTaxable = data.IsTaxable;
        this.IsGstType = data.IsGstType;
        this.ServiceTypeDetails = data.ServiceTypeDetails;
        this.IsInclusive = data.IsInclusive;
        this.placeofsupplyId = data.placeofsupplyId;
        this.Total_NonGST_Tax = data.Total_NonGST_Tax;
        this.Total_Cess = data.Total_Cess;
        this.RoundUp = data.RoundUp;
        this.Eway = data.Eway;
        this.DiscountOnTotal = data.DiscountOnTotal;
        this.ExchageproductDetails = data.ExchageproductDetails;
        this.TotalExchangeAmount = data.TotalExchangeAmount;
        this.OrderNo = data.OrderNo;
        this.OrderDate = data.OrderDate;
        this.TDS = data.TDS;
        this.TCS = data.TCS;
        this.discountOnEachInPercent = data.discountOnEachInPercent;
        this.dicountOnEachIsChecked = data.dicountOnEachIsChecked;
        this.totalDiscountChecked = data.totalDiscountChecked;
        this.totalDiscountInPercent = data.totalDiscountInPercent;
        this.totalDiscountInAmount = data.totalDiscountInAmount;
        this.tdsIsChecked = data.tdsIsChecked;
        this.tdsInPercent = data.tdsInPercent;
        this.tdsInAmount = data.tdsInAmount;
        this.tcsIsChecked = data.tcsIsChecked;
        this.tcsInPercent = data.tcsInPercent;
        this.tcsInAmount = data.tcsInAmount;
        this.discountOnEachInAmount = data.discountOnEachInAmount;   

    }
   
}

export class BillingServicesTypeDetails{
    Id:number;
    Cost:number;
    Note:string;
    Service_Name:string;
    CGSTAmount:number;
    SGSTAmount:number;
    IGSTAmount:number;
    GSTAmount:number;
    GSTPercentage:number;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    ServiceBasePrice:number;
    HSNCode:number;
    Quantity:number;
    ServiceCost:number;
    constructor(data){
        this.ServiceCost = data.ServiceCost;
        this.Id = data.Id;
        this.Note = data.Note;
        this.Cost = data.Cost;
        this.Service_Name = data.Service_Name,
        this.CGSTAmount = data.CGSTAmount,
        this.SGSTAmount = data.SGSTAmount;
        this.IGSTAmount = data.IGSTAmount;
        this.GSTAmount = data.GSTAmount;
        this.GSTPercentage = data.GSTPercentage;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.ServiceBasePrice = data.ServiceBasePrice;
        this.HSNCode = data.HSNCode;
        this.Quantity = data.Quantity;
    }
}



export class ReturnBillingProductDetails {
    BillNo: string;
    BatchId: string;
    ProductID: number;
    ProductName: string;
    ProductDescription:string;
    ProductImagePath: string;
    ProductImageUrl:string;
    IsPackaged:number;
    Quantity: number;
    Rate: number;
    Amount: number;
    AmountWithDiscount: number;
    GSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    Discount_Per: number;
    Unit_Discount_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    GST_Amount:number;
    Base_Amount:number;
    Discount_Amount:number;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    Packed_Rate:number;
    IsLongPressed = false;
    IsSelected = false;
    HSNCode:number;
    Unit_Rate:number;
    IsPackedQtyEdit = false;
    IsLooseQtyEdit = false;
    IsReturnQtyEdit = false;
    returnQty:number;
    returnPackedQty:number;
    returnLooseQty:number;
    IsQtyEdit = false;
    Subtotal:number;
    DiscountPer = 0;
    ExpiryAlertDate:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    TotalReturnQty:number;
    ReturnedQty:number;
    AvailableReturnQty:number;
    CessAmount:number;
    NonGst_TaxAmount:number;
    InclusiveAmount: number;
    Base_Rate:number;
    TotalDiscount: number;
    MetricUnitShortName:string;


    constructor(data) {
       // this.BillNo = data.BillNo;
       // this.BatchId = data.BatchId;
        this.ProductID = data.ProductID;
        this.ProductName = data.ProductName;
        this.ProductDescription = data.ProductDescription;
        this.ProductImagePath = data.ProductImagePath;
        this.IsPackaged = data.IsPackaged;
        this.Quantity = data.Quantity;
        this.Rate = data.Rate;
        this.Unit_Rate = data.Unit_Rate;
       this.Amount = data.Amount;
        this.GSTPercentage = data.GSTPercentage;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.Discount_Per = data.Discount;
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
        this.Unit_Discount_Amount = (data.Discount_Amount && this.Quantity)?(data.Discount_Amount/this.Quantity):0;
        this.Discount_Amount = this.Unit_Discount_Amount ;
        this.TotalDiscount = data.Discount_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.GST_Amount = data.GST_Amount;
        this.Base_Amount = data.Subtotal;
        this.Total_Packed_Quantity = data.Total_Packed_Quantity;
        this.Total_Loose_Quantity = data.Total_Loose_Quantity;
        this.HSNCode = data.HSNCode;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.Cess = data.Cess;
        this.GstTypeId = data.GstTypeId;
        this.NonGst_Tax = data.NonGst_Tax;
        this.TotalReturnQty = data.TotalReturnQty;
        this.ReturnedQty = data.ReturnedQty;
        this.AvailableReturnQty = data.AvailableReturnQty;
        this.Base_Rate = data.Base_Rate;
        // this.Packed_Rate = ((this.Rate * (this.Quantity - this.Total_Loose_Quantity)) / this.Total_Packed_Quantity)
        if (data.ProductImagePath)
        this.ProductImageUrl = BaseServiceAPI.BaseImageApi + this.ProductImagePath;
    else
        this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;

        this.returnQty = 1;
        this.returnLooseQty = 1;
        this.returnPackedQty = 0;


    }
}

export class SerialnoId{
    serialNo:string;
    constructor(data){
      this.serialNo=data.ProdutSerialNo; 
    }
  }
export class ProdutSerialNo{
    ProdutSerialNo:string;
    constructor(data){
      this.ProdutSerialNo=data.ProdutSerialNo; 
    }
  }

export class BillingProductDetails {
    BillNo: string;
    BatchKey: number;
    BatchnoLotNo: string;
    BatchBarcode: string;
    BatchId: string;
    ProductID: number;
    ProductName: string;
    ProductDescription:string;
    ProductImagePath: string;
    ProductImageUrl:string;
    IsPackaged:number;
    Quantity: number;
    Rate: number;
    Amount: number;
    AmountWithDiscount: number;
    GSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    Discount_Per: number;
    Discount_PerQty: number;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    GST_Amount:number;
    Base_Amount:number;
    Taxable_Amount:number;
    Discount_Amount:number;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    Cess_Amount:number;
    Tax_Amount:number;
    Packed_Rate:number;
    IsLongPressed:boolean;
    IsSelected:boolean;
    HSNCode:number;
    Unit_Rate:number;
    MRP:number;
    ExpiryAlertDate:number;
    Cess:number;
    NonGst_Tax:number;
    GstTypeId:number;
    TotalReturnQty:number;
    ReturnedQty:number;
    suggest_price:number;
    AvailableReturnQty:number;
    Base_Rate:number;
    reverse_Amount:number;
    ProductUnit:string;
    SerialNo:SerialNo[] ;
    serialNoDetails: SerialnoId[] ;
    SerialnoId: ProdutSerialNo[] ;
    // customFieldDetails: CustomFields[] ;
    CustomFields: CustomFieldsData[] ;
    CustomFieldDetails: CustomFieldsData[] ;
    ReturnTransactionId: number;
    Reason:string;
    ProductSize:string;
    ProductColour:string;
    ModelNo:string;
    BrandName : string;
    Expdate: string;
    Manufacturedate : string;
    productSize : string;
    MetricUnitShortName:string;
    FreeProdQty: number;
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName:string;
    ProductClassId: number;
    ProductClassName:string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    ProductStoneCategoryName:string;
    ProductStoneSubCategoryName:string;
    ProductStoneClassName:string;
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    PackedSalePrice:number;
    PackedBaseSalePrice:number;
    PackedQty:number = 0;
    LooseQty:number = 1;
    PackedQtyD:number = 0;
    LooseQtyD:number = 0;
    NoOfUnitPerPacket:number;
    IsPackedQtyEdit:boolean;
    IsLooseQtyEdit:boolean;
    IsTaxable:boolean;
    IsTransactionSearch:boolean;
    AvailableQty:number = 0;
    itemDiscounts: { percent: number; amount: number }[] = [];
    MultiDiscountOnSale	?: { Discount: number;Amount: number; ProductId: number;}[];
    DiscountBreakdown?: { percent: number, amount: number }[] = [];
    
    constructor(data) {
        this.IsTransactionSearch = data.IsTransactionSearch || false;
        this.AvailableQty = data.AvailableQty;
        this.BatchKey = data.BatchKey;
        this.BatchnoLotNo = data.BatchnoLotNo;
        this.ProductCategory = data.ProductCategory;
        this.ProductSubCategory = data.ProductSubCategory;
        this.ProductSubCategoryName = data.ProductSubCategoryName;
        this.ProductClassId = data.ProductClassId;
        this.ProductClassName = data.ProductClassName;
        this.JwelleryRatePerGram = data.JwelleryRatePerGram;
        this.Net_weight = data.Net_weight;
        this.Making_charges = data.Making_charges;
        this.Gross_weight = data.Gross_weight;
        this.Additionalcharge = data.Additionalcharge;
        this.ProductStoneCategory = data.ProductStoneCategory;
        this.ProductStoneSubCategory = data.ProductStoneSubCategory;
        this.ProductStoneClassId = data.ProductStoneClassId;
        this.Stone_Weight = data.Stone_Weight;
        this.StoneRate = data.StoneRate;
        this.ProductStoneCategoryName = data.ProductStoneCategoryName;
        this.ProductStoneSubCategoryName = data.ProductStoneSubCategoryName;
        this.ProductStoneClassName = data.ProductStoneClassName;
        this.PackedSalePrice = data.PackedSalePrice;
        this.PackedBaseSalePrice = data.PackedBaseSalePrice;
        this.PackedQty = data.PackedQty;
        this.LooseQty = data.LooseQty;
        this.PackedQtyD = data.PackedQty;
        this.LooseQtyD = data.LooseQty;
        this.NoOfUnitPerPacket = data.NoOfUnitPerPacket;
        this.IsPackedQtyEdit = data.IsPackedQtyEdit;
        this.IsLooseQtyEdit = data.IsLooseQtyEdit;
       // this.BillNo = data.BillNo;
       this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
       this.BatchId = (data.BatchId == 'NULL' || data.BatchId == 'Null') ? '' :data.BatchId ;
       this.Length_ft = data.Length_ft;
        this.Length_inch = data.Length_inch;
        this.Width_ft = data.Width_ft;
        this.Width_inch = data.Width_inch;
        this.Unit_Sqft = data.Unit_Sqft;
        this.Total_Sqft = data.Total_Sqft;
       this.BrandName = data.BrandName;
       this.Expdate = (data.Expdate == '0001-01-01T00:00:00') ? '' : data.Expdate ;
       this.Manufacturedate = (data.Manufacturedate == '0001-01-01T00:00:00') ? '' : data.Manufacturedate;
       this.ProductID = data.ProductID;
        this.ProductName = data.ProductName;
        this.ProductDescription = data.ProductDescription;
        this.ProductImagePath = data.ProductImagePath;
        this.IsPackaged = data.IsPackaged;
        this.Quantity = data.Quantity;
        this.Rate = data.Rate;
        this.Unit_Rate = data.Unit_Rate;
       // this.Amount = data.AmountWithDiscount;
       // this.AmountWithDiscount = data.Amount;
       this.Amount = data.Amount;
        this.GSTPercentage = data.GSTPercentage;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.Discount_Per = data.Discount_per;
        this.Discount_PerQty = data.Discount_PerQty;
        this.Discount_Amount = data.Discount_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.GST_Amount = data.GST_Amount;
        this.Base_Amount = data.Base_Amount || 0;
        this.Cess_Amount = data.Cess_Amount;
        this.Tax_Amount = data.Tax_Amount;
        this.Discount_Amount = data.Discount_Amount || 0;
        this.Total_Packed_Quantity = data.Total_Packed_Quantity;
        this.Total_Loose_Quantity = data.Total_Loose_Quantity;
        this.MRP = data.MRP;
        this.FreeProdQty= data.FreeProdQty || 0;
        this.HSNCode = data.HSNCode;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.Cess = data.Cess;
        this.GstTypeId = data.GstTypeId;
        // this.ProductSize = data.ProductSize;
        this.productSize = data.productSize;
        this.NonGst_Tax = data.NonGst_Tax;
        this.suggest_price = data.suggest_price;
        this.Base_Rate = data.Base_Rate;
        this.reverse_Amount = data.reverse_Amount;
        this.ProductUnit = data.ProductUnit;
        this.SerialNo = data.serialNo ;
        this.ReturnTransactionId=data.ReturnTransactionId;
        this.Reason=data.Reason;
        this.ProductSize = data.ProductSize;
        this.ProductColour = data.ProductColour;
        this.ModelNo = data.ModelNo;
        // this.customFieldDetails = data.CustomFields;
        this.CustomFields = data.CustomFields;
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
        // this.Packed_Rate = ((this.Rate * (this.Quantity - this.Total_Loose_Quantity)) / this.Total_Packed_Quantity)
        this.serialNoDetails= data.SerialnoId ; 
        this.itemDiscounts = Array.isArray(data.itemDiscounts) ? data.itemDiscounts : [];
        this.MultiDiscountOnSale = Array.isArray(data.MultiDiscountOnSale)
        ? data.MultiDiscountOnSale.map((d: any) => {
            return {    ProductId: d.ProductId,Discount: d.Discount,Amount: d.Amount};  }): [];

        if(this.serialNoDetails && this.serialNoDetails.length){
          const proarry = [];
          this.serialNoDetails.forEach(pro => proarry.push(new SerialnoId(pro)));
          this.serialNoDetails = proarry;
      }else{
        this.serialNoDetails =[];
      }
        this.SerialnoId= data.SerialnoId ; 
        if(this.SerialnoId && this.SerialnoId.length){
          const proarry = [];
          this.SerialnoId.forEach(pro => proarry.push(new ProdutSerialNo(pro)));
          this.SerialnoId = proarry;
      }else{
        this.SerialnoId =[];
      }

        this.CustomFieldDetails= data.CustomFieldDetails ; 
        if(this.CustomFieldDetails && this.CustomFieldDetails.length){
          const proarry = [];
          this.CustomFieldDetails.forEach(pro => proarry.push(new CustomFieldsData(pro)));
          this.CustomFieldDetails = proarry;
      }else{
        this.CustomFieldDetails =[];
      }
      
       
        if (data.ProductImagePath)
        this.ProductImageUrl = BaseServiceAPI.BaseImageApi + this.ProductImagePath;
    else
        this.ProductImageUrl = DefaultImageUrl.ProductImageUrl;

    this.Taxable_Amount = data.Taxable_Amount;
    }
}

export class BillTransactionDetail {
    Retailer_TotalCredit: number;
    TransactionDate: string;
    TransactionId: string;
    constructor(data) {
        this.Retailer_TotalCredit = data.Retailer_TotalCredit;
        this.TransactionDate = data.TransactionDate;
        this.TransactionId = data.TransactionId;
    }

}


export class AccountTransactionDetailsFirstpage{
    CreatedBy: string;
    Creator_Name:string;
    CustmerId:number;
    DistributerName: string;
    ModifiedBy: string;
    ModifiedOn: Date;
    Modifier_Name:string;
    Offline_Id: number;
    RetailerName: string;
    RetailerUserId: string;
    SignatureImage:string;
    SignatureImageUrl:string;
    Status:string;
    TotalAmount: number;
	Total_Item:number;
    totalRowCount:number;
	TransactionId:string;
    TransactionDate: string;
    CompanyName: string;
    constructor(data) {
        this.CreatedBy=data.CreatedBy;
        this.Creator_Name=data.Creator_Name;
        this.CustmerId=data.CustmerId;
        this.DistributerName=data.DistributerName;
        this.ModifiedBy=data.ModifiedBy;
        this.ModifiedOn=data.ModifiedOn;
        this.Modifier_Name=data.Modifier_Name;
        this.Offline_Id=data.Offline_Id;
        this.RetailerName=data.RetailerName;
        this.RetailerUserId=data.RetailerUserId;
        this.SignatureImage=data.SignatureImage;
        this.SignatureImageUrl=data.SignatureImageUrl;
        this.Status=data.Status;
        this.TotalAmount=data.TotalAmount;
        this.Total_Item=data.Total_Item;
        this.totalRowCount=data.Totalrowcount;
        this.TransactionId=data.TransactionId;
        this.TransactionDate = data.TransactionDate;
        this.CompanyName = data.CompanyName;
    }
}

export class AccountTransactionDetails {
    TransactionId: string;
    RetailerUserId: string;
    RetailerName: string;
    RetailerAddress: Address;
    RetailerEmailId: string;
    RetailerMobileNo: string;
    RetailerImage: string;
    RetailerImageUrl:string;
    PAN_No:string;
    Retailer_GSTNo:string;
    CompanyName:string;
    OpeningBalance:number;
    Org_GSTNo:string
    OrgName: string;
    OrgAddress: Address;
    OrgEmail: string;
    OrgPhone: string;
    OrgReturnPolicy:string;
    orgBankDetails:BankDetails[];
    SignatureImage:string;
    SignatureImageUrl:string;
    CreatedBy: string;
    Creator_Name:string;
    Modifier_Name:string;
    CreatedOn: Date;
    ModifiedBy: string;
    ModifiedOn: Date;
    DistributorUserId: string;
    DistributerName: string;
    Orgid: number;
    TransactionDate: string;
    totalRowCount:number;
    TotalAmount: number;
    Promocode: string;
    productDetails: BillingProductDetails[];
    Total_CGST:number;
    Total_IGST:number;
    TCS:number;
    TDS:number;
    Total_SGST:number;
    Total_GST:number;
    Sub_Total:number;
    TotalTaxableAmt:number;    
    DiscountOnBill:number;    
    Total_Discount:number;
    Total_Item:number;
    paymentDetails:PaymentDetails[];
    ChequeFrontpage:string
    ChequeBackpage:string
    Balance:number;
    Status:string;
    BillingUserType:number;
    CustmerId:number;
    IsTaxable:boolean;
    Total_Cess:number;
    Round_OFF:number;
    Total_NonGST_Tax:number;
    ShipAddress:Address;
    IsInclusive:boolean;
    UpiDetails:UpiDetails[];
    CustomerAddress:Address;
    placeofsupplyId:number;
    PlaceofSupplyName:string;
    ServiceTypeDetails:BillingServicesTypeDetails[];
    EmiDetails:EmiDetails[]=[];
    IsGstType:boolean;
    EwayDetails:EwayDetails;
    OrgShortName:string;
    BalanceMaintain: RetailerBalanceSheetDetails;
    ReverseTax:number;
    DiscountOnTotal:number;
    discountOnEachInPercent:number;
    GetExchageproductDetails:BillingProductDetails[]=[];
    TotalExchangeAmount:number;
    DiscountBreakdown?: { percent: number, amount: number }[] = [];
 //   taxDetails:GroupingDetailsModel[];
    taxDetailsByHsnCode:GroupingDetailsModel[]=[];
    OrderNo:string;
    OrderDate:string;
    dicountOnEachIsChecked:boolean;
    TotalRecivedAmount:number = 0;
    ImageLogoPath:string;
    ImageLogoPathUrl:string;
  //  taxDetailsByGstPercentage:GroupingDetailsModel[];
    constructor(data) {
        this.ImageLogoPath = data.ImageLogoPath;
        this.ImageLogoPathUrl = ((data.ImageLogoPath) ? (BaseServiceAPI.BaseImageApi + data.ImageLogoPath):'');
        this.TransactionId = data.TransactionId;
        this.BillingUserType = data.BillingUserType;
        this.CustmerId = data.CustmerId;
        this.RetailerUserId = data.RetailerUserId;
        this.placeofsupplyId = data.placeofsupplyId;
        this.PlaceofSupplyName = data.PlaceofSupplyName;
        this.RetailerName = data.RetailerName;
        this.RetailerEmailId = data.RetailerEmailId;
        this.RetailerMobileNo = data.RetailerMobileNo;
        this.OrgReturnPolicy = data.OrgReturnPolicy;
        this.RetailerImage = data.RetailerImage;
        if (data.RetailerImage)
        this.RetailerImageUrl = BaseServiceAPI.BaseImageApi + data.RetailerImage;
    else
        this.RetailerImageUrl = DefaultImageUrl.UserImageUrl;
        this.RetailerAddress = new AddressDetails(data.RetailerAddress);
        this.PAN_No = data.PAN_No;
        this.Retailer_GSTNo = data.Retailer_GSTNo;
        this.CompanyName = data.CompanyName;
        this.OpeningBalance = data.OpeningBalance;
        this.Org_GSTNo = data.Org_GSTNo;
        this.OrgName = data.OrgName;
        this.OrgAddress = new AddressDetails(data.OrgAddress);
        this.OrgEmail = data.OrgEmail;
        this.OrgPhone = data.OrgPhone;
        this.orgBankDetails = data.orgBankDetails;
        this.SignatureImage = data.SignatureImage;
        this.SignatureImageUrl = ((data.SignatureImage) ? (BaseServiceAPI.BaseImageApi + data.SignatureImage):'');
        this.CreatedBy = data.CreatedBy;
        this.Creator_Name = data.Creator_Name;
        this.Modifier_Name = data.Modifier_Name;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.TDS = data.TDS;
        this.TCS = data.TCS;
        this.DistributorUserId = data.DistributorUserId;
        this.DistributerName = data.DistributerName;
        this.Orgid = data.Orgid;
        this.TransactionDate = data.TransactionDate;
        this.totalRowCount= data.totalRowCount;
        this.TotalAmount = data.TotalAmount || 0;
        this.TotalAmount = FunctionUtils.roundDecimal(this.TotalAmount,2);
        this.Promocode = data.Promocode;
        this.Total_CGST = data.Total_CGST;
        this.Total_IGST = data.Total_IGST;
        this.Total_SGST = data.Total_SGST;
        this.Total_GST = data.Total_GST;
        this.Sub_Total = data.Sub_Total;
        this.Total_Discount = data.Total_Discount;
        this.Total_Item = data.Total_Item;
        this.productDetails = data.productDetails;
        this.paymentDetails  = data.paymentDetails;
        this.OrderNo = data.OrderNo;
        this.OrderDate = data.OrderDate;
        if(this.paymentDetails.length){
            this.paymentDetails.forEach(element => {
                this.TotalRecivedAmount  += element.Amount;
                if(element.Method_Id == Payment_Method.Cheque){
                    this.ChequeFrontpage = ((element.Cheque_FrontImagePath) ? (BaseServiceAPI.BaseImageApi + element.Cheque_FrontImagePath):'');
                    this.ChequeBackpage = ((element.Cheque_BackImagePath) ? (BaseServiceAPI.BaseImageApi + element.Cheque_BackImagePath):'');
                }
            });
        }
        this.Balance = data.Balance;
        this.Status = data.Status;
        this.IsTaxable = data.IsTaxable;
        this.Total_Cess = data.Total_Cess;
        this.Round_OFF = data.RoundUp;
        this.ShipAddress = new AddressDetails(data.ShipAddress);
        this.Total_NonGST_Tax = data.Total_NonGST_Tax;
        this.IsInclusive = data.IsInclusive;
        this.GetExchageproductDetails=data.GetExchageproductDetails;
        if(this.GetExchageproductDetails && this.GetExchageproductDetails.length){
            const proarry = [];
            this.GetExchageproductDetails.forEach(item => proarry.push(new BillingProductDetails(item)));
            this.GetExchageproductDetails = proarry;
        }else{
          this.GetExchageproductDetails =[];
        }
        this.UpiDetails=data.GetUpiDetails;
        this.DiscountOnTotal = data.DiscountOnTotal  || 0;
        this.discountOnEachInPercent = data.discountOnEachInPercent  || 0;
        this.DiscountBreakdown = data.DiscountBreakdown || [];
        this.TotalExchangeAmount=data.TotalExchangeAmount;
        if(this.UpiDetails && this.UpiDetails.length){
           // this.UpiDetails= this.UpiDetails.filter(data1=>data1.IsActive);
            this.UpiDetails = FunctionUtils.filterUpiDetails(this.UpiDetails);
            const amount = (this.Balance > 0)?this.Balance:0;
            this.UpiDetails.map(data2 =>{
                    data2.upiIdUrl=data2.upiIdUrl+'&am='+amount;//+'&tn=Aginst Bill No.'+this.TransactionId;
                    // console.log('UPI_id:',data1.UPI_id)
            });   
           
         }
        this.ServiceTypeDetails = data.ServiceTypeDetails;
        this.BalanceMaintain = data.BalanceSheet;
        this.EmiDetails = data.GetEmidetails;
        this.IsGstType = data.IsGstType;
        if(data.EwayGet)
        this.EwayDetails = new Eway(data.EwayGet);
        else
        this.EwayDetails = data.EwayGet;
        this.OrgShortName = data.OrgShortName;
        this.ReverseTax = data.ReverseTax || 0;
        if(this.EmiDetails && this.EmiDetails.length){
            const proarry = [];
            let IsPay = false
            this.EmiDetails.forEach(emi =>{
              let status = false;
              if(!IsPay)
              status=IsPay=(this.Status !== 'Cancel' && (emi.PaymentSchedule === 'Due' || emi.PaymentSchedule === 'Over Due')) ;
              
             emi.IsPay = status;
                proarry.push(new EmiDetails(emi))
            });
            this.EmiDetails = proarry;
        }
        this.CustomerAddress= new AddressDetails(data.CustomerAddress) 
        if(this.productDetails.length || this.ServiceTypeDetails.length){     
            if(this.productDetails.length){ 
                const proarry = [];          
                this.productDetails.forEach(pro => proarry.push(new BillingProductDetails(pro)));
                this.productDetails = proarry;
            }else if(this.ServiceTypeDetails.length){
                const proarry = [];
                this.ServiceTypeDetails.forEach(pro => proarry.push(new BillingServicesTypeDetails(pro)));
                this.ServiceTypeDetails = proarry;
            }
            this.taxDetailsByHsnCode=new HsnGrouping(this.productDetails,this.ServiceTypeDetails,'HSNCode','GSTPercentage').taxDetails;
        }
        this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
        this.DiscountOnBill = this.DiscountOnTotal - this.Total_Discount;
        this.dicountOnEachIsChecked = data.dicountOnEachIsChecked || false;
       
    }
}

export class PaymentDetails{
    Orgid:number;
    Retailer_UserId:string;
    Amount:number;
    Payment_date:Date;
    Method_Id:number;
    Credit_Card_Id:number;
    Is_Refund:number;
    Bank:string;
    Payment_Mode:string;
    Cheque_No:string;
    Cheque_Date:Date;
    Pay_to:string;
    CreatedBy:string;
    MR_no:string;
    creditnoteId:string;
    Card_Bank:string;
    Card_Name:string;
    Card_LastDigit:string;
    Cheque_BackImagePath:string;
    Cheque_FrontImagePath:string;
}

export class ProductProfitLossDetails {
    MinAmount: number = 0;
    MinPercentage: number = 0;
    MaxAmount: number = 0;
    MaxPercentage: number = 0;
    mincgstAmount: number;
    minigstAmount: number;
    minsgstAmount: number;
    maxcgstAmount: number;
    maxigstAmount: number;
    maxsgstAmount: number;
    minCessAmount: number;
    maxCessAmount: number;
    minNonGstTaxAmount: number;
    maxNonGstTaxAmount: number;
    maxPLAmountValue: number;
    maxPLPerValue: number;
    subtotal: number;
    mingstAmount:number;
    maxgstAmount:number = 0;
}
export class SearchProductCostDetails {
    Batchno: string;
    ProductId: number;
    OrgCostId: number;
    ProdCostId: number;
    ProductCode: string;
    HSNCode:string;
    ProductType: number;
    Name: string;
    IsPackaged: number;
    Description: string;
    PurchaseCost: number;
    PurchaseCostPerUnit: number;
    SellPrice: number;
    IsVisible: boolean;
    IsGlobal: boolean;
    IsVerified: boolean;
    GSTPercentage: number;
    CGSTPercentage: number;
    SGSTPercentage: number;
    IGSTPercentage: number;
    noOfUnitPerPacket: number;
    MetricId: number;
    MetricUnit: string;
    ImagePath: string;
    ItemCost = 0;
    InclusiveItemCost:number;
    POQuantity = 1;
    IsQtyEdit = false;
    IsToleranceEdit = false;
    TolerancePercentage = 0;
    totalTax: number = 0;
    SubTotal: number = 0;
    Discount = 0;
    Discount_Amount=0;
    TaxRate: number = 0;
    ProductImageUrl: string;
    PackedQty: number = 0;
    LooseQty: number = 1;
    IsPackedQtyEdit: boolean;
    IsLooseQtyEdit: boolean;
    ModelNo: string;
    ProductSize: string;
    ProductColour: string;
    TotalQuantity_Available:number;
    TotalQuantity_inTransit:number;
    ExpiryAlertDate: number;
    Cess: number;
    NonGst_Tax: number;
    GstTypeId:number;
    GstTypeName: string;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    GST_Amount:number;
    CESS_Amount:number;
    Base_price:number;
    Tax_Amount:number;
    BasePricePerUnit:number;
    IsManufactureDateInValid: boolean;
    ManufactureDate: Date;
    IsExpiryDateInValid: boolean;
    ExpiryDate: Date;
    WarehouseDetails: ProductWarehouseDetails[] = [];
    SerialNoDetails: SerialNumberDetails[] = [];
    batchLotNos: BatchNumberDetails[] = [];
    ProductWarehouseDetailsWithBatchlot: ProductWarehouseDetailsWithBatchlot[] = [];
    remainingBatchNoQty:number = 0;
    addedBatchNoQty:number = 0;
    remaningpackedQty:number;
    remaninglooseQty:number;
    remainingQty:number;
    IsRateEdit:boolean;
    IsTaxEdit:boolean;
    addedItem=0;
    addedPackedQty=0;
    addedLooseQty=0;
    savedItem=0;
    savedPackedQty=0;
    savedLooseQty=0;
    items: WarehouseRack[] = [];
    slno: SerialNo[] = [];
    productWarehouse: ProductWarehouseDetails[] = [];
    SelectedDiscountAmount: number;
    Discount_PerQty=0;
    PackedBasePrice:number;
    MRP:number;
    IsMrpEdit: boolean;
    IsProductSizeEdit: boolean;
    IsFreeQtyClick: boolean;
    FreeProdQty: number;
    ManufactureName: string;
    MetricUnitShortName: string;
    purchaseEwayBills :PurchaseEwayDetails;
    // jewellery 
    ProductCategory: number;
    ProductSubCategory: number;
    ProductSubCategoryName: string;
    ProductClassId: number;
    ProductClassName: string;
    JwelleryRatePerGram: number;
    Net_weight: number;
    Making_charges: number;
    Gross_weight: number;
    Additionalcharge: number;
    ProductSubCategoryEdit:boolean;
    ProductClassNameEdit:boolean;
    ProductNet_weightEdit:boolean;
    ProductMaking_chargesEdit:boolean;
    ProductGross_weightEdit:boolean;
    ProductAdditionalchargeEdit:boolean;
    lstSubCategoryData:JewellerySubCatagoryAllDetails[]
    lstClassData:JewelleryClassIdCatagoryAllDetails[]
    lstStoneSubCategoryData:JewellerySubCatagoryAllDetails[]
    lstStoneClassData:JewelleryClassIdCatagoryAllDetails[]
    IsStoneEdit:boolean;
    ProductStoneCategory: number;
    ProductStoneSubCategory: number;
    ProductStoneClassId: number;
    Stone_Weight: number;
    StoneRate: number;
    StoneRateEdit: boolean;
    Stone_WeightEdit: boolean;
    MakingChargesType:Common[];
    MakingChargesId:number;
    IsMakingChargesFlat:boolean;
    Length_ft:number;
    Length_inch:number;
    Width_ft:number;
    Width_inch:number;
    Unit_Sqft:number;
    Total_Sqft:number;
    Length_ftEdit:boolean;
    Length_inchEdit:boolean;
    Width_ftEdit:boolean;
    Width_inchEdit:boolean;
    Unit_SqftEdit:boolean;

    constructor(data
    ) {

        this.remainingBatchNoQty = 0;
        this.ProductCategory = data.ProductCategory;
        this.ProductSubCategory = data.ProductSubCategory;
        this.ProductSubCategoryName = data.ProductSubCategoryName;
        this.ProductClassId = data.ProductClassId;
        this.ProductClassName = data.ProductClassName;
        this.Net_weight = data.Net_weight;
        this.Making_charges = data.Making_charges;
        this.Gross_weight = data.Gross_weight;
        this.Additionalcharge = data.Additionalcharge;
        this.ProductSubCategoryEdit = false;
        this.ProductClassNameEdit = false;
        this.ProductNet_weightEdit = false;
        this.ProductMaking_chargesEdit = false;
        this.ProductGross_weightEdit = false;
        this.ProductAdditionalchargeEdit = false;
        this.IsStoneEdit = false;
        this.StoneRateEdit = false;
        this.Stone_WeightEdit = false;
        this.IsMakingChargesFlat = false;
        this.MakingChargesId= data.ProductStoneCategory;
        this.ProductStoneCategory = data.ProductStoneCategory;
        this.ProductStoneSubCategory = data.ProductStoneSubCategory;
        this.ProductStoneClassId = data.ProductStoneClassId;
        this.Stone_Weight = data.Stone_Weight;
        this.StoneRate = data.StoneRate;
        // Jewellery 
        this.Length_ftEdit = false;
        this.Length_inchEdit = false;
        this.Width_ftEdit = false;
        this.Width_inchEdit = false;
        this.Unit_SqftEdit = false;
        this.Length_ft = data.Length_ft;
        this.Length_inch = data.Length_inch;
        this.Width_ft = data.Width_ft;
        this.Width_inch = data.Width_inch;
        this.Unit_Sqft = data.Unit_Sqft;
        this.Total_Sqft = data.Total_Sqft;
        this.ManufactureName = data.ManufactureName;
        this.MRP = data.MRP;
        this.Batchno = data.Batchno;
        this.ProductId = data.ProductId;
        this.OrgCostId = data.OrgCostId;
        this.ProductCode = data.ProductCode;
        this.HSNCode = data.HSNCode;
        this.Name = data.Name;
        this.Description = data.Description;
        this.PurchaseCost = data.PurchaseCost;
        this.SellPrice = data.SellPrice;
        this.IsVisible = false;
        this.IsGlobal = !!+data.IsGlobal;
        this.IsVerified = !!+data.IsVerified;
        this.ProdCostId = data.ProdCostId;
        this.IsQtyEdit = false;
        this.IsToleranceEdit = false;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        //this.GSTPercentage = data.GSTPercentage;
        this.GSTPercentage =((this.IGSTPercentage)?this.IGSTPercentage:(this.CGSTPercentage + this.SGSTPercentage));
        this.IsLooseQtyEdit = false;
        this.IsPackedQtyEdit = false;
        this.IsMrpEdit = false;
        this.IsProductSizeEdit = false;
        this.IsFreeQtyClick = false;
        this.FreeProdQty = data.FreeProdQty;
        this.ImagePath = data.ImagePath;
        this.noOfUnitPerPacket = (data.NoOfUnitPerPacket > 0) ? data.NoOfUnitPerPacket : 1;
        this.IsPackaged = data.IsPackaged;
        this.PurchaseCostPerUnit = data.PurchaseCostPerUnit;
        this.Discount = data.Discount;
        this.ModelNo = data.ModelNo;
        this.ProductSize = data.ProductSize;
        this.ProductColour = data.ProductColour;
        this.TotalQuantity_Available = data.TotalQuantity_Available;
        this.TotalQuantity_inTransit = data.TotalQuantity_inTransit;
        this.Cess = data.Cess;
        this.ExpiryAlertDate = data.ExpiryAlertDate;
        this.GstTypeId = data.GstTypeId;
        this.GstTypeName = data.GstTypeName;
        this.NonGst_Tax = data.NonGst_Tax;
        this.PackedBasePrice = data.BasePrice;
        this.BasePricePerUnit = this.PackedBasePrice/this.noOfUnitPerPacket;
        this.BasePricePerUnit = FunctionUtils.roundDecimal(this.BasePricePerUnit,2);
        this.ItemCost = (this.BasePricePerUnit * this.POQuantity);
        this.InclusiveItemCost = this.PurchaseCost * this.POQuantity;
        this.InclusiveItemCost = FunctionUtils.roundDecimal(this.InclusiveItemCost,2);
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
     //   this.POQuantity =1;
     //   this.PackedQty = Math.floor(this.POQuantity / this.noOfUnitPerPacket);
     //   this.LooseQty = (this.POQuantity % this.noOfUnitPerPacket);
      //  this.POQuantity = this.noOfUnitPerPacket * this.POQuantity;
        if (data.ImagePath)
            this.ProductImageUrl = BaseServiceAPI.BaseImageApi + data.ImagePath;
        else
            this.ProductImageUrl = DefaultImageUrl.ProductImageUrl
    }
}

export class DamageQty{
    ReportedDate:Date;
    ProductID:number;
    Damagedqty: number;
    comments:string;
    damageQtyId:number;
    DamageImagesData:any[];
    IsImageUploded:boolean;
}
export class DamageQtyResponse{
    DamagedId:number;
    ProductId:number;
}
export class DamageQtyReportGroup{
    PurchaseOrderId:string;
    lstDamageProductDetails:DamageQtyReportDetails[];
    constructor(data:any){
        this.PurchaseOrderId = data.PurchaseOrderId;
        this.lstDamageProductDetails = data.lstDamageDetails;
        if(this.lstDamageProductDetails && this.lstDamageProductDetails.length){
            const proarry = [];
            this.lstDamageProductDetails.forEach(dmgDetails => proarry.push(new DamageQtyReportDetails(dmgDetails)));
            this.lstDamageProductDetails = proarry;
        }
    }
}

export class DamageQtyReportDetails{
    DamageDetailsId:number;
    ReportedDate:Date;
    ProductId:number;
    ProductCode:string;
    ProductName:string;
    Description:string;
    DamagedQty:number;
    Comments:string;
    Orderno:string;
    DamageDetailsStatus:string;
    Total_DamagedPacked_Quantity:number;
    Total_DamagedLoose_Quantity:number;
    ProductImagePath:string;
    ProductImgUrl:string;
    HSNCode:string;
    lstDamagedImageDetails:string[];
    Noofunitperpacke:number;

    constructor(data:any){
        this.DamageDetailsId = data.DamageDetailsId;
        this.ReportedDate = data.ReportedDate;
        this.ProductId = data.ProductID;
        this.DamagedQty = data.Damagedqty;
        this.Comments = data.comments;
        this.Orderno = data.Orderno;
        this.DamageDetailsStatus = data.DamageDetailsStatus;
        this.ProductCode = data.ProductCode;
        this.ProductName = data.ProductName;
        this.Description = data.Description;
        this.Total_DamagedPacked_Quantity = data.Total_DamagedPacked_Quantity;
        this.Total_DamagedLoose_Quantity = data.Total_DamagedLoose_Quantity;
        this.ProductImagePath = data.ProductImagePath;
        this.HSNCode = data.HSNCode;
        this.Noofunitperpacke = data.Noofunitperpacke;
        this.lstDamagedImageDetails = data.lstImagePath;
        if(this.lstDamagedImageDetails && this.lstDamagedImageDetails.length){
            const proarry = [];
            this.lstDamagedImageDetails.forEach(imgDetails => proarry.push(new DamageImgDetails(imgDetails)));
            this.lstDamagedImageDetails = proarry;
        }
        if (data.ProductImagePath)
        this.ProductImgUrl = BaseServiceAPI.BaseImageApi + data.ProductImagePath;
    else
        this.ProductImgUrl = DefaultImageUrl.ProductImageUrl

    }
}

export class DamageImgDetails{
    ImageId:number;
    Imagepath:string;
    ImageUrl:string;
    constructor(data:any){
        this.ImageId = data.ImageId;
        this.Imagepath = data.ImagePath;
        this.ImageUrl = BaseServiceAPI.BaseImageApi + this.Imagepath;

}
}

export class HsnCode{
   Id:number;
   HSNCode:string;
   System:string;
   Effective_Date:Date;
   Description:string;
   GST:number;
   SGST:number;
   CGST:number;
   IGST:number;
}
export class HsnCodeDetails{
    Id:number;
    HSNCode:string;
    System:string;
    Effective_Date:Date;
    Description:string;
    GST:number;
    SGST:number;
    CGST:number;
    IGST:number;
    constructor(data:any){
        this.Id = data.Id;
        this.HSNCode = data.HSNCode;
        this.System = data.System;
        this.Effective_Date = data.Effective_Date;
        this.Description = data.Description;
        this.GST = data.GST;
        this.SGST = data.SGST;
        this.CGST = data.CGST;
        this.IGST = data.IGST;
    }
 }

 export class ExpiryAlertProductDetails{
Manufacturedate:Date;
Expdate:Date;
Status:string;
ProductId:number;
Receiveqty:number;
ImagePath:string;
Name:string;
ProductCode:string;
ImagePathUrl:string;
Total_Packed_Quantity:number;
Total_Loose_Quantity:number;
TotalIntransit_Packed_Quantity:number;
TotalIntransit_Loose_Quantity:number;
NoOfUnitPerPacket:number;
BatchnoLotNo:string;
ManufacturerName:string;
constructor(data){
this.ManufacturerName = data.ManufacturerName || ''
this.BatchnoLotNo = data.BatchnoLotNo
this.Manufacturedate = data.Manufacturedate
this.Expdate = data.Expdate;
this.ProductId = data.ProductId;
this.Status = data.Status;
this.Receiveqty = data.Receiveqty;
this.ImagePath = data.ImagePath;
this.Name = data.ProductName;
this.ProductCode = data.ProductCode;
this.Total_Loose_Quantity = data.Total_Loose_Quantity;
this.Total_Packed_Quantity = data.Total_Packed_Quantity;
this.TotalIntransit_Packed_Quantity = data.TotalIntransit_Packed_Quantity;
this.TotalIntransit_Loose_Quantity = data.TotalIntransit_Loose_Quantity;
this.NoOfUnitPerPacket = data.NoOfUnitPerPacket;
if (data.ImagePath)
this.ImagePathUrl = BaseServiceAPI.BaseImageApi + data.ImagePath;
else
this.ImagePathUrl = DefaultImageUrl.ProductImageUrl
}
 }

 export class GstRate{
  Id:number;
  Name:string;
  Percent_Rate:number;
 }

 export class OpeningStock{
    ProductName:string;
    OpeningSt:number;
    ProductID:number;
    OpStock_Message:string;
    slno: SerialNo[] = [];
    batchLotNoProd: OpeningStBatchNumberDetails[] = [];

 }
 export class JewelleryCatagory{
    Id: number;
    Name: string;
    
    constructor(data){
        this.Id = data.Id;
        this.Name = data.Name;
       
    }
 }
 export class JewelleryRate{
    ProductCategory: string;
    ProductSubCategory: string;
    ProductClass: string;
    Rate: number;
    IsUpdateRate:boolean;
    // Date_Time: Date;
    constructor(data){
        this.ProductCategory = data.ProductCategory;
        this.ProductSubCategory = data.ProductSubCategory;
        this.ProductClass = data.ProductClass;
        this.Rate = data.Rate;
        this.IsUpdateRate = false;
        // this.Date_Time = data.Date_Time;
    }
 }
 export class JewelleryAddDetails{
    id: number;
    ProductCategoryId: number;
    SubCategoryName: string;
    Description: string;
    ClassType: string;
    Rate: number;
 }
 export class BatchWiseSalePriceProductDetails{
   
    IsBatchWiseSalePrice : boolean;
    batchProductCode:string;
    batcProductName : string;
    newBaseSalePrice : number;
    oldBaseSalePrice : number;
    newSalePrice : number;
    oldSalePrice : number;
    inclusiveTypeBatch:number;
    GstTypeId:number;
    GSTPercentage: number = 0;
    NonGst_Tax:number = 0;
    ProductId: number;
 }

 export class BatchWiseSalePriceDetails {
    ProductId: number;
    ProductName: string;
    ProductCode: string;
    ProductDesc: string;
    ProductImagePath: string;
    ExpiryAlertDate: number;
    Batchno: string;
    BatchLotNo: string;
    Old_Sale_Price: number;
    Sale_Price: number;
    Old_Base_Sale_Price: number;
    Sale_Base_Price: number;
    EditFlag: number;
    selected:boolean;
    Total_Receiveqty:number;
  
    constructor(data , newSalePrice:number , newBaseSalePrice:number) {
      this.ProductId = data.ProductId;
      this.ProductName = data.ProductName;
      this.ProductCode = data.ProductCode;
      this.ProductDesc = data.ProductDesc;
      this.ProductImagePath = data.ProductImagePath;
      this.ExpiryAlertDate = data.ExpiryAlertDate;
      this.Batchno = data.Batchno;
      this.BatchLotNo = data.BatchLotNo;
      this.Old_Sale_Price = data.Sale_Price;
      this.Old_Base_Sale_Price = data.Sale_BasePrice;
      this.Sale_Price = newSalePrice;
      this.Sale_Base_Price = newBaseSalePrice;
      this.EditFlag = data.EditFlag;
      this.selected = false;
      this.Total_Receiveqty = data.Total_Receiveqty;
    }
  }

  export class InventoryProductPrice {
    ProductId: number;
    ProductName: string;
    ProductCode: string;
    ProductDesc: string;
    ProductImagePath: string;
    ExpiryAlertDate: number;
    Batchno: string;
    BatchLotNo: string;
    Total_Receiveqty: number;
    Sale_Price: number;
    Sale_BasePrice: number;
    EditFlag: number;
  
    constructor(data) {
      this.ProductId = data.ProductId;
      this.ProductName = data.ProductName;
      this.ProductCode =data. ProductCode;
      this.ProductDesc = data.ProductDesc;
      this.ProductImagePath = data.ProductImagePath;
      this.ExpiryAlertDate = data.ExpiryAlertDate;
      this.Batchno = data.Batchno;
      this.BatchLotNo = data.BatchLotNo;
      this.Total_Receiveqty = data.Total_Receiveqty;
      this.Sale_Price = data.Sale_Price;
      this.Sale_BasePrice = data.Sale_BasePrice;
      this.EditFlag = data.EditFlag;
    }
  }
  
  