import { ToWords } from 'to-words';
export enum Key_Name {
  SUCCESS = 'success',
  DELETE = 'delete',
  UPDATE = 'update',
  WARNING = 'warning',
  ADD = 'add',
  SAVE = 'save',
  ERROR = 'error',
  USER_TYPE = 'userType',
  ERROR_TITLE = 'Oops...',
  SUCCESS_TITLE = 'Great...',
  WARNING_TITLE = 'oh!...',
  SUBMIT = 'submit',
  NONE = 'none',
  ALL_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  ID = 'id',
  UPLOAD_Image = 'upload-image',
  PRODUCT_IMG_DATA = 'ProductImgData',
  USER_PROFILE_IMG_DATA = 'UserProfileImgData',
  ORG_PROFILE_IMG_DATA = 'OrgProfileImgData',
  ORG_LOGO_IMG_DATA = 'OrgLogoImgData',
  SUPPLIER_IMG_DATA = 'SupplierImgData',
  WAREHOUSE_IMG_DATA = 'WarehouseImgData',
  Accesstoken = 'Accesstoken',
  RefreshToken = 'RefreshToken',
  CurrentUser = 'currentUser',
  Metric_Type = 'type',
  Industry_Id = 'IndustryID',
  PageNo = 'pageNo',
  rowCount = 'rowCount',
  NewOrgId = 'NewOrgId',
  NewOrgName = 'NewOrgName',
  SuperAdminUserData = 'SuperAdminUserData',
  EncryptSecretKey = 'MarketMiles',
  Step1 = 'Step1',
  Step2 = 'Step2',
  Step3 = 'Step3',
  Step4 = 'Step4',
  TransactionId = 'TransactionId',
  ValidateTokenData = 'ValidateTokenData',
  ImageUploadFlag = 'ImageUploadFlag',
  Delivered_All = 'Delivered All',
  Delivered = 'Delivered',
  Document_DATA = 'DocumentData',
  sortOrder = 'sortOrder',
  sortColumn = 'sortColumn',
  ascending = 'asc',
  descending = 'desc',
  Transaction_Date = 'Transaction_Date',
  Bill_Date = 'Bill_Date',
  SearchText = 'SearchText',
  userType = 'userType',
  Billno = 'Billno',
  Bank = 'Bank',
  Orderno = 'Orderno',
  damagedid = 'damagedid',
  Productid = 'Productid',
  email = 'email',
  securityAnswer = 'securityAnswer',
  token = 'token',
  userId = 'userId',
  password = 'password',
  otp = 'otp',
  OrderId = 'OrderId',
  distributorId = 'distributorId',
  Print = 'print',
  Download = 'download',
  Open = 'open',
  Today = 'today',
  YTD = 'yearToDate',
  LastOneMonth = 'lastOneMonth',
  LastThreeMonth = 'lastThreeMonth',
  LastSixMonth = 'lastSixMonth',
  LastOneYear = 'lastOneYear',
  CurrentFiscalYear = 'currentFiscalYear',
  SelectDateFromCalender = 'selectDateFromCalender',
  FirstName = "FirstName",
  CreditNoteId = "CreditNoteId",
  ORG_SIGNATURE_IMAGE_DATA = "OrgSignatureImageData",
  RetailerUserId = "RetailerUserId",
  Distributor_UserId = "Distributor_UserId",
  BillNo = "BillNo",
  isTaxable = "isTaxable",
  transactionStartDate = "transactionStartDate",
  transactionEndDate = "transactionEndDate",
  Others = "Others",
  InvoiceNo = "InvoiceNo",
  isGSTtype = "isGSTtype",
  VERIFY_EMAIL = "VERIFY_EMAIL",
  GST = 'GST',
  NON_GST = 'NON_GST',
  NON_TAXABLE = 'NON_TAXABLE',
  startDate = "startDate",
  endDate = "endDate",
  DebitNoteId = "DebitNoteId",
  ChallanId = "ChallanId",
  ChallanDate = "ChallanDate",
  InvoiceId = "InvoiceId",
  piece = "piece",
  SPACE = "Space",
  SEARCH_TEXT = "searchText",
  IS_RESTRICT = "IsRestrict",
  IS_STRICT_MODE = "IsStrictMode",
  DEFAULT_BILLING_MODE = "DefaultBillingMode",
  IsShippingAddress = "IsShippingAddress",
  IshideSmaketLogo = "IshideSmaketLogo",
  IsBankDetails = "IsBankDetails",
  IsUPIQR = "IsUPIQR",
  IsDetailsQR = "IsDetailsQR",
  IsAuthorizedSignature = "IsAuthorizedSignature",
  IsBalanceSheet = "IsBalanceSheet",
  Currency = "Currency",
  INR ="INR", 
  USD = "USD",
  AUD = "AUD",
  AED = "AED",
  ORG_ID = "OrgId",
  Search_SerialNumber = "Serialno",
  Search_StockProduct = "searchText",
  Islowstock = "Islowstock",
  CREATE_USER_BTN_TEXT='Create User',
  UPDATE_USER_BTN_TEXT='Update User',
  IsPaymentDetails = 'IsPaymentDetails',
  IsHsnGrouping = 'IsHsnGrouping',
  IsMRP = 'IsMRP',
  IsProductSize = 'IsProductSize',
  IsProductModelNumber = "IsProductModelNumber",
  IsProductColor = "IsProductColor",
  IsProductBrandName = "IsProductBrandName",
  IsProductExpiryDate = "IsProductExpiryDate",
  IsProductManufactureDate = "IsProductManufactureDate",
  noOfPdfColumnSelected = "noOfPdfColumnSelected",
  isMrpUI = "isMrpUI",
  isSizeUI = "isSizeUI",
  isBrandUI = "isBrandUI",
  isModelNoUI = "isModelNoUI",
  isColorUI = "isColorUI",
  isMfgDateUI = "isMfgDateUI",
  isExpDateUI = "isExpDateUI",
  noOfUIColumnSelected = "noOfUIColumnSelected",
  IsOrgShortName = "IsOrgShortName",
  IsIndTypeJewellery = 'IsIndTypeJewellery',
  IsGrossWeight='IsGrossWeight',
  IsNetWeight='IsNetWeight',
  IsMakingCharges='IsMakingCharges',
  IsPurity='IsPurity',
  IsQty='IsQty',
  IsOrnamentCatagory='IsOrnamentCatagory',
  IsStone='IsStone',
  IsLenthWidthColShow='IsLenthWidthColShow',
  DELETEPRODUCT='DELETEPRODUCT',
  SaleInvoiceArray='SalesInvoiceArr',
  Is_Proforma = 'IsProforma',
  IsAddProductSeparate = 'IsAddProductSeparate',
  Is_BrandName = 'IsBrandName',
  IsShowOrgLogo = 'IsShowOrgLogo',
  SearchBrandName = 'SearchBrandNames',
  ProductCode = 'ProductCode',
  ProductName = 'ProductName',
  appVersion = 'appVersion',
  BatchNo = 'BatchNo',
  ProductId = 'ProductId',
  isBatchWise = 'isBatchWise',
};
export enum Status_Code {
  SUCCESS = 200,
  CREATED = 201,
  ACCEPTED = 202,
  NO_CONTENT = 204,
  NOT_FOUND = 404,
  UNAUTHORISED = 401,
  PAYMENT_REQUIRED = 402,
  NET_ERROR = 0,
  METHOD_NOT_ALLOWED = 405,
  UNSUPPORTED_MEDIA_TYP = 415,
  EXPECTATION_FAILED = 417,
  SERVER_ERROR = 500,
  BAD_PARAM = 400,
  Gateway_Timeout_Error=504

}
export enum File_Prefix {
  GSTR1_RETURN_ = 'GSTR1_RETURN_',
  GSTR2_RETURN_ = 'GSTR2_RETURN_',
  GSTR3B_RETURN_ = "GSTR3B_RETURN_"
}
export enum GenerateBarcodeType {
  ProductName = 'ProductName',
  POOrder = 'PoOrder',
}
export enum FormCompState {
  SecondForm = 2,
  ThirdForm = 3,
}
export const BarcodeType = {
  productName: true,
  poOrder : false
}





