
import { BaseServiceAPI, DefaultImageUrl } from "app/constants/AllConstrants";
import { AddressDetails, BillingServicesTypeDetails } from "./Product";
import { Address } from "./user";


export class ProformaInvoice {
    RetailerUserId: string ;
    Orgid: number;
    TotalAmount: number;
    Sub_Total:number;
    ShipAddress:Address;
    productDetails: ProformaInvoiceProductDetails[];
    CustomerId:number;
    IsInclusive:boolean;
    IsTaxable= true;
    BillUserType:number;
    IsGstType=true;
    PartyName:string;
    placeofsupplyId:number;
    ServiceTypeDetails:BillingServicesTypeDetails[]=[];
    RoundUp:number;
    DiscountOnTotal:number;
}

export class ProformaInvoiceProductDetails {
    BatchBarcode: string;
    BatchId: string;
    ProductID: number;
    Quantity: number;
    Rate: number;
    Amount: number;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    GST_Amount:number;
    Cess_Amount:number;
    suggest_price:number;
    Discount_Amount:number;
    Discount_Per: number;
    Tax_Amount:number;  
    GST_Per: number;
    CGST_Per: number;
    SGST_Per: number;
    IGST_Per: number;
    CESS_Per:number;
    NonGst_Per:number;
    MRP:number;
    productSize:string;
    FreeProdQty: number;

    constructor(data) {
        this.BatchId = data.BatchId;
        this.BatchBarcode = data.BatchBarcode;
        this.ProductID = data.ProductID;
        this.Quantity = data.Quantity;
        this.Rate = data.Rate;
       this.Amount = data.Amount;
        this.GST_Per = data.GSTPercentage;
        this.CGST_Per = data.CGSTPercentage;
        this.SGST_Per = data.SGSTPercentage;
        this.IGST_Per = data.IGSTPercentage;
        this.Discount_Per = data.Discount;
        this.Discount_Amount = data.Discount_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.GST_Amount = data.GST_Amount;
        this.Cess_Amount = data.Cess_Amount;
        this.Tax_Amount = data.Tax_Amount;
        this.Discount_Amount = data.Discount_Amount;
        this.suggest_price = data.suggest_price;
        this.NonGst_Per=data.NonGst_Tax;
        this.MRP = data.MRP;
        this.productSize = data.productSize;
        this.FreeProdQty= data.FreeProdQty || 0;
    }
}


export class ProformaInvoiceResponseDetails{
    TransactionId:string;
    TransactionDate:Date;

}

export class ProformaInvoiceGetDetails{
    InvoiceId:string;
    InvoiceDate:Date;
    Orgid:number;
    OrgName:string;
    OrgAddress:Address;
    OrgEmail:string;
    Org_GSTNo:string;
    OrgPhone:string;
    OrgReturnPolicy:string;
    OrgCustomMessage:string;
    SignatureImage:string;
    totalRowCount:number;
    TotalAmount:number;
    Total_CGST:number;
    Total_IGST:number;
    Total_SGST:number;
    Total_GST:number;
    Total_Cess:number;
    Round_OFF:number;
    Total_NonGST_Tax:number;
    Total_Discount:number;
    Sub_Total:number;
    TotalTaxableAmt:number;
    DiscountOnBill:number;
    TotalDiscountOnProd:number;
    Total_Item:number;
    RetailerUserId:string;
    RetailerName:string;
    RetailerAddress:Address;
    RetailerEmailId:string;
    RetailerMobileNo:string;
    RetailerImage:string;
    PAN_No:string;
    Retailer_GSTNo:string;
    CompanyName:string;
    CustomerId:number;
    CreatedBy:string;
    DistributerName:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    ShipAddress:Address;
    placeOfSupply:string;
    IsTaxable:boolean;
    IsInclusive:boolean;
    IsGstType:boolean;
    SignatureImageUrl:string;
    productDetails:ProformaInvoiceGetProductDetails[];
    ServiceTypeDetails:BillingServicesTypeDetails[];
    RetailerImageUrl: string;
    OrgShortName:string;
    DiscountOnTotal:number;
    ImageLogoPath:string;
    ImageLogoPathUrl:string;
    constructor(data){
    this.ImageLogoPath = data.ImageLogoPath;
    this.ImageLogoPathUrl = ((data.ImageLogoPath) ? (BaseServiceAPI.BaseImageApi + data.ImageLogoPath):'');    
    this.InvoiceId = data.InvoiceId;
    this.Orgid = data.Orgid;
    this.OrgName = data.OrgName;
    this.OrgAddress = new AddressDetails(data.OrgAddress);
    this.OrgEmail = data.OrgEmail;
    this.Org_GSTNo = data.Org_GSTNo;
    this.OrgPhone = data.OrgPhone;
    this.OrgReturnPolicy = data.OrgReturnPolicy;
    this.OrgCustomMessage = data.OrgCustomMessage;
    this.SignatureImage = data.SignatureImage;
    this.InvoiceDate = data.InvoiceDate;
    this.totalRowCount = data.totalRowCount;
    this.TotalAmount = data.TotalAmount;
    this.Total_CGST = data.Total_CGST;
    this.Total_SGST = data.Total_SGST;
    this.Total_IGST = data.Total_IGST;
    this.Total_GST = data.Total_GST;
    this.Total_Cess = data.Total_Cess;
    this.Round_OFF = data.Round_OFF || 0;
    this.Total_NonGST_Tax = data.Total_NonGST_Tax;
    this.Total_Discount = data.Total_Discount || 0;
    this.DiscountOnTotal = data.DiscountOnTotal  || 0;
    this.TotalDiscountOnProd = data.TotalDiscountOnProd  || 0;
    this.Sub_Total = data.Sub_Total;
    this.Total_Item = data.Total_Item;
    this.RetailerUserId = data.RetailerUserId;
    this.RetailerName = data.RetailerName;
    this.RetailerAddress = new AddressDetails(data.RetailerAddress);
    this.RetailerEmailId = data.RetailerEmailId;
    this.RetailerMobileNo = data.RetailerMobileNo;
    this.RetailerImage = data.RetailerImage;
    this.PAN_No = data.PAN_No;
    this.Retailer_GSTNo = data.Retailer_GSTNo;
    this.CompanyName = data.CompanyName;
    this.CustomerId = data.CustomerId;
    this.CreatedBy = data.CreatedBy;
    this.DistributerName = data.Creator_Name;
    this.CreatedOn = data.CreatedOn;
    this.ModifiedBy = data.ModifiedBy;
    this.ModifiedOn = data.ModifiedOn;
    this.ShipAddress = new AddressDetails(data.ShipAddress);
    this.placeOfSupply = data.placeOfSupply;
    this.IsTaxable = data.IsTaxable;
    this.IsInclusive = data.IsInclusive;
    this.IsGstType = data.IsGstType;
    this.productDetails = data.productDetails;
    this.ServiceTypeDetails = data.ServiceTypeDetails;
    this.OrgShortName = data.OrgShortName;
    this.SignatureImageUrl = ((this.SignatureImage) ? (BaseServiceAPI.BaseImageApi + data.SignatureImage):'');
    this.RetailerImageUrl = ((data.RetailerImage) ? (BaseServiceAPI.BaseImageApi + data.RetailerImage):DefaultImageUrl.UserImageUrl);
    if(this.productDetails && this.productDetails.length){
        const proarry = [];
        this.productDetails.forEach(pro => proarry.push(new ProformaInvoiceGetProductDetails(pro)));
        this.productDetails = proarry;
    }
    this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
    this.DiscountOnBill = this.Total_Discount - this.TotalDiscountOnProd;
    
    }
}

