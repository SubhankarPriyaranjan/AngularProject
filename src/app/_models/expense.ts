export class Expense{
    Id:number;
    Expense_ID:number;
    Exp_Name:string;
    Category_ID:number;
    Category_Name:string;
    Note:string;
    Amount:number;
    IsNewData:boolean;
    Payment_Mode:number=1;
    Payment_Mode_Name:string;
    IsDirect:boolean;
    expenseDate=new Date();
    Date=new Date(this.expenseDate+"UTC").toISOString().substring(0, 10);
}
export class ExpenseDetails{
    Id:number;
    Expense_ID:number;
    Exp_Name:string;
    Category_ID:number;
    Category_Name:string;
    Note:string;
    Amount:number;
    IsNewData:boolean;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    Payment_Mode_Name:number;
    Payment_Mode:string;
     Date:string;
     IsDirect:boolean;
    constructor(data){
        this.Id= data.Id;
        this.Expense_ID=data.Expense_ID;
        this.Exp_Name= data.Exp_Name;
        this.Category_ID=data.Category_ID;
        this.Category_Name=data.Category_Name;
        this.Note=data.Note;
        this.Amount=data.Amount;
        this.CreatedBy=data.CreatedBy;
        this.CreatedOn=data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.IsNewData = data.IsNewData;
         this.Payment_Mode = data.Payment_Mode;
         this.Date = data.Date;
         this.IsDirect= data.IsDirect;
         this.Payment_Mode_Name=data.Payment_Mode_Name;

    }
}

export class ExpenseCategory{
    Id:number;
    Name:string;
}