export enum Messsage {
  ADDED = 'data added successfully',
  DELETEED = 'data deleted successfuly',
  UPDATED = 'data updated successfully',
  SUBMIT = 'data submitted successfully',
  CREATED = 'data created successfully',
  SUCCESS_MSG = 'data submitted successfully',
  SAVE_DRAFT = 'Your data saved to draft successfully',
  RESOURCE_NOT_EXIST_MSG = 'Resource  not found',
  UNSUPPORTED_MEDIA_TYPE = 'unsupported media type',
  EXPECTION_FAILED = 'expectation failed',
  SERVER_ERROR = 'internal server error',
  NET_ERROR = 'The Internet? \n That thing is still around?',
  UNAUTHORISED = 'unauthorised',
  USER_TYPE_ERROR = 'please enter valid user type',
  DEFAULT_ERROR_MSG = 'Technical issue',
  DEFAULT_SUCCESS_MSG = 'God job',
  PRODUCT_EXHAUSTED = 'this product qty is exhausted',
  MAXIMUM_PRODUCT = 'you can add maximum ',
  UPLOAD_PRODUCT_MSG = 'image upload successfully',
  WRONG_CREDENTIAL = 'Invalid Credential Please check and retry',
  ADMIN_DATA_Not_Access = 'you are not autorised to access data,Please contact administration',
  RESOURCE_EXIST_INPUT_WRONG_MSG = 'You entered wrong input',
  IMAGE_FILE_SIZE_EXCEED_MSG = 'size must not exceeds 1 MB',
  IMAGE_INVALID_FORMAT_MSG = 'invalid format!',
  IMAGE_FILE_NOT_UPLOADED_MSG = 'file missing please upload and try again',
  SESSION_EXPIRE_MSG = 'your session is expired please log in',
  Ask_LIve_Demo_Msg = 'Thank you for submitting your request we will get in touch with you shortly.',
  Invalid_Numeric_Msg = 'please enter correct numeric value',
  Invalid_Min_ProfitLoss_Msg = 'min profit or loss cannot be greater than max profit or loss',
  Invalid_Max_ProfitLoss_Msg = 'max profit or loss cannot be greater than min profit or loss ',
  Invalid_Profit_Loss_Value_Msg = 'please enter correct min max profit loss value',
  Invalid_Discount_Value_Msg = 'please enter correct min max discount value',
  Max_Two_GST_Per_MSG = 'one of the  value either CGST or IGST or SGST should be 0',
  Sell_Price_Lessthan_Purchase_Msg = 'Your Sell Price is less than Purchase order cost',
  Product_Exist_MSG = 'This Product is already exist',
  Product_Added_MSG = 'Product added successfully',
  Long_Press_Msg = 'please long press the item row to select product',
  Invalid_Integer = 'please enter correct quantity',
  Empty_Tolerence_Message = 'tolerance message field is not empty',
  Empty_Product_Array_Msg = 'you are not selected/added any product',
  Empty_Bill_No_Msg = 'please insert Bill No',
  Empty_Bill_Date = 'Please Select Bill Date',
  Invalid_SellPrice = 'Product sell price cannot be greater than MRP',
  Invalid_Loose_Qty = 'Invalid loose Qty, it should be in between 0 to',
  Tolerance_Allowed = 'Min and Max tolerance allowed 0-5.',
  Empty_Supplier_Details = 'Please Add Supplier Details',
  Empty_Distributor_Details = 'Please Add Distributor Details',
  Zero_Gst_Alert_Msg = 'your product GST value is 0, are you want to submit?',
  Empty_Tolerence_Breach_Message = 'please enter Tolerence_Breach_Message',
  Wrong_Delivery_Status = 'You have selected wrong status!',
  Empty_WarehouseRack_Details_Warn_Msg = 'please fill warehouse details',
  Empty_SerialNumber_Details_Warn_Msg = 'Please fill serial number details',
  Empty_BatchNo_Details_Warn_Msg = 'Please fill Batch/Lot number details',
  Quantity_Exhaust_SerialNumber_Warn_Msg = "Can't add serial number more than given product qty",
  SerialNumber_Already_Exist = "Serial number already exists",
  Empty_CustomField_Details_Warn_Msg = 'Please enter both Field Name & Value',
  Empty_Warehouse_Details = 'warehouse data is empty',
  Delete_Warning_Msg = 'Do you wish to Delete this Warehouse Id=',
  File_Upload_Preview_Msg = 'No Preview Available',
  Reset_Alert_Msg = 'Your Previous data will reset to 0',
  Doc_Files_Missing_Msg = 'some files missing, Please upload and try again',
  Uploded_Msg = 'uploded successfully',
  Upload_Failed_Msg = 'Uploading is failed.',
  Empty_Doc_Type = 'Please Select Document Type',
  Empty_Retailer_Detail = 'Please fill Retailer/Customer details',
  Empty_Billing_Item = 'Please add Billing Items',
  Invalid_Received_Price = 'Received Price should be grater than 0',
  Invalid_Qty = 'Quantity  should be grater than 0',
  Invalid_Pay_Method = "Payment method is not supported",
  Payment_Submit_Msg = 'Payment Received Successfully',
  PurchasePayment_Submit_Msg = 'Payment Paid Successfully',
  UserFirstStepCompletion_Msg = 'User added successfully.Please ask your user to check his/her email ID & follow the instructions to setup his/her account.',
  Qty_GreaterThan_Zero = 'Product receive qty should be greater than 0',
  IdleEndMessage = 'No longer idle.',
  IdleTimeoutMessage = 'Timed out!',
  IdleStartMessage = 'You\'ve gone idle!',
  IdleTimoutWarningMessage = 'You will time out in ',
  LogOutConfirmMsg = 'Do you wish to log out Please Confirm',
  EmptyCommentMsg = 'Please enter Amendment Text.',
  EmptyReportMsg = 'Please enter Report Date',
  ImageFileMissing = 'Please select  Image, some file missing',
  Invalid_EmailMsg = 'Invalid Email',
  Email_ExistMsg = 'Email Id is Exist',
  Delete_Rack_Warning_Msg = "Do you wish to Delete this rack Id=",
  Sale_Price_Grater = "SELL PRICE MUST BE GREATER THAN 0",
  Verification_Email_Msg = 'Verification link is successfully sent to your registered email. Please follow the instruction to verify.',
  Gateway_Timeout_ERROR = 'Please Check Your Internet Connection!',
  MaxImageUpload = 'You can select maximum 5 image only',
  BillOfSupply = 'Bill of Supply',
  TaxInvoice = 'Tax Invoice',
  EMIErrorMsg="Total EMI Amount Should be less than Billing Amount",
  ComputerGeneratedMsg='(This is computer generated Invoice)',
  GstTypeErrorMsg="GST Type cannot be changed.Please contact your admin",
  Online_Message = 'You are online',
  Offline_Message = 'You are offline',
  CompStateMessage0='Please click to create user account.',
  CompStateMessage1='Please click to update your account.',
  CompStateMessage2='Your Account is Exist.',
  AccountActivatedMessage='Your Account has been activated for ',
  UNAUTHORISED_ACCESS = 'Your Subscription package has been expired',
  TotalDiscount_Amount_GreaterthanTotal = 'Total Discount cant be greater than Total or less than 0',
  Total_TDS_Amount_GreaterthanSubTotal = 'Total Discount cant be greater than Subtotal or less than 0',
  TotalDiscount_percent_GreaterthanTotal = 'Total percent cant be greater than 100 or less than 0',
  Duplicate_BillNo = 'Duplicate Bill number is not allowed',
  Duplicate_ServiceName = 'Duplicate service name is not allowed',
  GstType_NilRated_Exempted_ZeroRated = "Nil-Rated/Exempted/Zero-Rated product's tax rates cant be changed",
  ClearData='Do you want to clear the page ',
  DELETEPRODUCT='Product deleted successfully',
  Empty_stockQty_Warn_Msg ='Please enter Opening Stock',
  Discount_on_each="Discount percentage must be between 0 and 100."
}

