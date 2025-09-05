// Imports
import { Injectable } from '@angular/core';
import { Headers, RequestOptions, Response } from '@angular/http';
import { Observable } from 'rxjs/Observable';
import {
    Common, Product, ProductCategory, ProductSubCategory,
    ProductClass, ProductAttribute, ProductCost, Users, PendingPOInventoryDetails, POList, PurchaseOrders,
    Inventory, Billing, InventorySearchProduct, PendingPOInventory, ProductType, MetricsType, MetricsUnit,
    OrgProductCost, ProductDetails, ChangePassword, ValidateToken,
    SearchProductCostDetails, UserDetails, Bill_Payment, SuppliersDetails, WarehouseDetails, DamageQty, UploadDocumentsDetails,
    DamageQtyResponse, LoginData, DistributorOrderDetails, DamageQtyReportGroup, DoPostProductDetails, Promotion, PromotionDetails, CreditScore, ReturnPolicy, Bank, Customer, CustomerDetails, ReturnTransactionDetails, ReturnCreditNote, CreditNoteDetails, ReportDetailsByRetailerId, ReportDetailsByDistributorId, ProfitLossReportByDate, GSTR1Details, ExpiryAlertProductDetails, GSTR2Details, Upi, PurchaseInvoiceReport, CreditDebitNote, ReturnSalesCreditDetails, ReturnPurchaseDebitNoteDetails, DebitNoteDetails, GstR1HsnReportdetails, createEmiModal, EmiDetails,
    GstR1ExemptedReportdetails,ProformaInvoice, ProformaInvoiceResponseDetails, OpeningStock,ConfigKeyValue,RetailerBalanceSheet, Expense, ExpenseDetails, ExpenseCategory, SerialNumberSearchProductDetails, CurrentBalance, Deposite, Withdraw, CashBankAllDetails, InventoryDetailsWithTotal, StockReport, CashFreeOrderDetails, CashFreeCreateOrder, GstRegUnregType, SupplierLedgerReport, Purchase_Payment, GstR1DocReportdetails,
    JewelleryAddDetails,
    AccountTransactionDetails, BatchWiseSalePriceDetails,
    States} from '../_models/index'
import { UserData, UserDetail, Login, AjData, Manufacturer, Warehouse, Rack, ReturnData, Organisation } from '../_models/index'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { InvoiceType, Key_Name, PageNo, ROW_COUNT, ServerBaseUrl } from 'app/constants/AllConstrants';
import { POInvoice, POInvoiceAllDetails, POInvoiceDetails, PoInvoiceAllData } from 'app/_models/poInvoice';
import { Services, ServicesDetails } from 'app/_models/service';
import { DeliveryChallan, DeliveryChallanResponseDetails } from 'app/_models/deliveryChallan';
import { FunctionUtils } from 'app/Utils';
import { getCashfreePaymentDetails, PostPaymentDetails } from 'app/paymentGatway/payment';


@Injectable()

export class AllService {

    // public baseApi = 'http://18.236.47.42:81';
    // public baseApi = 'http://3.130.247.187:81';
    prodBaseApi = 'https://web.smaketsolutions.com';
    preProdBaseApi = 'https://api-preprod.smaketsolutions.com'
    public baseServiceApi = ServerBaseUrl.Web + '/api/';
    private reqHeader = new HttpHeaders({ 'No-Auth': 'True' });
    private reqImageHeader = new HttpHeaders({ 'Req-Type': 'Upload-Image' });
    // Register1
    private createSuperUser = 'Account/createsuperuser';
    private usertypeUrl = 'ajax/usertypes';
    private createUser = 'Admin/createuser';

    // Register2
    private countriesUrl = 'ajax/countries';
    private statesUrl = 'ajax/states';
    private cityUrl = 'ajax/CitiesByDistricts?id=';
    private cityByStateUrl = 'ajax/cities?id=';
    private questionUrl = 'ajax/secutiryquestions';
    private govttypesUrl = 'ajax/govtidtypes';
    private updateUser = 'Account/updateuserdetails';
    private districtUrl = 'ajax/Districts?id=';

    // Register3
    private imageUrl = 'Upload/user/PostUserImage';
    private fileUploadUrl = 'Upload/user/PostUserImageMobile'
    private getimageUrl = 'Download/users';

    // Login
    private loginUrl = 'Account/validatelogin';
    private tokenUrl = '/token';
    private logoutUrl = 'Account/logout';
    private reLoginurl = 'Account/RefreshToken'
    private IsTermAndConditionUrl = 'ajax/IsTermAndCondition'
    private IsUpdateOrgUrl = 'ajax/IsUpdateOrg'

    //Reset Password
    private GetSecurityQuestionByUserUrl = 'Account/GetSecurityQuestionByUser?emailOrPhoneOrUserName=';
    private GenerateForgotPasswordLinkUrl = 'Account/GenerateForgotPasswordLink';
    private ValidatePasswordResetOtpUrl = 'Account/ValidatePasswordResetOtp';
    private UpdatePasswordUrl = 'Account/UpdatePassword';


    // Validation
    private checkUserEmailUrl = 'ajax/ismailexist';
    private checkOrgEmailUrl = 'ajax/isOrganizationEmailExist';
    private checkUserMobileUrl = 'ajax/ismobileexist';
    private checkSupplierEmailUrl = 'ajax/isSuppliermailexist';
    private checkSupplierMobileUrl = 'ajax/isSuppliermobileexist';
    private checkUserName = 'ajax/isuserexist';

    // organization
    private industrytypeUrl = 'ajax/industrytypes';
    private registerOrgUrl = 'Account/registerorganization';
    private subscriptionUrl = 'Account/validatesubscription';
    private subscriptionuserUrl = 'Account/validatenewuser';
    private organizationNameUrl = 'org/name';
    private orgDetails = 'org/GetDetails';
    private addBankDetailsUrl = 'Account/addBankDetails';
    private addUpiDetailsUrl = 'Account/Add_UPIDetails';
    private addReturnPolicyUrl = 'Account/ReturnPolicy'
    private gsttypeUrl = 'ajax/GetGstType';
    private getOrgReturnPolicyUrl = 'Account/GetOrgReturnPolicyDetails';
    private gstRateUrl = 'ajax/GetGSTRate'
    private updateOrgUrl = 'org/UpdateOrgDetails'


    // Product
    private productUrl = 'product/addproduct';
    private productCatUrl = 'product/addcategory';
    private productSubCatUrl = 'product/addSubcategory';
    private updateproductCatUrl = 'product/updatecategory';
    private updateSubproductCatUrl = 'product/updatesubcategory';
    private getProductByName = 'product/getproductbyname';
    private getproductbyOrgid = 'product/getproductbyOrgid';
    private getproductbyOrg = 'product/getproductDetailsbyOrganization';
    private getProductById = 'product/getProductbyid';
    private getProductCatByIndId = 'product/getcategorydetailsbyIndustryid';
    private getProdSubCatByCatId = 'product/getsubcategorydetailsbycategoryid';
    private getClassDetailsbySubCatId = 'product/getclassdetailsbysubcategoryid'
    private getProdAttrByClassId = 'product/getattributedetailsbyclassid'
    private productCostUrl = 'ProductCost/add';
    private orgProductCostUrl = 'OrganizationProductCostItem/add';
    private deleteOrgProductCostUrl = 'OrganizationProductCostItem/delete';
    private getOrgCostByOrgId = 'OrganizationProductCostItem/GetbyId';
    private getSearchProduct = 'product/SearchproductDetails';
    private searchProductDetails = 'product/SearchproductDetailsByOrganisation';
    private getProductAndCostById = 'OrganizationProductCostItem/GetOrganisationProductDetailsbyProductId';
    private getOrgProductByIdUrl = 'product/getProductbyProductId?productId=';
    private getExpiryAlertProductUrl = 'product/getExpirytDateAlert'
    private DeleteProductUrl = 'product/deleteProduct'
    private ProductBatchwiseUrl = 'InventoryManagement/GetInventorySalePriceByProduct'
    private PostProductBatchwiseUrl = 'InventoryManagement/UpdteInventorySalePrice'

    // WareHouse
    private warehouseaddUrl = 'warehouse/add';
    private getWarehouseUrl = 'warehouse/getwarehousebyOrg';
    private warehouseUpdateUrl = 'warehouse/update';
    private deleteWarehouse = 'warehouse/delete?warehouseId=';
    private getWareHouseDetailsById = 'warehouse/gettwarehouseDetailsbyId?warehouseId=';

    // WareHouseRack
    private warehouserackaddUrl = 'rack/add';
    private getWarehouserackUrl = 'rack/getrackbywarehouses?wid=';
    private warehouserackUpdateUrl = 'rack/update';
    private deleteWarehouserack = 'rack/delete';


    // Maufacture
    private maufactureaddUrl = 'manufacture/add';
    private getmaufactureUrl = 'manufacture/get';
    private maufactureUpdateUrl = 'manufacture/update';
    private deletemaufacture = 'manufacture/delete';
    private getmaufactureByName = 'manufacture/get';
    private getManufactreByInd = 'manufacture/getmanufactures';

    // Metrics
    private metricaddUrl = 'metrics/add';
    private getmetricsUrl = 'metrics/getmetricsbymetricunit';
    private getmetricstypeUrl = 'metrics/getmetricstype';
    private getmetricsUnitUrl = 'metrics/getmetricsbymetrictype';

    // Product Type
    private getproducttypeByIndustryIdUrl = 'Producttypes/getProductTypedetailsByIndustryid'

    // Register 1------

    // Images
    // ContactUs
    private contactUrl = 'Demo/ContactUs';
    private demoUrl = 'Demo/add';

