export class Deposite {
    Date: Date;
    Party: string;
    Payment_Mode: number = 1;
    Received: number;
    Balance: number;
    Narration: string;
}

export class Withdraw {
    Date: Date;
    Party: string;
    Payment_Mode: number;
    Paid: number;
    Balance: number;
    Narration: string;
}

export class CurrentBalance {
    CurrentBalance: number;
    Orgid: number;
    CreatedBy: string;
    CreatedOn: Date;
    ModifiedBy: string;
    ModifiedOn: Date;
    constructor(data) {
        data.currentBalance = data.CurrentBalance;
        data.Orgid = data.Orgid;
        data.CreatedBy = data.CreatedBy;
        data.CreatedOn = data.CreatedOn;
        data.ModifiedBy = data.ModifiedBy;
        data.ModifiedOn = data.ModifiedOn;
    }
}

export class CashBankAllDetails {
    BankDetails: CashBankDetails[];
    CashDetails: CashBankDetails[];
    TotalCashBank: CashBankDetails[];
    TotalDetails: CashBankTotalDetails;

    constructor(data) {
        this.BankDetails = data.lstBank;
        this.CashDetails = data.lstCash;
        this.TotalCashBank = data.lstTotal;
        this.TotalDetails = new CashBankTotalDetails(data._TotalDetails);
        if(this.BankDetails && this.BankDetails.length){
            let proarry= []
            this.BankDetails.forEach(data1 =>{
              proarry = [...proarry,new CashBankDetails(data1)]
            });
            this.BankDetails = proarry;
        }
        if(this.CashDetails && this.CashDetails.length){
            let proarry= []
            this.CashDetails.forEach(data1 =>{
              proarry = [...proarry,new CashBankDetails(data1)]
            });
            this.CashDetails = proarry;
        }
        if(this.TotalCashBank && this.TotalCashBank.length){
            let proarry= []
            this.TotalCashBank.forEach(data1 =>{
              proarry = [...proarry,new CashBankDetails(data1)]
            });
            this.TotalCashBank = proarry;
        }
    }
}

export class CashBankDetails {
    Date: Date;
    AccountType: string;
    AccountName: string;
    Transaction_Id: number;
    Party: string;
    PaymentMode: number;
    Payment_Mode_Name: string;
    Paid: number;
    Received: number;
    Balance: number;
    Narration : string;
    constructor(data) {
        this.Date = data.Date;
        this.AccountType = data.AccountType;
        this.AccountName = data.AccountName;
        this.Transaction_Id = data.Transaction_Id;
        this.Party = data.Party;
        this.PaymentMode = data.PaymentMode;
        this.Payment_Mode_Name = data.Payment_Mode_Name;
        this.Paid = data.Paid;
        this.Received = data.Received;
        this.Balance = data.Balance;
        this.Narration = data.Narration;
    }
}

export class CashBankTotalDetails {
    Cash: number;
    Bank: number;
    Total: number;
    constructor(data) {
        if(data){
        this.Cash = data.Cash;
        this.Bank = data.Bank;
        this.Total = data.Total;
        }
    }
}