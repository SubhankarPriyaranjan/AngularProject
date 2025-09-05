import { Address } from './user';
import { OrganisationDetails } from './organisation';
import { AddressDetails } from './Product';

export class ReportDetailsByOrg{
    DistributorAddress:Address;
    OrganizationDetails:OrganisationDetails;
    FinalBillDetails:FinalBillDetails;
    HsnFinal:HsnFinal;
    TransactionProductDetails:TransactionProductDetails[];
    TransactionProductDetailsByHSNCode:TransactionProductDetailsByHSNCode[];
    constructor(data){

        this.DistributorAddress = new AddressDetails(data.address);
        this.OrganizationDetails = new OrganisationDetails(data.organization);
        this.FinalBillDetails = new FinalBillDetails(data.finalBillDetails);
        this.HsnFinal = new HsnFinal(data.hsnFinal);
        this.TransactionProductDetails = data.lstTransactionProductDetails;
        this.TransactionProductDetailsByHSNCode = data.lstTransactionProductDetailsByHSNCodeAndPCNT;
        if(this.TransactionProductDetails && this.TransactionProductDetails.length > 0){
            let proarry = [];
            this.TransactionProductDetails.forEach(data1 =>{
                proarry.push(new TransactionProductDetails(data1));
            });
            this.TransactionProductDetails = proarry;
        }
        if(this.TransactionProductDetailsByHSNCode && this.TransactionProductDetailsByHSNCode.length > 0){
            let proarry = [];
            this.TransactionProductDetailsByHSNCode.forEach(data1 =>{
                proarry.push(new TransactionProductDetailsByHSNCode(data1));
            });
            this.TransactionProductDetailsByHSNCode = proarry;
        }

    }

}
export class BestRetailerDistributorProductDetails{
    BestRetailers:BestRetailerDetails[];
    BestDistributors:BestDistributorDetails[];
    BestProductBySoldRate:BestProductBySoldRateDetails[];
    BestProductBySoldQTY:BestProductBySoldQTYDetails[];
    CollectionAndCreditDetails:CollectionAndCreditDetails;
    constructor(data){
        this.BestRetailers = data.lstBestRetailer;
        this.BestDistributors = data.lstBestDistributor;
        this.BestProductBySoldRate = data.lstBestProductBySoldRate;
        this.BestProductBySoldQTY = data.lstBestProductBySoldQTY;
        if(this.BestProductBySoldRate && this.BestProductBySoldRate.length > 0){
            let proarry = [];
            this.BestProductBySoldRate.forEach(data1 =>{
                proarry.push(new BestProductBySoldRateDetails(data1));
            });
            this.BestProductBySoldRate = proarry;
        }
        this.CollectionAndCreditDetails = new CollectionAndCreditDetails(data.objCollectionAndCreditByOrgId)
    }


}

export class CollectionAndCreditDetails{
    TotalBalance:number;
    Credit:number;
    Collection:number;
    TotalPaybleBalance:number;

    constructor(data:any){
        this.TotalBalance = data.TotalBalance;
        this.Credit = data.Credit;
        this.Collection = data.Collection;
        this.TotalPaybleBalance = data.TotalPaybleBalance;
    }
}

export class CollectionAndCreditRetailerDetails{
    OpeningBalance:number;
    TotalBillAmount:number;
    TotalCollection:number;
    TotalCreditLimit:number;
    UsedCreditBalance:number;
    AvailableBalance:number;
    CollectedAmountIncheque:number;
    CollectedAmountInCash:number;
    constructor(data:any){
        this.OpeningBalance = data.OpeningBalance;
        this.TotalBillAmount = data.TotalBillAmount;
        this.TotalCollection = data.TotalCollection;
        this.TotalCreditLimit = data.TotalCreditLimit;
        this.UsedCreditBalance = data.UsedCreditBalance;
        this.AvailableBalance = data.AvailableBalance;
        this.CollectedAmountIncheque = data.CollectedAmountIncheque;
        this.CollectedAmountInCash = data.CollectedAmountInCash;
    }
}
export class DistributorDetails{
    DistributorName:string;
    DistributorGSTNo:string;
    Address1:string;
    City:string;
    State:string;
    Pin:string;
    MobileNo:string;
    constructor(data){
        this.DistributorName = data.DistributorName;
        this.DistributorGSTNo = data.DistributorGSTNo;
        this.Address1 = data.Address1;
        this.City = data.City;
        this.State = data.State;
        this.Pin = data.Pin;
        this.MobileNo = data.MobileNo;
    }
}