export enum Position {
    CENTER = 'center',
    MIDDLE = 'middle',
    LEFT = 'left',
    RIGHT = 'right'

}
export enum Chart_Key {
    FONT = 'px Arial',
    FILL_STYLE = 'black',
}
export enum Chart_Types {
    Bar = 'bar',
    Pie = 'pie',
    Doughnut = 'doughnut'
}
export const Status_Array = ['Open', 'Partial Delivered', 'Short Closed', 'Delivered'];
export const Inventory_Status_Array = ['Stock','In Transit','Out of Stock'];
export const Status_Class_Array = ['delivered-status','partial-status','pending-status','success-bar-pending','success-parcel','success-bar'];
export const Exclusive_Array =['Exclusive_All','Exclusive_in_Group','Exclusive_in_Other','Exclusive_in_Product_Level','Exclusive_on_Top_of_Other_Promo'];
export const Expiry_Status_Classes=['redCapsule','yellowCapsule']
export const Chart_Color_Array= [
    '#1616c5',
    '#00ff00',
    '#33ccff',
    '#ff0000',
    '#ffff99',
    '#660033',
    '#ffa81c',
    '#ffff33',
    '#66ffcc',
    '#9966ff',
    '#cc99ff',
    '#f5e0e0',
  ];
export enum Inventory_Status_Code{
    Stock = 1,
    InTransit = 2,
    OutOfStock=3,

}
export enum GstType_IdStatus{
    Register = 'Register',
    Un_Register = 'Un-Register',
    Register_Composite = 'Register Composite' ,
    SEZ = 'SEZ'
}
export enum PO_Status_Code{
    Open =1,
    Partial_Delivered =2,
    Short_Closed =3,
    Delivered = 4


}
export enum UserType {
    All = 0,
    SuperAdmin = 1,
    Admin = 2,
    Employee = 3,
    Retailer = 4,
    SmaketUser = 5,
    Others =6,

}
export enum ExpiryProStatus{
  Expired='Expired',
  Today='Today',
  Tomorrow='Tomorrow',
}
export const RandomItems_Array = [100, 200, 300, 400, 500, 600];
export enum ElementRef_Name {
    SearchProductBtn = 'searchProductBtn',
    CloseBtn = 'closeBtn',
    ParentNode = 'parentNode'
}
export enum CSS_STYLE_ClassName {
    Active_Class = 'active-alphabet',
    Alphabet_Active_classList = 'text-link pointer active-alphabet',

}
export enum Scroll_Property {
    Smooth_Behaviour = 'smooth',
    Start_Block = 'start',
    Nearest_Inline = 'nearest'
}
export enum LogLevel {
    All = 0,
    Debug = 1,
    Info = 2,
    Warn = 3,
    Error = 4,
    Fatal = 5,
    Off = 6
  }

