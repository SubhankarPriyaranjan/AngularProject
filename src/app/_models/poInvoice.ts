import { BaseServiceAPI, DefaultImageUrl } from "app/constants/AllConstrants";
import { FunctionUtils } from "app/Utils";
import { AddressDetails, BatchNumberDetails, BillingServicesTypeDetails, PurchaseEway } from "./Product";
import { Address, SupplierBalanceSheetDetails } from "./user";
import { JewelleryAllDetails } from "./organisation";

export class POInvoiceDetails{
  lstPurchaseInvoiceDataByInvoice:POInvoice[];
  constructor(data){
    this.lstPurchaseInvoiceDataByInvoice = data.lstPurchaseInvoiceDataByInvoice;
    if(this.lstPurchaseInvoiceDataByInvoice && this.lstPurchaseInvoiceDataByInvoice.length){
      const proarry = [];
      this.lstPurchaseInvoiceDataByInvoice.forEach(pro => proarry.push(new POInvoice(pro)));
      this.lstPurchaseInvoiceDataByInvoice = proarry;
  }else{
    this.lstPurchaseInvoiceDataByInvoice =[];
  }
  }
}
export class POInvoiceAllDetails{
  Totalrowcount:number;
  lstAllPurchaseInvoiceData:PoInvoiceAllData[];
  constructor(data){
    this.Totalrowcount = data.Totalrowcount;
    this.lstAllPurchaseInvoiceData = data.lstAllPurchaseInvoiceData;
    if(this.lstAllPurchaseInvoiceData && this.lstAllPurchaseInvoiceData.length){
      const proarry = [];
      this.lstAllPurchaseInvoiceData.forEach(pro => proarry.push(new PoInvoiceAllData(pro)));
      this.lstAllPurchaseInvoiceData = proarry;
  }else{
    this.lstAllPurchaseInvoiceData =[];
    }
  }
}
export class PoInvoiceAllData{
  InvoiceNo:number;
  Billdate:string;
  ReceivedDate:string;
  Billno:string;
  TotalReceiveQTY:number;
  TotalItem:number;
  TotalReceivedPrice:number;
  totalRowCount:number;
  ImagePath:string;
  ImageLogoPath:string;
  SupplierName:string;
  SupplierID:string;
  Orderid:string;
  SupplierContactNo:string;

  constructor(data){
    this.InvoiceNo = data.InvoiceNo;
    this.Billdate = data.Billdate;
    this.ReceivedDate = data.ReceivedDate;
    this.Billno = data.Billno;
    this.TotalReceiveQTY = data.TotalReceiveQTY;
    this.TotalItem = data.TotalItem;
    this.TotalReceivedPrice = data.TotalReceivedPrice;
    this.ImagePath = data.ImagePath;
    this.ImageLogoPath = data.ImageLogoPath;
    this.SupplierName = data.SupplierName;
    this.SupplierID = data.SupplierID;
    this.Orderid = data.Orderid;
    this.SupplierContactNo = data.SupplierContactNo;
    this.totalRowCount = data.totalRowCount;
  }

}