export class RetailerDetails{
    RetailerName:string;
    RetailerGSTNo:string;
    Address1:string;
    City:string;
    Dist:string;
    State:string;
    Pin:string;
    MobileNo:string;
    Email:string;
    constructor(data){
        this.RetailerName = data.RetailerName;
        this.RetailerGSTNo = data.RetailerGSTNo;
        this.Address1 = data.Address1;
        this.City = data.City;
        this.Dist = data.DistrictName;
        this.State = data.State;
        this.Pin = data.Pin;
        this.MobileNo = data.MobileNo;
        this.Email = data.Email;
    }
}

export class ReportDetailsByRetailerId{
    CollectionAndCreditByOrg:CollectionAndCreditRetailerDetails;
    lstTransactionDetails:TransactionReportDetails[];
    lstCancelTransactionDetails:TransactionReportDetails[];
    lstReturnTransactionDetails:TransactionReportDetails[];
    FinalBillDetails: FinalBillDetails;
    FinalCancelBillDetails: FinalBillDetails;
    FinalReturnBillDetails: FinalBillDetails;
    objRetailerPresonalDetails:RetailerDetails;
    constructor(data){
        this.CollectionAndCreditByOrg = new CollectionAndCreditRetailerDetails(data.CollectionAndCreditByOrg);
        this.lstTransactionDetails = data.lstTransactionDetails;
        this.lstCancelTransactionDetails = data.lstCancelTransactionDetails
        this.lstReturnTransactionDetails = data.lstReturnTransactionDetails;
        this.FinalBillDetails = new FinalBillDetails(data.finalBillDetails);
        this.FinalCancelBillDetails = new FinalBillDetails(data.finalCancelBillDetails);
        this.FinalReturnBillDetails = new FinalBillDetails(data.finalReturnBillDetails);
        this.objRetailerPresonalDetails = new RetailerDetails(data.objRetailerPresonalDetails)
    }

}
export class SupplierLedgerReport{
    finalinvoicetotal:finalinvoicetotal;
    supplierReportDetails:supplierReportDetails[];
    finalSupplierCancel:finalSupplierCancel;
    finalReturnDebitNote:finalReturnDebitNote;
    supplierCancelDetails:supplierCancelDetails[];
    supplierReturns:supplierReturns[];
    supplierProductWiseDetails:supplierProductWiseDetails[];
   
