export class Promotion{
    Promotion_Id:number;
    OrgId:number;
    Status:number;
    Exclusive:number;
    PerOrder_LMT:number;
    PerUser_LMT:number;
    Total_LMT:number;
    IsCodeRequired:number = 1;
    MinAmtRequired:number;
    MaxRedeemAmt:number;
    StartDate:Date;
    EndDate:Date;
    TGTSales:number;
    Name:string;
    Promo_Description:string;
    PromoCode:string;
    CreatedOn:Date;
    CreatedBy:string;
    ModifiedOn:Date;
    ModifiedBy:string;
}
export class Promo_Status{
    active:number;
    marked_for_deletion:number;
    suspended:number;
    obsolete:number;
    activating:number;
    archived:number;
}

export class PromotionDetails{
    Promotion_Id:number;
    Status:number;
    PromoStatus:string;
    Exclusive:number;
    PerOrder_LMT:number;
    PerUser_LMT:number;
    Total_LMT:number;
    IsCodeRequired:number = 1;
    MinAmtRequired:number;
    MaxRedeemAmt:number;
    StartDate:Date;
    EndDate:Date;
    TGTSales:number;
    Name:string;
    Promo_Description:string;
    PromoCode:string;
    CreatedOn:Date;
    CreatedBy:string;
    ModifiedOn:Date;
    ModifiedBy:string;
    constructor(data:any){
        this.Promotion_Id = data.Promotion_Id;
        this.Status = data.Status;
        this.PromoStatus = data.PromoStatus;
        this.Exclusive = data.Exclusive;
        this.PerOrder_LMT = data.PerOrder_LMT;
        this.PerUser_LMT = data.PerUser_LMT;
        this.Total_LMT = data.Total_LMT;
        this.IsCodeRequired = data.IsCodeRequired;
        this.MinAmtRequired = data.MinAmtRequired;
        this.MaxRedeemAmt = data.MaxRedeemAmt;
        this.StartDate = data.StartDate;
        this.EndDate = data.EndDate;
        this.TGTSales = data.TGTSales;
        this.Name = data.Name;
        this.Promo_Description = data.Promo_Description;
        this.PromoCode = data.PromoCode;
        this.CreatedOn = data.CreatedOn;
        this.CreatedBy = data.CreatedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.ModifiedBy = data.ModifiedBy;
    }
}