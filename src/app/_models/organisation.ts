import { Address } from './user';
import { AddressDetails, JewelleryCatagory } from './Product';
import { BaseServiceAPI, DefaultImageUrl } from 'app/constants/AllConstrants';
import { FunctionUtils } from 'app/Utils';

export class Organisation {
    Name: string;
    ShortName: string;
    SubscriptionType: number;
    Phone: string;
    OtherIndustryName: string;
    PanOrTan: string ;
    EmailId: string;
    IndTypeId: number[];
    // GSTNo: string= '' ;
    // Address: Address;
    ImagePath:string;
    ImageLogoPath:string;
    ContactPerson:string;
    CINNumber:string;
    GSTTypeID: number;
    srcUrl : string;
    FirstName : string;
    LastName : string;
}
export class OrganisationDetails {
    Name: string;
    ShortName: string;
    SubscriptionType: number;
    Phone: string;
    OtherIndustryName: string;
    PanOrTan: string;
    EmailId: string;
    IndTypeId: number[] ;
    Address: Address;
    ProfileImagePath: string;
    LogoImagePath: string;
    ImageLogoPathUrl: string;
    ProfileImageUrl: string;
    LogoImageUrl: string;
    ContactPerson:string;
    GSTNo:string;
    lstIndustryDetails:IndustryDetails[]=[];
    lstBankDetails:BankDetails[]=[];
    lstUPIdetails:UpiDetails[]=[];
    SignatureImage: string;
    SignatureImageUrl: string;
    CINNumber:string;
    GSTType:string;
    GSTTypeID:number;
    constructor(data) {
        this.Name = data.Name;
        this.ShortName = data.ShortName;
        this.EmailId = data.EmailId;
        this.PanOrTan = data.PanOrTan;
        this.IndTypeId =   data.IndTypeId;
        this.OtherIndustryName = data.OtherIndustryName;
        this.Phone = data.Phone;
        this.SubscriptionType = data.SubscriptionType;
        this.Address = new AddressDetails(data.Address);
        this.ProfileImagePath= data.ImagePath;
        this.LogoImagePath = data.ImageLogoPath;
        this.ImageLogoPathUrl = ((data.ImageLogoPath) ? (BaseServiceAPI.BaseImageApi + data.ImageLogoPath):'');
        this.GSTNo = data.GSTNo;
        this.ContactPerson = data.ContactPerson;
        this.CINNumber = data.CINNumber;
        this.GSTType = data.GSTType;
        this.SignatureImage = data.SignatureImage;
        this.GSTTypeID = data.GSTTypeID;
        this.SignatureImageUrl = ((data.SignatureImage) ? (BaseServiceAPI.BaseImageApi + data.SignatureImage):'');
       // this.IndTypes = FunctionUtils.getIndustypes(this.IndTypeId);
            this.ProfileImageUrl = ((data.ImagePath) ? (BaseServiceAPI.BaseImageApi + data.ImagePath):(DefaultImageUrl.OrgProfileUrl))
            this.LogoImageUrl = ((data.ImageLogoPath) ? (BaseServiceAPI.BaseImageApi + data.ImageLogoPath): (DefaultImageUrl.OrgLogoUrl));  
        this.lstIndustryDetails = data.lstIndustryDetails;
        this.lstBankDetails = data.lstBankDetails;
        this.lstUPIdetails = data.lstUPIdetails;
        if(this.lstBankDetails && this.lstBankDetails.length){
        const proarry = [];
        this.lstBankDetails.forEach(data1 =>{
            proarry.push(new BankDetails(data1));
        });
        this.lstBankDetails = proarry;      
     }
     if(this.lstUPIdetails && this.lstUPIdetails.length){
        const proarry = [];
        this.lstUPIdetails.forEach(data1 =>{
            proarry.push(new UpiDetails(data1));
        });
        this.lstUPIdetails = proarry;      
        this.lstUPIdetails = FunctionUtils.filterUpiDetails(this.lstUPIdetails);
     }
    }
}
export class MultiIndustryTypes{
    Id:number;
    Name:string;
    IsSelected:boolean;
    constructor(data:any){
        this.Id = data.Id;
        this.Name = data.Name;
        this.IsSelected = false;
    }
}
export class OrgDetails {
    public id: number;
    public country: string;
    public placeOfSupply: string;
    public OtherIndustryName : string;
    public StateId: number;
    public StateName: string;
    public CountryId: number = 101;
    public CountryName: string;
    public DistrictId: number;
    public Pin: number;
    public DistrictName: string;
    public EmailId: string;
    public City: number;
    public Phone: number;
    PanOrTan: string ;
    IndTypeId: number[] ;
    GSTTypeID: number
    GSTNo: string;
    CINNumber: string;
    GSTType: string;
    Name: string;
    ShortName: string;
    Address1: string;
    Address2: string;
    ContactPerson: string;
    lstIndustryDetails:IndustryDetails[]=[];
  
}