export enum ServerBaseUrl {
    productionApiUrl ='https://web.smaketsolutions.com',
    preProductionApiUrl='https://api-preprod.smaketsolutions.com',
    productionUrl = 'https://smaketsolutions.com',
    preProductionUrl = 'https://preprod.smaketsolutions.com',
    productionImageUrl = 'https://smaketsolution.s3.ap-south-1.amazonaws.com',
    preProductionImageUrl = 'https://preprodsmaketsolution.s3.ap-south-1.amazonaws.com',
    Web = productionApiUrl,
    WebUrl= productionUrl,
    WebImageUrl= productionImageUrl,
    LocalhostUrl='https://localhost:4200',
    corsAnywhereUrl = 'https://cors-anywhere.herokuapp.com/',
    WebProductionUrl= 'https://www.smaket.ai'
}

export const BaseServiceAPI = {
    BaseApi: ServerBaseUrl.Web + '/api/',
    BaseImageApi: ServerBaseUrl.WebImageUrl + '/'
}

export enum DefaultImageUrl {
    ProductImageUrl = 'assets/images/Product_placeholder.jpg',
    UserImageUrl = 'assets/images/User_placeholder.jpg',
    SupplierImageUrl = 'assets/images/supplier_placeholder.jpg',
    OrgProfileUrl = 'assets/images/Imageplacholder.png',
    OrgLogoUrl = 'assets/images/Imageplacholder.png',
    PurchaseOrderUrl = 'assets/images/purchase order_placeholder.jpg',
    WarehouseImageUrl = 'assets/images/warehouse_placeholder.png',
    RackImageUrl = 'assets/images/rack_placeholder.jpg'
}
export enum File_Size_Limit{
    ALL_IMAGE = 1000000,

}
export enum IndustryType{
    Construction =1,
    Pharmaceutical =2,
    Consumer_Products =3,
    Other =4

}
export const ROW_COUNT = 50;
export const PageNo = 1;
export const JewelleryId = 1015;
export enum Payment_Method{
    Cash = 1,
    Cheque = 2,
    Online = 3,
    CreditNote = 6,
    Card = 5,
    UPI = 7,
    NEFT = 8,
}
export enum MakingChargesType{
    PerGm = 1,
    Flat = 2,
   }