export class POInvoice{
  InvoiceNo:number;
  Billdate:string;
  BatchBarcode:string;
  ReceivedDate:string;
  IsTaxable:number;
  Orderid:string;
  Billno:string;
  OrderNo:string;
  OrderDate:string;
  TotalReceiveQTY:number;
  TotalReceivedPrice:number;
  OrganisationName:string;
  OrganisationGSTNo:string;
  OrganisationAddress:Address;
  OrgShortName:string;
  PanOrTan:string;
  Email:string;
  Phone:string;
  ImagePath:string;
  ImageLogoPath:string;
  ImageLogoPathUrl:string;
  CIN_Number:string;
  Ship_to:number;
  ShipToAddress:Address;
  SupplierName:string;
  SupplierTinNo:string;
  SupplierGSTNo:string;
  SupplierEmailId:string;
  SupplierContactPerson:string;
  SupplierContactNo:string;
  SupplierImagePath:string;
  SupplierImageUrl:string;
  SupplierAddress:Address;
  lstInvoiceImmagePath:any[];
  IsInclusive:boolean;
  TotalItem:number;
  Balance:number;
  lstPurchaseInvoiceDetails:PurchaseInvoiceProductDetails[];
  paymentDetails:payOutDetails[];
  purchaseInvoiceSubTotal:PurchaseInvoiceSubTotal;
  BalanceMaintain: SupplierBalanceSheetDetails[];
  ServiceTypeDetails:BillingServicesTypeDetails[];
  EwayDetails:PurchaseEway;
  constructor(data){
    this.InvoiceNo = data.InvoiceNo;
    this.IsTaxable = data.IsTaxable;
    this.Billdate = data.Billdate;
    this.OrderNo = data.OrderNo;
    this.OrderDate = data.OrderDate;
    this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
    this.ReceivedDate = data.ReceivedDate;
    this.Orderid = data.Orderid;
    this.Billno = data.Billno;
    this.OrganisationGSTNo = data.OrganisationGSTNo;
    this.TotalReceiveQTY = data.TotalReceiveQTY;
    this.TotalItem = data.TotalItem;
    this.TotalReceivedPrice = data.TotalReceivedPrice;
    this.OrganisationName = data.OrganisationName;
    this.OrganisationAddress = new AddressDetails(data.OrganisationAddress);
    this.OrgShortName = data.OrganisationShortName;
    this.PanOrTan = data.PanOrTan;
    this.Email = data.Email;
    this.Phone = data.Phone;
    this.ImagePath = data.ImagePath;
    this.ImageLogoPath = data.ImageLogoPath;
    this.ImageLogoPathUrl = ((data.ImageLogoPath) ? (BaseServiceAPI.BaseImageApi + data.ImageLogoPath):'');
    this.CIN_Number = data.CIN_Number;
    this.Ship_to = data.Ship_to;
    this.SupplierName = data.SupplierName;
    this.SupplierContactNo = data.SupplierContactNo;
    this.SupplierEmailId = data.SupplierEmailId;
    this.SupplierContactPerson  = data.SupplierContactPerson;
    this.SupplierGSTNo = data.SupplierGSTNo;
    this.SupplierTinNo = data.SupplierTinNo;
    this.SupplierImagePath = data.SupplierImagePath;
    this.BalanceMaintain = data.supplierBalanceSheet;
    this.Balance = data.Balance || 0;
    this.ServiceTypeDetails = data.purchaseServiceDetails;
    this.paymentDetails = data.payOutDetails;
    this.EwayDetails = new PurchaseEway(data.getPurchaseEwayBills);
    if (this.SupplierImagePath)
            this.SupplierImageUrl = BaseServiceAPI.BaseImageApi + this.SupplierImagePath;
        else
            this.SupplierImageUrl = DefaultImageUrl.SupplierImageUrl;
            
    this.ShipToAddress =  new AddressDetails(data.ShipToAddress);
    this.SupplierAddress = new AddressDetails(data.SupplierAddress);
    this.lstInvoiceImmagePath = data.invoiceImmagePath;
    this.IsInclusive = data.IsInclusive;
    this.lstPurchaseInvoiceDetails = data.purchaseInvoiceDetails;
    if(this.lstPurchaseInvoiceDetails && this.lstPurchaseInvoiceDetails.length){
      const proarry = [];
      this.lstPurchaseInvoiceDetails.forEach(pro => proarry.push(new PurchaseInvoiceProductDetails(pro)));
      this.lstPurchaseInvoiceDetails = proarry;
  }else{
    this.lstPurchaseInvoiceDetails =[];
  }

  this.purchaseInvoiceSubTotal = new PurchaseInvoiceSubTotal(data.purchaseInvoiceSubTotal);



  }
}
export class payOutDetails{
  PaymentDate:Date;
  Amount:number;
  PaymentType:string;
  Invoiceno:number;
  MR_no:string;
  Bank:string;
  Cheque_No:string;
  Cheque_Date:Date;
  Method_Id:number;
}
export class SerialnoId{
  serialNo:string;
  constructor(data){
    this.serialNo=data.ProdutSerialNo; 
  }
}
export class BatchNumber_Details {
  Batch_WarehouseId:number;
  Id:number;
  BatchnoLotNo:string;
  PurchaseDetail_Quantity:number;
  IsBatchwise:boolean;
  Exp_Date:string;
  Mfg_Date:string;
  ProductId:number;
  PurchaseId:number;
  constructor(data){
    this.Batch_WarehouseId=data.Batch_WarehouseId;
    this.Id=data.Id;
    this.BatchnoLotNo=data.BatchnoLotNo;
    this.PurchaseDetail_Quantity=data.PurchaseDetail_Quantity; 
    this.IsBatchwise=data.IsBatchwise; 
    this.Exp_Date=(data.Exp_Date == '0001-01-01T00:00:00') ? '' : data.Exp_Date ;
    this.Mfg_Date=(data.Mfg_Date == '0001-01-01T00:00:00') ? '' : data.Mfg_Date ; 
    this.ProductId=data.ProductId; 
    this.PurchaseId=data.PurchaseId; 
  }
}
export class PurchaseInvoiceProductDetails{
  Batchno:string;
  Billno:string;
  ProductId:number;
  ProductName:string;
  ProductDescription:string;
  ProductImagePath:string;
  IsPackaged:number;
  IsBatchwiseProduct:number;
  CGSTPercentage:number;
  SGSTPercentage:number;
  IGSTPercentage:number;
  GSTPercentage:number;
  Cess:number;
  CGSTAmount:number;
  SGSTAmount:number;
  IGSTAmount:number;
  GSTAmount:number;
  CESSAmount:number;
  MRP:number;
  HSNCode:string;
  TotalPackedQuantity:number;
  TotalLooseQuantity:number;
  OrderUnit:number;
  SalePrice:number;
  ReceiveQTY:number;
  ReceivedPrice:number;
  Manufacturedate:string;
  Expdate:string;
  Rate:number;
  BaseRate:number;
  BasicRate:number;
  BasicPrice:number;
  NonGst_Tax:number;
  Tax_Amount:number;
  Discount:number;
  Discount_Percentage:number;
  GstTypeId:number;
  ProductUnit:string;
  serialNoDetails: SerialnoId[];
  batchLotNos: BatchNumberDetails[];
  ManufecturName:string;
  ModelNo:string;
  ProductColour:string;
  ProductSize:string;
  BatchBarcode:string;
  InvoiceNo:number;
  MetricUnitShortName:string;
  FreeProdQty:number;
  //  JewelleryAllDetails 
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
  ProductStoneSubCategoryName:string;
  ProductStoneClassName:string;
  Length_ft:number;
  Length_inch:number;
  Width_ft:number;
  Width_inch:number;
  Unit_Sqft:number;
  Total_Sqft:number;
  Taxable_Amount:number;
  constructor(data){
    this.Taxable_Amount = data.Taxable_Amount;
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
    this.ProductStoneSubCategoryName = data.ProductStoneSubCategoryName;
    this.ProductStoneClassName = data.ProductStoneClassName;
    this.Unit_Sqft = data.Unit_Sqft;
    this.Total_Sqft = data.Total_Sqft;
    //  JewelleryAllDetails 
    this.Length_ft = data.Length_ft;
    this.Length_inch = data.Length_inch;
    this.Width_ft = data.Width_ft;
    this.Width_inch = data.Width_inch;
    this.ManufecturName = data.ManufecturName;
    this.ModelNo = data.ModelNo;
    this.ProductColour = data.ProductColour;
    this.ProductSize = data.ProductSize;
    this.Billno = data.Billno;
    this.Batchno = data.Batchno;
    this.ProductId = data.ProductId;
    this.ProductName = data.ProductName;
    this.ProductDescription = data.ProductDescription;
    this.ProductImagePath = data.ProductImagePath;
    this.IsPackaged = data.IsPackaged;
    this.IsBatchwiseProduct = data.IsBatchwiseProduct;
    this.CGSTPercentage = data.CGSTPercentage;
    this.SGSTPercentage = data.SGSTPercentage;
    this.IGSTPercentage = data.IGSTPercentage;
    this.GSTPercentage = data.GSTPercentage;
    this.Cess = data.Cess;
    this.CGSTAmount = data.CGSTAmount;
    this.SGSTAmount = data.SGSTAmount;
    this.IGSTAmount = data.IGSTAmount;
    this.GSTAmount = data.GSTAmount;
    this.CESSAmount = data.CESSAmount;
    this.MRP = data.MRP;
    this.HSNCode = data.HSNCode;
    this.TotalPackedQuantity = data.TotalPackedQuantity;
    this.TotalLooseQuantity = data.TotalLooseQuantity;
    this.OrderUnit = data.OrderUnit;
    this.SalePrice = data.SalePrice;
    this.ReceiveQTY = data.ReceiveQTY;
    this.ReceivedPrice = data.ReceivedPrice;
	  this.Manufacturedate = (data.Manufacturedate == '0001-01-01T00:00:00') ? '' : data.Manufacturedate;
    this.Expdate = (data.Expdate == '0001-01-01T00:00:00') ? '' : data.Expdate ;
    this.Rate = data.Rate;
    this.BaseRate = data.BaseRate;
    this.BasicRate = data.BasicRate;
    this.BasicPrice = data.BasicPrice;
    this.NonGst_Tax = data.NonGst_Tax;
    this.Tax_Amount = data.Tax_Amount;
    this.Discount = data.Discount;
    this.Discount_Percentage = data.Discount_Percentage;
    this.GstTypeId = data.GstTypeId;
    this.ProductUnit= data.ProductUnit;
    this.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
    this.InvoiceNo= data.InvoiceNo;
    this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
    this.FreeProdQty = data.FreeProdQty;
    this.serialNoDetails= data.SerialnoId; 
    this.batchLotNos= data.batchLotNos; 
    if(this.serialNoDetails && this.serialNoDetails.length){
      const proarry = [];
      this.serialNoDetails.forEach(pro => proarry.push(new SerialnoId(pro)));
      this.serialNoDetails = proarry;
  }else{
    this.serialNoDetails =[];
  }
    if(this.batchLotNos && this.batchLotNos.length){
      const proarry = [];
      this.batchLotNos.forEach(pro => proarry.push(Object.assign({}, pro)))
      this.batchLotNos = proarry;
  }else{
    this.batchLotNos =[];
  }
  }

}

