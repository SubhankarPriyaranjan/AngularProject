
import { BillingFinalBillDetails } from "./account";
import { OrganisationPresonalDetails } from "./creditNote";



export class DebitNoteDetails{
    Totalrowcount:number;
    AllreturnDebits:ReturnDebitNoteDetails[]=[];
    constructor(data){
        this.Totalrowcount = data.Totalrowcount;
        this.AllreturnDebits = data.AllreturnDebits;

        if(this.AllreturnDebits && this.AllreturnDebits.length){
            let proarry= []
            this.AllreturnDebits.forEach(data1 =>{
              proarry = [...proarry,new ReturnDebitNoteDetails(data1)]
            });
            this.AllreturnDebits = proarry;
        }
    }
}

export class ReturnDebitNoteDetails{
    DebitNoteId:string;
    PurchaseOrder:string;
    TotalReturnCredit:number;
    ReturnMode:string;
    ReturnStatus:string;
    Return_date:Date;
    Return_Message:string;
    usertype:number;
    SupplierPresonalDetails:SupplierPresonalDetails;
    RetailerPresonalDetails:any;
    CustomerPresonalDetails:any;
    OrganisationPresonalDetails:OrganisationPresonalDetails;
    TransactionReturn_ProductDetails:TransactionReturn_ProductDetails[] = [];
    finalBillDetails:BillingFinalBillDetails;
  IsNewData: boolean;
    constructor(data){
        this.DebitNoteId = data.DebitNoteId;
        this.PurchaseOrder = data.PurchaseOrder;
        this.TotalReturnCredit = data.TotalReturnCredit;
        this.ReturnMode = data.ReturnMode;
        this.ReturnStatus = data.ReturnStatus;
        this.Return_date = data.Return_date;
        this.Return_Message = data.Return_Message;
        this.usertype = data.usertype;
        this.SupplierPresonalDetails = new SupplierPresonalDetails(data.objSupplierPresonalDetails);
        this.RetailerPresonalDetails = data.objRetailerPresonalDetails;
        this.CustomerPresonalDetails = data.objCustomerPresonalDetails;
        this.OrganisationPresonalDetails = new OrganisationPresonalDetails(data.objOrganisationPresonalDetails)
       this.TransactionReturn_ProductDetails = data.lstTransactionReturn_ProductDetails;
       this.IsNewData = false;
       this.finalBillDetails = new BillingFinalBillDetails(data.finalBillDetails)
       if(this.TransactionReturn_ProductDetails && this.TransactionReturn_ProductDetails.length){
            let proarry= []
            this.TransactionReturn_ProductDetails.forEach(data1 =>{
              proarry = [...proarry,new TransactionReturn_ProductDetails(data1)]
            });
            this.TransactionReturn_ProductDetails = proarry;
        }
    }
}

export class SupplierPresonalDetails{
    SupplierName:string;
    GSTNo:string;
    Address1:string;
    City:string;
    State:string;
    Pin:number;
    MobileNo:string;
    constructor(data){
        this.SupplierName = data.SupplierName;
        this.GSTNo = data.GSTNo;
        this.Address1 = data.Address1;
        this.City = data.City;
        this.State = data.State;
        this.Pin = data.Pin;
        this.MobileNo = data.MobileNo;

    }
}



export class TransactionReturn_ProductDetails{
    ProductID:number;
    ProductName:string;
    ProductHSNCode:string;
    returntype:string;
    message:string;
    Quantity:number;
    SubTotal:number;
    GST_Amount:number;
    SGST_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    Discount:number;
    TotalReturncost:number;
    ReturnDate:Date;
    rate:number;
    percentage:number;
    MetricUnitShortName:string;
    constructor(data){
        this.ProductID = data.ProductID;
        this.ProductName = data.ProductName;
        this.ProductHSNCode = data.ProductHSNCode;
        this.returntype = data.returntype;
        this.message = data.message;
        this.Quantity = data.Quantity;
        this.SubTotal = data.SubTotal;
        this.GST_Amount = data.GST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount= data.IGST_Amount;
        this.Discount = data.Discount;
        this.TotalReturncost = data.TotalReturncost;
        this.ReturnDate = data.ReturnDate;
        this.rate = data.rate;
        this.percentage = data.percentage;
        this.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
    }

}

export class ReturnPurchaseDebitNoteDetails{
    lstDebitNoteDeails:ReturnDebitDetails[]=[];
    constructor(data){
        this.lstDebitNoteDeails = data.lstDebitNoteDeails;
    }
}
export class ReturnDebitDetails{
    ReturnMode:string;
    DebitNoteNo:string;
    date:Date;

}