export enum Cheque_Side{
    Front = 1,
    Back = 2,
}
export const CurrencyArr = [
    'INR','USD','AUD','AED',
]
export enum currency {
    INR = '₹',
    USD = '$',
    AUD = 'A$', // Australian Dollar
    AED = 'AED', // UAE Dirham
}
export enum Country{
    India = 101,
    UnitedStates = 231
}


export enum CountryN{
    India = 'India',
    UAE = 'United Arab Emirates',
    US = 'United States',
    Australia = 'Australia',
    AbuDhabi = 'Abu Dhabi',
}
export enum AddressN{
    State = 'Select State',
    Emirates = 'Select Emirates',
    District = 'Select District',
    Regions = 'Select Regions',
    Pin = 'Pin',
    Zip = 'Zip',
    PostCode = 'Post Code',
    County = 'Select County',
}
export const ThermalPrinterPageSize={
        width: 130,
        height: 'auto'
}
export const ThermalPrinter80PageSize={
    width: 195,
    height: 'auto'
}
export const LabelPrinterPageSize={
        // width: 311.85, // calculated by unit 72
    // ---working but with extra height portrait mode--- 
        // width: 280,
        // height: 'auto',
      // ---working but with extra height landscape mode--- 
    //   width: 280,
      width: 300,
      height: 71,
}
export enum PageOrientation{
    portrait='portrait',
    landscape='landscape'

}
export enum Exclusive{
    Exclusive_All=0,
    Exclusive_in_Group=1,
    Exclusive_in_Other=2,
    Exclusive_in_Product_Level=3,
    Exclusive_on_Top_of_Other_Promo=4,

}
export enum PageSize{
    SizeA4='SizeA4',
    Size58='Size58',
    SizeA5='SizeA5',
    Size80='Size80',
    SizeA4L='SizeA4L',

}