    constructor(data){
        this.finalinvoicetotal = new finalinvoicetotal(data.finalinvoicetotal);
        this.finalSupplierCancel = new finalSupplierCancel(data.finalSupplierCancel);
        this.finalReturnDebitNote = new finalReturnDebitNote(data.finalReturnDebitNote);
        this.supplierReportDetails = data.supplierReportDetails;
        this.supplierCancelDetails = data.supplierCancelDetails;
        this.supplierReturns = data.supplierReturns;
        this.supplierProductWiseDetails = data.productwisesup;
        
    }

}
export class supplierProductWiseDetails{
    ProductName:string;
    PurchaseCost:number;
    PurchasePercentage:string;
    Receiveqty:number;
    TotalQuantity_Available:number;
    Total_Intransit:number;
}
export class supplierReportDetails{
    BillNo:string;
    InvoiceAmount:number;
    InvoiceNo:number;
    InvoiceDate:Date;
    CarriedBalance:number;
    Supplierid:string;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    PaidAmount:number;
}
export class supplierCancelDetails{
    BillNo:string;
    InvoiceAmount:number;
    InvoiceNo:number;
    InvoiceDate:Date;
    CarriedBalance:number;
    Supplierid:string;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    PaidAmount:number;
}
export class supplierReturns{
    PurchaseOrder_ID:string;
    Returnprice:number;
    InvoiceNo:number;
    ReturnDate:Date;
    CarriedBalance:number;
    Supplierid:string;
    CGST_AMOUNT:number;
    SGST_AMOUNT:number;
    IGST_AMOUNT:number;
    PaidAmount:number;
}
export class finalinvoicetotal{
    TotalTaxableAmt:number;
    Subtotal:number;
    GST_Amount:number;
    CGST_Amount: number;
    SGST_Amount: number;
    IGST_Amount: number;
    CESS_Amount: number;
    Discount: number;
    NonGst_Tax: number;
    InvoiceAmount:number;
    RoundUp:number;
    TotalTaxValueWords:string;
    Words:string;
    constructor(data:any){
        this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
        this.Subtotal = data.Subtotal;
        this.GST_Amount = data.GST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.CESS_Amount = data.CESS_Amount;
        this.Discount = data.Discount;
        this.NonGst_Tax = data.NonGst_Tax;
        this.InvoiceAmount = data.InvoiceAmount;
        this.RoundUp = data.RoundUp;
        this.TotalTaxValueWords = data.TotalTaxValueWords;
        this.Words = data.Words;
    }
}
export class finalSupplierCancel{
    Subtotal:number;
    GST_Amount:number;
    CGST_Amount: number;
    SGST_Amount: number;
    IGST_Amount: number;
    CESS_Amount: number;
    Discount: number;
    NonGst_Tax: number;
    InvoiceAmount:number;
    constructor(data:any){
        this.Subtotal = data.Subtotal;
        this.GST_Amount = data.GST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.CESS_Amount = data.CESS_Amount;
        this.Discount = data.Discount;
        this.NonGst_Tax = data.NonGst_Tax;
        this.InvoiceAmount = data.InvoiceAmount;
    }
}
export class finalReturnDebitNote{
    TotalTaxableAmt:number;
    SubTotal:number;
    GST_AMOUNT:number;
    CGST_AMOUNT: number;
    SGST_AMOUNT: number;
    IGST_AMOUNT: number;
    CESS_Amount: number;
    Discount_Amount: number;
    Tax_Amount: number;
    Returnprice:number;
    RoundOff:number;
    TotalTaxValueWords:string;
    Words:string;
    constructor(data:any){
        this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
        this.SubTotal = data.SubTotal;
        this.GST_AMOUNT = data.GST_AMOUNT;
        this.CGST_AMOUNT = data.CGST_AMOUNT;
        this.SGST_AMOUNT = data.SGST_AMOUNT;
        this.IGST_AMOUNT = data.IGST_AMOUNT;
        this.CESS_Amount = data.CESS_Amount;
        this.Discount_Amount = data.Discount_Amount;
        this.Tax_Amount = data.Tax_Amount;
        this.RoundOff = data.RoundOff;
        this.Returnprice = data.Returnprice;
        this.TotalTaxValueWords = data.TotalTaxValueWords;
        this.Words = data.Words;
    }
}
export class ReportDetailsByDistributorId{
    CollectionAndCreditByOrg:CollectionAndCreditRetailerDetails;
    lstTransactionDetails:TransactionReportDetails[];
    lstCancelTransactionDetails:TransactionReportDetails[];
    lstReturnTransactionDetails:TransactionReportDetails[];
    FinalBillDetails: FinalBillDetails;
    FinalCancelBillDetails: FinalBillDetails;
    FinalReturnBillDetails: FinalBillDetails;
    objDistributorPresonalDetails:DistributorDetails;
    constructor(data){
        this.CollectionAndCreditByOrg = new CollectionAndCreditRetailerDetails(data.CollectionAndCreditByOrg);
        this.lstTransactionDetails = data.lstTransactionDetails;
        this.lstCancelTransactionDetails = data.lstCancelTransactionDetails;
        this.lstReturnTransactionDetails = data.lstReturnTransactionDetails;
        this.FinalBillDetails = new FinalBillDetails(data.finalBillDetails);
        this.FinalCancelBillDetails = new FinalBillDetails(data.finalCancelBillDetails);
        this.FinalReturnBillDetails = new FinalBillDetails(data.finalReturnBillDetails);
        this.objDistributorPresonalDetails = new DistributorDetails(data.objRetailerPresonalDetails)
    }

}

