export class EMI{
    Id:number;
    EMI_no:number;
    Amount:number=0;
    emiPercentage:number=0;
    Transaction_Id:number;
    Due_date:Date=null;
    Paid_Date:Date;
    Amount_Paid:number;
    TotalBillAmount:number;
}
export class createEmiModal{
    emidetails:EMI[];
}
export class EmiPaymentDetails{
    UserId:string;
    RetailerUserId:string;
    transactionId:string;
    transactionDate:string;
    previousBalance:number=0;
    EmiDetails= new EMI();
    GrandTotal:number=0
}

export class EmiDetails{
    Id:number;
    EMI_no:number;
    Amount:number=0;
    Transaction_Id:number;
    Due_date:Date=null;
    Paid_Date:Date;
    Amount_Paid:number;
    TotalBillAmount:number;
    Status:string;
    CreatedBy:string;
    ModifiedBy:string;
    CreatedOn:Date;
    ModifiedOn:Date;
    PaymentSchedule:string;
    EMIStatus:string;
    Dayleft:string;
    IsPay:boolean;

    constructor(data:any){
        this.Id = data.Id;
        this.EMI_no = data.EMI_no;
        this.Amount = data.Amount;
        this.Transaction_Id = data.Transaction_Id;
        this.Due_date = data.Due_date;
        this.Paid_Date = data.Paid_Date;
        this.Amount_Paid = data.Amount_Paid;
        this.TotalBillAmount = data.TotalBillAmount;
        this.Status = data.Status;
        this.CreatedBy = data.CreatedBy;
        this.ModifiedBy = data.ModifiedBy;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedOn = data.ModifiedOn;
        this.PaymentSchedule = data.PaymentSchedule;
        this.EMIStatus = data.EMIStatus;
        this.Dayleft = data.Dayleft;
        this.IsPay=data.IsPay;

    }
   
}