export enum BillingUserType{
    Retailer = 1,
    Custmer = 2,
}
export enum InvoiceType{
  GST = 1,
  NON_GST = 2,
  NON_TAXABLE = 3
}

export const IdleTime = 20*60;
export const PingTime = 2*60;
export const TimeoutTime = 10;
export const SMAKET_VERSION = '1.7.45';
export const toWords = new ToWords({
    localeCode: 'en-IN',
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
    }
  });
export enum NoteRetunType{
Sales='Sales',
Purchase='Purchase',
Credit='Credit',
Debit='Debit'

}
export enum ReturnMode{
    CreditNoteReturn =1,
    CashReturn=2,
    CreditToAccount=3,
    DebitNoteReturn =4
}

export enum GstTypes{
    IGST='Integrated Tax',
    CGST='Central Tax',
    SGST='State/UT Tax',
    CESS='Cess'

}
export enum TaxTypes{
    NillRated=1,
    Exempted=2,
    ZeroRated=3,
    NonGST=4,
    ReverseCharge=5,
    GST=6,
}
// screen-size.enum.ts

//_ An enum that define all screen sizes the application support _//
/*
xs (for phones - screens less than 768px wide)
sm (for tablets - screens equal to or greater than 768px wide)
md (for small laptops - screens equal to or greater than 992px wide)
lg (for laptops and desktops - screens equal to or greater than 1200px wide)
XL Extra large devices (large desktops, 1200px and up)
*/
export enum SCREEN_SIZE {
  XS,
  SM,
  MD,
  LG,
  XL
}

export enum InclusiveType{
    Inclusive=1,
    Exclusive = 2,
}

export enum AddProductType{
    ProductType=1,
    ServiceType
}

export enum PaymentOrderStatus{
    ACTIVE='ACTIVE',
    PAID='PAID',
    EXPIRED='EXPIRED'
}