export class ProfitLossReportByDate{
    SoldCost:number;
    PurchaseCost:number;
    Damagecost:number;
    ReturnProductCost:number;
    Profit:number;
    Loss: number;
    Collection:number;
    TotalExpense:number;
    lstTransactionDetails:TransactionReportDetails[];
    lstCancelTransactionDetails:TransactionReportDetails[];
    lstReturnTransactionDetails:TransactionReportDetails[];
    lstItemWiseProfitLossDetails:ItemWiseProfitLoss[];
    lstDamageproductDetails: DamageProductDetails[];
    FinalBillDetails: FinalBillDetails;
    FinalCancelBillDetails: FinalBillDetails
    FinalReturnBillDetails: FinalBillDetails;

    constructor(data){
    this.SoldCost = data.SoldCost;
    this.PurchaseCost = data.PurchaseCost;
    this.Damagecost = data.Damagecost;
    this.ReturnProductCost = data.ReturnProductCost;
    this.Profit = data.Profit;
    this.Loss = data.Loss;
    this.Collection = data.Collection;
    this.TotalExpense= data.TotalExpense;
    this.lstTransactionDetails = data.lstTransactionDetails;
    this.lstCancelTransactionDetails = data.lstCancelTransactionDetails;
    this.lstReturnTransactionDetails = data.lstReturnTransactionDetails;
    this.lstDamageproductDetails = data.lstDamageproductDetails;
    this.FinalBillDetails = new FinalBillDetails(data.finalBillDetails);
    this.FinalCancelBillDetails= new FinalBillDetails(data.finalCancelBillDetails);
    this.FinalReturnBillDetails = new FinalBillDetails(data.finalReturnBillDetails);
     this.lstItemWiseProfitLossDetails = data.lstprofitLoss;   
    }

}

export class DamageProductDetails{
    ProductId:number;
    ReportDate:Date;
    damageqty:number;
    ProductName:string;
    ProductCode:string;
    PurchaseCostPerUnit:number;
    NoofUnitPerPacket:number;
    DamagePackedQty:number;
    DamageLooseQty:number;
    TotalDamageCost:number;
}

export class ItemWiseProfitLoss{
    ProductCode:number;
    ProductName:String;
    Receiveqty:number;
    PurchaseNet_weight:number;
    PurchaseGross_weight:number;
    SalesNet_weight:number;
    SalesGross_weight:number;
    PurchaseCGST_Amount:number;
    PurchaseCGST_Percentage:number;
    PurchaseGSTAmount:number;
    PurchaseGSTPercentage:number;
    PurchaseIGST_Amount:number;
    PurchaseIGST_Percentag:number;
    PurchaseSGST_Amount:number;
    PurchaseSGST_Percentage:number;
    PurchaseAmount:number;
    AveragePurchasePerItem:number;
    AveragePurchasePercentagePerItem:number;

    SalesAmount:number;
    SalesQuantity:number;
    SalesCGSTPercentage:number;
    SalesCGST_Amount:number;
    SalesGSTPercentag:number;
    SalesGST_Amount:number;
    SalesIGSTPercentage:number;
    SalesIGST_Amount:number;
    SalesSGSTPercentage:number;
    SalesSGST_Amoun:number;
    AverageSalesPerItem:number;
    AvrageSalesPercentagePerItem:number;
    AvgProfitLoss:number;
    AvgProfitLossPercentage:number;
    ItemProfitLos:number;
    ProfitLossPercentage:number;
}
export class TransactionReportDetails{
    TransactionId:number;
    Date:Date;
    AmountPaid:number;
    TotalAmount:number;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    GST_Amount:number;
    Carried_Balance:number;
    Balance:number;
}
export class TransactionProductDetails{
    TransactionId:number;
    productid:number;
    Date:Date;
    ProductName:string;
    MetricUnit:string;
    MetricUnitShortName:string;
    HSNCODE:string;
    Quantity:number;
    Base_Amount:number;
    Rate:number;
    TotalAmount:number;
    PackedQty:number;
    LooseQty:number;
    PackedRate:number;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    GSTPercentage:number;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    GST_Amount:number;
    Discount_Amount:number;
    AvailableStock:number;
    AvailableStockPackedQty:number;
    AvailableStockLooseQty:number;
    Gross_weight:number;
    Net_weight:number;
    constructor(data:any){
        this.TransactionId = data.TransactionId;
        this.productid = data.productid
        this.Date = data.Date;
        this.ProductName = data.ProductName;
        this.MetricUnit = data.MetricUnit;
        this.MetricUnitShortName = data.MetricUnitShortName;
        this.HSNCODE = data.HSNCODE;
        this.Quantity = data.Quantity;
        this.Base_Amount = data.Base_Amount || 0;
        this.Rate = data.Rate || 0;
        this.TotalAmount = data.TotalAmount || 0;
        this.PackedQty = data.PackedQty;
        this.LooseQty = data.LooseQty;
        this.PackedRate = data.PackedRate;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.GSTPercentage = data.GSTPercentage || 0;
        this.CGST_Amount = data.CGST_Amount || 0;
        this.SGST_Amount = data.SGST_Amount || 0;
        this.IGST_Amount = data.IGST_Amount || 0;
        this.GST_Amount = data.GST_Amount || 0;
        this.Discount_Amount = data.Discount_Amount || 0;
        this.AvailableStock = data.AvailableStock;
        this.AvailableStockPackedQty = data.AvailableStockPackedQty;
        this.AvailableStockLooseQty = data.AvailableStockLooseQty;
        this.Gross_weight = data.Gross_weight;
        this.Net_weight = data.Net_weight;
    }

}