export class PurchaseInvoiceSubTotal{
  Sub_Total:number;
  Total_CGST:number;
  Total_IGST:number;
  Total_SGST:number;
  Total_GST:number;
  Total_Cess:number;
  Round_OFF:number;
  TotalAmount:number;
  Discount_Amount:number;
  TotalNonGstTax:number;
  IsGstType:number;
  DiscountOnTotal:number
  TDS:number
  TCS:number
  TotalTaxableAmt:number;
  DiscountOnBill:number;

  constructor(data){
    this.Sub_Total = data.Subtotal || 0;
   this.Total_CGST = data.TotalCGSTAmount || 0;
   this.Total_SGST = data.TotalSGSTAmount || 0;
   this.Total_IGST = data.TotalIGSTAmount || 0;
   this.Total_GST = data.TotalGSTAmount || 0;
   this.Total_Cess = data.TotalCESSAmount || 0;
   this.Round_OFF = data.RoundUp || 0;
   this.TotalAmount = data.Total || 0;
   this.TotalNonGstTax = data.TotalNonGstTax || 0;
   this.Discount_Amount = data.Discount_Amount || 0;
   this.DiscountOnTotal = data.DiscountOnTotal || 0;
   this.IsGstType = data.IsGstType;
   this.TCS = data.TCS || 0;
   this.TDS = data.TDS || 0;
   this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
   this.DiscountOnBill = this.DiscountOnTotal - this.Discount_Amount ;
  }
}