export class IndustryDetails{
    Id:number;
    Name:string;
    Description:string;
    constructor(data){
        this.Id = data.Id;
        this.Name = data.Name;
        this.Description = data.Description;
    }
}
export class Bank{
    Id:number;
    OrgId:number;
    UserId:string;
    Account_Number:string;
    Account_HolderName:string;
    Bank_Name:string;
    IFSC_Code:string;
    IsActive = false;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    IsDefault:boolean;
   
}
export class BankDetails{
    Id:number;
    OrgId:number;
    UserId:string;
    Account_Number:string;
    Account_HolderName:string;
    Bank_Name:string;
    IFSC_Code:string;
    IsActive = true;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    IsDefault:boolean;
    constructor(data){
        this.Id = data.Id;
        this.OrgId = data.OrgId;
        this.UserId = data.UserId;
        this.Account_Number = data.Account_Number;
        this.Account_HolderName = data.Account_HolderName;
        this.Bank_Name = data.Bank_Name;
        this.IFSC_Code = data.IFSC_Code;
        this.IsActive = data.IsActive;
        this.CreatedBy = data.CreatedBy;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.IsDefault = this.IsActive;
    }
   
}

export class Upi{
    Id:number;
    OrgId:number;
    UPI_id:number;
    IsActive:boolean;
    IsDefault:boolean;
}
export class UpiDetails{
    Id:number;
    OrgId:number;
    UPI_id:string;
    IsActive:boolean;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    IsDefault:boolean;
    filerUpiId:string;
    upiIdUrl:string;

    constructor(data){
        this.Id = data.Id;
        this.OrgId = data.OrgId;
        this.UPI_id = data.UPI_id;
        this.IsActive = data.IsActive;
        this.CreatedBy = data.CreatedBy;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.IsDefault = this.IsActive;
        this.filerUpiId = data.UPI_id;
        this.upiIdUrl=data.UPI_id;
    }
}

export class ReturnPolicy{
    OrgId:number;
    ReturnPolicy:string;
    CustomMessage:string;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
}
export class ReturnPolicyDetails{
    OrgId:number;
    ReturnPolicy:string;
    CustomMessage:string;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;

    constructor(data){
        this.OrgId = data.OrgId;
        this.ReturnPolicy = data.ReturnPolicy;
        this.CustomMessage = data.CustomMessage;
        this.CreatedBy = data.CreatedBy;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
    }
}

export class ConfigKeyValue{
    ConfigKey_Id:number;
    Values:string;
    Defaults:string;
}
export class ConfigKeyValueDetails{
    ID:number;
    ConfigKey_Id:number;
    OrgId:number;
    Key:string;
    Values:string;
    constructor(data){
        this.ID =data.ID;
        this.ConfigKey_Id=data.ConfigKey_Id;
        this.OrgId=data.OrgId;
        this.Key=data.Key;
        this.Values=data.Values;
    }
}
// JewelleryCatagory 
export class JewelleryAllDetails{
    lstCategoryData:JewelleryCatagoryAllDetails[]=[]
    constructor(data){
        this.lstCategoryData = data.lstCategoryData
        if(this.lstCategoryData && this.lstCategoryData.length){
            const proarry = [];
            this.lstCategoryData.forEach(pro => proarry.push(new JewelleryCatagoryAllDetails(pro)));
            this.lstCategoryData = proarry;
        }else{
          this.lstCategoryData =[];
        }
    }
}
export class JewelleryCatagoryAllDetails{
    CategoryId: number;
    CategoryName: string;
    lstSubCategoryData:JewellerySubCatagoryAllDetails[]=[];
    constructor(data){
        this.CategoryId = data.CategoryId
        this.CategoryName = data.CategoryName
        this.lstSubCategoryData = data.lstSubCategoryData
        if(this.lstSubCategoryData && this.lstSubCategoryData.length){
            const proarry = [];
            this.lstSubCategoryData.forEach(pro => proarry.push(new JewellerySubCatagoryAllDetails(pro)));
            this.lstSubCategoryData = proarry;
        }else{
          this.lstSubCategoryData =[];
        }
    }
}
export class JewellerySubCatagoryAllDetails{
   
    SubCategoryId: number;
    SubCategoryName: string;
    lstClassData:JewelleryClassIdCatagoryAllDetails[]=[]
    constructor(data){
        this.SubCategoryId = data.SubCategoryId
        this.SubCategoryName = data.SubCategoryName
        this.lstClassData = data.lstClassData
        if(this.lstClassData && this.lstClassData.length){
            const proarry = [];
            this.lstClassData.forEach(pro => proarry.push(new JewelleryClassIdCatagoryAllDetails(pro)));
            this.lstClassData = proarry;
        }else{
          this.lstClassData =[];
        }
    }
}
export class JewelleryClassIdCatagoryAllDetails{
    
    ClassId: number;
    ClassName: string;
    JwelleryRatePerGram:string[]
    constructor(data){
        this.ClassId = data.ClassId
        this.ClassName = data.ClassName
        this.JwelleryRatePerGram = data.JwelleryRatePerGram
    }
}