export class TransactionProductDetailsByHSNCode{
    HSNCODE:string;
    CGSTPercentage:number;
    SGSTPercentage:number;
    GSTPercentage:number;
    IGSTPercentage:number;
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    GST_Amount:number;
    constructor(data:any){
        this.HSNCODE = data.HSNCODE;
    this.CGSTPercentage = data.CGSTPercentage;
    this.SGSTPercentage = data.SGSTPercentage;
    this.GSTPercentage = data.GSTPercentage;
    this.IGSTPercentage = data.IGSTPercentage;
    this.CGST_Amount = data.CGST_Amount || 0;
    this.SGST_Amount = data.SGST_Amount || 0;
    this.IGST_Amount = data.IGST_Amount || 0;
    this.GST_Amount = data.GST_Amount || 0;
    }
}

export class BestRetailerDetails{
    RetailerName:string;
    TotalSoldCost:number;
    RetaileSoldCost:number;
    RetaileSoldPercentage:number;
}
export class BestDistributorDetails{
    DistributorName:string;
    TotalSoldCost:number;
    DistributorSoldCost:number;
    DistributorPercentage:number;

}

export class BestProductBySoldRateDetails{
    ProductName:string;
    TotalSoldCost:number;
    SoldCost:number;
    ProductSoldPercentageByRate:number;
    chartColor:string;
    SoldQTY:number;
    Discount_Amount:number;
    GST_Amount:number;
    PackedQTY:number;
    LooseQTY:number;
    Gross_weight:number;
    Net_weight:number;
    constructor(data){
        this.ProductName = data.ProductName;
        this.TotalSoldCost = data.TotalSoldCost || 0;
        this.SoldCost = data.SoldCost || 0;
        this.ProductSoldPercentageByRate = data.ProductSoldPercentageByRate;
        this.Discount_Amount = data.Discount_Amount || 0;
        this.GST_Amount = data.GST_Amount || 0;
        this.SoldQTY = data.SoldQTY;
        this.PackedQTY = data.PackedQTY;
        this.LooseQTY = data.LooseQTY;
        this.Gross_weight  = data.Gross_weight || 0;
        this.Net_weight  = data.Net_weight || 0;
    }
}

export class BestProductBySoldQTYDetails{
    ProductName:string;
    TotalSoldQTY:number;
    SoldQTY:number;
    ProductSoldPercentageByQTY:number;
    chartColor:string;
    Discount_Amount:number;
    GST_Amount:number;
}
export class    FinalBillDetails{
    TotalTaxableAmt:number;
    SubTotal:number;
    GST_Amount:number;
    SGST_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    Discount_Amount:number;
    Round_Off:number;
    Total:number;
    TotalInWords:string;
    GstInWords:string;
    StartDate:Date;
    EndDate:Date;
    Cess_Amount:number;
    Tax_Amount:number;
constructor(data){
    this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
    this.SubTotal = data.SubTotal;
    this.GST_Amount = data.GST_Amount;
    this.SGST_Amount = data.SGST_Amount;
    this.IGST_Amount = data.IGST_Amount;
    this.CGST_Amount = data.CGST_Amount;
    this.Discount_Amount = data.Discount_Amount;
    this.Round_Off = data.Round_Off;
    this.Total = data.Total;
    this.TotalInWords = data.Words;
    this.GstInWords=data.GstInWords;
    this.StartDate = data.StartDate;
    this.EndDate = data.EndDate;
    this.Cess_Amount = data.Cess_Amount;
    this.Tax_Amount = data.Tax_Amount;

}
}
export class HsnFinal{
    CGST_Amount:number;
    SGST_Amount:number;
    IGST_Amount:number;
    GST_Amount:number;
    GstInWords:string;

constructor(data){
    this.CGST_Amount = data.CGST_Amount;
    this.SGST_Amount = data.SGST_Amount;
    this.IGST_Amount = data.IGST_Amount;
    this.GST_Amount = data.GST_Amount;
    this.GstInWords=data.GstInWords;
   
}
}