export enum PaymentStatusMsg{
    ACTIVE='Your Payment Failed.',
    PAID='Your Payment Done Successfully.',
    EXPIRED='Your Order Expired.'
}
export enum SubscriptionText{
    Basic='Basic',
    Premium='Premium',
    Gold='Gold',
    FreeTrail='FreeTrail'
}
export enum SubscriptionTypes{
    Basic=0,
    Premium=1,
    Gold=2,
    FreeTrail=5
}

export enum SubscriptionPrice{
    NormalBasic=249,
    Basic=99,
    NormalPremium=499,
    Premium=199,
    NormalGold=999,
    Gold=429
}
export const RenewDays=31;
export enum SubscriptionButtonText{
    Enroll_Now='Buy Now',
    Renew='Renew',
    Upgrade='Upgrade'
}
export enum ConfigKey_Id{
    IsStrictMode = 1,
    DefaultBillingMode = 2,
    IsShippingAddress = 3,
    IsBankDetails = 4,
    IsUPIQR = 5,
    IsDetailsQR = 6,
    IsAuthorizedSignature = 7,
    Currency = 8,
    IsBalanceSheet = 9,
    IsPaymentDetails = 10,
    IsHsnGrouping = 11,
    IsMRP = 12,
    IsProductSize = 13,
    IsProductModelNumber = 14,
    IsProductColor = 15,
	IsProductBrandName = 16,
	IsProductExpiryDate = 17,
	IsProductManufactureDate = 18,
    noOfPdfColumnSelected = 19,
    isMrpUI = 20,
    isSizeUI = 21,
    isBrandUI = 22,
    isModelNoUI = 23,
    isColorUI = 24,
    isMfgDateUI = 25,
    isExpDateUI = 26,
    noOfUIColumnSelected = 27,
    IsOrgShortName =28,
    IsIndTypeJewellery = 31,
    IsLenthWidthColShow = 30,
    IsGrossWeight = 32,
    IsNetWeight = 33,
    IsMakingCharges = 34,
    IsPurity = 35,
    IsQty = 36,
    IsOrnamentCatagory =37,
    IshideSmaketLogo =38,
    IsAddProductSeparate =43,
    IsShowOrgLogo =44,

}
export enum defultValue{
    IsStrictMode = "Strict Mode",
    IsShippingAddress = "ShippingAddress",
    IsBankDetails = "Bankdetails",
    IsUPIQR = "showing upi QR code",
    IsDetailsQR = "showing Account details on QR",
    IsAuthorizedSignature = "showing signature",
    IsBalanceSheet = "Showing Balance Sheet ",
    IsPaymentDetails = "Showing Payment Details ",
    IsHsnGrouping = "Showing HsnGrouping ",
    IsMRP = "Showing MRP ",
    IsProductSize = "Showing Product Size ",
    IsProductModelNumber = "Showing Product Model Number",
    IsProductColor = "Showing Product Color",
	IsProductBrandName = "Showing Product Brand Name",
	IsProductExpiryDate = "Showing Product Expiry Date",
	IsProductManufactureDate = "Showing Product Manufacture Date",
    noOfPdfColumnSelected = "Showing noOfPdfColumnSelected",
    isMrpUI = "Showing MrpUI",
    isSizeUI = "Showing SizeUI",
    isBrandUI = "Showing BrandUI",
    isModelNoUI = "Showing ModelNoUI",
    isColorUI = "Showing ColorUI",
    isMfgDateUI = "Showing MfgDateUI",
    isExpDateUI = "Showing ExpDateUI",
    noOfUIColumnSelected = "Showing noOfUIColumnSelected",
    IsOrgShortName = "Showing OrgShortName",
    IsIndTypeJewellery = "Industry Type Jewellery",
    IsLenthWidthColShow = "length and width",
    IsGrossWeight = "Gross Weight Details",
    IsNetWeight = "Net Weight Details",
    IsMakingCharges = "Making Charges details",
    IsPurity = "Purity Details",
    IsQty = "Qty Details",
    IsOrnamentCatagory = "Ornament Catagory Details",
    IshideSmaketLogo = "Hide Smaket Logo",
    IsAddProductSeparate = "Add Product Separate",
    IsShowOrgLogo = "Show Org Logo",

}
export enum JewelleryName{
    Metal = "Metal",
    Stone = "Stone"
}
