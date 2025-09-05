export class Services{
    Id:number;
    OrgId:number;
    Service_Name:string;
    Service_Details:string;
    CGSTPercentage = 0;
    SGSTPercentage = 0;
    IGSTPercentage = 0;
    GSTPercentage = 0;
    Cost:number;
    IsNewData: boolean;
    HSNCode : string;
}

export class ServicesDetails{
    Id:number;
    OrgId:number;
    Service_Name:string;
    Service_Details:string;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    GSTPercentage:number;
    Cost:number;
    IsNewData: boolean;
    IsSelected: any;
    HSNCode: number;
    constructor(data){
        this.Id = data.Id;
        this.OrgId = data.OrgId;
        this.Service_Name = data.Service_Name;
        this.Service_Details = data.Service_Details;
        this.CGSTPercentage = data.CGSTPercentage;
        this.SGSTPercentage = data.SGSTPercentage;
        this.IGSTPercentage = data.IGSTPercentage;
        this.GSTPercentage = data.GSTPercentage;
        this.Cost = data.Cost;
        this.IsNewData = data.IsNewData;
        this.HSNCode = data.HSNCode;
    }

}

export class BillingSelectedServices{
    Id:number;
    BasicCost:number;
    Cost:number;
    Note:string;
    Service_Name:string;
    GSTPercentage:number;
    CGSTPercentage:number;
    SGSTPercentage:number;
    IGSTPercentage:number;
    CGSTAmount:number;
    SGSTAmount:number;
    IGSTAmount:number;
    GSTAmount:number;
    IsSelected: boolean;
    IsCostEdit: boolean;
    IsNoteEdit: boolean;
    Subtotal:number;
    exclusivePrice:number;
    InclusiveCost:number;
    ServiceBasePrice:number;
    HSNCode:number;
    Quantity:number;
    ServiceCost:number;
}