export class PurchaseInvoiceReport{
  lstProductWise:ProductWiseInvoicePO[]=[];
  lstDateWise:DateWiseInvoicePO[]=[];
  lstHSNCOdeWise:HSNCOdeWiseInvoicePO[]=[];
  lstTransactionWise:TransactionWiseInvoicePO[]=[];
  SubtotalDetails:POInvoiceReportSubtotalDetails;
  constructor(data){
    this.lstProductWise = data.lstProductWise;
    if(this.lstProductWise && this.lstProductWise.length > 0){
      let proarry = [];
      this.lstProductWise.forEach(data1 =>{
          proarry.push(new ProductWiseInvoicePO(data1));
      });
      this.lstProductWise = proarry;
  }
    this.lstDateWise = data.lstDateWise;
    if(this.lstDateWise && this.lstDateWise.length > 0){
      let proarry = [];
      this.lstDateWise.forEach(data1 =>{
          proarry.push(new DateWiseInvoicePO(data1));
      });
      this.lstDateWise = proarry;
  }

    this.lstHSNCOdeWise = data.lstHSNCOdeWise;
    if(this.lstHSNCOdeWise && this.lstHSNCOdeWise.length > 0){
      let proarry = [];
      this.lstHSNCOdeWise.forEach(data1 =>{
          proarry.push(new HSNCOdeWiseInvoicePO(data1));
      });
      this.lstHSNCOdeWise = proarry;
  }

    this.lstTransactionWise = data.lstTransactionWise;
    if(this.lstTransactionWise && this.lstTransactionWise.length > 0){
      let proarry = [];
      this.lstTransactionWise.forEach(data1 =>{
          proarry.push(new TransactionWiseInvoicePO(data1));
      });
      this.lstTransactionWise = proarry;
  }

  this.SubtotalDetails = new POInvoiceReportSubtotalDetails(data._SubtotalDetails) ;
  }

}
export class StockReport{
  totalStockValue : totalStockValue;
  stockProductDetails:stockProductDetails[]=[];
 
  constructor(data){
    this.totalStockValue = new totalStockValue(data.lstts) ;
    this.stockProductDetails = data.lstdt;
    if(this.stockProductDetails && this.stockProductDetails.length > 0){
      let proarry = [];
      this.stockProductDetails.forEach(data =>{
          proarry.push(new stockProductDetails(data));
      });
      this.stockProductDetails = proarry;
  }  
  }
}
export class totalStockValue{
    TotalStockValue:number;
    constructor(data){
        this.TotalStockValue = data.TotalStockValue;
    }
}
export class stockProductDetails{
    ProductName:string;
    ProductCode:string;
    StockQuantity:number;
    Gross_weight:number;
    Net_weight:number;
    LowStock_Levels:number;
    StockValue:number;
    LowStockStatus:string;
    ManufacturerName:string;
    constructor(data){
      this.ProductName = data.ProductName;
      this.ProductCode = data.ProductCode;
      this.StockQuantity  = data.StockQuantity;
      this.Gross_weight  = data.Gross_weight;
      this.Net_weight  = data.Net_weight;
      this.LowStock_Levels = data.LowStock_Levels;
      this.StockValue = data.StockValue;
      this.LowStockStatus = data.LowStockStatus;
      this.ManufacturerName = data.ManufacturerName;
    }
  }