    // Supplier
    private supplierUrl = 'SupplierDetails/add';
    private getSuppliers = 'SupplierDetails/Get';
    private getSupplierByIdUrl = 'SupplierDetails/GetSupllierdetailsbyid?id=';
    // UsersUrl
    private getUsersUrl = 'Account/GetUserDetails?UserId=';
    private userUrl = 'Admin/createuser';
    private userUpdateUrl = 'Account/UpdateUserData'
    private searchUserUrl = 'User/SearchRetailerByUserType';
    private getUploadDocumentsUrl = 'ajax/GetUserUploadDocuments?UserId=';
    private UpdateUserProfileUrl = 'Account/UpdateUserProfile';


    
    // PO
    private addPOUrl = 'PurchaseOrder/Create_Order';
    private testUrl = 'values/5'
    private getPurchareOrderDetails = 'PurchaseOrder/Get';
    private getPurchareOrderDetailsList = 'PurchaseOrder/GetPurchaseOrderDetailsList?orderid=';
    private getPurchaseInvoiceDetailUrl = 'PurchaseOrder/GetPurchaseInvoiceDetails';
    private getPurchaseInvoiceAllDetailUrl = 'PurchaseOrder/GetAllPurchaseInvoiceDetailsByOrg';
    private getPurchaseInvoiceByInvoiceUrl = '/PurchaseOrder/GetPurchaseInvoiceDetailsByInvoice';


    // Damage Qty Url
    private damageQtyUrl = 'PurchaseOrder/InsertDamage';
    private getDamageQtyUrl = 'PurchaseOrder/GetDamagedQuantity';
    // Inventory
    private addToInventory = 'InventoryManagement/Add';
    private getInventoryUrl = 'InventoryManagement/Get';
    private searchInventoryProductByNameUrl = 'InventoryManagement/Search_InventoryDetailsByProductName';
    private add_OpeningStockProductUrl='InventoryManagement/add_OpeningStockProduct'
    // Purchase Invoice
    private createPurchaseInvoiceUrl='POInvoice/CreatePOInvoice'

    // Billing
    private addbillingDetailApi = 'Billing/Create';
    private getBillingByTransactionId = 'Billing/Get';
    private GetAllSalesInvoiceDetailsByOrg = 'Billing/GetAllSalesInvoiceDetailsByOrg';
    private GetSalesInvoiceDetailsByTransactionId = 'Billing/GetSalesInvoiceDetailsByTransactionId';
    private Cancel_TransactionUrl = 'Billing/Cancel_Transaction';
    private Return_Transaction_product_Url = 'Billing/Return_Product';
    private getReturn_ProductAvailablilityUrl = 'Billing/Return_ProductAvailablility'
    private getCustomFieldUrl = 'Billing/Get_AllCustomFieldData'
    private getGstTypeRegUnregUrl = 'org/GetGstType'

    // Credit Debit Note
    private Sales_Return_Creditnote_Url = 'Billing/Return_Creditnote';
    private PurchaseCreate_Debitnote_Url = 'Billing/Create_Debitnote'
    private Create_SalesCreditnoteOnGSTUrl = 'Billing/Create_SalesCreditnoteOnGST';
    private Create_SalesDebitnoteOnGSTUrl='Billing/Create_SalesDebitnoteOnGST';
    private Create_PurchaseCreditnoteOnGSTUrl = 'Billing/Create_PurchaseCreditnoteOnGST';
    private Create_PurchaseDebitnoteOnGSTUrl='Billing/Create_PurchaseDebitnoteOnGST';
  

    // Pending Inventory
    private getPendingToAproveInventoryDetails = 'InventoryManagement/Get_PendingToAprove_InventoryDetails';

    // Upload Images
    private uploadProductImgUrl = 'Upload/product/postproductimage';
    private uploadUserImgUrl = 'Upload/user/PostUserImage';
    private uploadOrgProfileImgUrl = 'Upload/org/postprofileimage';
    private uploadOrgLogoImgUrl = 'Upload/org/postlogoimage';
    private uploadOrgSignatureUrl = 'org/UpdateSignatureImage'
    private uploadSupplierImgUrl = 'Upload/supplierdetails/postsupplierimage';
    private uploadWarehouseImgUrl = 'Upload/warehousedetails/postwarehouseimage';
    private uploadOrderInvoiceUrl ='PurchaseOrder/InsertPOInvoice';

    // Upload Document
    private uploadDocumentUrl = 'Upload/ValidDocuments/PostUserIDCardDocuments';

    // Upload Damage Qty image
    private PostDamagedQuantityImageUrl = 'Upload/PurchaseOrder/PostDamagedQuantityImage'

    // Pending PO Approval
    private pendingPOApprovalUrl = 'InventoryManagement/Approve_Pending_Inventory';

    // Change Password
    private changePasswordUrl = 'ChangePassword/password';

    // get Card Type For Payment
    private cardTypeUrl = 'Billing/GetCardType';
    // Bill_Payment
    private billPaymentUrl = 'Billing/Bill_Payment';
    // Purchase_Payment
    private purchasePaymentUrl = 'InventoryManagement/PurchasePayment';

    // Upload Cheque
    private UploadCheque_front_image_Url = 'Upload/Billing/PostChequeFrontImage';
    private UploadCheque_back_image_Url = 'Upload/Billing/PostChequeBackImage';

    // Distributor Order
    private createDOUrl = 'DistributorOrder/CreateDistributorOrder';
    private getDOUrl = 'DistributorOrder/GetDistributorOrderDetails';

    // Report

    private getReportGenerateByOrgUrl = 'ReportDetails/GetReportDetailsByOrganizationId';
    private getBestRetailerDistributorProductUrl = 'ReportDetails/GetBestRetailerDistributorProduct';
    private getReportDetailsByRetailerUrl = 'ReportDetails/GetReportDetailsByRetailerId';
    private getReportDetailsByDistributorIdUrl = 'ReportDetails/GetReportDetailsByDistributorId';
    private getProfitLossReportByDateUrl = 'ReportDetails/GetProfitlossReportByDate';
    private getPurchaseInvoiceReportUrl = 'ReportDetails/GetPurchaseInvoiceDetails';
    private getStockReportUrl = 'InventoryManagement/StockManageMent';
    private getReportDetailsBySupplierUrl = 'ReportDetails/SupplierLedgerReport';

    // Promotion
    private addPromotionUrl = 'Promotion/add';
    private getPromotionByOrgUrl = 'Promotion/getPromotionByOrganization';
    private applyPromoUrl = 'Promotion/ApplyPromotion';

    // Credit Score
    private addCreditScoreUrl = 'AccountCreditScore/add';

    // HSN code
    private addHsnCodeUrl = 'product/AddHSNCodeDetails';
    private getHsncodeUrl = 'product/getHSNCodeDetailsbyHSNCode';
    private approveHsnCode = 'product/approveHSNCode?hsncode=';

    // Customer

    private AddCustomerUrl = 'Account/AddCustomer';
    private SearchCustomerUrl = 'Account/SearchCustomer'
    private SearchCustomerUrlUsrMgnt = 'Account/GetCustomerByOrg'

    // Verify
    private VerifyUserEmailIdUrl = 'Account/VerifyUserEmailId';

    // Return transaction Api
    private returnTransactionTypeUrl = "ajax/returntypes";
    private returnTransactionModeUrl = "ajax/returnmodes"
    private getReturn_CreditnoteUrl = "Billing/Return_Creditnote"
    private return_PurchaseDebitnoteUrl ='Billing/Return_PurchaseDebitnote'

    // GST Return Api
    private getGSTReturnReportByDateUrl = 'ReportDetails/GetGSTReturnReportByDate';
    private getCDNRReportDetailsByDateUrl = 'ReportDetails/GSTCDNRReportDetailsByDate';
    private getGSTHSNDataByOrganizationUrl = 'ReportDetails/GetGSTHSNDataByOrganization';
    private getGSTExemptedReportDetailsByOrgIdUrl = 'ReportDetails/GetGSTExemptedReportDetailsByOrgId';
    private getGSTDocReportUrl = 'ReportDetails/GetGSTR1_DOCReport';

    private getGSTR2ByOrganizationUrl= 'ReportDetails/GetGSTR2ByOrganization';
    private getGSTR3BByOrganizationUrl = 'ReportDetails/GetGSTR3BByOrganization';


    // Services
    private addServiceUrl = 'product/InsertServiceTypes';
    private getServiceUrl = 'product/getServices';
    private SearchServicesUrl = 'product/SearchServices'

// Delivery Challan
private createDeliveryChallanUrl = 'DeliveryChallan/Create';
private getDeliveryChallanUrl='DeliveryChallan/Get';

// Proforma Invoice 
private createProformaInvoiceUrl = 'ProformaInvoice/Create';
private getProformaInvoiceUrl='ProformaInvoice/Get';


// EMI
private AddEMIUrl='Billing/CreateEMI_Details';
private GetEMIUrl='Billing/GetEMIDetails?Transaction_Id=';

private retailerBalanceSheetUrl ='Billing/BalanceSheetMaintain'

// Search Serial Number
private Search_SerialNumberUrl = 'InventoryManagement/SeriaNoDetails';
// Search Inventory strict mode off
private Search_InventoryDetailsOnStrictModeUrl = 'InventoryManagement/Search_InventoryDetailsOnStrictMode';
private Search_InventoryBasicDetails = 'InventoryManagement/Search_InventoryBasicDetails';
private Search_InventorySalesDetail = 'InventoryManagement/Search_InventorySalesDetail';
private Search_InventoryBarcodeScanMode = 'InventoryManagement/Search_InventoryBarcodeScanMode';
// Organisation Config Key
private AddConfigKeysValuesUrl='org/CreateOrganisationConfigKeysValues';
private GetConfigKeysValuesUrl='org/GetCreateOrganisationConfigKeysValues';

// Expense api
 private addExpenseCategoryUrl='Billing/addExpensecategory';
 private getExpenseCategoryUrl='Billing/getExpenseCategory';
 private addExpenseUrl='Billing/addExpense';
 private getExpenseDetailsUrl='Billing/getExpense';
 private updateExpenseDetailsUrl='Billing/updateExpense';