export class ProformaInvoiceGetProductDetails{
    BatchBarcode: string;
    BatchId: string;
    ProductID:number;
    ProductName:string;
    ProductDescription:string;
    ProductImagePath:string;
    Quantity:number;
    Rate:number;
    Amount:number;
    MRP:number;
    GSTPercentage:number;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    CessPercentage:number;
    NonGstPercentage:number;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    GST_Amount:number;
    Cess_Amount:number;
    Tax_Amount:number;
    Discount_Per:number;
    Discount_Amount:number;
    suggest_price:number;
    HSNCode:number;
    Total_Packed_Quantity:number;
    Total_Loose_Quantity:number;
    GstTypeId:number;
    ProductUnit: string;
    ProductSize:string;
    ProductColour:string;
    ModelNo:string;
    BrandName : string;
    Expdate: string;
    Manufacturedate : string;
    MetricUnitShortName:string;
    FreeProdQty: number;
    constructor(data){
        this.BatchId = data.BatchId;
        this.BatchBarcode = data.BatchBarcode;
        this.ProductID = data.ProductID;
        this.ProductName = data.ProductName;
        this.ProductDescription = data.ProductDescription;
        this.ProductImagePath = data.ProductImagePath;
        this.Quantity = data.Quantity;
        this.Rate = data.Rate;
        this.Amount = data.Amount;
        this.MRP = data.MRP;
        this.GSTPercentage = data.GSTPercentage;
        this.CGSTPercentage=data.CGSTPercentage;
        this.SGSTPercentage= data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.CessPercentage = data.CessPercentage;
        this.NonGstPercentage = data.NonGstPercentage;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.GST_Amount = data.GST_Amount;
        this.Cess_Amount = data.Cess_Amount;
        this.Tax_Amount = data.Tax_Amount;
        this.Discount_Per = data.Discount_Per;
        this.Discount_Amount = data.Discount_Amount;
        this.suggest_price = data.suggest_price;
        this.HSNCode = data.HSNCode;
        this.Total_Packed_Quantity = data.Total_Packed_Quantity;
        this.Total_Loose_Quantity = data.Total_Loose_Quantity;
        this.GstTypeId = data.GstTypeId;
        this.ProductUnit = data.ProductUnit;
        this.ProductSize = data.ProductSize;
        this.ProductColour = data.ProductColour;
        this.ModelNo = data.ModelNo;
        this.BrandName = data.BrandName;
        this.Expdate = data.Expdate;
        this.Manufacturedate = data.Manufacturedate;
        this.FreeProdQty= data.FreeProdQty || 0;
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
    }

}