export class POInvoiceReportSubtotalDetails{
    TotalTaxableAmt:number;
    SubTotal:number;
    GST_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    SGST_Amount:number;
    Cess_Amount:number;
    Discount_Amount:number;
    Total:number;
    StartDate:Date;
    EndDate:Date;
    Tax_Amount:number;
    RoundOff:number;

    constructor(data){
        this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
        this.SubTotal = data.SubTotal;
        this.GST_Amount = data.GST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.Cess_Amount = data.Cess_Amount;
        this.Discount_Amount = data.Discount_Amount;
        this.Total = data.Total;
        this.StartDate = data.StartDate;
        this.EndDate = data.EndDate;
        this.Tax_Amount = data.Tax_Amount || 0;
        this.RoundOff = data.Round_Off;
    }
}
export class ProductWiseInvoicePO{
  Name:string;
  SoldPercentage:number;
  Receiveqty:number;
  SoldCost:number;
  Gross_weight:number;
  Net_weight:number;
  constructor(data){
    this.Name = data.Name;
    this.Receiveqty = data.Receiveqty;
    this.SoldCost  = data.SoldCost;
    this.Gross_weight  = data.Gross_weight || 0;
    this.Net_weight  = data.Net_weight || 0;
    this.SoldPercentage = +data.SoldPercentage || 0;
  }
}

export class DateWiseInvoicePO{
  InvoiceNo:number;
  Billno:number;
  orderId:string;
  BillDate:string;
  Item:string;
  SupplierName:string;
  ContactNo:string;
  Gst:number;
  ReceiveQty:number;
  OrderQty:number;
  Gross_weight:number;
  Net_weight:number;
  Units:string;
  MetricUnitShortName:string;
  UnitPrice:number;
  Discount:number;
  Total:number;
  NonGst_Tax:number;
  Non_GstAmount:number;
  DiscountPercentage:number;

  constructor(data){
    this.InvoiceNo = data.InvoiceNo;
    this.Billno = data.Billno;
    this.orderId = data.orderId;
    this.BillDate = data.BillDate;
    this.Item = data.Item;
    this.SupplierName = data.SupplierName;
    this.ContactNo = data.ContactNo;
    this.Gst = data.Gst;
    this.ReceiveQty = data.ReceiveQty;
    this.OrderQty = data.OrderQty;
    this.Gross_weight = data.Gross_weight;
    this.Net_weight = data.Net_weight;
    this.Units = data.Units;
    this.MetricUnitShortName = data.MetricUnitShortName;
    this.UnitPrice = data.UnitPrice;
    this.Discount = data.Discount;
    this.Total = data.Total;
    this.NonGst_Tax = data.NonGst_Tax;
    this.Non_GstAmount = data.Non_GstAmount;
    this.DiscountPercentage = data.DiscountPercentage;
  }

}


export class HSNCOdeWiseInvoicePO{
  HSNCOde:string;
  CGSTPercentage:number;
  CGSTAmount:number;
  SGSTPercentage:number;
  SGSTAmount:number;
  IGSTPercentage:number;
  IGSTAmount:number;
  TotalTax:number;
  GSTAmount:number;
  GSTPercentage:number;
  NonGst_Tax:number;
  Discount_Amount:number;
  Discount_Percentage:number;
  constructor(data){
    this.HSNCOde = data.HSNCOde;
    this.CGSTPercentage = data.CGSTPercentage;
    this.CGSTAmount = data.CGSTAmount;
    this.SGSTPercentage = data.SGSTPercentage;
    this.SGSTAmount = data.SGSTAmount;
    this.IGSTPercentage = data.IGSTPercentage;
    this.IGSTAmount = data.IGSTAmount;
    this.TotalTax = data.TotalTax;
    this.GSTAmount = data.GSTAmount  || 0;
    this.GSTPercentage = data.GSTPercentage;
    this.NonGst_Tax = data.NonGst_Tax;
    this.Discount_Amount = data.Discount_Amount;
    this.Discount_Percentage = data.Discount_Percentage;
  }
}
export class TransactionWiseInvoicePO{
  InvoiceNo:number;
  Approved_Date:string;
  TotalAmount:number;

  constructor(data){
    this.InvoiceNo = data.InvoiceNo;
    this.Approved_Date = data.Approved_Date;
    this.TotalAmount = data.TotalAmount;
  }
}