 // Cash Book Bank Book
 private getCurrentBalanceUrl='Billing/Get_CurrentBalance?Payment_Mode=';
 private addDepositeUrl='Billing/adddeposite';
 private addWithdrawUrl='Billing/addWithdraw';
 private getCashBankDetailsUrl='Billing/GetCashBankDetails';
 private getCreditnoteByRetailerIdUrl='Billing/GetCreditnoteByRetailerId?RetailerId='
 private getCreditnoteByCreditNoteIdUrl='Billing/GetCreditnoteByCreditnoteId?CreditNoteId='

// Cash Free Url
private cashFreeCreateOrderUrl='CashFreePayment/CashFreePaymentPost';
private cashFreeGetOrderUrl='CashFreePayment/CashFreePaymentGet?order_id=';
private cashFreePostPaymentTransactionUrl='ajax/SubscriptionPayment';
private get_SubscriptionPaymentDetailsUrl='Account/Get_SubscriptionPaymentDetails';

// Jewellery
private getcategorydetailsbyIndustryid='product/getcategorydetailsbyIndustryid';
private getsubcategorydetailsbycategoryid='product/getsubcategorydetailsbycategoryid';
private getclassdetailsbysubcategoryid='product/getclassdetailsbysubcategoryid';
private getJwelleryRatebycategory='product/getJwelleryRatebycategory';
private getJwelleryAllDetailsbycatagory='product/getJwelleryRatebyMainCategory';
private getLattestJwelleryRates = 'product/getLattestJwelleryRates';
private postJwelleryOtherData = 'product/insertSubcat';

// Quotation
private createQuotationInvoiceUrl = 'Quotation/Create';
private getQuotationInvoiceUrl='Quotation/Get';

    // Resolve HTTP using the constructor
    constructor(
        private _httpClient: HttpClient,
        private functionUtil:FunctionUtils) { }

