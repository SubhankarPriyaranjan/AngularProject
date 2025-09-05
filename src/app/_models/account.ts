export class Bill_Payment{
    Orgid:number;
    Transaction_Id:number;
    Retailer_UserId:string;
    Amount:number = 0.00;
    Bank:string;
    Cheque_No:string;
    Cheque_Date:Date = null;
    Method_Id:number;
    Pay_to:string;
    MR_no:string;
    creditnoteId:string;
    creditNoteAmount:number;
    IsPaymentDone:boolean;
    Lastdigit:number;
    CardType:number;
    Payment_date: string;
}
export class Purchase_Payment{
    Orgid:number;
    Invoiceno:number;
    Supplier_UserId:string;
    Amount:number = 0.00;
    Payment_date : Date = null;
    Method_Id:number;
    onlineCardType:string;
    Credit_Card_Id:number ;
    Bank:string;
    Cheque_No:string;
    Cheque_Date:Date;
    Pay_to:string;
    MR_no:string;
    LastThreeCardNo:string;
    UpiId:string;
    CardOwnerName:string;
}
export class    BillingFinalBillDetails{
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
    CESS_Amount:number;
    Tax_Amount:number;
    IsTaxable:boolean;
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
    this.CESS_Amount = data.CESS_Amount;
    this.Tax_Amount = data.Tax_Amount;
    this.IsTaxable = data.IsTaxable;
    this.TotalTaxableAmt = data.TotalTaxableAmt || 0;
}
}
export class Card_type_Details{
    Card_ID: number;
    Card_Name: string;
constructor(data){
    this.Card_ID = data.Card_ID;
    this.Card_Name = data.Card_Name;

}

}