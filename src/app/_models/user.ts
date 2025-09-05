import { AddressDetails } from './Product';
import { FunctionUtils } from 'app/Utils';
import { BaseServiceAPI, DefaultImageUrl } from 'app/constants/AllConstrants';

export class UserData {
    public FirstName: string;
    public MiddleName: string;
    public LastName: string;
    public UserType: number;
    public EmailId: string;
    public Address: Address;
    public Mobile: string;
    UserTypeValue: string;
    public OrgId: number;
}

export class Users {
    public UserId: string;
    public FirstName: string;
    public MiddleName: string;
    public LastName: string;
    public UserType: number;
    UserTypeValue: string;
    public EmailId: string='';
    public Address: Address;
    public Mobile: string;
    public OrgId: number;
    public UserStatus: number;
    GSTNo:string;
    CompanyName:string;
    OpeningBalance:string;
    GSTTypeID: number;
    GSTType:string;
}
export class UpdateUser {
    Username:string;
    Firstname:string;
    Middlename:string;
    Lastname:string;
    EmailId:string;
    Mobile:string;
    Address:Address;
    DOB:Date;
    UserTypeId:number;
    SecurityAnswer:string;
    SecurityId:number;
    UserTypeValue:string;
}


export class UserDetails {
    public UserId: string;
    public FirstName: string;
    public MiddleName: string;
    public LastName: string;
    public AddMiddleName: string;
    public AddLastName: string;
    public FullName: string;
    public UserType: number;
    UserTypeValue: string;
    public EmailId: string;
    public Address: Address;
    public Mobile: string;
    public OrgId: number;
    public UserStatus: number;
    UserImagePath: string;
    UserImageUrl: string;
    IsMobileVerified: number;
    IsEmailVerified: number;
    totalRowCount: number
    IsNewUser: boolean;
    IsGovtIdVerified:number;
    IsActive:boolean;
    GovtIdType: number;
    CreditLimit:number;
    Balance_Available:number;
    Balance_Used:number;
    Additional_CreditLimit:number;
    GSTNo:string;
    CompanyName:string;
    OpeningBalance:string;
    IsUpdateUser:boolean;
    GSTTypeID: number;
    GSTType:string;
    ImageLogoPath:string;

    constructor(data: any) {
        this.IsNewUser = false;
        this.UserId = data.UserId;
        this.FirstName = data.FirstName;
        this.MiddleName = data.MiddleName;
        this.LastName = data.LastName;
        this.AddMiddleName =  (this.MiddleName)? ' ' + this.MiddleName :'';
        this.AddLastName =  (this.LastName)? ' ' + this.LastName :'';
        this.FullName =  this.FirstName + this.AddMiddleName + this.AddLastName;
        this.UserType = data.UserType;
        this.EmailId = data.EmailId;
        this.Address = new AddressDetails(data.Address);
        this.Mobile = data.Mobile;
        this.OrgId = data.OrgId;
        this.UserStatus = data.UserStatus;
        const value = FunctionUtils.userTypeCheck(data.UserType);
        this.UserTypeValue = value;
        this.UserImagePath = data.ImagePath;
        this.IsEmailVerified = data.IsEmailVerified;
        this.IsMobileVerified = data.IsMobileVerified;
        this.totalRowCount = data.totalRowCount;
        this.IsGovtIdVerified = data.IsGovtIdVerified;
        this.IsActive = data.IsActive;
        this.GovtIdType = data.GovtIdType;
        this.CreditLimit = data.CreditLimit;
        this.Balance_Available = data.Balance_Available;
        this.Balance_Used = data.Balance_Used;
        this.IsUpdateUser = false;
        this.Additional_CreditLimit = data.Additional_CreditLimit;
        this.GSTNo = data.GSTNo;
        this.OpeningBalance = data.OpeningBalance;
        this.CompanyName = data.CompanyName;
        this.GSTType = data.GSTType;
        this.GSTTypeID = data.GSTTypeID;
        if (data.ImagePath)
            this.UserImageUrl = BaseServiceAPI.BaseImageApi + data.ImagePath;
        else
            this.UserImageUrl = DefaultImageUrl.UserImageUrl;
        if (data.ImageLogoPath)
            this.ImageLogoPath = BaseServiceAPI.BaseImageApi + data.ImageLogoPath;
        else
            this.ImageLogoPath = DefaultImageUrl.UserImageUrl;
    }
}
export class RetailerBalanceSheet{
    Id:number;
    OrgId:number;
    Retailer_UserId:string;
    Transaction_Id='';
    Latest_payment=0;
    Previous_Balance=0;
}
export class  RetailerBalanceSheetDetails{
    Id:number;
    OrgId:number;
    Transaction_Id:string;
    Retailer_UserId:string;
    Latest_payment:number;
    LastPayment=0;
    LastPaymentDate:string;
    Previous_Balance=0;
    BalBeforeLastPmt=0;
    LastBillAmount=0;
    CURRENTTOTAL=0;
    
    constructor(data){
        this.Transaction_Id=data.Transaction_Id || '';
        this.Retailer_UserId = data.Retailer_UserId;
        this.Latest_payment = data.Latest_payment;
        this.LastPayment=data.LastPayment || 0;
        this.LastPaymentDate=data.LastPaymentDate || null;
        this.Previous_Balance=data.Previous_Balance || 0;
        this.BalBeforeLastPmt=data.BalBeforeLastPmt || 0;
        this.LastBillAmount = data.LastBillAmount || 0;
        this.CURRENTTOTAL = data.CURRENTTOTAL || 0;
    }
}
export class  SupplierBalanceSheetDetails{
   