    getUserType(): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.usertypeUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    createSuperUsers(ajData: any): Observable<any> {
        const body = JSON.stringify(ajData);
        return this._httpClient.post(this.baseServiceApi + this.createSuperUser, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    createUsers(Register: any): Observable<UserData[]> {
        const body = JSON.stringify(Register);
        return this._httpClient.post(this.baseServiceApi + this.createUser, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            })
    }

    getCountries(): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.countriesUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res.sort();
            }
        });
    }

    getStates(Id: number): Observable<States[]> {

        return this._httpClient.get(this.baseServiceApi + this.statesUrl + '?' + 'Id' + '=' + Id, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res.sort(this.functionUtil.sortCommonDataByName);
                }
            });
    }

    getCities(Id: number): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.cityUrl + Id, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res.sort(this.functionUtil.sortCommonDataByName);
            }
        });
    }
    getCitiesByState(Id: number): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.cityByStateUrl + Id, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res.sort(this.functionUtil.sortCommonDataByName);
            }
        });
    }
    getDistricts(Id: number): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.districtUrl + Id, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res.sort(this.functionUtil.sortCommonDataByName);
            }
        });
    }

    getQuestions(): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.questionUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    getGovtType(): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.govttypesUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    checkEmailExist(email: string) {
        return this._httpClient.get(this.baseServiceApi + this.checkUserEmailUrl + '?' + 'email' + '=' + email, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    checkEmailExistOrg(email: string) {
        return this._httpClient.get(this.baseServiceApi + this.checkOrgEmailUrl + '?' + 'email' + '=' + email, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    checkSupplierEmailExist(email: string) {
        return this._httpClient.get(this.baseServiceApi + this.checkSupplierEmailUrl + '?' + 'email' + '=' + email, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    checkUserMobileExist(mobileNo: string) {
        return this._httpClient.get(this.baseServiceApi + this.checkUserMobileUrl + '?' + 'number' + '=' + mobileNo, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    checkSupplierMobileExist(mobileNo: string) {
        return this._httpClient.get(this.baseServiceApi + this.checkSupplierMobileUrl + '?' + 'number' + '=' + mobileNo, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    checkUserNameExist(username: string) {
        return this._httpClient.get(this.baseServiceApi + this.checkUserName + '?' + 'username' + '=' + username, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    updateAddress(RegisterAddress: UserDetail): Observable<any> {
        const body = JSON.stringify(RegisterAddress);
        const headers = new Headers({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const options = new RequestOptions({ headers: headers });
        return this._httpClient.post(this.baseServiceApi + this.updateUser, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    uploadImage(fileToUpload: any, Id: string) {
        const formData: FormData = new FormData();
        for (const file of fileToUpload) {
            formData.append('files', file, file.name);
        }
        return this._httpClient.post(this.baseServiceApi + this.imageUrl + '?' + 'Id' + '=' + Id, formData, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                };
            });

    }
    // Login
    loginUser(login: any): Observable<Login[]> {
        const body = 'grant_type=password&username=' + login.Username +
            '&password=' + login.Password;

        return this._httpClient.post(this.prodBaseApi + this.tokenUrl, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    loginUserFromJWT(login: any): Observable<LoginData> {
        const body = JSON.stringify(login);
        return this._httpClient.post(this.baseServiceApi + this.loginUrl, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    IsTermAndCondition(data: boolean) {
        const body = JSON.stringify(data)
        return this._httpClient.post(this.baseServiceApi + this.IsTermAndConditionUrl, body)
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                };
            });
    }
    IsUpdateOrg(data: boolean) {
        const body = JSON.stringify(data)
        return this._httpClient.post(this.baseServiceApi + this.IsUpdateOrgUrl, body)
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                };
            });
    }

    logoutUser(token: string) {
        return this._httpClient.get(this.baseServiceApi + this.logoutUrl + '?' + 'token' + '=' + token, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                };
            });
    }

    getIndustryType(): Observable<Common[]> {

        return this._httpClient.get(this.baseServiceApi + this.industrytypeUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    getGstType(): Observable<Common[]> {

        return this._httpClient.get(this.baseServiceApi + this.gsttypeUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }
    getGstTypeAddGst(): Observable<GstRegUnregType[]> {

        return this._httpClient.get(this.baseServiceApi + this.getGstTypeRegUnregUrl, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    getGstRate(): Observable<any[]> {

      return this._httpClient.get(this.baseServiceApi + this.gstRateUrl, { headers: this.reqHeader })
      .map((res: any) => {
          if (res) {
              return res;
          };
      });
  }

    registerOrginazation(organization: any): Observable<number> {
        const body = JSON.stringify(organization);
        return this._httpClient.post(this.baseServiceApi + this.registerOrgUrl, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    SubscriptionCompanyValidation(Id: string): Observable<ValidateToken> {
        const body = JSON.stringify(Id);
        const subscription = this.baseServiceApi + this.subscriptionUrl + '?' + 'id' + '=' + Id;
        return this._httpClient.post(subscription, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    subscriptionUserValidation(Id: string): Observable<ValidateToken> {
        const body = JSON.stringify(Id);
        const subscription = this.baseServiceApi + this.subscriptionuserUrl + '?' + 'id' + '=' + Id;
        return this._httpClient.post(subscription, body, { headers: this.reqHeader }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    getorganizationName(Id: number) {
        return this._httpClient.get(this.baseServiceApi + this.organizationNameUrl + '?' + 'id' + '=' + Id, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                };
            });
    }

    // Manufacture
    addManufacture(manufacture: Manufacturer): Observable<number> {
        const body = JSON.stringify(manufacture);
        // ...using post request
        return this._httpClient.post(this.baseServiceApi + this.maufactureaddUrl, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }

            });
    }

    updateManufacture(ajData: any): Observable<AjData[]> {
        const body = JSON.stringify(ajData);
        // ...using post request
        return this._httpClient.post(this.baseServiceApi + this.maufactureUpdateUrl, body, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    getManufactures(ajData: any): Observable<Common[]> {
        const body = JSON.stringify(ajData);
        // ...using post request
        return this._httpClient.post(this.baseServiceApi + this.getmaufactureUrl, body, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    getManufacturebyName(ajData: any): Observable<Common[]> {
        const body = JSON.stringify(ajData);
        return this._httpClient.post(this.baseServiceApi + this.getmaufactureByName, body, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    getManufacturebyInd(Id: number): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.getManufactreByInd + '?' + 'industryId' + '=' + Id,
            { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                };
            });
    }

    // WareHouse
    addWareHouse(data: any): Observable<any> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.warehouseaddUrl, body) // ...using post request
            .map((res: any) => {
                return res;
            });
    }

    updateWareHouse(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.warehouseUpdateUrl, body)
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    deleteWarehouseDetails(data: number): Observable<boolean> {
        const id = JSON.stringify(data);
        const body = '';
        return this._httpClient.post(this.baseServiceApi + this.deleteWarehouse + id, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    getWareHouses(pageNo = PageNo, rowCount = ROW_COUNT): Observable<Warehouse[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.getWarehouseUrl, { params: params })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // WareHouseRack
    addWareHouseRack(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.warehouserackaddUrl, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    updateWareHouseRack(data: any): Observable<any> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.warehouserackUpdateUrl, body)
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    deleteWareHouseRack(data: any): Observable<any> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.deleteWarehouserack, body)
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    getWareHousesRacks(Id: number): Observable<Rack[]> {

        return this._httpClient.get(this.baseServiceApi + this.getWarehouserackUrl + Id)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetWarhouseById(data: any): Observable<WarehouseDetails> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.getWareHouseDetailsById + body, '')
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // Product
    addProduct(product: Product): Observable<any> {
        const body = JSON.stringify(product);
        return this._httpClient.post(this.baseServiceApi + this.productUrl, body) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    AddCategory(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.productCatUrl, body, { headers: this.reqHeader }) // ...using post request
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    AddSubCategory(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.productSubCatUrl, body, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    UpdateCategory(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.updateproductCatUrl, body, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    UpdateSubCategory(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.updateSubproductCatUrl, body, { headers: this.reqHeader })
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    GetProductByName(data: any): Observable<Product[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.getProductByName, body) // ...using post request
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    GetproductbyOrgid(pageNo = PageNo, rowCount = ROW_COUNT): Observable<Product[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.getproductbyOrg, { params: params }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetproductById(productId: any): Observable<Product[]> {
        return this._httpClient.get(this.baseServiceApi + this.getProductById + '?' + 'productId' + '=' + productId)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetOrgProductCostByOrgId(prodCostId: any): Observable<ProductCost> {
        return this._httpClient.post(this.baseServiceApi + this.getOrgCostByOrgId + '?' + 'orgItemCostId' + '=' + prodCostId, '')
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }


    addProductCost(prodCost: ProductCost): Observable<any> {
        const body = JSON.stringify(prodCost);
        return this._httpClient.post(this.baseServiceApi + this.productCostUrl, body) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;

                }
            });
    }

    addOrgProductCost(orgprodCost: OrgProductCost): Observable<any> {
        const body = JSON.stringify(orgprodCost);
        return this._httpClient.post(this.baseServiceApi + this.orgProductCostUrl, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    deleteOrgProductCost(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.deleteOrgProductCostUrl, body) // ...using post request
            .map((res: Response) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }

    GetSearchproductDetails(productName: any): Observable<ProductDetails[]> {
        const body = JSON.stringify(AjData);
        return this._httpClient.get(this.baseServiceApi + this.getSearchProduct + '?' + 'SearchText' + '=' + productName)
            .map((res: any) => {
                return res;
            });
    }

    SearchproductByNameAndCode(searchName: string,isGSTtype=InvoiceType.GST): Observable<SearchProductCostDetails[]> {
      let params = new HttpParams();
      params = params.append(Key_Name.SearchText, searchName);
      params = params.append(Key_Name.isGSTtype,String(isGSTtype));

      return this._httpClient.get(this.baseServiceApi + this.searchProductDetails ,{
        params:params
      })
            .map((res: any) => {
                return res;
            });
    }

    GetproductAndCostById(pId: any): Observable<any> {
        return this._httpClient.get(this.baseServiceApi + this.getProductAndCostById + '?' + 'Productid' + '=' + pId)
            .map((res: any) => {
                return res;
            });
    }

    // Metrics
    addMetric(data: any): Observable<AjData[]> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.metricaddUrl, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    if (res.status === 201 || res.status === 200) {
                        return res.json();
                    }
                }
            });
    }
    getMetricsType(): Observable<MetricsType[]> {
        return this._httpClient.get(this.baseServiceApi + this.getmetricstypeUrl).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }


    getMetricsUnit(Id: number): Observable<MetricsUnit[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.Metric_Type, String(Id));

        return this._httpClient.get(this.baseServiceApi + this.getmetricsUnitUrl, {
            params: params
        }).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    getPrdCategoryByIndId(Id: number): Observable<ProductCategory[]> {
        return this._httpClient.get(this.baseServiceApi + this.getProductCatByIndId + '?' + 'Indtypeid' + '=' + Id).map((res: any) => {
            if (res) {
                return res;

            };
        });
    }

    getProdSubCategoryByCatId(Id: number): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.getProdSubCatByCatId + '?' + 'catid' + '=' + Id).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    getClassBySubCatId(Id: number): Observable<ProductClass[]> {
        return this._httpClient.get(this.baseServiceApi + this.getClassDetailsbySubCatId + '?' + 'subcatid' + '=' + Id).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    getProdAttributeByClassId(Id: number): Observable<ProductAttribute[]> {
        return this._httpClient.get(this.baseServiceApi + this.getProdAttrByClassId + '?' + 'classid' + '=' + Id).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    getValue(): Observable<any[]> {
        return this._httpClient.get(this.baseServiceApi + this.testUrl).map((res: any) => {
            if (res) {
                return res;
            };
        });

    }

    sendEmail(emailModel: any): Observable<any> {
        const body = JSON.stringify(emailModel);
        return this._httpClient.post(this.baseServiceApi + this.contactUrl, body, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                };
            });

    }

    askForDemo(model: any): Observable<any[]> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.demoUrl, body, { headers: this.reqHeader }).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    addSuppliers(supplier: any): Observable<any> {
        const body = JSON.stringify(supplier);
        return this._httpClient.post(this.baseServiceApi + this.supplierUrl, body) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    GetSuppliers(pageNo = PageNo, rowCount = ROW_COUNT): Observable<Product[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.getSuppliers,
            { params: params }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetUsers(pageNo = PageNo, rowCount = ROW_COUNT): Observable<Users[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.getUsersUrl,
            { params: params }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    addUsers(user: any): Observable<any> {
        const body = JSON.stringify(user);
        return this._httpClient.post(this.baseServiceApi + this.userUrl, body) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    updateUsers(user: Users): Observable<any> {
        const body = JSON.stringify(user);
        let params = new HttpParams();
        params = params.append('UserId', user.UserId);
        return this._httpClient.post(this.baseServiceApi + this.userUpdateUrl, body, {
            params: params,
        }) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    UpdateUserProfile(user: any): Observable<any> {
        const body = JSON.stringify(user);
        return this._httpClient.post(this.baseServiceApi + this.UpdateUserProfileUrl, body) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    GetUserById(Id: string): Observable<UserDetails[]> {
        const UserId = Id;
        return this._httpClient.get(this.baseServiceApi + this.getUsersUrl + UserId) // ...using get request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetUserUploadDocuments(Id: string): Observable<UploadDocumentsDetails[]> {
        const UserId = Id;
        return this._httpClient.get(this.baseServiceApi + this.getUploadDocumentsUrl + UserId) // ...using get request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    SearchUserByUserTypeAndName(searchText: string, userType: number, sortOrder: string = 'asc', sortColumn: string = 'Firstname'): Observable<UserDetails[]> {
        //  const SupplierId = Id;
        let params = new HttpParams();
        params = params.append(Key_Name.SearchText, searchText);
        params = params.append(Key_Name.userType, String(userType));
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);

        return this._httpClient.get(this.baseServiceApi + this.searchUserUrl, {
            params: params
        }) // ...using get request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetSupplierById(data): Observable<SuppliersDetails> {
        const UserId = data;
        return this._httpClient.get(this.baseServiceApi + this.getSupplierByIdUrl + UserId) // ...using get request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetOrgProductById(data): Observable<ProductDetails[]> {
        const ProductId = data;
        return this._httpClient.get(this.baseServiceApi + this.getOrgProductByIdUrl + ProductId) // ...using get request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    getOrgDetails(): Observable<any> {

        return this._httpClient.get(this.baseServiceApi + this.orgDetails).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }
    getOrgRetunPolicy(): Observable<ReturnPolicy> {

        return this._httpClient.get(this.baseServiceApi + this.getOrgReturnPolicyUrl).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }

    // PO Details
    addPurchaseOrder(purchaseOrder: any): Observable<any> {
        const body = JSON.stringify(purchaseOrder);
        return this._httpClient.post(this.baseServiceApi + this.addPOUrl, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    // Org Details 
    updateOrganizationData(OrgDetails: any): Observable<any> {
        const body = JSON.stringify(OrgDetails);
        return this._httpClient.post(this.baseServiceApi + this.updateOrgUrl, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetPurchaseOrdersDetails(pageNos = PageNo, rowCounts = ROW_COUNT, sortOrder: string = Key_Name.descending): Observable<PurchaseOrders[]> {
        // default pageNo=1, rowCount=50
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNos));
        params = params.append(Key_Name.rowCount, String(rowCounts));
        params = params.append(Key_Name.sortOrder, sortOrder);
        return this._httpClient.get(this.baseServiceApi + this.getPurchareOrderDetails, { params: params })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetPurchaseInvoiceAllDetails(pageNo = PageNo, rowCount = ROW_COUNT, sortOrder: string = Key_Name.descending, 
        sortColumn: string = Key_Name.Bill_Date): Observable<PoInvoiceAllData[]> {
          let params = new HttpParams();
              params = params.append(Key_Name.sortOrder, sortOrder);
              params = params.append(Key_Name.sortColumn, sortColumn);
              params = params.append(Key_Name.PageNo, String(pageNo));
              params = params.append(Key_Name.rowCount, String(rowCount));
            return this._httpClient.get(this.baseServiceApi + this.getPurchaseInvoiceAllDetailUrl,{
              params:params
          })
                .map((res: any) => {
                    if (res) {
                        return res;
                    }
                });
        }

    GetPurchaseOrderDetailsList(orderId: string,pageNos = PageNo, rowCounts = ROW_COUNT): Observable<POList[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNos));
        params = params.append(Key_Name.rowCount, String(rowCounts));
        return this._httpClient.get(this.baseServiceApi + this.getPurchareOrderDetailsList + orderId,
             { params: params })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetPurchaseInvoiceDetails(): Observable<POInvoiceDetails> {
      return this._httpClient.get(this.baseServiceApi + this.getPurchaseInvoiceDetailUrl)
          .map((res: any) => {
              if (res) {
                  return res;
              }
          });
  }
   
  GetPurchaseInvoiceByInvoice(invoiceNo: number): Observable<POInvoiceDetails> {
    let params = new HttpParams();
    params = params.append(Key_Name.InvoiceNo, String(invoiceNo));
    return this._httpClient.get(this.baseServiceApi + this.getPurchaseInvoiceByInvoiceUrl ,
         { params: params })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}

    // Distributor Order

    createDO(distributorId: string, DistributorOrder: DoPostProductDetails[]): Observable<any> {
        const body = JSON.stringify(DistributorOrder);
        let params = new HttpParams();
        params = params.append(Key_Name.distributorId, distributorId);
        return this._httpClient.post(this.baseServiceApi + this.createDOUrl, body, {
            params: params,
        }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }


    GetDistributorOrder(pageNos = PageNo, rowCounts = ROW_COUNT, sortOrder: string = Key_Name.descending): Observable<DistributorOrderDetails[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNos));
        params = params.append(Key_Name.rowCount, String(rowCounts));
        params = params.append(Key_Name.sortOrder, sortOrder);

        return this._httpClient.get(this.baseServiceApi + this.getDOUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // Inventory

    GetInventory(pageNo = PageNo, rowCount = ROW_COUNT, sortOrder: string = Key_Name.descending,sortColumn = 'TotalQuantity_Available'): Observable<InventoryDetailsWithTotal[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);
        return this._httpClient.get(this.baseServiceApi + this.getInventoryUrl, { params: params })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    AddToInventory(PODetails: any): Observable<any> {
        const body = JSON.stringify(PODetails);
        return this._httpClient.post(this.baseServiceApi + this.addToInventory, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    AddDamageQty(orderNo, DamageQtyDetails: DamageQty[]): Observable<DamageQtyResponse[]> {
        const body = JSON.stringify(DamageQtyDetails);
        let params = new HttpParams();
        params = params.append(Key_Name.Orderno, orderNo);
        return this._httpClient.post(this.baseServiceApi + this.damageQtyUrl, body, {
            params: params,
        }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });

    }

    getDamageQty(Id?: string): Observable<DamageQtyReportGroup[]> {
        let params = new HttpParams();
        const orderId = Id || '';
        params = params.append(Key_Name.OrderId, orderId);
        return this._httpClient.get(this.baseServiceApi + this.getDamageQtyUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    SearchInventoryProductByName(searchText:string,isTaxable=true,isGSTtype= true): Observable<InventorySearchProduct[]> {
        let params = new HttpParams();
        params = params.append('searchText', searchText);
        params = params.append(Key_Name.isTaxable, String(isTaxable));
        params = params.append(Key_Name.isGSTtype, String(isGSTtype));
        return this._httpClient.get(this.baseServiceApi + this.searchInventoryProductByNameUrl ,{
            params:params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    // Billing

    getCutomFieldName(): Observable<any[]> {

        // return this._httpClient.get(this.baseServiceApi + this.getCustomFieldUrl, { headers: this.reqHeader })
        return this._httpClient.get(this.baseServiceApi + this.getCustomFieldUrl)
        .map((res: any) => {
            if (res) {
                return res;
            };
        });
    }


    GetBilling(transactionId = "0", sortOrder: string = Key_Name.descending, 
                sortColumn: string = Key_Name.Transaction_Date, pageNo = PageNo, 
                rowCount = ROW_COUNT,RetailerUserId='',transactionStartDate=null,
                 transactionEndDate=null): Observable<any[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.TransactionId, transactionId);
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append('transactionStartDate', date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append('transactionEndDate', date2);
        }
        if(RetailerUserId)
        params = params.append(Key_Name.RetailerUserId, RetailerUserId);
        return this._httpClient.get(this.baseServiceApi + this.getBillingByTransactionId, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetBillingFirstView(sortOrder: string = Key_Name.descending, 
                sortColumn: string = Key_Name.Transaction_Date, pageNo = PageNo, 
                rowCount = ROW_COUNT,transactionStartDate=null,
                 transactionEndDate=null): Observable<any[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append('transactionStartDate', date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append('transactionEndDate', date2);
        }
        return this._httpClient.get(this.baseServiceApi + this.GetAllSalesInvoiceDetailsByOrg, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetBillingDetails(transactionId ,RetailerUserId='',Distributor_UserId=''): Observable<any[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.TransactionId, transactionId);
        params = params.append(Key_Name.RetailerUserId, RetailerUserId);
        params = params.append(Key_Name.Distributor_UserId, Distributor_UserId);
        return this._httpClient.get(this.baseServiceApi + this.GetSalesInvoiceDetailsByTransactionId, {
        params: params
        })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }
    GetDeliveryChallan(challanId:string, sortOrder: string = Key_Name.descending, 
                sortColumn: string = Key_Name.ChallanDate, pageNo = PageNo, 
                rowCount = ROW_COUNT,RetailerUserId='',transactionStartDate=null,
                 transactionEndDate=null): Observable<any[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.ChallanId, challanId);
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append(Key_Name.transactionStartDate, date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append(Key_Name.transactionEndDate, date2);
        }
        if(RetailerUserId)
        params = params.append(Key_Name.RetailerUserId, RetailerUserId);
        return this._httpClient.get(this.baseServiceApi + this.getDeliveryChallanUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetBillingByTransactionId(id:any): Observable<any[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.TransactionId, String(id));
        return this._httpClient.get(this.baseServiceApi + this.getBillingByTransactionId, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetReturn_ProductAvailablility(transactionId = "0", pageNo = PageNo, rowCount = ROW_COUNT): Observable<any[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.TransactionId,transactionId);

        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));

        return this._httpClient.get(this.baseServiceApi + this.getReturn_ProductAvailablilityUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // Pending PO Inventory Details

    GetPendingInventoryDetails(pageNo = PageNo, rowCount = ROW_COUNT): Observable<PendingPOInventoryDetails[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.getPendingToAproveInventoryDetails, { params: params })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }


    // Billing
    AddBillingDetails(data: Billing): Observable<any> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.addbillingDetailApi, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    UploadProductImage(imageData: File, productId: string) {
        const formData = new FormData();

        formData.append(Key_Name.PRODUCT_IMG_DATA, imageData);

        let params = new HttpParams();
        params = params.append(Key_Name.ID, productId);
        return this._httpClient.post(this.baseServiceApi + this.uploadProductImgUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }
    UploadUserProfileImage(imageData: File, Id: string) {
        const formData = new FormData();
        formData.append(Key_Name.USER_PROFILE_IMG_DATA, imageData);
        let params = new HttpParams();
        params = params.append(Key_Name.ID, Id);
        return this._httpClient.post(this.baseServiceApi + this.uploadUserImgUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }
    UploadOrgProfileImage(imageData: File) {
        const formData = new FormData();
        formData.append(Key_Name.ORG_PROFILE_IMG_DATA, imageData);
        return this._httpClient.post(this.baseServiceApi + this.uploadOrgProfileImgUrl, formData, {
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }
    UploadOrgSignatureImage(imageData: File) {
        const formData = new FormData();
        formData.append(Key_Name.ORG_SIGNATURE_IMAGE_DATA, imageData);

        return this._httpClient.post(this.baseServiceApi + this.uploadOrgSignatureUrl, formData, {
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }
    UploadOrderInvoiceImage(InvoiceNo:string,imageData: File) {
        const formData = new FormData();
        formData.append(Key_Name.ORG_SIGNATURE_IMAGE_DATA, imageData);
        let params = new HttpParams();
        params = params.append(Key_Name.InvoiceNo, InvoiceNo);

        return this._httpClient.post(this.baseServiceApi + this.uploadOrderInvoiceUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }
    UploadOrgLogoImage(imageData: File) {
        const formData = new FormData();
        formData.append(Key_Name.ORG_LOGO_IMG_DATA, imageData);
        return this._httpClient.post(this.baseServiceApi + this.uploadOrgLogoImgUrl, formData, {
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }

    UploadSupplierImage(imageData: File, Id: string) {
        const formData = new FormData();
        formData.append(Key_Name.SUPPLIER_IMG_DATA, imageData);
        let params = new HttpParams();
        params = params.append(Key_Name.ID, Id);
        return this._httpClient.post(this.baseServiceApi + this.uploadSupplierImgUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }

    UploadWarehouseImage(imageData: File, Id: string) {
        const formData = new FormData();
        formData.append(Key_Name.WAREHOUSE_IMG_DATA, imageData);
        let params = new HttpParams();
        params = params.append(Key_Name.ID, Id);
        return this._httpClient.post(this.baseServiceApi + this.uploadWarehouseImgUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }


    UploadDocument(docData: File, Id: string) {
        const formData = new FormData();
        formData.append(Key_Name.Document_DATA, docData);
        //  formData.append(Key_Name.ID, Id);
        let params = new HttpParams();
        params = params.append(Key_Name.ID, Id);
        return this._httpClient.post(this.baseServiceApi + this.uploadDocumentUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }

    // upload damage qty images
    UploadDamageQtyImage(fileData: File[], damageQtyId: string, productId: string) {
        const formData = new FormData();

        for (var i = 0; i < fileData.length; i++) {
            formData.append("file[]", fileData[i]);
        }

        let params = new HttpParams();
        params = params.append(Key_Name.damagedid, damageQtyId);
        params = params.append(Key_Name.Productid, productId);
        return this._httpClient.post(this.baseServiceApi + this.PostDamagedQuantityImageUrl, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true,
            observe: 'events'
        })

    }
    // Relogin
    reLogin(refreshToken: string): Observable<Login[]> {
        const body = '';
        let params = new HttpParams();
        params = params.append(Key_Name.RefreshToken, refreshToken);
        return this._httpClient.post(this.baseServiceApi + this.reLoginurl, body,
            {
                headers: this.reqHeader,
                params: params
            }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // Product Type
    GetProductType(industryId: number): Observable<ProductType[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.Industry_Id, String(industryId));
        return this._httpClient.get(this.baseServiceApi + this.getproducttypeByIndustryIdUrl,
            {
                params: params
            }) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    // PendingPOApproval
    pendingPOApproval(pendingPOData: PendingPOInventory): Observable<any[]> {
        const body = JSON.stringify(pendingPOData);
        return this._httpClient.post(this.baseServiceApi + this.pendingPOApprovalUrl, body) // ...using post request
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    ChangePassword(model: ChangePassword): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.changePasswordUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }


    // Reset Password
    GetSecurityQuestionByUser(id: string): Observable<any> {
        return this._httpClient.get(this.baseServiceApi + this.GetSecurityQuestionByUserUrl + id, { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GenerateForgotPasswordLink(id: string, ansId: string, email?: string, ans?: string): Observable<any> {
        let params = new HttpParams();
        params = params.append(Key_Name.ID, id);
        switch (ansId) {
            case Key_Name.securityAnswer: {
                params = params.append(Key_Name.securityAnswer, ans);
                break;
            }
            case Key_Name.email: {
                params = params.append(Key_Name.email, email);
                break;
            }
        }


        return this._httpClient.get(this.baseServiceApi + this.GenerateForgotPasswordLinkUrl,
            {
                headers: this.reqHeader,
                params: params
            })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    ValidatePasswordResetOtp(otp: string): Observable<any> {
        const body = '';
        let params = new HttpParams();
        params = params.append(Key_Name.otp, otp);

        return this._httpClient.post(this.baseServiceApi + this.ValidatePasswordResetOtpUrl, body,
            {
                headers: this.reqHeader,
                params: params
            })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }


    UpdatePassword(token: string, password: string): Observable<any> {
        const body = '';
        let params = new HttpParams();
        params = params.append(Key_Name.token, token);
        params = params.append(Key_Name.password, password);
        return this._httpClient.post(this.baseServiceApi + this.UpdatePasswordUrl, body,
            {
                headers: this.reqHeader,
                params: params
            })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }


    Bill_Payment(model: Bill_Payment): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.billPaymentUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    getCardTypeDetails(): Observable<any> {

        return this._httpClient.get(this.baseServiceApi + this.cardTypeUrl).map((res: any) => {
            if (res) {
                return res;
            };
        });
    }
    Purchase_Payment(model: Purchase_Payment): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.purchasePaymentUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    RetailerBalanceDetails(model: RetailerBalanceSheet): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.retailerBalanceSheetUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    // upload cheque
    UploadChequeFrontImage(imageData: File, Id: string, BillNo: string ,Bank:string) {
        const formData = new FormData();

        formData.append(Key_Name.PRODUCT_IMG_DATA, imageData);

        let params = new HttpParams();
        params = params.append(Key_Name.ID, Id);
        params = params.append(Key_Name.Billno, BillNo);
        params = params.append(Key_Name.Bank, Bank);
        return this._httpClient.post(this.baseServiceApi + this.UploadCheque_front_image_Url, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true
        })

    }
    UploadChequeBackImage(imageData: File, Id: string, BillNo: string , Bank: string) {
        const formData = new FormData();

        formData.append(Key_Name.PRODUCT_IMG_DATA, imageData);

        let params = new HttpParams();
        params = params.append(Key_Name.ID, Id);
        params = params.append(Key_Name.Billno, BillNo);
        params = params.append(Key_Name.Bank, Bank);
        return this._httpClient.post(this.baseServiceApi + this.UploadCheque_back_image_Url, formData, {
            params: params,
            headers: this.reqImageHeader,
            reportProgress: true
        })

    }
    GetReportDetailsByOrganizationId(transactionStartDate: Date, transactionEndDate: Date): Observable<any> {
        let params = new HttpParams();
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append('transactionStartDate', date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append('transactionEndDate', date2);
        }

        return this._httpClient.get(this.baseServiceApi + this.getReportGenerateByOrgUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetProfitLossReportByDate(transactionStartDate: Date, transactionEndDate: Date): Observable<any> {
        let params = new HttpParams();//+"UTC"
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append('transactionStartDate', date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append('transactionEndDate', date2);
        }

        return this._httpClient.get(this.baseServiceApi + this.getProfitLossReportByDateUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // stock details
    getStockDetails(searchText:string ='0', sortOrder: string = Key_Name.descending, SearchBrandName: string = ''): Observable<StockReport[]> {
    // const IsLow = JSON.stringify(Islowstock)
    let params = new HttpParams();
    params = params.append(Key_Name.Search_StockProduct, searchText);
    // params = params.append(Key_Name.Islowstock, IsLow);
    params = params.append(Key_Name.sortOrder, sortOrder);
    params = params.append(Key_Name.SearchBrandName, SearchBrandName);
   
    return this._httpClient.get(this.baseServiceApi + this.getStockReportUrl ,{
        params:params
    })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    GetGSTReturnReportByDate( transactionStartDate?: Date, transactionEndDate?: Date): Observable<GSTR2Details[]> {//preprod id- 8606 // should be optional from server side,
        let params = new HttpParams();
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate +"UTC").toISOString();
            let d2 = new Date();
            let d3 = new Date(d2+"UTC").toISOString()
            params = params.append(Key_Name.transactionStartDate, date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate +"UTC").toISOString();
            params = params.append(Key_Name.transactionEndDate, date2);
        }


        return this._httpClient.get(this.baseServiceApi + this.getGSTReturnReportByDateUrl, {
            params: params
            })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetGSTHSNDataByOrganization( transactionStartDate?: Date, transactionEndDate?: Date): Observable<GstR1HsnReportdetails[]> {//preprod id- 8606 // should be optional from server side,
        let params = new HttpParams();

        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append(Key_Name.transactionStartDate, date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append(Key_Name.transactionEndDate, date2);
        }


        return this._httpClient.get(this.baseServiceApi + this.getGSTHSNDataByOrganizationUrl, {
            params: params
            })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetGstR1DocReportdetails( transactionStartDate?: Date, transactionEndDate?: Date): Observable<GstR1DocReportdetails> {//preprod id- 8606 // should be optional from server side,
        let params = new HttpParams();

        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append(Key_Name.transactionStartDate, date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append(Key_Name.transactionEndDate, date2);
        }


        return this._httpClient.get(this.baseServiceApi + this.getGSTDocReportUrl, {
            params: params
            })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetGSTExemptedReportDetailsByOrgId( transactionStartDate?: Date, transactionEndDate?: Date): Observable<GstR1ExemptedReportdetails> {//preprod id- 8606 // should be optional from server side,
      let params = new HttpParams();

      if (transactionStartDate) {
          const date1 = new Date(transactionStartDate + "UTC").toISOString();
          params = params.append(Key_Name.transactionStartDate, date1);
      }
      if (transactionEndDate) {
          const date2 = new Date(transactionEndDate + "UTC").toISOString();
          params = params.append(Key_Name.transactionEndDate, date2);
      }


      return this._httpClient.get(this.baseServiceApi + this.getGSTExemptedReportDetailsByOrgIdUrl, {
          params: params
          })
          .map((res: any) => {
              if (res) {
                  return res;
              }
          });
  }
  GetCDNRReportDetailsByDate( transactionStartDate?: Date, transactionEndDate?: Date): Observable<any[]> {//preprod id- 8606 // should be optional from server side,
    let params = new HttpParams();

    if (transactionStartDate) {
        const date1 = new Date(transactionStartDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionStartDate, date1);
    }
    if (transactionEndDate) {
        const date2 = new Date(transactionEndDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionEndDate, date2);
    }


    return this._httpClient.get(this.baseServiceApi + this.getCDNRReportDetailsByDateUrl, {
        params: params
        })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}

    GetGSTR2ByOrganization( transactionStartDate?: Date, transactionEndDate?: Date): Observable<GSTR2Details> {//preprod id- 8606 // should be optional from server side,
      let params = new HttpParams();

      if (transactionStartDate) {
          const date1 = new Date(transactionStartDate + "UTC").toISOString();
          params = params.append(Key_Name.startDate, date1);
      }
      if (transactionEndDate) {
          const date2 = new Date(transactionEndDate + "UTC").toISOString();
          params = params.append(Key_Name.endDate, date2);
      }


      return this._httpClient.get(this.baseServiceApi + this.getGSTR2ByOrganizationUrl, {
          params: params
          })
          .map((res: any) => {
              if (res) {
                  return res;
              }
          });
  }


  GetGSTR3ByOrganization( transactionStartDate?: Date, transactionEndDate?: Date): Observable<any> {//preprod id- 8606 // should be optional from server side,
    let params = new HttpParams();

    if (transactionStartDate) {
        const date1 = new Date(transactionStartDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionStartDate, date1);
    }
    if (transactionEndDate) {
        const date2 = new Date(transactionEndDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionEndDate, date2);
    }


    return this._httpClient.get(this.baseServiceApi + this.getGSTR3BByOrganizationUrl, {
        params: params
        })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
GetPurchaseInvoiceReport(startDate?: Date, endDate?: Date): Observable<PurchaseInvoiceReport> {
  let params = new HttpParams();

  if (startDate) {
      const date1 = new Date(startDate + "UTC").toISOString();
      params = params.append('StartDate', date1);
  }
  if (endDate) {
      const date2 = new Date(endDate + "UTC").toISOString();
      params = params.append('EndDate', date2);
  }


  return this._httpClient.get(this.baseServiceApi + this.getPurchaseInvoiceReportUrl, {
      params: params
  })
      .map((res: any) => {
          if (res) {
              return res;
          }
      });
}

    GetReportDetailsByRetailerId(UserId?: string, transactionStartDate?: Date, transactionEndDate?: Date): Observable<ReportDetailsByRetailerId[]> {//preprod id- 8606 // should be optional from server side,
        let params = new HttpParams();
        if (UserId)
            params = params.append('UserId', UserId)
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append('transactionStartDate', date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append('transactionEndDate', date2);
        }


        return this._httpClient.get(this.baseServiceApi + this.getReportDetailsByRetailerUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetReportDetailsBySupplierId(SupplierId?: string, InvoiceStartDate?: Date, InvoiceEndDate?: Date): Observable<SupplierLedgerReport> {
        let params = new HttpParams();
            params = params.append('SupplierId', SupplierId);
        if (InvoiceStartDate) {
         
            const date1 = new Date(InvoiceStartDate + "UTC").toISOString();
            params = params.append('InvoiceStartDate', date1);
        }
        if (InvoiceEndDate) {
            const date2 = new Date(InvoiceEndDate + "UTC").toISOString();
            params = params.append('InvoiceEndDate', date2);
        }


        return this._httpClient.get(this.baseServiceApi + this.getReportDetailsBySupplierUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetReportDetailsByDistributorId(UserId?: string, transactionStartDate?: Date, transactionEndDate?: Date): Observable<ReportDetailsByDistributorId[]> {//preprod id- 8606 // should be optional from server side,
        let params = new HttpParams();
        if (UserId)
            params = params.append('UserId', UserId)
        if (transactionStartDate) {
            const date1 = new Date(transactionStartDate + "UTC").toISOString();
            params = params.append('transactionStartDate', date1);
        }
        if (transactionEndDate) {
            const date2 = new Date(transactionEndDate + "UTC").toISOString();
            params = params.append('transactionEndDate', date2);
        }


        return this._httpClient.get(this.baseServiceApi + this.getReportDetailsByDistributorIdUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetBestRetailerDistributorProduct(startDate?: Date, endDate?: Date, sortOrder: string = Key_Name.descending): Observable<any> {
        let params = new HttpParams();
        if (startDate) {
            const date1 = new Date(startDate + "UTC").toISOString();
            params = params.append('startDate', date1);
        }
        if (endDate) {
            const date2 = new Date(endDate + "UTC").toISOString();
            params = params.append('endDate', date2);
        }
        params = params.append(Key_Name.sortOrder, sortOrder);

        return this._httpClient.get(this.baseServiceApi + this.getBestRetailerDistributorProductUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    AddPromotion(data: Promotion): Observable<number> {
        const body = JSON.stringify(data);
        return this._httpClient.post(this.baseServiceApi + this.addPromotionUrl, body) // ...using post request
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    getPromotionByOrg(): Observable<PromotionDetails[]> {
        return this._httpClient.get(this.baseServiceApi + this.getPromotionByOrgUrl)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    ApplyPromotion(Retail_UserId: string, Promocode: string, Total_Amount: number): Observable<any> {
        let params = new HttpParams();
        params = params.append('Retail_UserId', Retail_UserId);
        params = params.append('Promocode', Promocode);
        params = params.append('Total_Amount', String(Total_Amount));
        return this._httpClient.get(this.baseServiceApi + this.applyPromoUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    AddCreditScore(model: CreditScore): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addCreditScoreUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    AddHsnCodeDetails(model: any): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addHsnCodeUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    GetHsnCodeDetails(hsncode: string): Observable<any> {
        let params = new HttpParams();
        params = params.append('hsncode', String(hsncode));

        return this._httpClient.get(this.baseServiceApi + this.getHsncodeUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    CancelTransaction(transactionId: string): Observable<any> {
        let params = new HttpParams();
        params = params.append(Key_Name.TransactionId, transactionId);

        return this._httpClient.get(this.baseServiceApi + this.Cancel_TransactionUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    ReturnTransactionProduct(returnData: ReturnTransactionDetails): Observable<CreditNoteDetails[]> {
        const body = JSON.stringify(returnData);
        return this._httpClient.post(this.baseServiceApi + this.Return_Transaction_product_Url, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    SalesReturnCreditNote(returnData: ReturnTransactionDetails): Observable<ReturnSalesCreditDetails[]> {
        const body = JSON.stringify(returnData);
        return this._httpClient.post(this.baseServiceApi + this.Sales_Return_Creditnote_Url, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    Create_SalesCreditnoteOnGST(modelData:CreditDebitNote): Observable<ReturnSalesCreditDetails[]> {
        const body = JSON.stringify(modelData);
        return this._httpClient.post(this.baseServiceApi + this.Create_SalesCreditnoteOnGSTUrl, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
   Create_SalesDebitnoteOnGST(modelData:CreditDebitNote): Observable<any> {
        const body = JSON.stringify(modelData);
        return this._httpClient.post(this.baseServiceApi + this.Create_SalesDebitnoteOnGSTUrl, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    PurchaseCreate_Debitnote(returnData: ReturnTransactionDetails): Observable<ReturnPurchaseDebitNoteDetails[]> {
        const body = JSON.stringify(returnData);
        return this._httpClient.post(this.baseServiceApi + this.PurchaseCreate_Debitnote_Url, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    Create_PurchaseCreditnoteOnGST(modelData:CreditDebitNote): Observable<any> {
        const body = JSON.stringify(modelData);
        return this._httpClient.post(this.baseServiceApi + this.Create_PurchaseCreditnoteOnGSTUrl, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    Create_PurchaseDebitnoteOnGST(modelData:CreditDebitNote): Observable<ReturnPurchaseDebitNoteDetails[]> {
        const body = JSON.stringify(modelData);
        return this._httpClient.post(this.baseServiceApi + this.Create_PurchaseDebitnoteOnGSTUrl, body)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    addReturnPolicy(model: ReturnPolicy): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addReturnPolicyUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    addBankDetails(model: Bank): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addBankDetailsUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    addUpiDetails(model: Upi): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addUpiDetailsUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    AddCustomer(model: Customer): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.AddCustomerUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    SearchCustomer(searchText: string='', sortOrder: string = Key_Name.ascending, sortColumn: string = Key_Name.FirstName): Observable<CustomerDetails[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.SearchText, searchText);
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);

        return this._httpClient.get(this.baseServiceApi + this.SearchCustomerUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    SearchCustomerUserMgnt(searchText: string='', sortOrder: string = Key_Name.ascending, sortColumn: string = Key_Name.FirstName): Observable<CustomerDetails[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.SearchText, searchText);
        params = params.append(Key_Name.sortOrder, sortOrder);
        params = params.append(Key_Name.sortColumn, sortColumn);

        return this._httpClient.get(this.baseServiceApi + this.SearchCustomerUrlUsrMgnt, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }


    VerifyUserEmailId(): Observable<any> {
        const body = '';
        return this._httpClient.post(this.baseServiceApi + this.VerifyUserEmailIdUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }


    getReturnTransactionType(): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.returnTransactionTypeUrl,
            { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    getReturnTransactionMode(): Observable<Common[]> {
        return this._httpClient.get(this.baseServiceApi + this.returnTransactionModeUrl,
            { headers: this.reqHeader })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    GetReturn_Creditnote(CreditNoteId = "",  pageNo = PageNo, rowCount = ROW_COUNT): Observable<ReturnCreditNote[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.CreditNoteId, CreditNoteId);

      //  params = params.append(Key_Name.sortOrder, sortOrder);
     //   params = params.append(Key_Name.sortColumn, sortColumn);
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.getReturn_CreditnoteUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    Return_PurchaseDebitnote(DebitNoteId = "",  pageNo = PageNo, rowCount = ROW_COUNT): Observable<DebitNoteDetails[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.DebitNoteId, DebitNoteId);
        params = params.append(Key_Name.PageNo, String(pageNo));
        params = params.append(Key_Name.rowCount, String(rowCount));
        return this._httpClient.get(this.baseServiceApi + this.return_PurchaseDebitnoteUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    GetExpiryAlertProducts():Observable<ExpiryAlertProductDetails[]>{
        return this._httpClient.get(this.baseServiceApi + this.getExpiryAlertProductUrl)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    DeleteProduct(ProductCode: string, ProductName: string): Observable<Common[]> {
        let params = new HttpParams()
            .set(Key_Name.ProductCode, ProductCode)
            .set(Key_Name.ProductName, String(ProductName));
        const body = '';
        return this._httpClient.post(this.baseServiceApi + this.DeleteProductUrl , {}, { params })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    } 

    addServices(model: Services): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addServiceUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    GetServiceDetails():Observable<ServicesDetails[]>{
        return this._httpClient.get(this.baseServiceApi + this.getServiceUrl)
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    SearchServices(searchText: string=''): Observable<ServicesDetails[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.SearchText, searchText);
       
        return this._httpClient.get(this.baseServiceApi + this.SearchServicesUrl, {
            params: params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
// Delivery Challan
CreateDeliveryChallan(data: DeliveryChallan): Observable<DeliveryChallanResponseDetails> {
    const body = JSON.stringify(data);
    return this._httpClient.post(this.baseServiceApi + this.createDeliveryChallanUrl, body) // ...using post request
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}

AddEMI(model: createEmiModal): Observable<number> {
    const body = JSON.stringify(model);
    return this._httpClient.post(this.baseServiceApi + this.AddEMIUrl, body)
        .map((data: any) => {
            if (data) {
                return data;
            }
        });
}

GetEMI(transactionId=0): Observable<EmiDetails[]> {
    return this._httpClient.get(this.baseServiceApi + this.GetEMIUrl+ transactionId)
        .map((data: any) => {
            if (data) {
                return data;
            }
        });
}

// Proforma Invoice
CreateProformaInvoice(data: ProformaInvoice): Observable<ProformaInvoiceResponseDetails> {
    const body = JSON.stringify(data);
    return this._httpClient.post(this.baseServiceApi + this.createProformaInvoiceUrl, body) // ...using post request
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}


GetProformaInvoice(invoiceId: string, sortOrder: string = Key_Name.descending,
    sortColumn: string = Key_Name.ChallanDate, pageNo = PageNo,
    rowCount = ROW_COUNT, RetailerUserId = '', transactionStartDate = null,
    transactionEndDate = null): Observable<any[]> {
    let params = new HttpParams();
    params = params.append(Key_Name.InvoiceId, invoiceId);
    params = params.append(Key_Name.sortOrder, sortOrder);
    params = params.append(Key_Name.sortColumn, sortColumn);
    params = params.append(Key_Name.PageNo, String(pageNo));
    params = params.append(Key_Name.rowCount, String(rowCount));
    if (transactionStartDate) {
        const date1 = new Date(transactionStartDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionStartDate, date1);
    }
    if (transactionEndDate) {
        const date2 = new Date(transactionEndDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionEndDate, date2);
    }
    if (RetailerUserId)
        params = params.append(Key_Name.RetailerUserId, RetailerUserId);
    return this._httpClient.get(this.baseServiceApi + this.getProformaInvoiceUrl, {
        params: params
    })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}

CreateQuotationInvoice(data: ProformaInvoice): Observable<ProformaInvoiceResponseDetails> {
    const body = JSON.stringify(data);
    return this._httpClient.post(this.baseServiceApi + this.createQuotationInvoiceUrl, body) // ...using post request
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}

GetQuotationInvoice(invoiceId: string, sortOrder: string = Key_Name.descending,
    sortColumn: string = Key_Name.ChallanDate, pageNo = PageNo,
    rowCount = ROW_COUNT, RetailerUserId = '', transactionStartDate = null,
    transactionEndDate = null): Observable<any[]> {
    let params = new HttpParams();
    params = params.append(Key_Name.InvoiceId, invoiceId);
    params = params.append(Key_Name.sortOrder, sortOrder);
    params = params.append(Key_Name.sortColumn, sortColumn);
    params = params.append(Key_Name.PageNo, String(pageNo));
    params = params.append(Key_Name.rowCount, String(rowCount));
    if (transactionStartDate) {
        const date1 = new Date(transactionStartDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionStartDate, date1);
    }
    if (transactionEndDate) {
        const date2 = new Date(transactionEndDate + "UTC").toISOString();
        params = params.append(Key_Name.transactionEndDate, date2);
    }
    if (RetailerUserId)
        params = params.append(Key_Name.RetailerUserId, RetailerUserId);
    return this._httpClient.get(this.baseServiceApi + this.getQuotationInvoiceUrl, {
        params: params
    })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
CreatePurchaseInvoice(PODetails: any): Observable<any> {
    const body = JSON.stringify(PODetails);
    return this._httpClient.post(this.baseServiceApi + this.createPurchaseInvoiceUrl, body) // ...using post request
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}

addOpeningStock(openStockDetails: OpeningStock): Observable<any> {
    const body = JSON.stringify(openStockDetails);
    return this._httpClient.post(this.baseServiceApi + this.add_OpeningStockProductUrl, body) 
        .map((data: any) => {
            if (data) {
                return data;
            }
        });
}
CreateOrganisationConfigKeysValues(configKeyValue: ConfigKeyValue): Observable<any> {
    const body = JSON.stringify(configKeyValue);
    return this._httpClient.post(this.baseServiceApi + this.AddConfigKeysValuesUrl, body) 
        .map((data: any) => {
            if (data) {
                return data;
            }
        });
}
GetCreateOrganisationConfigKeysValues(): Observable<ConfigKeyValue[]> {
    return this._httpClient.get(this.baseServiceApi + this.GetConfigKeysValuesUrl) 
        .map((data: any) => {
            if (data) {
                return data;
            }
        });
}
GetProductAllBatchNo(productcode : string): Observable<BatchWiseSalePriceDetails[]> {
    return this._httpClient.get(this.baseServiceApi + this.ProductBatchwiseUrl + '?' + 'ProductCode' + '=' + productcode) 
        .map((data: any) => {

            if (data) {
                return data;
            }
        });
}

PostBatchWiseData(data: any): Observable<any> {
    const body = JSON.stringify(data);
    return this._httpClient.post(this.baseServiceApi + this.PostProductBatchwiseUrl, body) // ...using post request
        .map((res: any) => {
            return res;
        });
}

// scan mode api
Search_BarcodeScanMode(searchText:string,isTaxable=true,isGSTtype= true,IsRestrict=false , IsProforma = false): Observable<InventorySearchProduct[]> {
    let params = new HttpParams();
    params = params.append(Key_Name.SEARCH_TEXT, searchText);
    params = params.append(Key_Name.isTaxable, String(isTaxable));
    params = params.append(Key_Name.isGSTtype, String(isGSTtype));
    params = params.append(Key_Name.IS_RESTRICT, String(IsRestrict));
    params = params.append(Key_Name.Is_Proforma, String(IsProforma));
    return this._httpClient.get(this.baseServiceApi + this.Search_InventoryBarcodeScanMode ,{
        params:params
    })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

// Inventory Strict mode/flex mode
Search_InventoryDetailsOnStrictMode(searchText:string,isTaxable=true,isGSTtype= true,IsRestrict=false , IsProforma = false , IsBrandName = false): Observable<InventorySearchProduct[]> {
    let params = new HttpParams();
    params = params.append(Key_Name.SEARCH_TEXT, searchText);
    params = params.append(Key_Name.isTaxable, String(isTaxable));
    params = params.append(Key_Name.isGSTtype, String(isGSTtype));
    params = params.append(Key_Name.IS_RESTRICT, String(IsRestrict));
    params = params.append(Key_Name.Is_Proforma, String(IsProforma));
    params = params.append(Key_Name.Is_BrandName, String(IsBrandName));
    return this._httpClient.get(this.baseServiceApi + this.Search_InventoryDetailsOnStrictModeUrl ,{
        params:params
    })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }
    Search_First_InventoryDetailsOnStrictMode(searchText:string,isTaxable=true,isGSTtype= true,IsRestrict=false , IsProforma = false , IsBrandName = false): Observable<InventorySearchProduct[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.SEARCH_TEXT, searchText);
        params = params.append(Key_Name.isTaxable, String(isTaxable));
        params = params.append(Key_Name.isGSTtype, String(isGSTtype));
        params = params.append(Key_Name.IS_RESTRICT, String(IsRestrict));
        params = params.append(Key_Name.Is_Proforma, String(IsProforma));
        params = params.append(Key_Name.Is_BrandName, String(IsBrandName));
        return this._httpClient.get(this.baseServiceApi + this.Search_InventoryBasicDetails ,{
            params:params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }

    // InventoryManagement/Search_InventorySalesDetail?BatchNo={BatchNo}&ProductId={ProductId}&isBatchWise={isBatchWise}
 
    Search_Second_InventoryDetailsOnStrictMode(SearchText:string,ProductId:number,isBatchWise= false): Observable<InventorySearchProduct[]> {
        let params = new HttpParams();
        params = params.append(Key_Name.SearchText, SearchText);
        params = params.append(Key_Name.ProductId, String(ProductId));
        params = params.append(Key_Name.isBatchWise, String(isBatchWise));
        return this._httpClient.get(this.baseServiceApi + this.Search_InventorySalesDetail ,{
            params:params
        })
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
// Serial Number Search
Search_SerialNumber(searchText:string): Observable<SerialNumberSearchProductDetails[]> {
    let params = new HttpParams();
    params = params.append(Key_Name.Search_SerialNumber, searchText);
   
    return this._httpClient.get(this.baseServiceApi + this.Search_SerialNumberUrl ,{
        params:params
    })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }
// Expense 
    getExpenseCategory(){
        return this._httpClient.get(this.baseServiceApi + this.getExpenseCategoryUrl )
            .map((res: any) => {
                if (res) {
                    return res;
                }
            });
    }
    addExpenseCategory(model: ExpenseCategory): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addExpenseCategoryUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }
    addExpense(model: Expense): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addExpenseUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    GetExpenseDetails():Observable<ExpenseDetails[]>{
        return this._httpClient.get(this.baseServiceApi + this.getExpenseDetailsUrl )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    GetCurrentBalance(paymentMethod=1):Observable<CurrentBalance[]>{
        return this._httpClient.get(this.baseServiceApi + this.getCurrentBalanceUrl +paymentMethod)
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

    AddDeposite(model: Deposite): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addDepositeUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    AddWithdraw(model: Withdraw): Observable<any> {
        const body = JSON.stringify(model);
        return this._httpClient.post(this.baseServiceApi + this.addWithdrawUrl, body)
            .map((data: any) => {
                if (data) {
                    return data;
                }
            });
    }

    GetCashBankDetails(TransactionStartDate:Date,TransactionEndDate:Date,AccountType=0,PaymentMode=0,Transaction_Id=0):Observable<CashBankAllDetails>{
        let params = new HttpParams();
            const date1 = new Date(TransactionStartDate + "UTC").toISOString();
            params = params.append('TransactionStartDate', date1);
            const date2 = new Date(TransactionEndDate + "UTC").toISOString();
            params = params.append('TransactionEndDate', date2);
            params = params.append('AccountType', String(AccountType));
            params = params.append('PaymentMode', String(PaymentMode));
            params = params.append('Transaction_Id', String(Transaction_Id));
        return this._httpClient.get(this.baseServiceApi + this.getCashBankDetailsUrl,{
            params:params
        })
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
    }

GetCreditnoteByRetailerId(Retailer_UserId:string):Observable<any>{
        return this._httpClient.get<any>(this.baseServiceApi + this.getCreditnoteByRetailerIdUrl +Retailer_UserId);
    }
GetCreditnoteByCreditNoteId(CreditNoteId:string):Observable<any>{
        return this._httpClient.get<any>(this.baseServiceApi + this.getCreditnoteByCreditNoteIdUrl +CreditNoteId);
    }
CashFreeCreatePaymentOrderToken(payload:CashFreeCreateOrder):Observable<CashFreeOrderDetails>{
    const body = JSON.stringify(payload)
    return this._httpClient.post(this.baseServiceApi + this.cashFreeCreateOrderUrl,body,{
                                headers:this.reqHeader
                                 }).map((data: any) => {
                                            if (data) {
                                                        return data;
                                                        }
                                                });
}

CashFreeGetPaymentOrderDetails(orderId:string):Observable<CashFreeOrderDetails>{
    return this._httpClient.get<CashFreeOrderDetails>(this.baseServiceApi + this.cashFreeGetOrderUrl+orderId,{
                                headers:this.reqHeader
                                })
}

CashFreePostPaymentTransaction(transactionDetails:PostPaymentDetails):Observable<any>{
    const body=JSON.stringify(transactionDetails)
    return this._httpClient.post(this.baseServiceApi + this.cashFreePostPaymentTransactionUrl,body,{
        headers:this.reqHeader
    })
}

Get_SubscriptionPaymentDetails():Observable<getCashfreePaymentDetails[]>{
    return this._httpClient.get<getCashfreePaymentDetails[]>(this.baseServiceApi+this.get_SubscriptionPaymentDetailsUrl);

}

// jewellery changes
// https://api-preprod.smaketsolutions.com/api/product/getcategorydetailsbyIndustryid?Indtypeid=1015
getCategoryDetailsByIndustryid(Id: number): Observable<Common[]> {

    return this._httpClient.get(this.baseServiceApi + this.getcategorydetailsbyIndustryid + '?' + 'Indtypeid' + '=' + Id )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
// https://api-preprod.smaketsolutions.com/api/product/getsubcategorydetailsbycategoryid?catid=77 
getSubCategoryDetails(Id: number): Observable<Common[]> {

    return this._httpClient.get(this.baseServiceApi + this.getsubcategorydetailsbycategoryid + '?' + 'catid' + '=' + Id )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
// https://api-preprod.smaketsolutions.com/api/product/getclassdetailsbysubcategoryid?subcatid=1084 
getClassDetailsbySubCategory(Id: number): Observable<Common[]> {

    return this._httpClient.get(this.baseServiceApi + this.getclassdetailsbysubcategoryid + '?' + 'subcatid' + '=' + Id )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
// api/product/getJwelleryRatebycategory?category={category}&subcategory={subcategory}&classId={classId} 
getJwelleryRate(category: number, subcategory: number, classId: number): Observable<Common[]> {

    return this._httpClient.get(this.baseServiceApi + this.getJwelleryRatebycategory + '?' + 'category' + '=' + category + '&'+ 'subcategory' + '=' + subcategory + '&'+ 'classId' + '=' + classId )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
// api/product/getJwelleryRatebyMainCategory?category=77 
getJwelleryAllDetails(category: number, ): Observable<Common[]> {

    return this._httpClient.get(this.baseServiceApi + this.getJwelleryAllDetailsbycatagory + '?' + 'category' + '=' + category )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
getLattestJwelleryRate(): Observable<Common[]> {

    return this._httpClient.get(this.baseServiceApi + this.getLattestJwelleryRates )
        .map((res: any) => {
            if (res) {
                return res;
            }
        });
}
AddJwelleryOtherData(model: JewelleryAddDetails): Observable<any> {
    const body = JSON.stringify(model);
    return this._httpClient.post(this.baseServiceApi + this.postJwelleryOtherData, body)
        .map((data: any) => {
            if (data) {
                return data;
            }
        });
}


 
}
export class DataService {
    dataserve: any;
    logindata: any;
    data: any;
    IsAdmin = false;
    IsOwner = false;
    OrgId: any;
    returnData = new ReturnData();
    IsSessonExpire = false;
    TransactionId = null;
    TransactionDetails: any;
    POInvoiceDetails:any;
    CreditNoteId = null;
    DebitNoteId=null;
    IsLogOut: boolean;
    ChallanId: string;
    proformaInvoiceId:string;
    productDetailObj: ProductDetails;
    purchaseInvoiceDetailsObj: POInvoice;
    subscriptionPaymentData: PostPaymentDetails;
    IsDemoRequest: boolean;
    srcUrl : string;
    IsContactUsRequest: boolean;
    salesDraftIndex: number;
    SaleInvoiceDetailsObj: AccountTransactionDetails;
    IsSaleEdit: boolean;
    IsSaleDraft: boolean;
    QuotationInvoiceId:string;
}