export class ReturnPoInvoiceProductDetails {
  Billno: string;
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
  ExpiryAlertDate:number;
  Cess:number;
  NonGst_Tax:number;
  GstTypeId:number;
  TotalReturnQty:number;
  ReturnedQty:number;
  AvailableReturnQty:number;
  CessAmount:number;
  NonGst_TaxAmount:number;
  MRP:number;
  OrderUnit:number;
  SalePrice:number;
  ReceiveQTY:number;
  ReceivedPrice:number;
  Manufacturedate:Date;
  Expdate:Date;
  BaseRate:number;
  TotalDiscount:number;
  InclusiveAmount:number;
  MetricUnitShortName : string;
 
  constructor(data){
    this.Billno = data.Billno;
    this.ProductID = data.ProductId;
    this.ProductName = data.ProductName;
    this.ProductDescription = data.ProductDescription;
    this.ProductImagePath = data.ProductImagePath;
    this.IsPackaged = data.IsPackaged;
    this.CGSTPercentage = data.CGSTPercentage;
    this.SGSTPercentage = data.SGSTPercentage;
    this.IGSTPercentage = data.IGSTPercentage;
    this.GSTPercentage = data.GSTPercentage;
    this.Cess = data.Cess;
    this.CGST_Amount = data.CGSTAmount;
    this.SGST_Amount = data.SGSTAmount;
    this.IGST_Amount = data.IGSTAmount;
    this.GST_Amount = data.GSTAmount;
    this.CessAmount = data.CESSAmount;
    this.MRP = data.MRP;
    this.HSNCode = data.HSNCode;
    this.Total_Packed_Quantity = data.TotalPackedQuantity;
    this.Total_Loose_Quantity = data.TotalLooseQuantity;
    this.OrderUnit = data.OrderUnit;
    this.SalePrice = data.SalePrice;
    this.ReceiveQTY = data.ReceiveQTY;
    this.ReceivedPrice = data.ReceivedPrice;
    this.Manufacturedate = data.Manufacturedate;
    this.Expdate = data.Expdate;
    this.Rate = data.Rate;
    this.BaseRate = data.BaseRate;
    this.Base_Amount = data.BasicPrice;
    this.NonGst_Tax = data.NonGst_Tax;
    this.NonGst_TaxAmount = data.Tax_Amount;
    this.TotalDiscount = data.Discount;
    this.Discount_Amount = data.Discount / this.ReceiveQTY;
    this.Discount_Amount = FunctionUtils.roundDecimal(this.Discount_Amount,2);
    this.Discount_Per = data.Discount_Percentage;      
    this.Quantity = 1;
    this.Amount = this.Rate;
    this.returnQty = 1;
    this.GstTypeId = data.GstTypeId;
    this.MetricUnitShortName = data.MetricUnitShortName;
    
  }

}