    Invoiceno:string;   
    CurrentPayment:number;
    LastPaymentAmount:number;
    CreatedOn:string;
    PurchasePreviousBalance=0;
    PurchaseBalanceBefore=0;
    LastInvoiceAmount=0;
    CurrentTotalAmount=0;
    
    constructor(data){
        this.Invoiceno=data.Invoiceno || '';
        this.CurrentPayment = data.CurrentPayment;
        this.LastPaymentAmount=data.LastPaymentAmount || 0;
        this.CreatedOn=data.CreatedOn || null;
        this.PurchasePreviousBalance=data.PurchasePreviousBalance || 0;
        this.PurchaseBalanceBefore=data.PurchaseBalanceBefore || 0;
        this.LastInvoiceAmount = data.LastInvoiceAmount || 0;
        this.CurrentTotalAmount = data.CurrentTotalAmount || 0;
    }
}
export class UserDetail {
    public UserId: string;
    public SecurtyQuestionId: number;
    public SecurtyAnswer: string;
    public GovtIdTypeId: number;
    public GovtId: string;
    public UserName: string;
    public Password: string;

}
export class Address {
    public Id: number;
    public Address1: string;
    public Address2: string='';
    public DistrictId: number;
    public DistrictName: string;
    public City: number;
    public CityName: string;
    public StateId: number;
    public StateName: string;
    public CountryId: number;
    public CountryName: string;
    public Pin: number;
}
export class CreditScore{
    UserID:string;
    Name:string;
    Orgid:number;
    CreditLimit:number;
    BalanceUsed = 0;
    BalanceAvailable = 0;
    AdditionalCreditLimit:number;
}
export class Login {
    public Username: string;
    public Password: string;
}
export class Token {
    public token: string;
}
export class LoginData {
    public Id: string;
    public Name: string;
    public UserType: string;
    public CompState: number;
    public AccessToken: string;
    public RefreshToken: string;
    IsTermCondition:number;
    IsUpdateOrg:number;
    ExpiryTime:Date;
}


export class AjData {
    public Token: string;
    public Data: string;
}

export class ReturnData {
    public CompState: number;
    public ExistUsers: any[];
    public NewUserId: any;
    public Token: string;
    public UserType: string;
}
export class AskForDemo {
    public id: number;
    public GuestName: string;
    public Phoneno: string;
    public Emailid: string;
    public OrganizationName: string;
    public Industryid: number[];
    public OtherIndustryName = '';
    public GuestquestionDescription: string;
    public srcUrl: string;
}

export class EmailUS {
    public Name: string;
    public OrgName: string;
    public Message: string;
    public Emailid: string;
    public Phoneno: string;
}
export class ChangePassword {
    CurrentPassword: string;
    NewPassword: string;
}

export class ValidateToken {
    UserId: string;
    OrgId: number;
    CompletionState: number;
}

export class UploadDocumentsDetails {
    UserId:string;
    ImagePath:string;
    GovtIdType:number;
    IsVerified:number;
    GovtType:string;
    constructor(data){
        this.UserId = data.UserId;
        this.ImagePath = data.ImagePath;
        this.GovtIdType = data.GovtIdType;
        this.IsVerified = data.IsVerified;
        this.GovtType = data.GovtType;
    }
}
export class forgotPassUserDetails{
    Id:string;
    UserId:string;
    Token:string;
    EmailId:string;
    Question:string;
    constructor(data:any){
        this.Id = data.Id;
        this.UserId = data.UserId;
        this.Token = data.Token;
        this.EmailId = data.EmailId;
        this.Question = data.Question;
    }
}

export class Customer{
    Id:number;
    Mobile_No:string;
    FirstName:string;
    LastName:string;
    EMail:string;
    GSTNo:string;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    custAddress:Address;
    IsNewData: boolean;
    CompanyName: string;
    PAN_No: string;
    GSTTypeID: number;
    GSTType:string;
}

export class CustomerDetails{
    Id:number;
    Mobile_No:string;
    FirstName:string;
    LastName:string;
    EMail:string;
    GSTNo:string;
    CreatedBy:string;
    CreatedOn:Date;
    ModifiedBy:string;
    ModifiedOn:Date;
    custAddress:Address;
    IsNewData:boolean;
    CompanyName:string;
    PAN_No:string;
    GSTType:string;
    GSTTypeID:number;
    constructor(data){
        this.Id = data.Id;
        this.Mobile_No = data.Mobile_No;
        this.FirstName = data.FirstName;
        this.LastName = data.LastName;
        this.EMail = data.EMail;
        this.GSTNo = data.GSTNo;
        this.CreatedBy = data.CreatedBy;
        this.CreatedOn = data.CreatedOn;
        this.ModifiedBy = data.ModifiedBy;
        this.ModifiedOn = data.ModifiedOn;
        this.custAddress = data.custAddress;
        this.IsNewData = data.IsNewData;
        this.CompanyName = data.CompanyName;
        this.PAN_No = data.PAN_No;
        this.GSTType = data.GSTType;
        this.GSTTypeID = data.GSTTypeID;
    }
}
