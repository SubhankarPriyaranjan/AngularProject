
import { BillingFinalBillDetails } from './account';
import { RetailerDetails } from './report';

export class ReturnTransactionDetails{
    TransactionId:string;
    Invoiceno:string;
    ReturnMode:string;
    ReturnModeId:number;
    ReturnTypeId:number;
    Message:string;
    productDetails:ReturnProduct[]=[]
    RoundOff:number;
}

export class CreditNoteDetails{
    ReturnMode:string;
    CreditNoteNo:string;
    date:Date;
}

export class ReturnSalesCreditDetails{
    lstCreditNoteDeails:CreditNoteDetails[];
}

export class ReturnProduct{
    ProductID:number;
    Quantity:number;
    Rate:number;
   constructor(data){
       this.ProductID = data.ProductID;
       this.Quantity = data.returnQty;
       this.Rate = data.Rate;
   }
}

export class ReturnProductDetails{
    ProductID:number;
    ProductName:string;
    Quantity:number;
    SubTotal:number;
    GST_Amount:number;
    SGST_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    Discount:number;
    TotalReturncost:number;
    ReturnDate:Date;
    ProductHSNCode:string;
    returntype:string;
    message:string;
    rate:number;
    percentage:number;

    constructor(data){
        this.ProductID = data.ProductID;
        this.ProductName = data.ProductName;
        this.Quantity = data.Quantity;
        this.SubTotal = data.SubTotal;
        this.GST_Amount = data.GST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.Discount = data.Discount;
        this.TotalReturncost = data.TotalReturncost;
        this.ReturnDate = data.ReturnDate;
        this.ProductHSNCode = data.ProductHSNCode;
        this.returntype = data.returntype;
        this.message = data.message;
        this.rate = data.rate;
        this.percentage = data.percentage;
    }

}

export class ReturnCreditNote{
    Totalrowcount:number;
    AllreturnCredits: ReturnCreditNoteDetails[]=[];
    constructor(data){
        this.Totalrowcount = data.Totalrowcount;
        this.AllreturnCredits = data.AllreturnCredits;
        if(this.AllreturnCredits && this.AllreturnCredits.length){
            let proarry= []
            this.AllreturnCredits.forEach(data1 =>{
              proarry = [...proarry,new ReturnCreditNoteDetails(data1)]
            });
            this.AllreturnCredits = proarry;
        }
    }

}
export class ReturnCreditNoteDetails{
    CreditNoteId:string;
    TransactionId:number;
    TotalReturnCredit:number;
    ReturnMode:string;
    ReturnStatus:string;
    Return_date:Date;
    usertype:number;
    objRetailerPresonalDetails:RetailerDetails;
    objOrganisationPresonalDetails:OrganisationPresonalDetails;
    objCollectionAndCreditByOrgId:CollectionAndCreditDetailsByOrg;
    lstTransactionReturn_ProductDetails:ReturnProductDetails[];
    objCustomerPresonalDetails:CustomerPresonalDetails;
    finalBillDetails:BillingFinalBillDetails;
    IsNewData: boolean;
    constructor(data){
        this.CreditNoteId = data.CreditNoteId;
        this.TransactionId = data.TransactionId;
        this.ReturnMode = data.ReturnMode;
        this.TotalReturnCredit = data.TotalReturnCredit;
        this.ReturnStatus = data.ReturnStatus;
        this.Return_date = data.Return_date;
        this.usertype = data.usertype;
        this.IsNewData = false;
        this.objRetailerPresonalDetails= new RetailerDetails(data.objRetailerPresonalDetails);
        this.objCustomerPresonalDetails = new CustomerPresonalDetails(data.objCustomerPresonalDetails);
        this.objOrganisationPresonalDetails = new OrganisationPresonalDetails(data.objOrganisationPresonalDetails);
    //    this.objCollectionAndCreditByOrgId = new CollectionAndCreditDetailsByOrg(data.objCollectionAndCreditByOrgId);
        this.finalBillDetails = new BillingFinalBillDetails(data.finalBillDetails);
        this.lstTransactionReturn_ProductDetails = data.lstTransactionReturn_ProductDetails;
        const products =[];
        if(this.lstTransactionReturn_ProductDetails && this.lstTransactionReturn_ProductDetails.length){
            this.lstTransactionReturn_ProductDetails.forEach(data1 =>{
                products.push(new ReturnProductDetails(data1))
            });
            this.lstTransactionReturn_ProductDetails = products;
        }
    }
}

export class CustomerPresonalDetails{
    CustomerName:string;
    MobileNo:string;
    GSTNo:string;
    Email:string;

    constructor(data){
        this.CustomerName = data.CustomerName;
        this.MobileNo = data.MobileNo;
        this.GSTNo = data.GSTNo;
        this.Email = data.Email;
    }
}

export class OrganisationPresonalDetails{
    OrganizationName:string;
    OrganizationGSTno:string;
    Address1:string;
    City:string;
    Dist:string;
    State:string;
    Pin:string;
    MobileNo:string;
    Email:string;

    constructor(data:any){
        this.OrganizationName = data.OrganizationName;
        this.OrganizationGSTno = data.OrganizationGSTno;
        this.Address1 = data.Address1;
        this.City = data.City;
        this.Dist = data.DistrictName;
        this.State = data.State;
        this.Pin = data.Pin;
        this.MobileNo = data.MobileNo;
        this.Email = data.Email;
    }

}

export class CollectionAndCreditDetailsByOrg{
    UsedBalance:number;
    AvailableBalance:number;
    Credit:number;
    constructor(data){
        this.UsedBalance = data.UsedBalance;
        this.AvailableBalance = data.AvailableBalance;
        this.Credit = data.Credit;
    }
}

export class Return_ProductAvailablility{
    ProductId:number;
    TotalQty:number;
    ReturnedQty:number;
    AvailableQty:number;

    constructor(data:any){
        this.ProductId = data.ProductId;
        this.TotalQty = data.TotalQty;
        this.ReturnedQty = data.ReturnedQty;
        this.AvailableQty = data.AvailableQty;
    }
}

export class CreditDebitNote{
    ReturnTypeId:number;
    ReturnMode:string;
    ReturnModeId:number;
    ReturnBilldetails:ReturnBilldetails[];
}

export class ReturnBilldetails{
    InvoiceNo:string;
    TransactionId:number;
    DebitorCreditNoteAmount:number;
    GSTAmount:number;
    GSTPercentage:number;
    Description:string;
    FirstName:string;
    LastName:string;
}

export class SearchCreditNoteDetails{
    CreditNoteId:string;
    TransactionId:number;
    TotalReturnCredit:number;
    AvailableCredit:number;
    ReturnMode:string;
    ReturnStatus:string;
    Return_date:Date;
    usertype:number;

}