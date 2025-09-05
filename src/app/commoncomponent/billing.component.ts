import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList, AfterViewChecked, ChangeDetectorRef,  } from '@angular/core';
import { AllService, PagerService, LogService, DataService } from 'app/_services';
import {  Subscription, throwError } from 'rxjs';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { map, values} from 'underscore';
import { Inventory, BillingSearchProduct, Billing, InventorySearchProductDetails, BillingItemDetails, UserDetails, OrganisationDetails, BillingProductDetails, BillTransactionDetail, LoginData, Bill_Payment, CustomerDetails, Address, Countries, States, Cities, Districts, BillingServicesTypeDetails, EmiPaymentDetails, EMI, RetailerBalanceSheet, EwayDetails, SerialNo, ProductSerialNo, SerialNumberDetails, CustomFieldName, CustomFields, AccountTransactionDetails, TransactionProductDetails, ExchangeProduct, CashFreeCreateOrder, PayCustomerDetails, SearchCreditNoteDetails, PaymentCheckbox, Common , Card_type_Details, JewelleryCatagory, JewelleryRate, JewelleryAllDetails, JewellerySubCatagoryAllDetails, JewelleryClassIdCatagoryAllDetails, BillingEditModel, JewelleryAddDetails, BillingItemDetailsMdl, InventorySearchProductDetailsFirstAPI, Discount} from 'app/_models';
import { UserType, ElementRef_Name, RandomItems_Array, Key_Name, CSS_STYLE_ClassName, Scroll_Property, Messsage, Payment_Method, File_Size_Limit, currency, BillingUserType,  InvoiceType,  TaxTypes, Status_Code, MakingChargesType, JewelleryName } from 'app/constants/AllConstrants';
import { FormBuilder, FormGroup, Validators, FormArray, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { Router, ActivatedRoute } from '@angular/router';
import { isNumeric } from 'rxjs/internal-compatibility';
import { AddUserComponent } from './addUser.component';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';
import { AddCustomerComponent } from './addCustomer.component';
import { BillingSelectedServices, ServicesDetails } from 'app/_models/service';
import { AddServicesComponent } from './addServices.component';
import { AddEMIComponent } from './addEMI.component';
import { MakeEMIPaymentComponent } from './makeEMIPayment.component';
import { AddProductComponent } from './addProduct.component';
import { OnlinePaymentComponent } from 'app/paymentGatway/onlinePayment.component';
import { DatePipe } from '@angular/common';

@Component({
  moduleId: module.id,
  templateUrl: 'billing.component.html',
  providers: [DatePipe]
})

export class BillingComponent implements OnInit {
  @ViewChild('searchProductBtn', { static: true }) searchProductBtn: ElementRef;
  @ViewChild('closeBtn', { static: true }) closeBtn: ElementRef;
  @ViewChild('parentNode', { static: true }) parentNode: ElementRef;
  @ViewChildren('itemQty') itemQty: QueryList<ElementRef>;
  @ViewChild('paymentDetailsDiv', { static: false }) paymentDetailsDiv: ElementRef;
  @ViewChild('paymentCloseBtn', { static: false }) paymentCloseBtn: ElementRef;
  @ViewChild('readMoreDiv1', { static: false }) readMoreDiv1: ElementRef;
  @ViewChild('detailDiv1', { static: false }) detailDiv1: ElementRef;
  @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
  @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
  @ViewChild('tour1StartBtn', { static: true }) tour1StartBtn: ElementRef;
  @ViewChild('tour2StartBtn', { static: true }) tour2StartBtn: ElementRef;
  @ViewChild('tour3StartBtn', { static: true }) tour3StartBtn: ElementRef;
  @ViewChild('tour1CloseBtn', { static: true }) tour1CloseBtn: ElementRef;
  @ViewChild('tour2CloseBtn', { static: true }) tour2CloseBtn: ElementRef;
  @ViewChild('tour3CloseBtn', { static: true }) tour3CloseBtn: ElementRef;
  @ViewChild('top', { static: true }) topElement: ElementRef;
  @ViewChild('lastElement', { static: false }) lastElement: ElementRef;
  @ViewChildren('exchangeQtyRef') exchangeQtyRef: QueryList<ElementRef>;
  @ViewChildren('packedQty') packedQty: QueryList<ElementRef>;
  @ViewChildren('looseQty') looseQty: QueryList<ElementRef>;
  @ViewChild('discountModalBtn', { static: false }) discountModalBtn: ElementRef;
  @ViewChild('dtContents', { static: false }) dtContents: ElementRef;
  @ViewChild('disAmount', { static: false }) disAmount: ElementRef;
  @ViewChild('disPer', { static: false }) disPer: ElementRef;
  @ViewChild('disPerAmount', { static: false }) disPerAmount: ElementRef;
  @ViewChild('closeDisModalBtn', { static: false }) closeDisModalBtn: ElementRef;
  @ViewChild('creditWarningModalBtn', { static: false }) creditWarningModalBtn: ElementRef;
  @ViewChild('closeCreditModelBtn', { static: false }) closeCreditModelBtn: ElementRef;
  @ViewChild('secondTourDiv', { static: true }) secondTourDiv: ElementRef;
  @ViewChild('top', { static: true }) firstTourDiv: ElementRef;
  @ViewChild('addCustomerModalBtn', { static: false }) addCustomerModalBtn: ElementRef;
  @ViewChild('addUserChildComRef', { static: true }) addUserChildComRef: AddUserComponent;
  @ViewChildren('rateEle') rateEle: QueryList<ElementRef>;
  @ViewChildren('rateExEle') rateExEle: QueryList<ElementRef>;
  @ViewChildren('slNoEle') slNoEle: QueryList<ElementRef>;
  @ViewChildren('taxEle') taxEle: QueryList<ElementRef>;
  @ViewChild('closeShipAddBtn', { static: false }) closeShipAddBtn: ElementRef;
  @ViewChild('addShipAddBtn', { static: false }) addShipAddBtn: ElementRef;
  @ViewChild('addCustomerEleRef', { static: true }) addCustomerEleRef: AddCustomerComponent;
  @ViewChild('SearchServiceModalCloseBtn', { static: true }) SearchServiceModalCloseBtn: ElementRef;
  @ViewChild('addServicesEleRef', { static: true }) addServicesEleRef: AddServicesComponent;
  @ViewChild('addEmiEleRef', { static: false }) addEmiEleRef: AddEMIComponent;
  @ViewChild('emiPaymentModalBtn', { static: false }) emiPaymentModalBtn: ElementRef;
  @ViewChild('emiPaymentEleRef', { static: false }) emiPaymentEleRef: MakeEMIPaymentComponent;
  @ViewChild('addEmiModal', { static: false }) addEmiModal: ElementRef;
  @ViewChild('CloseEwayModalBtn', { static: false }) CloseEwayModalBtn: ElementRef;
  @ViewChild('AddEwayModalBtn', { static: false }) AddEwayModalBtn: ElementRef;
  @ViewChild('AddSlNoModalBtn', { static: false }) AddSlNoModalBtn: ElementRef;
  @ViewChild('CloseSlNoModalBtn', { static: false }) CloseSlNoModalBtn: ElementRef;
  @ViewChild('addSlNoBtn', { static: false }) addSlNoBtn: ElementRef;
  @ViewChild('addProductChildComRef', { static: true }) addProductChildComRef: AddProductComponent;
  @ViewChild('AddSlNumberModalBtn', { static: false }) AddSlNumberModalBtn: ElementRef;
  @ViewChild('CloseSlNumberModal', { static: false }) CloseSlNumberModal: ElementRef;
  // @ViewChild('serialNoInput', { static: false }) serialNoInput: ElementRef;
  @ViewChild('onlinePaymentEleRef', { static: false }) onlinePaymentEleRef: OnlinePaymentComponent;
  @ViewChild('openJeweleryModalBtn', { static: true }) openJeweleryModalBtn: ElementRef;
  @ViewChild('closeJeweleryModalBtn', { static: true }) closeJeweleryModalBtn: ElementRef;
  @ViewChild('openscanDataBtn', { static: true }) openscanDataBtn: ElementRef;
  @ViewChild('oncloseScanDataBtn', { static: true }) oncloseScanDataBtn: ElementRef;
  slideIndex = 1;
  pager: any = {};
  pagedItems: any[];
  items: any[];
  isLoading: boolean;
  RetailorDetails: UserDetails = null;
  SearchRetailersDetails: UserDetails[] = [];
  searchInventoryMessage: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  IsRetailerData: boolean;
  IsSearchProduct: boolean;
  inventoryDetails: Inventory[] = [];
  inventorySearchProductList: InventorySearchProductDetailsFirstAPI[] = [];
  inventoryProductList: InventorySearchProductDetails[] = [];
  searchProductList: Inventory[];
  alphabet: any[];
  searchProductByImageList: BillingSearchProduct[];
  InventoryProductsByImage: any[];
  lastSelectedItem: BillingItemDetails = null;
  IsItemSelected: boolean;
  BillingItems: BillingItemDetails[] = [];
  BillingItemsSlNo: BillingItemDetails[] = [];
  CGST: number = 0;
  SGST: number = 0;
  subTotal: number = 0;
  TotalTaxableAmt: number = 0;
  IGST: number = 0;
  totalTaxPrice: number = 0;
  Total: number = 0;
  TotalWithoutRoundOff: number = 0;
  flagRoundOff: boolean = true;
  RoundOff: number = 0;
  TotalItemCGST: number = 0;
  TotalItemSGST: number = 0;
  TotalItemsubTotal: number = 0;
  TotalItemIGST: number = 0;
  TotalItemCost = 0;
  TotalItemGst = 0;
  PreviousBalance: number = 0;
  GrandTotal: number = 0;
  Discount: number = 0;
  PromoDiscount: number = 0;
  IsCheckout: boolean;
  BillingDetails = new Billing();
  BillingProductDetails: BillingProductDetails[];
  CardTydeData:  Card_type_Details[]= [];
  orgDetails: OrganisationDetails = null;
  BillTransactionDetails: BillTransactionDetail;
  logdata = new LoginData();
  managerName: string;
  searchRetailerMessage: string;
  form: FormGroup;
  shipAddForm: FormGroup;
  model = new Bill_Payment();
  paymentMethod: number;
  today: Date;
  dueDate: Date;
  invalideChequeDate: boolean;
  cashMethod: FormArray;
  cardMethod: FormArray;
  chequeMethod: FormArray;
  onlineMethod: FormArray;
  creditNoteMethod: FormArray;
  prePaymentMethod: number;
  chequeMinDate: string;
  isflag = false;
  filesData: any[];
  frontChequeDetails: any = null;
  backChequeDetails: any = null;
  backupFrontChequeDetails: any = null;
  backupBackChequeDetails: any = null;
  invalideChequeImage: boolean;
  isSelectCardType: boolean;
  frontChequePreviewUrl: any;
  backChequePreviewUrl: any;
  IsFrontChequeUploadFailed: boolean;
  backChequeUploadFailed: boolean;
  IsFrontChequeUploaded: boolean;
  backChequeUploaded: boolean;
  currency: currency;
  SelectedBillingItem: BillingItemDetails;
  SelectedBillingItemIndex: number;
  dtRadioBtnValue: number;
  dtTotalRadioBtnValue: number;
  promoCode: string;
  isApplyPromo: boolean;
  retailerTotalCredit: number;
  exceedTotalAmount: number;
  minAmountToPay: number;
  searchTerm: string;
  searchTermSl: string;
  CustomerType: number;
  customerSearchTerm: string = '';
  IsCustomerSearch: boolean;
  searchCustomerMessage: string;
  retailerId: number;
  searchCustomerDetails: CustomerDetails[] = []
  CustomerDetails: CustomerDetails = null;
  IsCustomerData: boolean;
  BillingUserType: any;
  Cess: number = 0;
  NonGstTax: number = 0;
  IsTaxable: boolean;
  ReverseTax = 0;
  IsNonGst: boolean;
  InvoiceType: number;
  IsShipAdd: boolean;
  shipAddress = new Address();
  country: Countries[];
  state: States[];
  city: Cities[];
  district: Districts[];
  IsInterState: boolean;
  IsInclusive = false;
  placeOfSupplyId: number;
  searchServicesTerm: string;
  searchServicesDetails: any[];
  SelectedServices: BillingSelectedServices[] = [];
  noSearchServiceData: boolean;
  totalServiceCost: number = 0;
  totalServiceTax: number = 0;
  totalServiceCGST: number = 0;
  totalServiceSGST: number = 0;
  totalServiceIGST: number = 0;
  totalServiceSubtotal: number = 0;
  emiPaymentDetails: EmiPaymentDetails;
  IsOpenAddEmiModal: boolean;
  searchInventorySubscription:  Subscription;
  IsRestrictMode:boolean;
  ewayDetails : EwayDetails;
  isOnlinePaymentLoading: boolean;
  serialNumber: SerialNo[] = [];
  serialNumberlist: SerialNo[] = [];
  serialNo = new SerialNo();
  quantitySerialNoBtn: number;
  selectedIndex: number;
  flagIsEditSlNo:boolean = false;
  flagIsEditCustom:boolean = false;
  slNoindex:number;
  customFieldindex:number;
  showmoreSlNoIndex:number;
  IsSearchSlNo: boolean;
  serialNumberList: InventorySearchProductDetails[]= [];
  prodFilterData:  InventorySearchProductDetails[] = [];
  SerialNoDetails: any;
  filtered :ProductSerialNo[]=[];
  serialNoInput : string;
  isCheckedAdditionalDetails: boolean = true;
  customFieldName: CustomFieldName[] = [];
  FieldNameObj= new CustomFieldName();
  customFieldNameObj= new CustomFields();
  fieldName: string;
  fieldValue: string;
  totalDiscountChecked: boolean = false;
  totalDiscountInAmount: number;
  totalDiscountInPercent: number;
  TotalWithoutDiscount: number;
  searchExType:string;
  searchExInventoryMessage:string;
  searchExInventoryItems:any[]=[];
  searchExTerm:string;
  IsTransactionSearch: boolean;
  searchItemsByTransactionDetails:BillingProductDetails[]=[];
  exchangeItems:ExchangeProduct[]=[];
  exchangeBillingItems:ExchangeProduct[]=[];
  totalExCost: number = 0;
  totalExTax: number = 0;
  totalExCess: number = 0;
  totalExCGST: number = 0;
  totalExSGST: number = 0;
  totalExIGST: number = 0;
  totalExGST: number = 0;
  totalExReverseTax: number = 0;
  totalExDiscount: number = 0;
  totalExSubtotal: number = 0;
  transactionDetails:AccountTransactionDetails[]=[];
  billingMode: boolean;
  dicountOnEachIsChecked: boolean = false;
  maxCreditAmount: number;
  discountOnEachInPercent: number;
  discountOnEachInAmount: number;
  TotalDiscount: number;
  isPerChange : boolean;
  StatesforPlaceofSupply:States[];
  currencycheck: any;
  IsINR:boolean;
  

  isMrpUI:boolean;
  isSizeUI:boolean;
  isBrandUI:boolean;
  isModelNoUI:boolean;
  isColorUI:boolean;
  isMfgDateUI:boolean;
  isExpDateUI:boolean;
  noOfUIColumnSelected:number;
  ProductSize:string;
  IsCreditNoteLoading: boolean;
  IsCreditNoteExist: boolean;
  searchCreditNoteData:SearchCreditNoteDetails = new SearchCreditNoteDetails();
  paymentDetailsArray:Bill_Payment[]=[];
  paymentCheckboxList:PaymentCheckbox[]=[];
  paymentOption:Common[]=[];
  totalPayAmount=0;
  ReceivedAmount:number=0;
  customerPayAmount = 0;
  CreditNoteAmount:number = 0;
  CashAmount:number = 0;
  CardAmount:number = 0;
  UPIAmount:number = 0;
  NEFTAmount:number = 0;
  ChequeAmount:number = 0;
  BalanceAmount:number = 0;
  CardIdSelected:number;
  isprodcutSearch:boolean = false;
  colSpanNumber:number = 5;
  IsIndTypeJewellery : boolean;
  IsGrossWeight:boolean;
  IsNetWeight:boolean;
  IsMakingCharges:boolean;
  IsPurity:boolean;
  IsQty:boolean;
  IsLenthWidthColShow:boolean;
  IsOrnamentCatagory:boolean;
  IsStone:boolean;
  getJewelleryAlldetails:JewelleryAllDetails;
  getStoneAlldetails:JewelleryAllDetails;
  getJewellerySubCatagory:JewellerySubCatagoryAllDetails[] = [];
  getJewelleryPurity:JewelleryClassIdCatagoryAllDetails[] = [];
  getStoneSubCatagory:JewellerySubCatagoryAllDetails[] = [];
  getStonePurity:JewelleryClassIdCatagoryAllDetails[] = [];
  MakingChargesType:Common[]=[];
  getJewelleryCatatogydetails:JewelleryCatagory[] = [];
  MetalTypeCatagoryID : number;
  StoneTypeCatagoryID : number;
  flagIsScanMode:boolean = false;
  OrgUserType:boolean;
  USER_TYPE:number;
  tdsIsChecked: boolean = false;
  tcsIsChecked: boolean = false;
  tdsInPercent: number;
  tcsInPercent: number;
  tdsInAmount: number;
  tcsInAmount: number;
  isPerTdsCheck : boolean = false;
  isPerTcsCheck : boolean = false;
  flagFromDrafts : boolean = false;
  setUserType : boolean = false;
  selectedDraftIndex : number;
  flagCheckbox: boolean = true;
  JwelleryRates:JewelleryRate[] = [];
  currentIndex = 0;
  timeoutId :any;
  AddJewelleryDetails = new  JewelleryAddDetails();
  JwelleryRatesShow :string;
  IsJeweleryDetails: boolean = true;
  SelectedJewelryIndex: number;
  IsMetal: boolean;
  IsJewelryNewDataInsert:boolean;
  SelectedclassId: number = 0;
  getJewelleryItemSubCatagory:JewellerySubCatagoryAllDetails[] = [];
  getJewelleryItemPurity:JewelleryClassIdCatagoryAllDetails[] = [];
  flagShowSubCategoryName:boolean;
  flagShowClassName:boolean;
  flagUpdateRate:boolean;
  editPlaceofSupply:number;
  TotalRecivedAmount:number = 0;
  GrandTotalRecive: number = 0;
  IsAddProductSeparate : boolean;
  IsBrandName:boolean = false;
  InvoiceDateValidate:string;
  MRP: number;
  itemDiscounts:Discount[] = [];
  showAddDiscountInput: boolean = false;
  newDiscountPercent: number = null;
  BillingPaymentDate: string;
  constructor(
    private AllServices: AllService,
    private pagerService: PagerService,
    private functionUtil: FunctionUtils,
    private formBuilder: FormBuilder,
    private formvalidate: FormValidator,
    private logService: LogService,
    private router: Router,
    private activedRouter: ActivatedRoute,
    private dataService: DataService,
    private datePipe: DatePipe,
  ) {
  }
  ngOnInit() {
    this.getTodayDate();
    this.IsBrandName = false;
    this.IsJewelryNewDataInsert = false;
    this.flagCheckbox = true;
    this.flagFromDrafts = false;
    this.selectedDraftIndex = null;
    this.createMakingChargesTypeList();
    this.createPaymentCheckboxList();
    this.ProductSize = "Enter Size";
    this.USER_TYPE = (localStorage.getItem(Key_Name.USER_TYPE))?(+localStorage.getItem(Key_Name.USER_TYPE)):0;
    this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
    this.IsAddProductSeparate=localStorage.getItem(Key_Name.IsAddProductSeparate)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsAddProductSeparate))):false;
    this.IsGrossWeight=localStorage.getItem(Key_Name.IsGrossWeight)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsGrossWeight))):false;
    this.IsNetWeight=localStorage.getItem(Key_Name.IsNetWeight)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsNetWeight))):false;
    this.IsMakingCharges=localStorage.getItem(Key_Name.IsMakingCharges)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsMakingCharges))):false;
    this.IsPurity=localStorage.getItem(Key_Name.IsPurity)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsPurity))):false;
    this.IsQty=localStorage.getItem(Key_Name.IsQty)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsQty))):true;
    this.IsOrnamentCatagory=localStorage.getItem(Key_Name.IsOrnamentCatagory)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsOrnamentCatagory))):false;
    this.IsStone=localStorage.getItem(Key_Name.IsStone)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsStone))):false;
    this.isMrpUI = localStorage.getItem(Key_Name.isMrpUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isMrpUI))):false;
    this.isSizeUI = localStorage.getItem(Key_Name.isSizeUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isSizeUI))):false;
    this.isBrandUI = localStorage.getItem(Key_Name.isBrandUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isBrandUI))):false;
    this.isModelNoUI = localStorage.getItem(Key_Name.isModelNoUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isModelNoUI))):false;
    this.isColorUI = localStorage.getItem(Key_Name.isColorUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isColorUI))):false;
    this.isMfgDateUI = localStorage.getItem(Key_Name.isMfgDateUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isMfgDateUI))):false;
    this.isExpDateUI = localStorage.getItem(Key_Name.isExpDateUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isExpDateUI))):false;
    this.IsLenthWidthColShow = localStorage.getItem(Key_Name.IsLenthWidthColShow)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsLenthWidthColShow))):false;
    const data = +localStorage.getItem(Key_Name.noOfUIColumnSelected);
    this.noOfUIColumnSelected = (localStorage.getItem(Key_Name.noOfUIColumnSelected))?(data):0;
    this.colSpanNumber =(this.IsIndTypeJewellery)?10:5;
    this.colSpanNumber += this.noOfUIColumnSelected;
    this.shipAddress.CountryId = 101;
    window.scrollTo(0, 0);
    // setTimeout(()=>{
    //   this.openNextTour(2);
    // },1*1000);
    this.getCountries();
    this.getStates();
    this.buildShipAddForm();
    this.IsRestrictMode=localStorage.getItem(Key_Name.IS_STRICT_MODE)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IS_STRICT_MODE))):false;
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
    }
    this.retailerId = UserType.Retailer;
    this.searchTerm = '';
    this.searchTermSl = '';
    this.currencycheck = localStorage.getItem(Key_Name.Currency) ? (localStorage.getItem(Key_Name.Currency)) : Key_Name.INR;
    this.InvoiceType = (this.currencycheck == Key_Name.INR)?InvoiceType.GST:InvoiceType.NON_GST ;
    this.IsINR = (this.currencycheck == Key_Name.INR)?true:false;
    this.IsNonGst =  (this.IsINR)?false: true;
    this.IsTaxable = (this.IsINR)?true:false;
    this.managerName = this.logdata.Name;
    this.BillingUserType = BillingUserType;
    this.billingMode = localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE))):false;
    this.CustomerType = this.billingMode == false ? 2 : 1;
    // this.CustomerType = ((localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE)) && (this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE))) == false) ? 2 : 1;
    // this.CustomerType = BillingUserType.Retailer;
    this.getItems();
    this.BillingDetails = new Billing();
    this.IsRetailerData = false;
    this.IsSearchProduct = false;
    this.alphabet = this.iterateAlphabet();
    this.IsItemSelected = false;
    this.BillingItems = [];
    this.customFieldName = [];
    this.serialNoInput = '';
    this.IsCheckout = false;
    this.searchInventoryMessage = '';
    this.searchRetailerMessage = '';
    this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
   // this.paymentDetailsArray.push(new Bill_Payment());
   this.paymentDetailsArray = [];
    this.buildForm();
    this.today = new Date();
    this.dueDate = new Date(this.today.setDate(this.today.getDate() - 90));
    this.chequeMinDate = this.today.toISOString().substr(0, 10);
    this.getOrgDetails();
    this.isflag = false;
    this.currency = FunctionUtils.getCurrency();
    this.dtRadioBtnValue = 1;
    this.dtTotalRadioBtnValue = 1;
    this.ewayDetails = new EwayDetails();
    this.getCustomFieldName();
    this.totalDiscountChecked=false;
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    this.searchExType=Key_Name.TransactionId;
    this.searchExInventoryMessage='';
    this.IsTransactionSearch=true;
    this.discountOnEachInAmount=0;
    this.discountOnEachInPercent =0;
    this.TotalDiscount = 0;
    this.tdsIsChecked=false;
    this.tdsInPercent = 0;
    this.tdsInAmount = 0;
    this.isPerTdsCheck = false;
    this.tcsIsChecked=false;
    this.tcsInPercent = 0;
    this.tcsInAmount = 0;
    this.isPerTcsCheck = false;
    this.getCardDetails();
    this.getCategoryDetailsByIndustryid(1015);
    if(this.dataService.salesDraftIndex !== null && this.dataService.salesDraftIndex !== undefined){
      this.setDataBilling();
    }
    this.getCategoryDetailstoshow();
    this.IsJeweleryDetails = true;
    this.flagUpdateRate = false;
    if (this.dataService.IsSaleEdit){
      this.logService.log('BillingComponent', ' this.OnSelectEditBilling()', 'userdata-', this.dataService.SaleInvoiceDetailsObj);
      setTimeout(()=>{
        this.OnSelectEditBilling(this.dataService.SaleInvoiceDetailsObj);
       },1*1000);
    }else{
      this.BillingDetails.TransactionId = '';
      this.BillingDetails.RetailerUserId = '';
      this.BillingDetails.Promocode = '';
      this.dicountOnEachIsChecked=false;
    }
  }
  getTodayDate() {
    this.InvoiceDateValidate = this.convertDateFormat(new Date().toISOString());
  }

  buildForm() {
    this.cashMethod = this.formBuilder.array([]);
    this.cardMethod = this.formBuilder.array([]);
    this.chequeMethod = this.formBuilder.array([]);
    this.onlineMethod = this.formBuilder.array([]);
    this.creditNoteMethod = this.formBuilder.array([]);
    this.form = this.formBuilder.group({
      paymentDate: [''],
      cashMethodGroup: this.cashMethod,
      cardMethodGroup: this.cardMethod,
      chequeMethodGroup: this.chequeMethod,
      onlineMethodGroup: this.onlineMethod,
      creditNoteMethodGroup: this.creditNoteMethod
    });
  }

onItemDiscountChange(index: number) {
  const percent = this.itemDiscounts[index]?.Discount;

  if (percent < 0 || percent > 100) {
    alert(Messsage.Discount_on_each); // Show alert
    this.itemDiscounts[index].Discount = 0; // Fallback to 0 or any default
    return;
  }
  // Trigger full recalculation
  this.calculateMultiDiscountOnEach();
}

    addItemDiscountField() {
      this.showAddDiscountInput = true;
      this.newDiscountPercent = null;
    }
    saveDiscount() {
      if (this.newDiscountPercent < 0 || this.newDiscountPercent > 99) {
    alert(Messsage.Discount_on_each); 
    this.newDiscountPercent = null;
    return;
  }
      if (this.newDiscountPercent > 0 && this.newDiscountPercent <= 99) {
        this.itemDiscounts.push(new Discount({ Discount: this.newDiscountPercent, Amount: 0 }));
        this.showAddDiscountInput = false;
        this.newDiscountPercent = null;
        this.calculateMultiDiscountOnEach();
      }
    }
    removeItemDiscountField(index: number) {
      this.itemDiscounts.splice(index, 1);
       if (this.itemDiscounts.length === 0) {
    this.discountOnEachInAmount = 0;
  }
      this.calculateMultiDiscountOnEach();
    }
    
    calculateMultiDiscountOnEach() {
      if (this.discountOnEachInPercent < 0 || this.discountOnEachInPercent > 99) {
    alert(Messsage.Discount_on_each);
    this.discountOnEachInPercent = 0;
    return;
  }
      if (!this.dicountOnEachIsChecked) return;

      let totalDiscount = 0;

      const hasMultipleDiscounts = this.itemDiscounts.length > 1 || 
        (this.itemDiscounts.length === 1 && this.discountOnEachInPercent === 0);

      this.BillingItems.forEach(item => {
        if (item.Quantity <= 0) return;

        let baseAmount = item.Base_Rate * item.Quantity;
        let cumulativeDiscount = 0;

        if (hasMultipleDiscounts && this.itemDiscounts.length > 0) {
          item.DiscountBreakdown = [];

          this.itemDiscounts.forEach(dis => {
            const discountAmt = FunctionUtils.roundDecimal((baseAmount * dis.Discount) / 100, 2);

            item.DiscountBreakdown.push({
              percent: dis.Discount,
              amount: discountAmt
            });

            cumulativeDiscount += discountAmt;
            baseAmount -= discountAmt;
          });

          item.Discount_Amount = FunctionUtils.roundDecimal(cumulativeDiscount, 2);
          item.Discount_per = 0;
        } else {
          if (this.discountOnEachInPercent > 0) {
            const discountAmt = FunctionUtils.roundDecimal((baseAmount * this.discountOnEachInPercent) / 100, 2);
            item.Discount_Amount = discountAmt;
            item.Discount_per = this.discountOnEachInPercent;
            cumulativeDiscount = discountAmt;
          }  else {
        // 👇 Added this block to reset discount fields when no discount is applied
        item.Discount_Amount = 0;
        item.Discount_per = 0;
      }
          item.DiscountBreakdown = [];
        }

        item.Discount_PerQty = item.Quantity > 0 ? 
          FunctionUtils.roundDecimal(item.Discount_Amount / item.Quantity, 2) : 0;

        totalDiscount += item.Discount_Amount;
      });

      this.discountOnEachInAmount = FunctionUtils.roundDecimal(totalDiscount, 2);

      if (hasMultipleDiscounts) {
        this.discountOnEachInPercent = 0;
      }

      this.calculateTotalTaxAndPrice();
      this.calculateTotal();           
      // this.updateGrandTotal();        
    }
    switchToMultiDiscount() {
       if (this.discountOnEachInPercent < 0 || this.discountOnEachInPercent > 99) {
    alert(Messsage.Discount_on_each);
    this.discountOnEachInPercent = 0;
    return;
  }

      if (this.discountOnEachInPercent > 0) {
        // Convert the single discount to multi-discount entry
        this.itemDiscounts = [{ Discount: this.discountOnEachInPercent, Amount : 0 , ProductId: 0 }];
        
        // Reset all previous values for clean transition
        this.BillingItems.forEach(item => {
          item.Discount_Amount = 0;
          item.Discount_per = 0;
          item.Discount_PerQty = 0;
          item.DiscountBreakdown = [];
        });
        
        // Clear single inputs
        this.discountOnEachInPercent = 0;
        this.discountOnEachInAmount = 0;
        
        // Recalculate using new structure
        this.calculateMultiDiscountOnEach();
      }
    }
  buildShipAddForm() {
    this.shipAddForm = this.formBuilder.group({

      Address: this.formBuilder.group({
        Address1: ['', Validators.required],
        Address2: [''],
        CountryId: [0, Validators.required, this.formvalidate.selectTagValidation()],
        StateId: [0, Validators.required, this.formvalidate.selectTagValidation()],
        City: [0, Validators.required, this.formvalidate.selectTagValidation()],
        District: [0, Validators.required, this.formvalidate.selectTagValidation()],
        Pin: ['', Validators.required, this.formvalidate.PinValidation()],
      }),
    });
  }
  OnSelectEditBilling(data:AccountTransactionDetails){
    this.editPlaceofSupply = data.placeofsupplyId;
    this.setUserType = true;
    this.logService.log('BillingComponent', ' OnSelectEditBilling()', 'userdata-', data);
    this.BillingDetails = new Billing();
    this.BillingDetails.OrderNo = (data.OrderNo)?data.OrderNo:'';
    if(data.OrderDate){
      const dateParts = data.OrderDate.split('/');
      const month = parseInt(dateParts[0], 10) - 1;
      const day = parseInt(dateParts[1], 10) + 1;
      const year = parseInt(dateParts[2], 10); 
      let parsedDate = new Date(year, month, day);
      this.BillingDetails.OrderDate = (parsedDate)? parsedDate.toISOString().split('T')[0] : '';
    }
    this.BillingDetails.TransactionDate = data.TransactionDate ? this.convertDateFormat(data.TransactionDate):'';
    this.TotalRecivedAmount = data.TotalRecivedAmount;
    const transactionId = data?.TransactionId || '';
    this.BillingDetails.TransactionId = (transactionId)?transactionId:'';
    this.CustomerType = data.BillingUserType;
    this.onChangeCustomerType();
    if(this.CustomerType == BillingUserType.Retailer){
      let resultRetailerUserId = data.RetailerUserId.trim();
      this.searchRetailer(resultRetailerUserId);
      this.BillingDetails.CustmerId = 0;

    }else{
      this.customerSearchTerm =  ''+ data.CustmerId;
      this.searchCustomer();
      this.BillingDetails.RetailerUserId = '';
    }
    this.InvoiceType = (data.IsTaxable)?( (data.IsGstType)?   InvoiceType.GST :   InvoiceType.NON_GST  ):  InvoiceType.NON_TAXABLE;  
    const datasetforGst = (data.IsTaxable)?( (data.IsGstType)?   Key_Name.GST :   Key_Name.NON_GST  ):  Key_Name.NON_TAXABLE;  
    this.onChangeIsTaxable(datasetforGst);
    this.IsInclusive = data.IsInclusive;
    // setShipAddress
    if(data.ShipAddress.Id){
      this.IsShipAdd = true
      if (this.RetailorDetails) {
        this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId);
      } else if (this.CustomerDetails){
        this.IsInterState = true;
      }
      this.shipAddress = {...data.ShipAddress};
      this.onSubmitShipAdd();
    }
    // billing
    data.productDetails.forEach(data1 => {
      const BillingItemsadded =  this.setbillingdata(data1);
      this.BillingItems.push(BillingItemsadded);
      this.calculateTotalTaxAndPrice();
    });
    //sevises 
    data.ServiceTypeDetails.forEach(Servicesdata => {
      const ServiceProductDataa = new BillingServicesTypeDetails(Servicesdata);
      this.setServisesdata(ServiceProductDataa);
    });
    // exchange 
    data.GetExchageproductDetails.forEach(Exchangedata => {
      const ExchangeProductDataa = new BillingProductDetails(Exchangedata);
      this.setExchangedata(ExchangeProductDataa);
    });
    // Discount_Amount per product
    this.discountOnEachInAmount =  data.Total_Discount;
    this.discountOnEachInPercent =  data.discountOnEachInPercent;
    this.dicountOnEachIsChecked = (data.dicountOnEachIsChecked)? true : false;
      if(data.Total_Discount != data.DiscountOnTotal){
        this.totalDiscountChecked = true;
        this.totalDiscountInAmount = data.DiscountOnTotal - data.Total_Discount;
        this.onChangeTotalDiscountPercent();
      }
      if(data.TDS){
        this.tdsIsChecked = true;
        this.tdsInAmount = data.TDS;
        this.onChangeTDSamount();
      }
      if(data.TCS){
        this.tcsIsChecked = true;
        this.tcsInAmount = data.TCS;
        this.onChangeTCSamount();
      }
    this.Discount = data.DiscountOnTotal;
    this.ewayDetails = new EwayDetails();
    if( data.EwayDetails.EwayBillNo) {
    this.ewayDetails.EwayBillNo =  data.EwayDetails.EwayBillNo ? data.EwayDetails.EwayBillNo : '';
    this.ewayDetails.EwayBillDate =  data.EwayDetails.EwayBillDate ? this.convertDateFormat(data.EwayDetails.EwayBillDate):'';
    this.ewayDetails.DeliveryNote =  data.EwayDetails.DeliveryNote ? data.EwayDetails.DeliveryNote : '';
    this.ewayDetails.DeliveryNoteDate =  data.EwayDetails.DeliveryNoteDate ? this.convertDateFormat(data.EwayDetails.DeliveryNoteDate):'';
    this.ewayDetails.Description = data.EwayDetails.Description ? data.EwayDetails.Description : '';
    this.ewayDetails.BuyerOrderNo = data.EwayDetails.BuyerOrderNo ? data.EwayDetails.BuyerOrderNo : '';
    this.ewayDetails.BuyerOrderDate =  data.EwayDetails.BuyerOrderDate ? this.convertDateFormat(data.EwayDetails.BuyerOrderDate):'';
    this.ewayDetails.DispatchDocNo = data.EwayDetails.DispatchDocNo ? data.EwayDetails.DispatchDocNo : '';
    this.BillingDetails.Eway = {...this.ewayDetails};
    }
  }
//   convertDateFormat(dateStr) {
//     const inputDate = new Date(dateStr);
//     const outputDateStr = inputDate.toISOString().slice(0, 10);
//     return outputDateStr;
// }
convertDateFormat(dateStr) {
  const inputDate = new Date(dateStr);

  const year = inputDate.getFullYear();
  const month = String(inputDate.getMonth() + 1).padStart(2, '0');
  const day = String(inputDate.getDate()).padStart(2, '0');

  const formattedDate = `${year}-${month}-${day}`;
  return formattedDate;
}

// set billing data
setbillingdata(data: BillingProductDetails): BillingItemDetailsMdl {
  let itemdata: BillingItemDetailsMdl = new BillingItemDetailsMdl(); 
    itemdata.BatchKey = (data.BatchKey)?data.BatchKey:0;
    itemdata.BatchLotNo = data.BatchnoLotNo;
    itemdata.ProductCategory = data.ProductCategory;
    itemdata.ProductSubCategory = data.ProductSubCategory;
    itemdata.ProductSubCategoryName = data.ProductSubCategoryName;
    itemdata.ProductClassId = data.ProductClassId;
    itemdata.ProductClassName = data.ProductClassName;
    itemdata.Net_weight = data.Net_weight;
    itemdata.Making_charges = data.Making_charges;
    itemdata.Gross_weight = data.Gross_weight;
    itemdata.Additionalcharge = data.Additionalcharge;
    itemdata.ProductSubCategoryEdit = false;
    itemdata.ProductClassNameEdit = false;
    itemdata.ProductNet_weightEdit = false;
    itemdata.ProductMaking_chargesEdit = false;
    itemdata.ProductGross_weightEdit = false;
    itemdata.ProductAdditionalchargeEdit = false;
    itemdata.IsStoneEdit = false;
    itemdata.StoneRateEdit = false;
    itemdata.Stone_WeightEdit = false;
    itemdata.IsMakingChargesFlat = false;
    itemdata.MakingChargesId= data.ProductStoneCategory;
    itemdata.ProductStoneCategory = data.ProductStoneCategory;
    itemdata.ProductStoneSubCategory = data.ProductStoneSubCategory;
    itemdata.ProductStoneClassId = data.ProductStoneClassId;
    itemdata.Stone_Weight = data.Stone_Weight;
    itemdata.StoneRate = data.StoneRate;
    itemdata.JwelleryRatePerGram = data.JwelleryRatePerGram;
    itemdata.Length_ftEdit = false;
    itemdata.Length_inchEdit = false;
    itemdata.Width_ftEdit = false;
    itemdata.Width_inchEdit = false;
    itemdata.Unit_SqftEdit = false;
    itemdata.Length_ft = data.Length_ft;
    itemdata.Length_inch = data.Length_inch;
    itemdata.Width_ft = data.Width_ft;
    itemdata.Width_inch = data.Width_inch;
    itemdata.Unit_Sqft = data.Unit_Sqft;
    itemdata.Total_Sqft = data.Total_Sqft;
    itemdata.ProductID = data.ProductID;
    itemdata.ProductName = data.ProductName;
    itemdata.ProductDesc = data.ProductDescription;
    const newTax  = data.GSTPercentage;
    itemdata.IGSTPercentage =  itemdata.GSTPercentage = data.GSTPercentage;
    itemdata.CGSTPercentage = itemdata.SGSTPercentage = FunctionUtils.roundDecimal((newTax / 2), 2);
    itemdata.Discount_per=(data.Discount_Per)?data.Discount_Per:0;
    itemdata.Discount_Amount= data.Discount_Amount ? data.Discount_Amount :(data.Base_Rate*data.Discount_Per)/100;
    itemdata.Discount_PerQty= data.Discount_Amount/data.Quantity;
    itemdata.Rate = data.Unit_Rate;
    itemdata.MRP = data.MRP;
    itemdata.BrandName = data.BrandName ;
    itemdata.ModelNo = data.ModelNo;
    itemdata.ManufecturName = data.BrandName;
    itemdata.ProductColour = data.ProductColour;
    itemdata.productSize = data.ProductSize;
    itemdata.Manufacturedate = data.Manufacturedate;
    itemdata.Expdate = data.Expdate ;
    itemdata.IsMrpEdit = false;
    itemdata.IsSizeEdit = false;
    itemdata.TotalQuantity = data.Quantity;
    itemdata.LooseQty = data.Total_Loose_Quantity;
    itemdata.PackedQty = data.Total_Packed_Quantity;
    // itemdata.ProductCode = data.ProductCode;
    itemdata.IsQtyEdit = false;
    itemdata.IsPackedQtyEdit = false;
    itemdata.IsLooseQtyEdit = false;
    itemdata.IsRateEdit = false;
    itemdata.BatchId = data.BatchId;
    itemdata.BatchBarcode = (data.BatchBarcode == 'NULL' || data.BatchBarcode == 'Null') ? '' :data.BatchBarcode ;
    itemdata.IsClick = true;
    itemdata.ProductImagePath = data.ProductImagePath;
    itemdata.ProductImageUrl = data.ProductImageUrl;
    itemdata.IsPackaged = data.IsPackaged;
    itemdata.NoOfUnitPerPacket = (data.NoOfUnitPerPacket)?data.NoOfUnitPerPacket : 1;
    itemdata.PackedSalePrice = itemdata.Rate * itemdata.NoOfUnitPerPacket;
    // itemdata.PackedSalePrice = data.PackedSalePrice;
    itemdata.HSNCode = data.HSNCode;
    itemdata.Cess = data.Cess;
    itemdata.NonGst_Tax = data.NonGst_Tax;
    itemdata.Tax_Amount = data.Tax_Amount;
    itemdata.GstTypeId = data.GstTypeId;
    itemdata.ExpiryAlertDate = data.ExpiryAlertDate;
    itemdata.suggest_price = itemdata.Rate;
    itemdata.Base_Rate =data.Base_Rate;
    itemdata.Quantity = data.Quantity;
    itemdata.TotalReceiveqty =data.AvailableQty+data.Quantity;
    itemdata.Total_Loose_Quantity =data.Total_Loose_Quantity;
    itemdata.Total_Packed_Quantity = (data.AvailableQty)? data.AvailableQty/itemdata.NoOfUnitPerPacket : data.Total_Packed_Quantity;
    itemdata.IsFreeQtyClick = false;
    itemdata.FreeProdQty = data.FreeProdQty;
    itemdata.IsProductSizeEdit = false;
    itemdata.totalTax =  data.GST_Amount;
    itemdata.reverse_Amount = data.reverse_Amount;
    itemdata.PackedBaseSalePrice = itemdata.Base_Rate * itemdata.NoOfUnitPerPacket;
    itemdata.PackedBaseSalePrice = FunctionUtils.roundDecimal(itemdata.PackedBaseSalePrice,2);
    itemdata.MetricUnitShortName = data.MetricUnitShortName ? data.MetricUnitShortName.toLowerCase() : '';
    if(data.SerialnoId && data.SerialnoId.length){
        let proarry:SerialNo[]= [];
        let selecteddata:SerialNo = new SerialNo();
        data.SerialnoId.forEach(pro =>{
          selecteddata.ProdutSerialNo = pro.ProdutSerialNo;
          proarry.push(selecteddata);
          selecteddata = new SerialNo();
        });
        itemdata.serialNo = proarry;
    }else{
      itemdata.serialNo =[];
    }
    if(itemdata.lstSubCategoryData && itemdata.lstSubCategoryData.length){
        const proarry = [];
        itemdata.lstSubCategoryData.forEach(pro => proarry.push(new JewellerySubCatagoryAllDetails(pro)));
        itemdata.lstSubCategoryData = proarry;
    }else{
      itemdata.lstSubCategoryData =[];
    }
    if(itemdata.MakingChargesType && itemdata.MakingChargesType.length){
        const proarry = [];
        itemdata.MakingChargesType.forEach(pro => proarry.push(new JewellerySubCatagoryAllDetails(pro)));
        itemdata.MakingChargesType = proarry;
    }else{
      itemdata.MakingChargesType =[];
    }
    itemdata.lstClassData =[];
    itemdata.lstStoneSubCategoryData =[];
    itemdata.lstStoneClassData =[];
    itemdata.CustomFields =( data.CustomFieldDetails)?data.CustomFieldDetails:[];
    
    return itemdata;
}
// set services data
setServisesdata(data: BillingServicesTypeDetails){
  const selectedData = {...data}
  let billingServicesDetails = new BillingSelectedServices();
  billingServicesDetails.Id = selectedData.Id;
  billingServicesDetails.Cost = selectedData.ServiceBasePrice;
  billingServicesDetails.Service_Name = selectedData.Service_Name;
  billingServicesDetails.Note = selectedData.Note;
  billingServicesDetails.IsSelected = true;
  billingServicesDetails.GSTPercentage = selectedData.GSTPercentage;
  billingServicesDetails.exclusivePrice = selectedData.ServiceBasePrice;
  const gstPer = (this.IsTaxable) ? selectedData.GSTPercentage : 0;
  let gstAmount = (selectedData.ServiceBasePrice * gstPer) / 100;
  gstAmount = FunctionUtils.roundDecimal(gstAmount, 2);
  billingServicesDetails.InclusiveCost = billingServicesDetails.Cost + gstAmount;
  this.SelectedServices.push(billingServicesDetails);
  this.calculateSericeCharge();
}
// set exchange data
setExchangedata(prodDetails:BillingProductDetails){
  const exchangeProdDetails=new ExchangeProduct();
  exchangeProdDetails.IsTransactionSearch=prodDetails.IsTransactionSearch;
  exchangeProdDetails.Length_ft = prodDetails.Length_ft || 0;
    exchangeProdDetails.Length_inch = prodDetails.Length_inch  || 0;
    exchangeProdDetails.Width_ft = prodDetails.Width_ft || 0;
    exchangeProdDetails.Width_inch = prodDetails.Width_inch || 0;
    exchangeProdDetails.Unit_Sqft = prodDetails.Unit_Sqft || 0;
    exchangeProdDetails.Total_Sqft = prodDetails.Total_Sqft || 0;
    exchangeProdDetails.ProductCategory = prodDetails.ProductCategory;
    exchangeProdDetails.ProductSubCategory = prodDetails.ProductSubCategory;
    exchangeProdDetails.ProductSubCategoryName = prodDetails.ProductSubCategoryName;
    exchangeProdDetails.ProductClassId = prodDetails.ProductClassId;
    exchangeProdDetails.ProductClassName = prodDetails.ProductClassName;
    exchangeProdDetails.JwelleryRatePerGram = prodDetails.JwelleryRatePerGram;
    exchangeProdDetails.Net_weight = prodDetails.Net_weight || 0;
    exchangeProdDetails.Making_charges = prodDetails.Making_charges || 0;
    exchangeProdDetails.Gross_weight = prodDetails.Gross_weight || 0;
    exchangeProdDetails.Additionalcharge = prodDetails.Additionalcharge || 0;
    exchangeProdDetails.ProductStoneCategory = prodDetails.ProductStoneCategory;
    exchangeProdDetails.ProductStoneSubCategory = prodDetails.ProductStoneSubCategory;
    exchangeProdDetails.ProductStoneClassId = prodDetails.ProductStoneClassId;
    exchangeProdDetails.Stone_Weight = prodDetails.Stone_Weight;
    exchangeProdDetails.StoneRate = prodDetails.StoneRate;
    exchangeProdDetails.Quantity=prodDetails.Quantity;
    exchangeProdDetails.Base_Rate=prodDetails.Base_Rate;
    const newTax  = prodDetails.GSTPercentage;
    exchangeProdDetails.IGSTPercentage =  exchangeProdDetails.GSTPercentage = prodDetails.GSTPercentage;
    exchangeProdDetails.CGSTPercentage = exchangeProdDetails.SGSTPercentage = FunctionUtils.roundDecimal((newTax / 2), 2);
    exchangeProdDetails.Cess=prodDetails.Cess;
    exchangeProdDetails.NonGst_Tax=prodDetails.NonGst_Tax;
    exchangeProdDetails.Discount_per=(prodDetails.Discount_Per)?prodDetails.Discount_Per:0;
    exchangeProdDetails.Discount_Amount=(prodDetails.Discount_Per)?(prodDetails.Base_Rate*prodDetails.Discount_Per)/100:(prodDetails.Discount_Amount)?prodDetails.Discount_Amount:0;
    exchangeProdDetails.InclusiveAmount=prodDetails.Amount;
    exchangeProdDetails.GstTypeId=prodDetails.GstTypeId;
    exchangeProdDetails.IsTaxable=(this.IsTaxable)?1:0;
    exchangeProdDetails.ProductID=prodDetails.ProductID;
    exchangeProdDetails.ProductName=prodDetails.ProductName;
    exchangeProdDetails.Rate=prodDetails.Rate;
    exchangeProdDetails.Reason=(prodDetails.Reason)?prodDetails.Reason: '';
    exchangeProdDetails.ReturnTransactionId=prodDetails.ReturnTransactionId;
    exchangeProdDetails.suggest_price=prodDetails.suggest_price;
    exchangeProdDetails.TotalQuantity=prodDetails.Quantity;
    exchangeProdDetails.MRP = prodDetails.MRP;
    exchangeProdDetails.ProductSize = prodDetails.ProductSize;
    exchangeProdDetails.ModelNo = prodDetails.ModelNo;
    exchangeProdDetails.ProductColour = prodDetails.ProductColour;
    exchangeProdDetails.BrandName = prodDetails.BrandName;
    exchangeProdDetails.Expdate = prodDetails.Expdate;
    exchangeProdDetails.Manufacturedate = prodDetails.Manufacturedate;
    exchangeProdDetails.MetricUnitShortName = prodDetails.MetricUnitShortName;
    exchangeProdDetails.totalTax = this.functionUtil.calculateTotalTaxPercentage(exchangeProdDetails.GstTypeId, exchangeProdDetails.GSTPercentage, exchangeProdDetails.Cess, exchangeProdDetails.NonGst_Tax);
    this.exchangeItems.push(exchangeProdDetails);
    this.calculateExchangeTaxAndPrice();
}
  createPaymentCheckboxList(){
    this.paymentOption = [{Id:Payment_Method.Cash,Name:Payment_Method[1]},
                          {Id:Payment_Method.Card,Name:Payment_Method[5]},
                          {Id:Payment_Method.UPI,Name:Payment_Method[7]},
                          {Id:Payment_Method.NEFT,Name:Payment_Method[8]},
                          {Id:Payment_Method.Cheque,Name:Payment_Method[2]},
                          // {Id:Payment_Method.Online,Name:Payment_Method[3]},
                          {Id:Payment_Method.CreditNote,Name:Payment_Method[6]}]
    this.paymentOption.forEach(data=>{
      const payMethod = new PaymentCheckbox();
      payMethod.id = data.Name;
      payMethod.PaymentMethod = data.Id;
      payMethod.isChecked = (data.Id === Payment_Method.Cash);
      payMethod.name = data.Name;
      payMethod.value = data.Id;
      this.paymentCheckboxList.push(payMethod);
    })
  }
  setPaymentDate(data = this.BillingPaymentDate){
    this.model.Payment_date =  this.datePipe.transform(data, 'yyyy-MM-ddTHH:mm');
    this.form.get('paymentDate')?.setValue(this.model.Payment_date);
  }
  onChangeCardType(val : any){
   this.model.CardType = val;
   this.CardIdSelected = this.model.CardType;
    this.isSelectCardType = false;
  }
  createCashFormGroup(): FormGroup {
    return this.formBuilder.group({
      Amount: [0, Validators.required, this.formvalidate.PositiveNumericWithZeroValidation()],
    });
  }
  creditNoteFormGroup(): FormGroup {
    return this.formBuilder.group({
      CreditNoteId:['',Validators.required],
      creditNoteAmount: [0,Validators.required, this.formvalidate.PositiveNumericValidation()],
    });
  }
  createCardFormGroup(): FormGroup {
    return this.formBuilder.group({
      Amount: [0, Validators.required, this.formvalidate.PositiveNumericWithZeroValidation()],
      Lastdigit :['', Validators.required, this.formvalidate.cardNoValidator()],
      Bank: ['', Validators.required, this.formvalidate.nameValidator()],
    });
  }

  createChequeFormGroup(): FormGroup {
    return this.formBuilder.group({
      Cheque_No: ['', Validators.required, this.formvalidate.chequeNoValidator()],
      Bank: ['', Validators.required, this.formvalidate.nameValidator()],
      Cheque_Date: ['', Validators.required],
      PayTo: ['', Validators.required, this.formvalidate.nameValidator()],
      Cheque_Amount: [0, Validators.required, this.formvalidate.PositiveNumericWithZeroValidation()],
    });
  }
  get address() {
    return this.shipAddForm.controls.Address as FormGroup;
  }

  getItems() {
    this.items = RandomItems_Array;
    this.setPage(1);
  }

  setPage(page: number) {
    this.pager = this.pagerService.getPager(this.items.length, page, 2);
    this.pagedItems = this.items.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }
  onChangeCustomerType() {
    this.logService.info('BillingComponent', 'onChangeCustomerType()', 'change customer type',);
    this.isflag = false;
    this.IsRetailerData = false;
    this.searchRetailerMessage = '';
    this.SearchRetailersDetails = [];
    this.RetailorDetails = null;
    this.IsCustomerSearch = false;
    this.searchCustomerMessage = '';
    this.IsCustomerData = false;
    this.CustomerDetails = null;
    this.searchCustomerDetails = [];
    this.BillingDetails.RetailerUserId = '';
    this.BillingDetails.CustmerId = 0;
    this.customerSearchTerm = "";
  }

  onChangePlaceOfSupply() {
    this.IsInterState = (this.orgDetails.Address.StateId != this.placeOfSupplyId);
  }

  searchRetailer(userdata) {
    this.logService.log('BillingComponent', ' searchRetailer()', 'userdata-', userdata);
    this.IsRetailerData = false;
    this.RetailorDetails = null;
    this.isflag = true;
    this.searchRetailerMessage = this.stringUtility.loadingMessage;
    this.AllServices.SearchUserByUserTypeAndName(userdata, UserType.Retailer).subscribe(
      data => {
        this.logService.log('BillingComponent', 'searchRetailer()', 'on Success-', data);
        if (data.length > 0) {
          let proarry = [];
          this.SearchRetailersDetails = [];
          map(data, (item, i) => {
            if (item) {
              proarry.push(new UserDetails(item));
            }
          });
          this.SearchRetailersDetails = proarry;
          this.logService.log('BillingComponent', ' searchRetailer()', 'retailer details-', this.SearchRetailersDetails);
          this.searchRetailerMessage = '';
          const SelectedRetailer = this.SearchRetailersDetails.length === 1 ? this.SearchRetailersDetails[0]
            : this.SearchRetailersDetails.find( (r) => r?.UserId?.trim() === userdata?.trim());
          this.logService.log('BillingComponent', ' searchRetailer()', 'Selected retailer details - ', SelectedRetailer);  
          if(this.SearchRetailersDetails && this.SearchRetailersDetails.length  && (this.dataService.salesDraftIndex >= 0) && this.setUserType ){
            this.setUserType = false;
            this.onSelectRetailer(SelectedRetailer);
          }
          if(this.SearchRetailersDetails && this.SearchRetailersDetails.length  && this.dataService.IsSaleEdit && this.setUserType ){
            this.onSelectRetailer(SelectedRetailer);
            this.setUserType = false;
          }
        } else {
          this.logService.warn('BillingComponent', ' searchRetailer()', 'no retailers found', data);
          this.SearchRetailersDetails = [];
          this.searchRetailerMessage = this.stringUtility.unAvailableMessage;
        }
        return true;
      },
      error => {
        this.logService.error('BillingComponent', ' searchRetailer()', 'on Error', error);
        /*
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        */
        this.searchRetailerMessage = this.stringUtility.errorMessage;
        return throwError(error);
      });
  }
  onSelectRetailer(user) {
    this.logService.log('BillingComponent', 'onSelectRetailer()', 'retailer details-', user);
    this.RetailorDetails = null;
    this.isflag = false;
    this.RetailorDetails = {...user};
    this.IsRetailerData = true;
    this.BillingDetails.BillingUserType = BillingUserType.Retailer;
    this.BillingDetails.RetailerUserId = this.RetailorDetails.UserId;
    this.placeOfSupplyId = (this.editPlaceofSupply && this.dataService.IsSaleEdit)? this.editPlaceofSupply: this.RetailorDetails.Address.StateId;
    const CountryId = this.RetailorDetails.Address.CountryId;
    this.getStatesforPlaceofSupply(CountryId);
    //  this.BillingDetails.ShipAddress = (!this.IsShipAdd)?(this.RetailorDetails.Address):(this.BillingDetails.ShipAddress);
    this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId);
  }
  openShipAddModel() {
    this.logService.info('BillingComponent', 'openShipAddModel()', 'open Shipping Modal pop up');
    this.shipAddress = new Address();
  }
  openEwayModel() {
    
    !(this.dataService.IsSaleEdit) ? this.ewayDetails = new EwayDetails(): null;
  }
  onSelectSerialNo(item){
      this.serialNoInput=item;
      this.onAddSerialNo();
  }
  showmore(index1){
    this.showmoreSlNoIndex = index1;
    
  }
  onClickAddSerialNo(item,index){
    // this.SelectedBillingItem= {...item};
    this.isCheckedAdditionalDetails = true;
    this.SelectedBillingItemIndex = index;
    this.filtered=[];
   // this.quantitySerialNoBtn = this.BillingProductDetails[this.SelectedBillingItemIndex].Quantity;
  }
  OnClickRate(index) {
    this.logService.info('BillingComponent', 'OnClickRate()', 'on click Rate');
    if (this.IsCheckout || UserType.Employee == this.USER_TYPE) return false;
    this.BillingItems.map((data, i) => {
      data.IsRateEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =  data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  productNameClass(){
    if (this.IsCheckout){
      switch(this.noOfUIColumnSelected){
        case 0:{
          return "col-sm-7 no-space" 
         
        }
        case 1:{
          return "col-sm-6 no-space" 
        
        }
        case 2:{
          return "col-sm-5 no-space" 
          
        }
        case 3:{
          return "col-sm-4 no-space" 
        
        }
       
    }
    }else{
    switch(this.noOfUIColumnSelected){
      case 0:{
        return "col-sm-5 no-space" 
       
      }
      case 1:{
        return "col-sm-4 no-space" 
      
      }
      case 2:{
        return "col-sm-3 no-space" 
        
      }
      case 3:{
        return "col-sm-2 no-space" 
      
      }
     
  }
}
  }
  OnClickMrp(index) {
    this.logService.info('BillingComponent', 'OnClickMrp()', 'on click Mrp');
    if (this.IsCheckout || UserType.Employee == this.USER_TYPE) return false;
    this.BillingItems.map((data, i) => {
      data.IsMrpEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =   data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickFreeQty(index) {
    this.logService.info('BillingComponent', 'OnClickFreeQty()', 'on click Free Qty');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.IsFreeQtyClick = (i === index);
      data.Unit_SqftEdit = data.Unit_SqftEdit =  data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =  data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = false;

    });
   }
 onChangeFreeQty(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeFreeQty()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
    const checkqty = (( this.BillingItems[index].PackedQty* this.BillingItems[index].NoOfUnitPerPacket) + this.BillingItems[index].LooseQty)  + qty;
    const mesg = "( Max Qty  "+this.BillingItems[index].TotalReceiveqty +" )"
    if((this.IsRestrictMode) && this.BillingItems[index].TotalReceiveqty < checkqty){
      alert(Messsage.PRODUCT_EXHAUSTED + mesg );
      this.BillingItems[index].IsFreeQtyClick = false;
    }else{
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.FreeProdQty = qty;
        item.IsFreeQtyClick = false;
      }      
    });
  }
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  OnClickSize(index) {
    this.logService.info('BillingComponent', 'OnClickSize()', 'on click Size');
    if (this.IsCheckout || UserType.Employee == this.USER_TYPE) return false;
    this.BillingItems.map((data, i) => {
      data.IsSizeEdit = (i === index);
      data.Unit_SqftEdit =  data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =  data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsMrpEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeSize(index, amount){
    if (this.IsCheckout) return false;
    const size = amount;
    this.logService.log('BillingComponent', 'onChangeSize()', 'index-', index, 'amount-', amount);
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.productSize = size;
        item.IsSizeEdit = false;
      }
      
    });
  }
  onChangeMrp(index, amount){
    if (this.IsCheckout) return false;
    const mrp = +amount;
    this.logService.log('BillingComponent', 'onChangeMrp()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(mrp)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.MRP = mrp;
        item.IsMrpEdit = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }

  }
  OnClickSlNo(index) {
    this.logService.info('BillingComponent', 'OnClickSlNo()', 'on click SlNo');
    if (this.IsCheckout) return false;
 //   this.BillingDetails.Eway = {...this.ewayDetails};
   // this.CloseEwayModalBtn.nativeElement.click();
    this.BillingItems.map((data, i) => {
      data.IsRateEdit = (i === index);
      data.Unit_SqftEdit =  data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =   data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsFreeQtyClick  = false;

    });
  }

  CloseSlNoModal(){
    this.closeBtn.nativeElement.click();
    this.setDefaultSlNoValue();
  }
  onClickTax(index) {
    this.logService.info('BillingComponent', 'onClickTax()', 'on click Tax');
    if (this.IsCheckout || UserType.Employee == this.USER_TYPE) {
      return false
    } else if (this.BillingItems[index].GstTypeId == TaxTypes.Exempted || this.BillingItems[index].GstTypeId == TaxTypes.NillRated || this.BillingItems[index].GstTypeId == TaxTypes.ZeroRated) {
      alert(Messsage.GstType_NilRated_Exempted_ZeroRated);
      return false
    };

    this.BillingItems.map((data, i) => {
      data.IsTaxEdit = (i === index);
      data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsRateEdit = data.IsFreeQtyClick = data.IsSizeEdit = data.IsMrpEdit = false;

    });
  }

  onClickShipAddress() {
    this.logService.info('BillingComponent', 'onClickShipAddress()', 'on click Ship Address');
    if (this.IsShipAdd) {
      this.addShipAddBtn.nativeElement.click();
    } else {
      if (this.RetailorDetails) {
        this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId);
      } else if (this.CustomerDetails)
        this.IsInterState = true;
    }

  }
  onClickEway() {
   
      this.AddEwayModalBtn.nativeElement.click();
  }

  getCountries(): void {
    this.AllServices.getCountries().subscribe(
      data => {
        this.logService.log('BillingComponent', 'getCountries()', 'onSuccess', data);
        this.country = data;
      });
  }

  getStates() {

    if (this.shipAddress.CountryId !== 0) {

      this.AllServices.getStates(this.shipAddress.CountryId).subscribe(data => {
        this.logService.log('BillingComponent', 'getStates()', 'onSuccess', data);
        this.state = data
      });
    }
  }

  getDistricts() {
    if (this.shipAddress.StateId !== 0) {

      this.AllServices.getDistricts(this.shipAddress.StateId).subscribe(data => {
        this.logService.log('BillingComponent', 'getDistricts()', 'onSuccess', data);
        this.district = data
      });
    }
  }

  getCity() {
    if (this.shipAddress.DistrictId !== 0) {

      this.AllServices.getCities(this.shipAddress.DistrictId).subscribe(data => {
        this.logService.log('BillingComponent', 'getCity()', 'onSuccess', data);
        this.city = data
      });
    }
  }


  onChangeCountry() {
    this.logService.info('BillingComponent', 'onChangeCountry()', 'on change country');
    if (this.shipAddress.CountryId !== 0) {
      this.shipAddress.StateId = null;
      this.shipAddress.DistrictId = null;
      this.shipAddress.City = null;
      this.shipAddress.Pin = null;
      this.state = [];
      this.district = [];
      this.city = [];
      this.getStates();
    }
  }

  onChangeState() {
    this.logService.info('BillingComponent', 'onChangeCountry()', 'on change state');
    if (this.shipAddress.StateId !== 0) {
      this.shipAddress.DistrictId = null;
      this.shipAddress.City = null;
      this.shipAddress.Pin = null;
      this.district = [];
      this.city = [];
      this.getDistricts();
    }
  }

  onChangeDistrict() {
    this.logService.info('BillingComponent', 'onChangeCountry()', 'on change district');
    if (this.shipAddress.DistrictId !== 0) {
      this.shipAddress.City = null;
      this.shipAddress.Pin = null;
      this.city = [];
      this.getCity();
    }
  }
  onChangeCity() {
    this.logService.info('BillingComponent', 'onChangeCity()', 'on change city');
    if (this.shipAddress.City !== 0)
      this.shipAddress.Pin = null;
  }

  onSubmitShipAdd() {
    this.logService.info('BillingComponent', 'onSubmitShipAdd()', 'on submit ship add');
    this.BillingDetails.ShipAddress = {...this.shipAddress};
    this.closeShipAddBtn.nativeElement.click();
    this.logService.log('BillingComponent', 'onSubmitShipAdd()', 'shipping address-', this.BillingDetails.ShipAddress);
  }
  onSubmitewayno() {
    this.BillingDetails.Eway = {...this.ewayDetails};
    this.CloseEwayModalBtn.nativeElement.click();
  }
  searchCustomer() {
    this.IsCustomerSearch = true;
    this.IsCustomerData = false;
    this.CustomerDetails = null;
    this.searchCustomerMessage = this.stringUtility.loadingMessage;
    this.AllServices.SearchCustomerUserMgnt(this.customerSearchTerm).subscribe(data => {
      if (data.length) {
        this.logService.log('BillingComponent', ' searchCustomer()', 'on Success', data);
        let proarry = [];
        this.searchCustomerDetails = [];
        map(data, (item, i) => {
          if (item) {
            proarry.push(new CustomerDetails(item));
          }
        });
        this.searchCustomerDetails = proarry;

        this.searchCustomerMessage = '';
        const SelectedCustomer = this.searchCustomerDetails.length === 1 ? this.searchCustomerDetails[0]
          : this.searchCustomerDetails.find(r => r?.Id === Number(this.customerSearchTerm));
        this.logService.log('BillingComponent', ' searchCustomer()', 'Selected customer details - ', SelectedCustomer);
        if(this.searchCustomerDetails && this.searchCustomerDetails.length && (this.dataService.salesDraftIndex >= 0) && this.setUserType ){
          this.onSelectCustomer(SelectedCustomer);
          this.setUserType = false;
        }
        if(this.searchCustomerDetails && this.searchCustomerDetails.length  && this.dataService.IsSaleEdit && this.setUserType ){
          this.onSelectCustomer(SelectedCustomer);
          this.setUserType = false;
        }
      } else {
        this.logService.warn('BillingComponent', ' searchCustomer()', 'on Success', data);
        this.searchCustomerMessage = this.stringUtility.unAvailableMessage;
        // this.addCustomerModalBtn.nativeElement.click();
      }
      
    },
      error => {
        this.searchCustomerMessage = this.stringUtility.errorMessage;
        this.logService.error('BillingComponent', ' searchCustomer()', 'on Error', error);
        return throwError(error);

      })
  }
  updateCustomerDetails(event) {
    this.logService.info('BillingComponent', 'updateCustomerDetails()', 'update customer details');
    this.onSelectCustomer(event);
    /*
      this.customerSearchTerm  = String(event.Mobile_No);
    this.closeAddCustomerModal();
    this.searchCustomer();
    */

  }
  onSelectCustomer(user) {
    this.logService.log('BillingComponent', 'onSelectCustomer()', 'user details-', user);
    this.IsCustomerSearch = false;
    this.CustomerDetails = {...user};
    this.IsCustomerData = true;
    this.customerSearchTerm = '';
    this.BillingDetails.BillingUserType = BillingUserType.Custmer;
    this.BillingDetails.CustmerId = this.CustomerDetails.Id;
    this.placeOfSupplyId = this.orgDetails.Address.StateId;
    this.placeOfSupplyId = (this.editPlaceofSupply && this.dataService.IsSaleEdit)? this.editPlaceofSupply: this.orgDetails.Address.StateId;
    const CountryId = this.orgDetails.Address.CountryId;
    this.getStatesforPlaceofSupply(CountryId);
    this.IsInterState = false;
  }
  openCustomerModel() {
    this.logService.info('BillingComponent', 'openCustomerModel()', 'open customer model');
    this.addCustomerEleRef.openCustomerModel();
  }
  onAddProduct(){
    this.addProductChildComRef.productTerm=this.searchTerm;
    this.addProductChildComRef.SetupSearchProductModel();
  }
  searchProdct(term){
    this.searchTerm=term;
    this.searchInventoryProducts();
  }
  onChangeScanMode(){
    this.inventorySearchProductList = [];
    this.searchTerm = '';
    this.isprodcutSearch = false;
  }
  searchInventoryProducts() {
    if(this.flagIsScanMode){
      this.searchInventoryforProducts(this.searchTerm);
    }else{
    const IsProforma = false;
    this.isprodcutSearch = true;
    this.searchTerm = this.flagIsScanMode ? this.searchTerm.trim() : this.searchTerm;
    if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
    this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
    this.searchInventoryMessage = this.stringUtility.loadingMessage;
    this.searchInventorySubscription=  this.AllServices.Search_First_InventoryDetailsOnStrictMode(this.searchTerm, this.IsTaxable, !this.IsNonGst,this.IsRestrictMode,IsProforma,this.IsBrandName).subscribe(
      data => {
        this.inventorySearchProductList = [];
        if (data.length > 0) {
          this.logService.log('BillingComponent', '  searchInventoryProducts()', 'onSuccess', data)
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new InventorySearchProductDetailsFirstAPI(item));
            }
          });
          this.inventorySearchProductList = proarry;
          this.inventorySearchProductList.sort(this.functionUtil.sortInventoryProductByName);
          this.searchExInventoryItems=[...this.inventorySearchProductList];
          if(this.searchExInventoryItems.length == 1 && this.flagIsScanMode){
            this.addItemToCart(this.searchExInventoryItems[0]);
          }
          this.logService.log('BillingComponent', '  searchInventoryProducts()', 'serch inventory details', this.inventorySearchProductList)
          this.searchInventoryMessage = '';
          this.searchExInventoryMessage='';
        } else {
          this.inventorySearchProductList = [];
          this.searchExInventoryItems=[];
          this.logService.warn('BillingComponent', '  searchInventoryProducts()', 'no items found', data)
          this.searchInventoryMessage = this.stringUtility.unAvailableMessage;
          this.searchExInventoryMessage=this.stringUtility.unAvailableMessage;
          //   this.alertUtility.errorAlert(this.message)
        }
        return true;
      },
      error => {
        this.logService.error('BillingComponent', '  searchInventoryProducts()', 'onError', error);
        /*
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        */
        this.searchExInventoryMessage=this.stringUtility.errorMessage;
        return throwError(error);
      });
    }
  }
  // ===================================

    setSearcheditem(itemdata:InventorySearchProductDetailsFirstAPI) {
      const SearchText = itemdata.isBatchWise ? itemdata.BatchLotNo ? itemdata.BatchLotNo: itemdata.BatchId : itemdata.BatchId;
      const ProductId = itemdata.ProductId ;
      const isBatchWise = itemdata.isBatchWise ;
      this.searchClickProduct(SearchText, ProductId, isBatchWise)
    }
    
    searchClickProduct(SearchText:string,ProductId:number,isBatchWise= false): void {
      const IsProforma = false;
    
     
      if (this.searchInventorySubscription) {
        this.searchInventorySubscription.unsubscribe();
      }
    
     
      this.searchInventorySubscription = this.AllServices
        .Search_Second_InventoryDetailsOnStrictMode(SearchText, ProductId, isBatchWise)
        .subscribe(
          (data: any[]) => {
            this.inventoryProductList = [];
    
            if (data && data.length > 0) {
              this.logService.log('BillingComponent', 'searchClickProduct()', 'onSuccess', data);
    

              this.inventoryProductList = data.map(item => new InventorySearchProductDetails(item));
    

              if (this.inventoryProductList.length === 1) {
                this.addItemToCart(this.inventoryProductList[0]);
              }
    
              this.logService.log('BillingComponent', 'searchClickProduct()', 'search inventory details', this.inventoryProductList);
            } else {
              this.logService.warn('BillingComponent', 'searchClickProduct()', 'no items found', data);
            }
          },
          error => {
            this.logService.error('BillingComponent', 'searchClickProduct()', 'onError', error);
            return throwError(error);
          }
        );
    }
    searchInventoryforProducts(selectItemText: string): void {
      const IsProforma = false;
      this.searchTerm = this.flagIsScanMode ? this.searchTerm.trim() : this.searchTerm;
      this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
      if (this.searchInventorySubscription) {
        this.searchInventorySubscription.unsubscribe();
      }
    
     
      this.searchInventorySubscription = this.AllServices
        .Search_BarcodeScanMode(this.searchTerm, this.IsTaxable, !this.IsNonGst, this.IsRestrictMode, IsProforma)
        .subscribe(
          (data: any[]) => {
            this.inventoryProductList = [];
    
            if (data && data.length > 0) {
              this.logService.log('BillingComponent', 'searchInventoryforProducts()', 'onSuccess', data);
    

              this.inventoryProductList = data.map(item => new InventorySearchProductDetails(item));
    

              if (this.inventoryProductList.length === 1) {
                this.addItemToCart(this.inventoryProductList[0]);
              }else{
                this.openscanDataBtn.nativeElement.click();
              }
    
              this.logService.log('BillingComponent', 'searchInventoryforProducts()', 'search inventory details', this.inventoryProductList);
            } else {
              this.logService.warn('BillingComponent', 'searchInventoryforProducts()', 'no items found', data);
            }
          },
          error => {
            this.logService.error('BillingComponent', 'searchInventoryforProducts()', 'onError', error);
            return throwError(error);
          }
        );
    }

    onClickScanProduct(data){
      // const item: InventorySearchProductDetails = {...data};
      this.addItemToCart(data);
      this.functionUtil.closeModal(this.oncloseScanDataBtn);
    }
    
    oncloseScanDataModel(){
      this.searchTerm='';
    }
    
  onClickExchangeModal(){
    this.searchExInventoryItems=[];
    this.searchItemsByTransactionDetails=[];
    this.searchExTerm='';
    this.searchExInventoryMessage='';
  }
  onChangeSearchExType(){
    this.searchExInventoryItems=[];
    this.searchItemsByTransactionDetails=[];
    this.searchExTerm='';
    this.searchExInventoryMessage='';
    switch(this.searchExType){
        case Key_Name.TransactionId:{
          this.IsTransactionSearch=true;
          break;
        }
        case Key_Name.Productid:{
          this.IsTransactionSearch=false;
          break;
        }
    }
  }

  searchItemsByProductName(){
    this.searchExInventoryMessage=this.stringUtility.loadingMessage;
    this.AllServices.Search_InventoryDetailsOnStrictMode(this.searchExTerm, this.IsTaxable, !this.IsNonGst,this.IsRestrictMode).subscribe(
      data => {
        this.searchExInventoryItems=[];
        if (data.length > 0) {
          this.logService.log('BillingComponent', 'searchExchangeItems()', 'onSuccess', data)
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new InventorySearchProductDetails(item));
            }
          });
          this.searchExInventoryItems = [...proarry];
          this.searchExInventoryItems.sort(this.functionUtil.sortInventoryProductByName);
          this.logService.log('BillingComponent', 'searchExchangeItems()', 'serch inventory details', this.searchExInventoryItems);
          this.searchExInventoryMessage='';
        } else {
          this.searchExInventoryItems=[];
          this.logService.warn('BillingComponent', 'searchExchangeItems()', 'no items found', data);
          this.searchExInventoryMessage=this.stringUtility.unAvailableMessage;
        }
        return true;
      },
      error => {
        this.logService.error('BillingComponent', 'searchExchangeItems()', 'onError', error);
        this.searchExInventoryMessage=this.stringUtility.errorMessage;
        return throwError(error);
      });
  }
  searchItemsByTransactionId(){
    if(this.searchExTerm){
    this.searchExInventoryMessage=this.stringUtility.loadingMessage;
    this.AllServices.GetBillingByTransactionId(this.searchExTerm).subscribe(
      data=>{
        this.logService.log('BillingComponent', 'searchItemsByTransactionId()', 'onSuccess', data)
        this.searchItemsByTransactionDetails=[];
        if(data.length){
          const proarry:AccountTransactionDetails[] = [];
          map(data, (item)=> {
            if (item) {
              proarry.push(new AccountTransactionDetails(item));
            }
          });
          if(proarry[0].productDetails && proarry[0].productDetails.length){
            this.searchItemsByTransactionDetails=proarry[0].productDetails;

            this.searchExInventoryMessage='';
            this.logService.log('BillingComponent', 'searchItemsByTransactionId()', 'search items by transaction id:', this.searchItemsByTransactionDetails);
          }else{
            this.searchExInventoryMessage=this.stringUtility.unAvailableMessage;
            this.searchItemsByTransactionDetails=[];
            this.logService.log('BillingComponent', 'searchItemsByTransactionId()', 'onSuccess', 'no data available');
          }


        }else{
          this.searchExInventoryMessage=this.stringUtility.unAvailableMessage;
          this.searchItemsByTransactionDetails=[];
          this.logService.log('BillingComponent', 'searchItemsByTransactionId()', 'onSuccess', 'no data available');
        }
      },
      error=>{
        this.searchItemsByTransactionDetails=[];
        if(error && error.status === Status_Code.BAD_PARAM)
        this.searchExInventoryMessage=this.stringUtility.unAvailableMessage;
        else
        this.searchExInventoryMessage=this.stringUtility.errorMessage;
        this.logService.log('BillingComponent', 'searchItemsByTransactionId()', 'onError', error)

      }
    )}else{
      this.searchExInventoryMessage='';
      this.searchItemsByTransactionDetails=[];
    }

  }


  addItemToExchangeCart(data:any){
    const exchangeProdDetails=new ExchangeProduct();
    switch(this.searchExType){
      case Key_Name.TransactionId:{
        const prodDetails:BillingProductDetails={...data};
        let qty = 1;
        let totalQty = prodDetails.Quantity;
        let remaingQty=0;
        let isProductExist = false;
        if (this.exchangeItems.length) {
          this.exchangeItems.map(data1 => {
            if (data1.ProductID === prodDetails.ProductID && data1.Rate === prodDetails.Rate && data1.ReturnTransactionId === +this.searchExTerm) {
              const value1 = data1.Quantity ;
            //  const noOfUnitPerPacket = data1.NoOfUnitPerPacket;
              qty = 1 + value1;
               //  qty = (qty < totalQty) ? qty:totalQty;
               remaingQty=totalQty-qty;
              isProductExist = true;
             if (qty <= totalQty) {
                data1.Quantity = qty;
             
              }else{
                data1.Quantity = totalQty;
                alert('All Qty Consumed');
              }
            }
          });
        }
        if (!isProductExist){
       exchangeProdDetails.Length_ft = prodDetails.Length_ft || 0;
       exchangeProdDetails.Length_inch = prodDetails.Length_inch  || 0;
       exchangeProdDetails.Width_ft = prodDetails.Width_ft || 0;
       exchangeProdDetails.Width_inch = prodDetails.Width_inch || 0;
       exchangeProdDetails.Unit_Sqft = prodDetails.Unit_Sqft || 0;
       exchangeProdDetails.Total_Sqft = prodDetails.Total_Sqft || 0;
       exchangeProdDetails.ProductCategory = prodDetails.ProductCategory;
       exchangeProdDetails.ProductSubCategory = prodDetails.ProductSubCategory;
       exchangeProdDetails.ProductSubCategoryName = prodDetails.ProductSubCategoryName;
       exchangeProdDetails.ProductStoneSubCategoryName = prodDetails.ProductStoneSubCategoryName;
       exchangeProdDetails.ProductClassId = prodDetails.ProductClassId;
       exchangeProdDetails.ProductClassName = prodDetails.ProductClassName;
       exchangeProdDetails.JwelleryRatePerGram = prodDetails.JwelleryRatePerGram;
       exchangeProdDetails.Net_weight = prodDetails.Net_weight || 0;
       exchangeProdDetails.Making_charges = 0;
       exchangeProdDetails.Gross_weight = prodDetails.Gross_weight || 0;
       exchangeProdDetails.Additionalcharge = 0;
       exchangeProdDetails.ProductStoneCategory = prodDetails.ProductStoneCategory;
       exchangeProdDetails.ProductStoneSubCategory = prodDetails.ProductStoneSubCategory;
       exchangeProdDetails.ProductStoneClassId = prodDetails.ProductStoneClassId;
       exchangeProdDetails.ProductStoneCategoryName = prodDetails.ProductStoneCategoryName;
       exchangeProdDetails.ProductStoneClassName = prodDetails.ProductStoneClassName;
       exchangeProdDetails.Stone_Weight = prodDetails.Stone_Weight;
       exchangeProdDetails.StoneRate = prodDetails.StoneRate;
       exchangeProdDetails.Quantity=1;
       exchangeProdDetails.Base_Rate=prodDetails.Base_Rate;
       exchangeProdDetails.CGSTPercentage=prodDetails.CGSTPercentage;
       exchangeProdDetails.SGSTPercentage=prodDetails.SGSTPercentage;
       exchangeProdDetails.IGSTPercentage=prodDetails.IGSTPercentage;
       exchangeProdDetails.GSTPercentage=prodDetails.GSTPercentage;
       exchangeProdDetails.Cess=prodDetails.Cess;
       exchangeProdDetails.NonGst_Tax=prodDetails.NonGst_Tax;
       exchangeProdDetails.Discount_per=prodDetails.Discount_Per;
       exchangeProdDetails.Discount_Amount=(prodDetails.Base_Rate*prodDetails.Discount_Per)/100;
       exchangeProdDetails.GstTypeId=prodDetails.GstTypeId;
       exchangeProdDetails.IsTaxable=(this.IsTaxable)?1:0;
       exchangeProdDetails.ProductID=prodDetails.ProductID;
       exchangeProdDetails.ProductName=prodDetails.ProductName;
       exchangeProdDetails.Rate=prodDetails.Rate;
       exchangeProdDetails.Reason='';
       exchangeProdDetails.ReturnTransactionId=+this.searchExTerm;
       exchangeProdDetails.suggest_price=prodDetails.suggest_price;
       exchangeProdDetails.TotalQuantity=prodDetails.Quantity;
       exchangeProdDetails.IsTransactionSearch=true;
       exchangeProdDetails.MRP = prodDetails.MRP;
       exchangeProdDetails.ProductSize = prodDetails.ProductSize;
       exchangeProdDetails.ModelNo = prodDetails.ModelNo;
       exchangeProdDetails.ProductColour = prodDetails.ProductColour;
       exchangeProdDetails.BrandName = prodDetails.BrandName;
       exchangeProdDetails.Expdate = prodDetails.Expdate;
       exchangeProdDetails.Manufacturedate = prodDetails.Manufacturedate;
       exchangeProdDetails.MetricUnitShortName = prodDetails.MetricUnitShortName;
       exchangeProdDetails.totalTax = this.functionUtil.calculateTotalTaxPercentage(exchangeProdDetails.GstTypeId, exchangeProdDetails.GSTPercentage, exchangeProdDetails.Cess, exchangeProdDetails.NonGst_Tax);
       this.exchangeItems.push(exchangeProdDetails);
        }
        break;
      }
      case Key_Name.Productid:{
        const prodDetails:InventorySearchProductDetails={...data};
        let isProductExist = false;
        if (this.exchangeItems.length) {
          this.exchangeItems.map(data1 => {
            if (data1.ProductID === prodDetails.ProductId && data1.Rate === prodDetails.Sale_Price && !data1.IsTransactionSearch)  {
              data1.Quantity  += 1 ;
              isProductExist =true;
            }
          });
        }
        if(!isProductExist){
          exchangeProdDetails.ProductCategory = prodDetails.ProductCategory;
          exchangeProdDetails.ProductSubCategory = prodDetails.ProductSubCategory;
          exchangeProdDetails.ProductSubCategoryName = prodDetails.ProductSubCategoryName;
          exchangeProdDetails.ProductClassId = prodDetails.ProductClassId;
          exchangeProdDetails.ProductClassName = prodDetails.ProductClassName;
          exchangeProdDetails.JwelleryRatePerGram = prodDetails.JwelleryRatePerGram;
          exchangeProdDetails.Net_weight = prodDetails.Net_weight;
          exchangeProdDetails.Making_charges = 0;
          exchangeProdDetails.Gross_weight = prodDetails.Gross_weight;
          exchangeProdDetails.Additionalcharge = 0;
          exchangeProdDetails.ProductStoneCategory = prodDetails.ProductStoneCategory;
          exchangeProdDetails.ProductStoneSubCategory = prodDetails.ProductStoneSubCategory;
          exchangeProdDetails.ProductStoneClassId = prodDetails.ProductStoneClassId;
          exchangeProdDetails.Stone_Weight = prodDetails.Stone_Weight;
          exchangeProdDetails.StoneRate = prodDetails.StoneRate;
          exchangeProdDetails.Quantity=1;
          exchangeProdDetails.Base_Rate=prodDetails.Sale_BasePrice;
          exchangeProdDetails.CGSTPercentage=prodDetails.CGSTPercentage;
          exchangeProdDetails.SGSTPercentage=prodDetails.SGSTPercentage;
          exchangeProdDetails.IGSTPercentage=prodDetails.IGSTPercentage;
          exchangeProdDetails.GSTPercentage=prodDetails.GSTPercentage;
          exchangeProdDetails.Cess=prodDetails.Cess;
          exchangeProdDetails.NonGst_Tax=prodDetails.NonGst_Tax;
          exchangeProdDetails.Reason='';
          exchangeProdDetails.Discount_per=prodDetails.Discount;
          exchangeProdDetails.Discount_Amount=(prodDetails.Sale_BasePrice*prodDetails.Discount)/100;
          exchangeProdDetails.GstTypeId=prodDetails.GstTypeId;
          exchangeProdDetails.IsTaxable=(this.IsTaxable)?1:0;
          exchangeProdDetails.ProductID=prodDetails.ProductId;
          exchangeProdDetails.ProductName=prodDetails.ProductName;
          exchangeProdDetails.Rate=prodDetails.Sale_Price;
          exchangeProdDetails.suggest_price=prodDetails.Sale_Price;
          exchangeProdDetails.IsTransactionSearch=false;
          exchangeProdDetails.MRP = prodDetails.MRP;
          exchangeProdDetails.ProductSize = prodDetails.productSize;
          exchangeProdDetails.ModelNo = prodDetails.ModelNo;
          exchangeProdDetails.ProductColour = prodDetails.ProductColour;
          exchangeProdDetails.BrandName = prodDetails.BrandName;
          exchangeProdDetails.MetricUnitShortName = prodDetails.MetricUnitShortName;
          // exchangeProdDetails.Expdate = prodDetails.ExpiryDate;
          // exchangeProdDetails.Manufacturedate = prodDetails.ManufactureDate;
          exchangeProdDetails.totalTax = this.functionUtil.calculateTotalTaxPercentage(exchangeProdDetails.GstTypeId, exchangeProdDetails.GSTPercentage, exchangeProdDetails.Cess, exchangeProdDetails.NonGst_Tax);
          this.exchangeItems.push(exchangeProdDetails);
        }
      
        break;
      }
    }
  
    
    this.calculateExchangeTaxAndPrice();
  }
  handleExchangeTransactionId(value:string,index:number,data:AccountTransactionDetails){
    const existTransactionDetailsIndex=this.exchangeItems.findIndex(trans=>trans.ReturnTransactionId===+value);
    if(existTransactionDetailsIndex > -1){
      alert("Duplicate Transaction Id");
      this.exchangeItems[index].ReturnTransactionId=null;
    }else{
    const productId=this.exchangeItems[index].ProductID;
    const qty=this.exchangeItems[index].Quantity;
    const existIndex=data.productDetails.findIndex(prod=>prod.ProductID === productId);
    if(existIndex > -1){
      const totalQty=data.productDetails[existIndex].Quantity;
      if(qty > totalQty){
        alert("You can add maximum"+totalQty+'qty');
        this.exchangeItems[index].Quantity=totalQty;
      }
      this.exchangeItems[index].TotalQuantity=totalQty;
      this.exchangeItems[index].ReturnTransactionId=+value;
      this.exchangeItems[index].IsTransactionSearch=true;

    }else{
      alert("Selected Product Not exist in Given Transaction Id");
      this.exchangeItems[index].ReturnTransactionId=null;
    }
  }
  }
  onChangeTransactionId(value:string,index:number){
  const existIndex=this.transactionDetails.findIndex(trans=>trans.TransactionId === value)
  if(existIndex > -1){
this.handleExchangeTransactionId(value,index,this.transactionDetails[existIndex])
  }else{
    this.AllServices.GetBillingByTransactionId(value).subscribe(
      data=>{
        if(data.length){
          let proarry:AccountTransactionDetails[]=[];
          map(data, (item)=> {
            if (item) {
              proarry.push(new AccountTransactionDetails(item));
            }
          });
          this.transactionDetails=[...this.transactionDetails,...proarry]
         this.handleExchangeTransactionId(value,index,proarry[0]);
         
        }else{
          alert("Given Transaction Id not exist");
          this.exchangeItems[index].ReturnTransactionId=null;
        }

      },
      error=>{
        if(error && error.status === Status_Code.BAD_PARAM){
          alert("Given Transaction Id not exist");
        }
        this.exchangeItems[index].ReturnTransactionId=null;
      })
  }
  
   
  }
  OnClickExRate(index:number){
    this.logService.info('BillingComponent', 'OnClickExRate()', 'on click Rate');
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.IsRateEdit = (i === index);
      data.IsStoneRateEdit = data.Unit_SqftEdit =  data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =  data.ProductNet_weightEdit=  data.ExStone_WeightEdit =  data.ProductGross_weightEdit= data.IsQtyEdit =data.IsReasonEdit= false;

    });
  }
  onChangeExRate(index:number,amount){
    this.logService.log('BillingComponent', 'onChangeExRate()', 'index-', index, 'amount-', amount);
    let newRate = 0;
    const rate = +amount;
    if ( FunctionUtils.IsPositiveNum(rate)) {//rate &&
      this.exchangeItems.map((item, i) => {
        if (i === index) {
          newRate = rate;

          if (this.IsTaxable) {
            if (this.IsInclusive) {
              item.Rate = newRate;
              item.Base_Rate = ((newRate * 100) / (100 + item.totalTax));
            } else {
              item.Base_Rate = newRate;
              item.Rate = (item.Base_Rate + ((item.Base_Rate * item.totalTax) / 100))
            }

          } else {
            item.Rate = item.Base_Rate = newRate;
          }
        
          item.Rate = FunctionUtils.roundDecimal(item.Rate, 2);
          item.Base_Rate = FunctionUtils.roundDecimal(item.Base_Rate, 2);
          item.IsRateEdit = false;
        }
      });
    } else {
      if (this.IsInclusive) {
        newRate = this.exchangeItems[index].Rate;
      } else
        newRate = this.exchangeItems[index].Base_Rate;
      alert(Messsage.Invalid_Numeric_Msg);
    }
    this.rateEle.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = newRate;
      }
    });
    this.calculateExchangeTaxAndPrice();
  }
  OnClickExNetWt(index:number){
    this.logService.log('BillingComponent', 'OnClickExNetWt()', 'index-', index);
    if (this.IsCheckout || UserType.Employee == this.USER_TYPE) return false;
    this.exchangeItems.map((data, i) => {
      data.ProductNet_weightEdit= (i === index);
      data.IsStoneRateEdit = data.ExStone_WeightEdit = data.ProductGross_weightEdit=  data.IsQtyEdit=data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  onChangeExNetWt(index:number,netwt){
  this.logService.log('BillingComponent', 'onChangeExQuantity()', 'index-', index);
    let Netwt: number = +netwt;
    this.exchangeItems.map((item, i) => {
      if (i === index) {
        item.ProductNet_weightEdit = false;
        item.Net_weight = Netwt;
      }
    });
    this.calculateExchangeTaxAndPrice();
  }
  OnClickExStoneWeight(index:number){
    this.logService.log('BillingComponent', 'OnClickExStoneWeight()', 'index-', index);
    if (this.IsCheckout || UserType.Employee == this.USER_TYPE) return false;
    this.exchangeItems.map((data, i) => {
      data.ExStone_WeightEdit= (i === index);
      data.IsStoneRateEdit = data.ProductNet_weightEdit = data.ProductGross_weightEdit=  data.IsQtyEdit=data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  onChangeExStoneWeight(index:number,stonewt){
  this.logService.log('BillingComponent', 'onChangeExStoneWeight()', 'index-', index);
    let Stnwt: number = +stonewt;
    this.exchangeItems.map((item, i) => {
      if (i === index) {
        item.ExStone_WeightEdit = false;
        item.Stone_Weight = Stnwt;
      }
    });
    this.calculateExchangeTaxAndPrice();
  }
  OnClickExStoneRate(index:number){
    this.logService.info('BillingComponent', 'OnClickExStoneRate()', 'on click Rate');
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.IsStoneRateEdit = (i === index);
      data.IsRateEdit = data.Unit_SqftEdit =  data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =  data.ProductNet_weightEdit=  data.ExStone_WeightEdit =  data.ProductGross_weightEdit= data.IsQtyEdit =data.IsReasonEdit= false;

    });
  }
  onChangeExStoneRate(index:number,stoneRate){
  this.logService.log('BillingComponent', 'onChangeExStoneRate()', 'index-', index);
    let stnRate: number = +stoneRate;
    this.exchangeItems.map((item, i) => {
      if (i === index) {
        item.IsStoneRateEdit = false;
        item.StoneRate = stnRate;
      }
    });
    this.calculateExchangeTaxAndPrice();
  }
  OnClickExGrossWt(index:number){
    this.logService.log('BillingComponent', 'OnClickExNetWt()', 'index-', index);
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.ProductGross_weightEdit= (i === index);
      data.ExStone_WeightEdit = data.ProductNet_weightEdit= data.IsQtyEdit=data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  onChangeExGrossWt(index:number,netwt){
  this.logService.log('BillingComponent', 'onChangeExQuantity()', 'index-', index);
    let Netwt: number = +netwt;
    this.exchangeItems.map((item, i) => {
      if (i === index) {
        item.ProductGross_weightEdit = false;
        item.Gross_weight = Netwt;
      }
    });
    this.calculateExchangeTaxAndPrice();
  }
  OnClickExLength(index:number){
    this.logService.log('BillingComponent', 'OnClickExLength()', 'index-', index);
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.Length_ftEdit =  data.Length_inchEdit =(i === index);
      data.Unit_SqftEdit=  data.Width_inchEdit =  data.Width_ftEdit= data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  OnClickExWidth(index:number){
    this.logService.log('BillingComponent', 'OnClickExWidth()', 'index-', index);
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.Width_inchEdit = data.Width_ftEdit = (i === index);
      data.Unit_SqftEdit= data.Length_ftEdit= data.Length_inchEdit = data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  OnClickExUnitSqft(index:number){
    this.logService.log('BillingComponent', 'OnClickExUnitSqft()', 'index-', index);
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.Unit_SqftEdit= (i === index);
      data.Length_ftEdit =  data.Length_inchEdit = data.Width_inchEdit =  data.Width_ftEdit=  data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  onChangeExLengthInch(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeLengthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.exchangeItems.map((item, i) =>{
      if (i === index) {
        item.Length_inch = qty;
        item.Length_inch = FunctionUtils.roundDecimal(item.Length_inch, 3); 
        item.Length_ftEdit =  item.Length_inchEdit =  false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateExchangeTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeExLength_ft(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeLength_ft()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.exchangeItems.map((item, i) =>{
      if (i === index) {
        item.Length_ft = qty;
        item.Length_ft = FunctionUtils.roundDecimal(item.Length_ft, 3); 
        item.Length_ftEdit =  item.Length_inchEdit = false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateExchangeTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeExWidthFt(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeWidthFt()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.exchangeItems.map((item, i) =>{
      if (i === index) {
        item.Width_ft = qty;
        item.Width_ft = FunctionUtils.roundDecimal(item.Width_ft, 3); 
        item.Width_inchEdit = item.Width_ftEdit = false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateExchangeTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeExWidthInch(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeWidthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.exchangeItems.map((item, i) =>{
      if (i === index) {
        item.Width_inch = qty;
        item.Width_inch = FunctionUtils.roundDecimal(item.Width_inch, 3); 
        item.Width_inchEdit = item.Width_ftEdit = false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateExchangeTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeExQTYForLW(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeWidthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.exchangeItems.map((item, i) =>{
      if (i === index) {
        item.Unit_Sqft = qty;
        item.Length_ft = 0;
        item.Length_inch = 0;
        item.Width_ft = 0;
        item.Width_inch = 0;
        item.Unit_SqftEdit = false;
      }      
    });
    this.calculateExchangeTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  OnClickExQty(index:number){
    this.logService.log('BillingComponent', 'OnClickExQty()', 'index-', index);
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.IsQtyEdit= (i === index);
      data.Unit_SqftEdit= data.Width_ftEdit=  data.Length_ftEdit= data.IsRateEdit =data.IsReasonEdit= false;
    });
  }
  onChangeExQuantity(index:number,qty){
    this.logService.log('BillingComponent', 'onChangeExQuantity()', 'index-', index);
    let totalQty: number;
    this.exchangeItems.map((item, i) => {
      if (i === index) {
        item.IsQtyEdit = false;
        let value=+qty;
        let productQty: number;
           let remainingQty: number;
        let remainingTotalQty: number;
        totalQty = item.TotalQuantity;
          if (value <= 0) {
          value=1;
          alert(Messsage.Invalid_Integer)
          }
          productQty=value;
        if(item.IsTransactionSearch){
          remainingTotalQty = totalQty - value;
          if (remainingTotalQty >= 0) {
            productQty = value;
          } else {
               remainingQty = (remainingQty >= 0)? remainingQty: 0;
            productQty = totalQty;
          
            alert(Messsage.MAXIMUM_PRODUCT + productQty +'qty');
          }
        }else{
          productQty=value;
        }
        this.exchangeQtyRef.forEach((data1, k) => {
          if (k === index) {
            data1.nativeElement.value = productQty;
          }
        });
        item.Quantity = productQty;
      }
    });
    this.calculateExchangeTaxAndPrice();
  }
  onClickExReason(index:number){
    this.logService.log('BillingComponent', 'onClickExReason()', 'index-', index);
    if (this.IsCheckout) return false;
    this.exchangeItems.map((data, i) => {
      data.IsReasonEdit= (i === index);
      data.Unit_SqftEdit= data.Width_ftEdit=  data.Length_ftEdit= data.IsRateEdit =data.IsQtyEdit= false;

    });
  }
  onChangeReason(data,index){
    if(this.IsCheckout) return false;
      this.exchangeItems[index].Reason=data;
      this.exchangeItems[index].IsReasonEdit=false; 
    
  }
  deleteExchangeItem(index:number) {
    this.logService.log('BillingComponent', 'deleteExchangeItem()', 'index-', index);
    if (this.IsCheckout) return false;
    if (index != null) {
      this.exchangeItems.splice(index, 1);
      this.calculateExchangeTaxAndPrice();
    }
    this.logService.log('BillingComponent', 'deleteExchangeItem()', 'exchange items-', this.BillingItems);
  }
  calculateExchangeTaxAndPrice() {
    this.logService.info('BillingComponent', 'calculateExchangeTaxAndPrice()', 'calculate exchange tax and price');
    const subTotals = [0];
    const sgst = [0];
    const cgst = [0];
    const igst = [0];
    const gst = [0];
    const cess = [0];
    const nonGstTax = [0];
    const discount = [0];
    const reverseTax = [0];
    if (this.exchangeItems.length > 0) {
    this.exchangeItems.map((item, i) => {
        let cgstPer = item.CGSTPercentage;
        let sgstPer = item.SGSTPercentage;
        let igstPer = item.IGSTPercentage;
        let gstPer = item.GSTPercentage;
        let cessPer = item.Cess;
        let nonGstPer = item.NonGst_Tax;
        let cost=0;
        if (!this.IsTaxable) {
          cgstPer = 0;
          sgstPer = 0;
          igstPer = 0;
          gstPer = 0;
          cessPer = 0;
          nonGstPer = 0;
        }
        if (item.Quantity) {
          if(this.IsIndTypeJewellery){
            const Making_charges = 0;
            item.Additionalcharge = 0;
            const amountFromStone = item.StoneRate*item.Stone_Weight;
            item.Net_weight = FunctionUtils.roundDecimal(item.Net_weight, 3); 
            item.InclusiveAmount = (item.Stone_Weight)? ((item.Rate * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.Rate * item.Net_weight)+Making_charges+item.Additionalcharge);
            item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
            cost = (this.IsInclusive)?
            ((item.Stone_Weight)? ((item.Rate * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.Rate * item.Net_weight)+Making_charges+item.Additionalcharge)):
            ((item.Stone_Weight)? ((item.Base_Rate * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.Base_Rate * item.Net_weight)+Making_charges+item.Additionalcharge))
            cost = FunctionUtils.roundDecimal(cost, 2);
            item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
            
          }else if(this.IsLenthWidthColShow){
            item.Quantity = FunctionUtils.roundDecimal(item.Quantity, 3);
            item.Unit_Sqft = FunctionUtils.roundDecimal(item.Unit_Sqft, 3);
            item.Total_Sqft = item.Quantity * (item.Unit_Sqft ? item.Unit_Sqft: 1);
            item.Total_Sqft = FunctionUtils.roundDecimal(item.Total_Sqft, 3);
            item.InclusiveAmount = item.Rate * item.Total_Sqft;
            item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
            // item.Amount = (this.IsInclusive)?(item.Rate * item.Total_Sqft):(item.Base_Rate * item.Total_Sqft)
            // item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
            cost = (this.IsInclusive)?(item.Rate * item.Total_Sqft):(item.Base_Rate * item.Total_Sqft)
            cost = FunctionUtils.roundDecimal(cost, 2);
            item.Amount=item.InclusiveAmount;
            // item.AmountWithDiscount = item.Amount - item.Discount_Amount;
          }
          else{

          item.InclusiveAmount = item.Rate * item.Quantity;
          item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
        
        cost = (this.IsInclusive)?(item.Rate * item.Quantity):(item.Base_Rate * item.Quantity)
        cost = FunctionUtils.roundDecimal(cost, 2);
        item.Amount=item.InclusiveAmount;
          }
          //   item.AmountWithDiscount = FunctionUtils.roundDecimal(item.AmountWithDiscount,2);
        } else {
          item.Amount = 0;
          cost=0;
          item.InclusiveAmount = 0;
          item.Discount_Amount = 0;
        }
        const taxDetails = this.functionUtil.calculateTaxandSubtotal(cost, cgstPer, sgstPer, igstPer, gstPer, cessPer, nonGstPer, item.Discount_Amount, this.IsInclusive, item.GstTypeId);
        item.Subtotal = taxDetails.subTotal;
        item.GST_Amount = taxDetails.gstValue;
        item.CGST_Amount = taxDetails.cgstValue;
        item.SGST_Amount = taxDetails.sgstValue;
        item.IGST_Amount = taxDetails.igstValue;
        item.Tax_Amount = taxDetails.nonGstTaxValue;
        item.Cess_Amount = taxDetails.cessValue;
        item.Base_Amount = taxDetails.basePrice;
        item.reverse_Amount=taxDetails.reverseGstValue;
        reverseTax.push(taxDetails.reverseGstValue);
        const totalTax = taxDetails.gstValue + taxDetails.cessValue + taxDetails.nonGstTaxValue;
        item.InclusiveAmount = taxDetails.subTotal - item.Discount_Amount + totalTax;
        item.InclusiveAmount = FunctionUtils.roundDecimal(item.InclusiveAmount, 2);
        item.Amount=item.InclusiveAmount;
        //  item.Discount = ;
        //  item.Discount_Amount = (item.Amount * item.Discount)/100;
        sgst.push(taxDetails.sgstValue);
        cgst.push(taxDetails.cgstValue);
        igst.push(taxDetails.igstValue);
        gst.push(taxDetails.gstValue);
        cess.push(taxDetails.cessValue);
        nonGstTax.push(taxDetails.nonGstTaxValue);
        subTotals.push(taxDetails.subTotal);
        discount.push(item.Discount_Amount);
      });
      const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst, gst, cess, nonGstTax, subTotals, discount, reverseTax);
      this.totalExCGST = totalTaxAndPriceDetails.cgstValue;
      this.totalExSGST= totalTaxAndPriceDetails.sgstValue;
      this.totalExIGST = totalTaxAndPriceDetails.igstValue;
      this.totalExCess = totalTaxAndPriceDetails.cessValue;
      this.totalExReverseTax = totalTaxAndPriceDetails.reverseTaxValue;
      this.totalExTax = totalTaxAndPriceDetails.nonGstTaxAmount;
      this.totalExSubtotal = totalTaxAndPriceDetails.subTotals;
      this.totalExGST = totalTaxAndPriceDetails.gstValue;
      this.totalExDiscount = totalTaxAndPriceDetails.discounts;
      this.totalExCost = totalTaxAndPriceDetails.grandTotalWithoutRoundOff;
    } else {
      this.totalExCGST = 0;
      this.totalExSGST= 0;
      this.totalExIGST = 0;
      this.totalExCess = 0;
      this.totalExReverseTax = 0;
      this.totalExTax = 0;
      this.totalExSubtotal = 0;
      this.totalExGST = 0;
      this.totalExDiscount = 0;
      this.totalExCost = 0;
    }
    this.calculateTotal();

  }

  onSaveExchangeItem(){
    this.BillingDetails.ExchageproductDetails=[...this.exchangeItems];
  }

  searchSlNo() {
    const value = this.serialNoInput;
    if (!value) {
      this.IsSearchProduct = false;
      this.filtered = this.serialNumberList[this.SelectedBillingItemIndex].SerialNoDetailsBilling;
    } else {
      this.IsSearchProduct = true;
      this.filtered = [];

      this.filtered = this.serialNumberList[this.SelectedBillingItemIndex].SerialNoDetailsBilling.filter((item) => {

        return ((new RegExp(value, 'i').test(String(item.serialNo))));
      });

    }


  }

  updateSerialNo(){
    const slno =this.serialNoInput;
    this.flagIsEditSlNo=false;
    this.BillingItems[this.SelectedBillingItemIndex].serialNo[this.slNoindex].ProdutSerialNo= slno;  
    this.serialNoInput = '';
  }
  updateCustomField(){
    const fName =this.fieldName;
    const fValue =this.fieldValue;
    this.flagIsEditCustom=false;
    this.BillingItems[this.SelectedBillingItemIndex].CustomFields[this.customFieldindex].CustomFieldName= fName;  
    this.BillingItems[this.SelectedBillingItemIndex].CustomFields[this.customFieldindex].CustomFieldValue= fValue;  
    this.setDefaultCustomField();
  }
  onAddSerialNo(){
    this.BillingItemsSlNo = this.BillingItems;
    const slno =this.serialNoInput;
    const index =  this.SelectedBillingItemIndex;
    if (!(StringUtility.isEmpty(slno))) {
    this.serialNo.ProdutSerialNo=slno;
    this.serialNumber.push(this.serialNo);
  //   this.BillingItems.map((data, j) => {
  //   if (j ===index) {
  //    data.serialNo.push(this.serialNo);
  //       }
  //     }
     
      
  //  ) 
    this.BillingItemsSlNo.map((data, j) => {
    if (j ===index) {
     data.serialNo.push(this.serialNo);
        }
      }
     
      
   ) 
   
  
    this.quantitySerialNoBtn=this.quantitySerialNoBtn-1;
    this.serialNoInput = '';
    }else {
      alert(Messsage.Empty_SerialNumber_Details_Warn_Msg);
    }
    this.serialNo = new SerialNo();
  }
  onAddCustomFieldValue(){
    const fName =this.fieldName.toUpperCase().trim();
    const fValue =this.fieldValue;
    const index = this.SelectedBillingItemIndex;
    if (!(StringUtility.isEmpty(fName)) && !(StringUtility.isEmpty(fValue))) {
      this.customFieldNameObj.CustomFieldName=fName;
      this.customFieldNameObj.CustomFieldValue=fValue;
      this.FieldNameObj.CustomFieldName = fName;
      const flag=  this.customFieldName.find( ({ CustomFieldName }) => CustomFieldName.toUpperCase().trim() === fName);
      if(!flag){
    this.customFieldName.push(this.FieldNameObj);
    }
    this.BillingItems.map((data, j) => {
    if (j ===index) {
     data.CustomFields.push(this.customFieldNameObj);
        }
      }      
   ) 
    this.fieldName = '';
    this.fieldValue = '';
    }else {
      alert(Messsage.Empty_CustomField_Details_Warn_Msg);
    }
    this.customFieldNameObj =  new CustomFields();
  }
  editSerialNo(itemIndex){
    this.flagIsEditSlNo=true;
    this.slNoindex=itemIndex;
    const slno =this.serialNoInput;
    this.serialNoInput = this.BillingItems[this.SelectedBillingItemIndex].serialNo[itemIndex].ProdutSerialNo;

  }
  editCustomField(itemIndex){
    this.flagIsEditCustom=true;
    this.customFieldindex=itemIndex;
    const cName = this.fieldName;
    const cValue  = this.fieldValue;
    this.fieldName = this.BillingItems[this.SelectedBillingItemIndex].CustomFields[itemIndex].CustomFieldName;
    this.fieldValue = this.BillingItems[this.SelectedBillingItemIndex].CustomFields[itemIndex].CustomFieldValue;
  }
  removeSerialNo(itemIndex){

    this.BillingItems[this.SelectedBillingItemIndex].serialNo.splice(itemIndex, 1);
    this.quantitySerialNoBtn=this.quantitySerialNoBtn+1;
  }
  removeCustomField(itemIndex){

    this.BillingItems[this.SelectedBillingItemIndex].CustomFields.splice(itemIndex, 1);
   
  }
  onSave() {
    this.setDefaultCustomField();
       this.CloseSlNoModal();
  }
  closeModal() {
    this.closeBtn.nativeElement.click();
    this.setDefaultSlNoValue();
    this.setDefaultCustomField();
  }
  setDefaultSlNoValue(){
    this.serialNoInput = '';
  }
  setDefaultCustomField(){
    this.fieldName='';
    this.fieldValue='';
  }
  skipSlNoModal(){
    this.BillingItems[this.SelectedBillingItemIndex].serialNo = [];
    this.BillingItems[this.SelectedBillingItemIndex].CustomFields = [];
    this.CloseSlNoModal();
  }
  
  addItemToCart(data) { 
    this.searchTerm = '';
    this.isprodcutSearch = false;
    this.logService.log('BillingComponent', '  addItemToCart()', 'selected data', data)
    if (this.IsCheckout) return false;
    const item: InventorySearchProductDetails = {...data};
    // item.lstSubCategoryData= [...this.getJewellerySubCatagory];
    // console.log('hberuifbejbnfihhfufh YTKKJ,----------',item.lstSubCategoryData)
    // item.ProductSubCategory = 1083;
    // item.lstClassData = [...this.getJewelleryPurity];
    // console.log('hberuifbejbnfihhfufh YTKKJ,----------',item.lstClassData)
    // item.ProductClassId = 46;
    let remaingQty = 0;
    let qty = 1;
    let totalQty = item.TotalQuantity;
    let isProductExist = false;
    item.totalTax = this.functionUtil.calculateTotalTaxPercentage(item.GstTypeId, item.GSTPercentage, item.Cess, item.NonGst_Tax);
    if(!this.IsAddProductSeparate){
    if (this.BillingItems.length) {
      this.BillingItems.map(data1 => {
        if (data1.ProductID === item.ProductId && data1.Rate === item.Sale_Price && data1.BatchKey == item.BatchKey) {
          const value1 = data1.Quantity;
          const noOfUnitPerPacket = data1.NoOfUnitPerPacket;
          qty = 1 + value1;
          // qty =  (( data1.BatchKey || this.IsRestrictMode) && qty > data1.TotalReceiveqty)?qty-1:qty;
          if(((this.IsRestrictMode) && qty > data1.TotalReceiveqty)){
            qty = qty-1;
            alert(Messsage.PRODUCT_EXHAUSTED + "( Max Qty "+ data1.TotalReceiveqty+ ')' );
          }
          //   qty = (qty < totalQty) ? qty:totalQty;
          isProductExist = true;
         // if (qty <= totalQty) {
            data1.Quantity = qty;
            const packedQty = Math.floor(qty / noOfUnitPerPacket);
            const looseQty = qty % noOfUnitPerPacket;
            data1.PackedQty = packedQty;
            data1.LooseQty = looseQty;
         // }
        }
      });
    }}
   // remaingQty = totalQty - qty;
  //  if (remaingQty >= 0) {
      if (!isProductExist) {
        this.lastSelectedItem = Object.assign(new BillingItemDetails(item));
        this.serialNumberList.push(item);      
        this.lastSelectedItem.lstSubCategoryData=[...this.getJewellerySubCatagory];
        this.lastSelectedItem.MakingChargesType=[...this.MakingChargesType];
        this.lastSelectedItem.MakingChargesId= MakingChargesType.PerGm;
        // this.lastSelectedItem.lstClassData = [...this.getJewelleryPurity];
        this.logService.log('BillingComponent', '   addItemToCart()', 'last selected items', this.lastSelectedItem)
        
        this.BillingItems.push(this.lastSelectedItem);
        this.IsItemSelected = true;
      }
      this.calculateDiscountOnEach();
      this.calculateTotalTaxAndPrice();
      this.logService.log('BillingComponent', '  addItemToCart()', 'billing data', this.BillingItems)
  //  } else {
  //    alert(Messsage.PRODUCT_EXHAUSTED);
   // }

  }

  calculateTotalTaxAndPrice() {
    this.logService.info('BillingComponent', 'calculateTotalTaxAndPrice()', 'calculate total tax and price');
    const subTotals = [0];
    const sgst = [0];
    const cgst = [0];
    const igst = [0];
    const gst = [0];
    const cess = [0];
    const nonGstTax = [0];
    const discount = [0];
    const reverseTax = [0];
    if (this.BillingItems.length > 0) {
      this.BillingItems.forEach((item, i) => {
        let cgstPer = item.CGSTPercentage;
        let sgstPer = item.SGSTPercentage;
        let igstPer = item.IGSTPercentage;
        let gstPer = item.GSTPercentage;
        let cessPer = item.Cess;
        let nonGstPer = item.NonGst_Tax;
        if (!this.IsTaxable) {
          cgstPer = 0;
          sgstPer = 0;
          igstPer = 0;
          gstPer = 0;
          cessPer = 0;
          nonGstPer = 0;
        }
        if (item.Quantity) {
          if(this.IsIndTypeJewellery){
            const Making_charges = (item.IsMakingChargesFlat) ? item.Making_charges :(item.Making_charges * item.Net_weight);
            const amountFromStone = item.StoneRate*item.Stone_Weight
            item.Net_weight = FunctionUtils.roundDecimal(item.Net_weight, 3); 
            item.InclusiveAmount = (item.IsStoneEdit)? ((item.Rate * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.Rate * item.Net_weight)+Making_charges+item.Additionalcharge);
            item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
            item.Amount = ((item.IsStoneEdit)? ((item.Base_Rate * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.Base_Rate * item.Net_weight)+Making_charges+item.Additionalcharge));
            item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);

          }else if(this.IsLenthWidthColShow){
            item.Quantity = FunctionUtils.roundDecimal(item.Quantity, 3);
            item.Unit_Sqft = FunctionUtils.roundDecimal(item.Unit_Sqft, 3);
            item.Total_Sqft = item.Quantity * (item.Unit_Sqft ? item.Unit_Sqft: 1);
            item.Total_Sqft = FunctionUtils.roundDecimal(item.Total_Sqft, 3);
            item.InclusiveAmount = item.Rate * item.Total_Sqft;
            item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
            item.Amount = (item.Base_Rate * item.Total_Sqft)
            item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);

          }else{
            
            item.Quantity = FunctionUtils.roundDecimal(item.Quantity, 3);
            item.InclusiveAmount = item.Rate * item.Quantity;
            item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
            // item.Amount = (this.IsInclusive)?(item.Rate * item.Quantity):(item.Base_Rate * item.Quantity)
            item.Amount = item.Base_Rate * item.Quantity;
            item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
            }   item.Discount_Amount = 0;
              let currentAmount = item.Amount;

                if (item.DiscountBreakdown?.length) {
                    item.DiscountBreakdown.forEach(discount => {
                        discount.amount = FunctionUtils.roundDecimal(
                            (currentAmount * discount.percent) / 100,
                            2
                        );
                        item.Discount_Amount += discount.amount;
                        currentAmount -= discount.amount;
                    });
            item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount, 2);
            }
           else if (item.Discount_per > 0) {
              item.Discount_Amount = FunctionUtils.roundDecimal(
                  (item.Amount * item.Discount_per) / 100,
                  2
              );
          } else {
              item.Discount_Amount = FunctionUtils.roundDecimal(
                  item.Discount_PerQty * item.Quantity,
                  2
              );
          }
            item.AmountWithDiscount = item.Amount - item.Discount_Amount     
        } else {
          item.Amount = 0;
          item.AmountWithDiscount = 0;
          item.InclusiveAmount = 0;
          item.Discount_Amount = 0;
        }
        const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.Amount, cgstPer, sgstPer, igstPer, gstPer, cessPer, nonGstPer, item.Discount_Amount, this.IsInclusive, item.GstTypeId);
        item.Subtotal = taxDetails.subTotal;
        item.GST_Amount = taxDetails.gstValue;
        item.CGST_Amount = taxDetails.cgstValue;
        item.SGST_Amount = taxDetails.sgstValue;
        item.IGST_Amount = taxDetails.igstValue;
        item.Tax_Amount = taxDetails.nonGstTaxValue;
        item.Cess_Amount = taxDetails.cessValue;
        item.BasePrice = taxDetails.basePrice;
        item.Base_Amount=taxDetails.basePrice;
        item.reverse_Amount=taxDetails.reverseGstValue;
        reverseTax.push(taxDetails.reverseGstValue);
        const totalTax = taxDetails.gstValue + taxDetails.cessValue + taxDetails.nonGstTaxValue;
        item.InclusiveAmount = taxDetails.subTotal - item.Discount_Amount + totalTax;
        item.InclusiveAmount = FunctionUtils.roundDecimal(item.InclusiveAmount, 2);
        //  item.Discount = ;
        //  item.Discount_Amount = (item.Amount * item.Discount)/100;
        sgst.push(taxDetails.sgstValue);
        cgst.push(taxDetails.cgstValue);
        igst.push(taxDetails.igstValue);
        gst.push(taxDetails.gstValue);
        cess.push(taxDetails.cessValue);
        nonGstTax.push(taxDetails.nonGstTaxValue);
        subTotals.push(taxDetails.subTotal);
        discount.push(item.Discount_Amount);
      });
      const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst, gst, cess, nonGstTax, subTotals, discount, reverseTax);
      this.TotalItemCGST = totalTaxAndPriceDetails.cgstValue;
      this.TotalItemSGST = totalTaxAndPriceDetails.sgstValue;
      this.TotalItemIGST = totalTaxAndPriceDetails.igstValue;
      this.Cess = totalTaxAndPriceDetails.cessValue;
      this.ReverseTax = totalTaxAndPriceDetails.reverseTaxValue;
      this.NonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
      this.TotalItemsubTotal = totalTaxAndPriceDetails.subTotals;
      this.TotalItemGst = totalTaxAndPriceDetails.gstValue;
      this.Discount = totalTaxAndPriceDetails.discounts;
      this.TotalItemCost = totalTaxAndPriceDetails.grandTotalWithoutRoundOff;

      this.discountOnEachInAmount =  this.Discount ;    
      // this.discountOnEachInAmount = this.dicountOnEachIsChecked ? this.Discount : 0 ;    
      this.TotalWithoutDiscount= this.TotalItemCost;
      // this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,this.TotalWithoutDiscount).totalDiscountInAmount;
      // this.TotalDiscount = this.Discount + this.totalDiscountInAmount;
      // this.Discount += this.totalDiscountInAmount;
      // this.TotalWithoutRoundOff = this.totalDiscountChecked ? this.TotalWithoutDiscount - this.totalDiscountInAmount :  this.TotalWithoutDiscount;

    } else {
      this.TotalItemCGST = 0;
      this.TotalItemSGST = 0;
      this.TotalItemIGST = 0;
      this.TotalItemsubTotal = 0;
      this.TotalItemGst = 0;
      this.TotalItemCost = 0;
      this.ReverseTax = 0;
      this.Discount = 0;
      this.Cess = 0;
      this.NonGstTax = 0;
      this.RoundOff = 0;
      this.flagRoundOff = true;
      this.TotalWithoutRoundOff=0;
      this.TotalWithoutDiscount = 0;
      this.discountOnEachInAmount = 0;
      this.totalDiscountChecked = false;
      this.dicountOnEachIsChecked = false;
      this.totalDiscountInAmount = 0;
      this.totalDiscountInPercent = 0;
      this.tdsIsChecked = false;
      this.tdsInAmount = 0;
      this.tdsInPercent = 0;
      this.isPerTdsCheck = false;
      this.tcsIsChecked = false;
      this.tcsInAmount = 0;
      this.tcsInPercent = 0;
      this.isPerTcsCheck = false;
    }
    this.calculateTotal();

  }
    // TDS
    onChangeTDSper(){
      const subtotalAfterDis = this.subTotal - this.Discount;
      if(this.tdsInPercent >= 0 && this.tdsInPercent <= 100){
        this.isPerTdsCheck = true;
        this.tdsInPercent = FunctionUtils.roundDecimal(this.tdsInPercent,2);  
        this.tdsInAmount = this.functionUtil.calculateTotalDiscountAmount(this.tdsInPercent,subtotalAfterDis).totalDiscountInAmount;
        }
        else{
          this.isPerTdsCheck = false;
          this.tdsInAmount=0;
        this.tdsInPercent =0;
          alert(Messsage.TotalDiscount_percent_GreaterthanTotal);      
        }
        this.calculateTotalTaxAndPrice(); 
    }
    onChangeTDSamount(){
      const subtotalAfterDis = this.subTotal - this.Discount;
      this.tdsInPercent = this.functionUtil.calculateTotalDiscountPercent(this.tdsInAmount,subtotalAfterDis).totalDiscountInPercent;
      if(this.tdsInPercent >= 0 && this.tdsInPercent <= 100){
        this.isPerTdsCheck = (this.dataService.IsSaleEdit)?true: false;
        this.tdsInAmount = FunctionUtils.roundDecimal(this.tdsInAmount,2);  
        this.tdsInPercent = this.functionUtil.calculateTotalDiscountPercent(this.tdsInAmount,subtotalAfterDis).totalDiscountInPercent;
        
       }else{
        this.tdsInPercent=0;
        this.tdsInAmount =0;
        alert(Messsage.Total_TDS_Amount_GreaterthanSubTotal);
    
       }
       this.calculateTotalTaxAndPrice();  
    }
    // TCS
    onChangeTCSper(){
      if(this.tcsInPercent >= 0 && this.tcsInPercent <= 100){
        this.isPerTcsCheck = true;
        this.tcsInPercent = FunctionUtils.roundDecimal(this.tcsInPercent,2);  
        this.tcsInAmount = this.functionUtil.calculateTotalDiscountAmount(this.tcsInPercent,this.TotalWithoutDiscount).totalDiscountInAmount;
        }
        else{
          this.isPerTcsCheck = false;
          this.tcsInAmount=0;
        this.tcsInPercent =0;
          alert(Messsage.TotalDiscount_percent_GreaterthanTotal);      
        }
        this.calculateTotalTaxAndPrice(); 
    }
    onChangeTCSamount(){
      this.tcsInPercent = this.functionUtil.calculateTotalDiscountPercent(this.tcsInAmount,this.TotalWithoutDiscount).totalDiscountInPercent;
      if(this.tcsInPercent >= 0 && this.tcsInPercent <= 100){
        this.isPerTcsCheck = (this.dataService.IsSaleEdit)?true: false;
        this.tcsInAmount = FunctionUtils.roundDecimal(this.tcsInAmount,2);  
        this.tcsInPercent = this.functionUtil.calculateTotalDiscountPercent(this.tcsInAmount,this.TotalWithoutDiscount).totalDiscountInPercent;
        
       }else{
        this.tcsInPercent=0;
        this.tcsInAmount =0;
        alert(Messsage.Total_TDS_Amount_GreaterthanSubTotal);
    
       }
       this.calculateTotalTaxAndPrice();  
    }
    onClickApplyTds(){
 
      this.tdsInAmount = 0;
      this.tdsInPercent = 0;
      this.calculateTotalTaxAndPrice();
  }
    onClickApplyTcs(){
   
      this.tcsInAmount = 0;
      this.tcsInPercent = 0;
      this.calculateTotalTaxAndPrice();
  }
  onChangeTotalDiscountPercent(){
    this.isPerChange = (this.dataService.IsSaleEdit)? false: true;
    this.totalDiscountInAmount = this.totalDiscountInAmount ? this.totalDiscountInAmount : 0;
    if(this.totalDiscountInAmount >= 0 && this.totalDiscountInAmount < this.TotalWithoutDiscount){
    this.totalDiscountInPercent = this.functionUtil.calculateTotalDiscountPercent(this.totalDiscountInAmount,this.TotalWithoutDiscount).totalDiscountInPercent;
    this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountPercent(this.totalDiscountInAmount,this.TotalWithoutDiscount).totalDiscountInAmount;
   }else{
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    alert(Messsage.TotalDiscount_Amount_GreaterthanTotal);

   }
  //  this.calculateTotalTaxAndPrice();  
  this.calculateTotal();
  }

  onChangeTotalDiscountAmount(){
    this.isPerChange = false;
    this.totalDiscountInPercent = this.totalDiscountInPercent ? this.totalDiscountInPercent : 0;
    if(this.totalDiscountInPercent >= 0 && this.totalDiscountInPercent <= 100){
      this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,this.TotalWithoutRoundOff).totalDiscountInAmount;
  //  this.totalDiscountInPercent = this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,this.TotalWithoutDiscount).totalDiscountInPercent;
    }
    else{
      this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
      alert(Messsage.TotalDiscount_percent_GreaterthanTotal);      
    }
    // this.calculateTotalTaxAndPrice();  
    this.calculateTotal();
  }
  onChangeDiscountOnEachAmount(){
    if (this.discountOnEachInPercent < 0 || this.discountOnEachInPercent > 100) {
    alert(Messsage. Discount_on_each);
    this.discountOnEachInPercent = 0;
    return;
  }

      if (this.itemDiscounts.length === 0) {
    this.discountOnEachInPercent = this.discountOnEachInPercent ? this.discountOnEachInPercent : 0;
    if(this.discountOnEachInPercent >= 0 && this.discountOnEachInPercent <= 100){
    this.discountOnEachInAmount = this.functionUtil.calculateTotalDiscountAmount(this.discountOnEachInPercent,this.subTotal).totalDiscountInAmount;
   this.discountOnEachInPercent = this.functionUtil.calculateTotalDiscountAmount(this.discountOnEachInPercent,this.subTotal).totalDiscountInPercent;
    }
    else{
      this.discountOnEachInPercent=0;
    this.discountOnEachInAmount =0;
      alert(Messsage.TotalDiscount_percent_GreaterthanTotal);      
    }
    this.calculateDiscountOnEach(); 
    this.switchToMultiDiscount();
            } else {
              this.calculateMultiDiscountOnEach();
            }
  }
  onChangeDiscountOnEachPercent(){
   if(this.itemDiscounts.length === 0) {
    if(this.discountOnEachInAmount < this.GrandTotal){
    const result = this.functionUtil.calculateTotalDiscountPercent(this.discountOnEachInAmount,this.subTotal);
    this.discountOnEachInPercent = result.totalDiscountInPercent;
this.totalDiscountInAmount = result.totalDiscountInAmount;
   }else{
    this.discountOnEachInPercent=0;
    this.discountOnEachInAmount =0;
    alert(Messsage.TotalDiscount_Amount_GreaterthanTotal);

   }
   this.calculateDiscountOnEach();  
    } else {
      this.calculateMultiDiscountOnEach();
    }
  }
  calculateDiscountOnEach(){
    if(this.dicountOnEachIsChecked){
      if (this.BillingItems.length > 0) {
        this.BillingItems.forEach((item, i) => {
          if (item.Quantity > 0) {
          let baseAmount = item.Base_Rate * item.Quantity;
          let cumulativeDiscount = 0;
          item.DiscountBreakdown = [];
          this.itemDiscounts.forEach(dis => {
            const discountAmt = ((baseAmount * dis.Discount) / 100);
            item.DiscountBreakdown.push({ percent: dis.Discount, amount: discountAmt });
            cumulativeDiscount += discountAmt;
            baseAmount -= discountAmt; // Each subsequent discount applies on reduced base
          });
          item.Discount_Amount = cumulativeDiscount;
          item.Discount_per = 0; // Or leave as per your logic
        }
         }); 
         this.calculateTotalTaxAndPrice();  
          this.calculateTotal(); 
        }
    }else{
      this.discountOnEachInPercent=0;
      this.discountOnEachInAmount =0;
    }
  }
  onSaveAndNewItemDetails(){
   this.flagFromDrafts = true;
   this.PostBillingDetails();  
  }
  onClickTotalDiscount(){
 
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    this.calculateTotalTaxAndPrice();
}
onClickDiscountOnEachCheckbox(){
        if (!this.dicountOnEachIsChecked) {
  if (this.itemDiscounts.length > 0) {
    this.BillingItems.forEach((item, i) => {
      if(item.Quantity > 0){
        item.Discount_Amount = 0;
         item.Discount_per = 0;
          item.Discount_PerQty =0;
                item.itemDiscounts = [];           
                item.DiscountBreakdown = [];       // Clear what's shown in UI
              }
            });
            this.itemDiscounts = [];
          this.discountOnEachInPercent=0;
          this.discountOnEachInAmount =0;
            this.showAddDiscountInput = false;
          this.calculateTotalTaxAndPrice();   
            this.calculateTotal();
          }
        } else {
          if (this.BillingItems.length > 0) {
            this.BillingItems.forEach((item) => {
              item.itemDiscounts = [];
              item.DiscountBreakdown = [];     
            });
          }
          this.itemDiscounts = [];
          this.discountOnEachInPercent = 0;
          this.discountOnEachInAmount = 0;
          this.showAddDiscountInput = false;
        }
      }
  onChangePackedQuantity(index, inputValue) {
    this.logService.info('BillingComponent', 'onChangePackedQuantity()', 'on change packer quantity');
    let value = +inputValue
    this.BillingItems[index].FreeProdQty = this.BillingItems[index].FreeProdQty || 0;
    value = FunctionUtils.roundDecimal(value, 3);
    const checkqty = (( value * this.BillingItems[index].NoOfUnitPerPacket) + this.BillingItems[index].LooseQty) + this.BillingItems[index].FreeProdQty
    // const checkqty = (( this.BillingItems[index].LooseQty/ this.BillingItems[index].NoOfUnitPerPacket) + value) + this.BillingItems[index].FreeProdQty
    const mesg = "( Max Qty  "+this.BillingItems[index].Total_Packed_Quantity +" )"
    if((  this.IsRestrictMode) && this.BillingItems[index].TotalReceiveqty < checkqty){
      alert(Messsage.PRODUCT_EXHAUSTED + mesg );
      this.BillingItems[index].IsLooseQtyEdit = false; 
      this.BillingItems[index].IsPackedQtyEdit = false;
    }else{
    // if (FunctionUtils.IsInteger(value) && value > -1) {
    if (value >= 0) {
      this.BillingItems[index].PackedQty = value;
      this.BillingItems[index].IsPackedQtyEdit = false;
      this.BillingItems[index].IsLooseQtyEdit = false;

    } else {
      value = 0;
      alert(Messsage.Invalid_Integer);
      this.BillingItems[index].PackedQty = value;

    }

    this.packedQty.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = value;
      }
    });
    this.onChangeItemQuantity(index);
  }
  }
  onChangeLooseQuantity(index, inputValue) {
    this.logService.info('BillingComponent', 'onChangeLooseQuantity()', 'on change packer quantity');
    let looseQty = +inputValue;
    this.BillingItems[index].FreeProdQty = this.BillingItems[index].FreeProdQty || 0;
    const checkqty = ((( this.BillingItems[index].PackedQty* this.BillingItems[index].NoOfUnitPerPacket) + looseQty)+this.BillingItems[index].FreeProdQty)
    const mesg = "( Max Qty  "+this.BillingItems[index].TotalReceiveqty +" )"
    if((  this.IsRestrictMode) && this.BillingItems[index].TotalReceiveqty < checkqty){
      alert(Messsage.PRODUCT_EXHAUSTED + mesg );
      this.BillingItems[index].IsLooseQtyEdit = false; 
      this.BillingItems[index].IsPackedQtyEdit = false;
    }
    else{
    // if (FunctionUtils.IsInteger(looseQty) && looseQty > -1) {
    if (looseQty >= 0) {
      this.BillingItems[index].NoOfUnitPerPacket = FunctionUtils.roundDecimal(this.BillingItems[index].NoOfUnitPerPacket, 3);
      const noOfUnitPerPkt = this.BillingItems[index].NoOfUnitPerPacket;
      if (looseQty >= noOfUnitPerPkt) {
        //   alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPkt)
        const val1 = Math.floor(looseQty / noOfUnitPerPkt);
        this.BillingItems[index].PackedQty += val1;
        looseQty = (looseQty % noOfUnitPerPkt);
        looseQty = FunctionUtils.roundDecimal(looseQty, 3);
        this.BillingItems[index].LooseQty = looseQty;
      } else
        this.BillingItems[index].LooseQty = looseQty;
      this.BillingItems[index].IsLooseQtyEdit = false; 
      this.BillingItems[index].IsPackedQtyEdit = false;
    } else {
      looseQty = 0;
      alert(Messsage.Invalid_Integer);
      this.BillingItems[index].LooseQty = 0;

    }
    this.looseQty.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = looseQty;
      }
    });
    this.onChangeItemQuantity(index);

  }
  }
  onCancelShipAdd() {
    this.logService.info('BillingComponent', 'onCancelShipAdd()', 'on cancel shipping address');
    this.IsShipAdd = false;
    this.shipAddress = new Address();
    if (this.RetailorDetails) {
      this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId);
    } else if (this.CustomerDetails)
      this.IsInterState = false;
  }
  onCancelEwayNo() {
    
    this.ewayDetails = new EwayDetails();
   
  }
  CloseEwayModal(){
    this.CloseEwayModalBtn.nativeElement.click();
  }
  closeShipAddModal() {
    this.logService.info('BillingComponent', 'closeShipAddModal()', 'close shipping address model pop up');
    this.shipAddForm.reset();
    this.shipAddress = new Address()
  }
  onChangeRate(index, amount) {
    this.logService.log('BillingComponent', 'onChangeRate()', 'index-', index, 'amount-', amount);
    let newRate = 0;
    const rate = +amount;
    if ( FunctionUtils.IsPositiveNum(rate)) {//rate &&
      this.BillingItems.map((item, i) => {
        if (i === index) {
          newRate = rate;

          if (this.IsTaxable) {
            if (this.IsInclusive) {
              item.Rate = newRate;
              item.Base_Rate = ((newRate * 100) / (100 + item.totalTax));
            } else {
              item.Base_Rate = newRate;
              item.Rate = (item.Base_Rate + ((item.Base_Rate * item.totalTax) / 100))
            }

          } else {
            item.Rate = item.Base_Rate = newRate;
          }
          item.PackedSalePrice = item.Rate * item.NoOfUnitPerPacket;
          item.PackedBaseSalePrice = item.Base_Rate * item.NoOfUnitPerPacket;
          item.Rate = FunctionUtils.roundDecimal(item.Rate, 2);
          item.Base_Rate = FunctionUtils.roundDecimal(item.Base_Rate, 2);
          item.PackedSalePrice = FunctionUtils.roundDecimal(item.PackedSalePrice, 2);
          item.PackedBaseSalePrice = FunctionUtils.roundDecimal(item.PackedBaseSalePrice, 2);
          item.IsRateEdit = false;
        }
      });
          // ✅ RE-RUN DISCOUNT CALCULATION
          if (this.dicountOnEachIsChecked) {
            if (this.itemDiscounts.length === 0) {
              this.calculateDiscountOnEach();          // Single discount recalc
            } else {
              this.calculateMultiDiscountOnEach();     // Multi discount recalc
            }
          }
    } else {
      if (this.IsInclusive) {
        newRate = this.BillingItems[index].Rate;
      } else
        newRate = this.BillingItems[index].Base_Rate;
      alert(Messsage.Invalid_Numeric_Msg);
    }
    this.rateEle.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = newRate;
      }
    });
    this.calculateTotalTaxAndPrice();
  }
  onChangeTax(index, value, gstTypeId) {
    this.logService.log('BillingComponent', 'onChangeTax()', 'index-', index, 'value-', value, 'gstTypeId-', gstTypeId);
    let newTax = 0;
    const taxPer = +value;
    if (FunctionUtils.IsPositiveNum(value) && taxPer > -1) {
      this.BillingItems.map((item, i) => {
        if (i === index) {
          newTax = taxPer;
          switch (item.GstTypeId) {
            case TaxTypes.NonGST: {
              item.NonGst_Tax = newTax;
              break;
            }
            default: {
              item.GSTPercentage = newTax;
              item.IGSTPercentage = newTax;
              item.CGSTPercentage = item.SGSTPercentage = FunctionUtils.roundDecimal((newTax / 2), 2);
              break;
            }
          }
          item.totalTax = this.functionUtil.calculateTotalTaxPercentage(item.GstTypeId, item.GSTPercentage, item.Cess, item.NonGst_Tax);
          item.IsTaxEdit = false;
          if (this.IsInclusive) {
            item.Base_Rate = ((item.Rate * 100) / (100 + item.totalTax));
            item.PackedBaseSalePrice = item.Base_Rate * item.NoOfUnitPerPacket;
            item.PackedBaseSalePrice = FunctionUtils.roundDecimal(item.PackedBaseSalePrice, 2);
          } else {
            item.Rate = (item.Base_Rate + ((item.Base_Rate * item.totalTax) / 100));
            item.PackedSalePrice = item.Rate * item.NoOfUnitPerPacket;
            item.PackedSalePrice = FunctionUtils.roundDecimal(item.PackedSalePrice, 2);
          }
        }
      });

    } else {
      newTax = (gstTypeId == TaxTypes.NonGST) ? this.BillingItems[index].NonGst_Tax : this.BillingItems[index].GSTPercentage;;
      alert(Messsage.Invalid_Numeric_Msg);

    }
    this.taxEle.forEach((data1, k) => {
      if (k === index)
        data1.nativeElement.value = newTax;

    });
    this.calculateTotalTaxAndPrice();

  }

  onChangeItemQuantity(index) {
    this.logService.log('BillingComponent', 'onChangeItemQuantity()', 'index-', index);
    let totalQty: number;
    this.BillingItems.map((item, i) => {
      if (i === index) {
        item.IsQtyEdit = false;
        const packedQty = item.PackedQty;
        const looseQty = item.LooseQty;
        const noOfUnitPerPacket = item.NoOfUnitPerPacket;
        let value = ((packedQty * noOfUnitPerPacket) + looseQty);
        let productQty: number;
        //   let remainingQty: number;
        let remainingTotalQty: number;
        totalQty = item.TotalQuantity;
          if (value <= 0) {
          value=1;
          alert(Messsage.Invalid_Integer)
          }

        remainingTotalQty = totalQty - value;
       // if (remainingTotalQty >= 0) {
          productQty = value;
      //  } else {
          //   remainingQty = (remainingQty >= 0)? remainingQty: 0;
       //   productQty = totalQty;
        
       //   alert(Messsage.MAXIMUM_PRODUCT + item.PackedQty + 'packed qty and ' + item.LooseQty + ' loose qty');
       // }
        // item.PackedQty =(productQty / noOfUnitPerPacket);
        // item.LooseQty = productQty % noOfUnitPerPacket;
        item.PackedQty = FunctionUtils.roundDecimal(item.PackedQty, 3);
        item.LooseQty = FunctionUtils.roundDecimal(item.LooseQty, 3);
        this.packedQty.forEach((data1, k) => {
          if (k === index) {
            data1.nativeElement.value = item.PackedQty;
          }
        });
        this.looseQty.forEach((data1, k) => {
          if (k === index) {
            data1.nativeElement.value = item.LooseQty;
          }
        });
        //   }
        item.Quantity = productQty;
      }
    });
    this.calculateTotalTaxAndPrice();
  }
  notAcceptSpace(event){
    return this.functionUtil.notAcceptSpace(event);
   }

  onLongPressBillingItem(index) {
    this.logService.log('BillingComponent', 'onLongPressBillingItem()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems[index].IsClick = !this.BillingItems[index].IsClick;
  }
  deleteBillingItem(index) {
    this.logService.log('BillingComponent', 'deleteBillingItem()', 'index-', index);
    if (this.IsCheckout) return false;
    if (index != null) {
      this.BillingItems.splice(index, 1);
      this.serialNumberList.splice(index,1);
      this.calculateTotalTaxAndPrice();
    }
    this.logService.log('BillingComponent', 'deleteBillingItem()', 'billing items-', this.BillingItems);
  }
  onAgreeCreditWarning() {
    this.logService.info('BillingComponent', 'onAgreeCreditWarning()', 'on agree credit limit warning');
    this.PostBillingDetails();
  }
  onDisagreeCreditWarning() {
    this.logService.info('BillingComponent', 'onDisagreeCreditWarning()', 'on disagree credit limit warning');
    this.onCancelCheckout()
  }
  onCheckoutBillingItemDetails() {
    if(this.isLoading) return false;
    this.isLoading = true;
    this.logService.info('BillingComponent', 'onCheckoutBillingItemDetails()', 'on checkout billing item details');
    if (this.BillingItems.length && (this.RetailorDetails || this.CustomerDetails)) {
      if (this.RetailorDetails) {
        this.retailerTotalCredit = this.RetailorDetails.CreditLimit + this.RetailorDetails.Additional_CreditLimit;
        const TotalBillingAmount = this.Total + this.RetailorDetails.Balance_Used;
        this.exceedTotalAmount = TotalBillingAmount - this.retailerTotalCredit;
        this.minAmountToPay = TotalBillingAmount - this.RetailorDetails.CreditLimit;
        this.minAmountToPay = FunctionUtils.roundDecimal(this.minAmountToPay, 2);
        if (TotalBillingAmount <= this.RetailorDetails.CreditLimit) {
          this.PostBillingDetails();
        } else {
          this.creditWarningModalBtn.nativeElement.click();
          return false;
        }
      } else {
        //  this.BillingDetails.CustomerAddress = new Address();
        this.PostBillingDetails();
      }
    } else {
      if (!(this.RetailorDetails || this.CustomerDetails)) {
        alert(Messsage.Empty_Retailer_Detail);
      } else if (!this.BillingItems.length)
        alert(Messsage.Empty_Billing_Item);
      this.isLoading = false;
      return false;
    }
  }
getTotalAmountForDiscountPercent(percent: number, discountIndex?: number): number {
  let total = 0;
  const targetIndex = discountIndex !== undefined ? discountIndex : 
                     this.itemDiscounts.findIndex(d => d.Discount === percent);
  
  if (targetIndex === -1 || targetIndex >= this.itemDiscounts.length) return 0;

  for (let item of this.BillingItems) {
    if (item.DiscountBreakdown && item.DiscountBreakdown.length > targetIndex) {
      // Get the discount amount for this specific discount level (index)
      const discountAtLevel = item.DiscountBreakdown[targetIndex];
      if (discountAtLevel) {
        total += discountAtLevel.amount;
      }
    }
  }
  return FunctionUtils.roundDecimal(total, 2);
  }
  PostBillingDetails() {
    this.isLoading=true;
    this.logService.info('BillingComponent', 'PostBillingDetails()', 'post billing details to server');
    this.BillingProductDetails = this.BillingItems
      .filter(item => item.Quantity>0)
      .map(item => {
        const productDetails = new BillingProductDetails(item);
        // Handle both itemDiscounts and DiscountBreakdown sources
        const discountsToUse = item.itemDiscounts?.length ? item.itemDiscounts : 
                             (item.DiscountBreakdown?.length ? item.DiscountBreakdown : []);
        // Transform discounts to API format
        productDetails.MultiDiscountOnSale = discountsToUse.map(d => ({
          ProductId: productDetails.ProductID,
          Amount: d.amount || +(item.Base_Amount * (d.percent || 0) / 100).toFixed(2),
          Discount: d.percent || 0,
        }));
        // Calculate total discount for the product
        const totalItemDiscount = productDetails.MultiDiscountOnSale.reduce((sum, d) => sum + d.Amount, 0);
        productDetails.Discount_Amount = totalItemDiscount;
        productDetails.Discount_Per = productDetails.MultiDiscountOnSale.length > 0 ? 0 : item.Discount_per;
        // Handle pricing and taxes (from original method)
          productDetails.Amount = item.InclusiveAmount;
        if (this.IsInterState) {
          // productDetails.CGSTPercentage = productDetails.SGSTPercentage = 0;
          productDetails.CGST_Amount = productDetails.SGST_Amount = 0;
        } else {
          // productDetails.IGSTPercentage = 0;
          productDetails.IGST_Amount = 0;
        }
        return productDetails;
      });
    this.BillingDetails.ServiceTypeDetails = [];
    if(this.SelectedServices && this.SelectedServices.length){
      this.SelectedServices.forEach(data => {

      const servicesDetails: BillingServicesTypeDetails = Object.assign(new BillingServicesTypeDetails(data));
      if (this.IsInterState) {
        servicesDetails.CGSTAmount = servicesDetails.SGSTAmount = 0;
      } else {
        servicesDetails.IGSTAmount = 0;
      }
      servicesDetails.Cost = data.InclusiveCost;
      this.BillingDetails.ServiceTypeDetails.push(servicesDetails);

    });
    }else{
      if(this.dataService.IsSaleEdit){
      const sevisesdata : BillingServicesTypeDetails  = new BillingServicesTypeDetails({Id :0}) 
      this.BillingDetails.ServiceTypeDetails .push(sevisesdata);
      }
    }
    this.BillingDetails.placeofsupplyId = this.placeOfSupplyId;
    this.BillingDetails.Sub_Total = this.subTotal;
    this.BillingDetails.TotalAmount = this.Total;
    if (this.IsInterState) {
      this.BillingDetails.Total_CGST = 0;
      this.BillingDetails.Total_SGST = 0;
      this.BillingDetails.Total_IGST = this.IGST;
    } else {
      this.BillingDetails.Total_CGST = this.CGST;
      this.BillingDetails.Total_SGST = this.SGST;
      this.BillingDetails.Total_IGST = 0;
    }
    this.BillingDetails.Total_GST = this.totalTaxPrice;
    this.BillingDetails.Total_NonGST_Tax = this.NonGstTax;
    this.BillingDetails.Total_Cess = this.Cess;
    this.BillingDetails.productDetails = this.BillingProductDetails;
    this.BillingDetails.IsInclusive = this.IsInclusive;
    this.BillingDetails.TotalExchangeAmount=this.totalExCost;
    this.BillingDetails.RoundUp= this.RoundOff;
    const itemLevelDiscountTotal = this.BillingProductDetails.reduce(
    (sum, item) => sum + (item.MultiDiscountOnSale?.reduce((dSum, d) => dSum + (d.Amount || 0), 0) || 0), 0 );
    const billLevelDiscountTotal = this.totalDiscountInAmount || 0;
    this.BillingDetails.DiscountOnTotal = itemLevelDiscountTotal + billLevelDiscountTotal;
    this.BillingDetails.discountOnEachInPercent= this.discountOnEachInPercent;
    this.BillingDetails.dicountOnEachIsChecked= this.dicountOnEachIsChecked;
    this.BillingDetails.TDS = this.tdsInAmount;
    this.BillingDetails.TCS = this.tcsInAmount;
    this.BillingDetails.ReverseTax = this.ReverseTax;
    this.BillingDetails.flagRoundOff = this.flagRoundOff;
    // if (this.CustomerType === BillingUserType.Retailer){
    //   this.PreviousBalance=this.RetailorDetails.Balance_Used;
    //   this.BillingDetails.ShipAddress = (this.IsShipAdd) ? (this.BillingDetails.ShipAddress) : (this.RetailorDetails.Address);
    // }
    // else {
    //   this.PreviousBalance=0;
    //   this.BillingDetails.ShipAddress = (this.IsShipAdd) ? (this.BillingDetails.ShipAddress) : (this.orgDetails.Address);
    // }
    this.BillingDetails.ShipAddress = (this.IsShipAdd) ? (this.BillingDetails.ShipAddress) : null;
    this.PreviousBalance = (this.CustomerType === BillingUserType.Retailer) ? (this.RetailorDetails.Balance_Used) : 0;
    if(this.exchangeItems && this.exchangeItems.length){
      this.exchangeItems.forEach(data=>{
        if(this.IsInterState){
          data.CGST_Amount=data.SGST_Amount=0
        }else
        data.IGST_Amount=0;
      });
      this.BillingDetails.ExchageproductDetails=[...this.exchangeItems];
    }

    this.logService.log('BillingComponent', ' onCheckout()', 'billingDetails-', this.BillingDetails);
    if(!this.flagFromDrafts){
    this.AllServices.AddBillingDetails(this.BillingDetails).subscribe(data => {
      this.logService.log('BillingComponent', ' onCheckout()', 'onSuccess', data);
      if(this.selectedDraftIndex !== null){    
      let saleDataArray =  localStorage.getItem(Key_Name.SaleInvoiceArray) ? JSON.parse(localStorage.getItem(Key_Name.SaleInvoiceArray)) : [];
      console.log("data cjheck  23423 344 3",saleDataArray);
      saleDataArray.splice(this.selectedDraftIndex, 1) ;
     console.log("data cjheck  23423 344 4",saleDataArray);
      const jsonArray = JSON.stringify(saleDataArray);
      localStorage.setItem(Key_Name.SaleInvoiceArray, jsonArray);         
    }
      this.alertUtility.successAlert(Key_Name.SUBMIT)
      this.BillTransactionDetails = new BillTransactionDetail(data);
      (this.dataService.IsSaleEdit)? this.alertUtility.successAlert(Key_Name.UPDATE):this.alertUtility.successAlert(Key_Name.SUBMIT);
      this.IsOpenAddEmiModal = true;
      this.emiPaymentDetails = new EmiPaymentDetails();
     // this.PreviousBalance = this.BillTransactionDetails.Retailer_TotalCredit;
      this.GrandTotal = (this.dataService.IsSaleEdit)? this.Total : this.Total + this.PreviousBalance;
      this.GrandTotalRecive = this.GrandTotal - this.TotalRecivedAmount;
      this.emiPaymentDetails.transactionDate = this.BillTransactionDetails.TransactionDate;
      this.emiPaymentDetails.RetailerUserId = this.BillingDetails.RetailerUserId;
      this.emiPaymentDetails.transactionId = this.BillTransactionDetails.TransactionId;
      this.emiPaymentDetails.previousBalance= this.GrandTotal;
      this.emiPaymentDetails.GrandTotal = this.GrandTotal;
      this.emiPaymentDetails.UserId=(this.CustomerType === BillingUserType.Retailer)?this.BillingDetails.RetailerUserId:this.BillingDetails.CustmerId+'';
      this.IsCheckout = true;
      this.BillingItems.forEach(item => {
        item.IsClick = false;
        item.IsPackedQtyEdit = false;
        item.IsLooseQtyEdit = false;
        item.IsTaxEdit = false;
        item.IsRateEdit = false;
        item.IsMrpEdit = item.IsSizeEdit = item.IsFreeQtyClick = false;
      });
      this.SelectedServices.forEach(item => {
        item.IsCostEdit = false;
        item.IsNoteEdit = false;
      });
      this.exchangeItems.forEach(item =>{
        item.IsQtyEdit=item.IsRateEdit=item.IsReasonEdit=false;
      })

      this.isLoading = false;
      return true;
    },
      error => {
        this.logService.error('BillingComponent', ' onCheckout()', 'onError', error);

        if ((error.status) || error.status === 0) {
          //   if(error.status === Status_Code.Gateway_Timeout_Error || error.status === 0){
          //     this.idbService.addData('BillingStore', this.BillingDetails).then(() => {
          //      this.idbService.backgroundSync('BillingStore');
          //    });
          // }
          this.alertUtility.errorAlert(error.status);

        }
        this.isLoading = false;
        return false;

      });
  }else{
  this.flagFromDrafts = false;
  let saleDataArray =  localStorage.getItem(Key_Name.SaleInvoiceArray) ? JSON.parse(localStorage.getItem('SalesInvoiceArr')) : [];
  this.BillingDetails.dicountOnEachIsChecked = this.dicountOnEachIsChecked;
  this.BillingDetails.discountOnEachInPercent = this.discountOnEachInPercent;
  this.BillingDetails.totalDiscountChecked = this.totalDiscountChecked;
  this.BillingDetails.totalDiscountInPercent = this.totalDiscountInPercent;
  this.BillingDetails.totalDiscountInAmount = this.totalDiscountInAmount;
  this.BillingDetails.tdsIsChecked = this.tdsIsChecked;
  this.BillingDetails.tdsInPercent = this.tdsInPercent;
  this.BillingDetails.tdsInAmount = this.tdsInAmount;
  this.BillingDetails.tcsIsChecked = this.tcsIsChecked;
  this.BillingDetails.tcsInPercent = this.tcsInPercent;
  this.BillingDetails.tcsInAmount = this.tcsInAmount;
  this.BillingDetails.discountOnEachInAmount = this.discountOnEachInAmount;
  this.BillingDetails.itemNumber = this.BillingDetails.productDetails.length;
  this.BillingDetails.IsNonGst = this.IsNonGst;
  this.BillingDetails.IsInterState = this.IsInterState;
  this.BillingDetails.IsTaxable = this.IsTaxable;
  this.BillingDetails.draftDate = new Date();
  this.BillingDetails.BillingUserType = this.CustomerType;
  this.BillingDetails.flagCheckbox = this.flagCheckbox;
  this.BillingDetails.TotalWithoutRoundOff = this.TotalWithoutRoundOff;
  // this.BillingDetails.Total_IGST = this.IGST;
  // this.BillingDetails.Total_CGST = this.CGST;
  // this.BillingDetails.Total_SGST = this.SGST; 
  // console.log("data cjheck  23423 344 3 234 1",this.BillingDetails.draftNo);
  if(saleDataArray.length){
    if(this.dataService.salesDraftIndex !== null && this.dataService.salesDraftIndex !== undefined ){
      this.BillingDetails.draftNo = saleDataArray[this.dataService.salesDraftIndex].draftNo;
      saleDataArray.splice(this.dataService.salesDraftIndex, 1, this.BillingDetails);  
    }else{
      this.BillingDetails.draftNo = this.calcDraftID(saleDataArray);
      saleDataArray.push(this.BillingDetails);  
    }
  }else{
    this.BillingDetails.draftNo = this.calcDraftID(saleDataArray);
    saleDataArray.push(this.BillingDetails);    
  }
  console.log("data cjheck  23423 344 4",saleDataArray);
  saleDataArray.sort(this.functionUtil.sortDraftByDate);
  const jsonSalesDrftArray = JSON.stringify(saleDataArray);
  localStorage.setItem('SalesInvoiceArr', jsonSalesDrftArray);
  this.dataService.salesDraftIndex = null;
  this.selectedDraftIndex = null;
  this.onCancelCheckout();
  this.alertUtility.successAlert(Key_Name.SAVE)

  }
}
  calcDraftID(data){
    if(data.length > 0){
      let largestNum: number = 0;
      data.forEach((item, index) => {
       let itemDraftNum  : number = parseInt(item.draftNo);
        if ( itemDraftNum > largestNum) {
          largestNum = itemDraftNum;
        }
      })
      // parseInt(data[0].draftNo);
      largestNum++;
      return ''+largestNum;
    }else{
      const orgId:number=localStorage.getItem(Key_Name.ORG_ID)?FunctionUtils.decryptData(localStorage.getItem(Key_Name.ORG_ID)):0;
      let startingValue = orgId * 10000;
      const clickCount = 1;
      const autoIncrement = String(startingValue + clickCount).padStart(6, '0');
      return autoIncrement;
    }
    
  }
  onCancelCheckout() {
    this.logService.info('BillingComponent', 'onCancelCheckout()', 'on cancel checkout');
    this.SelectedServices = [];
    this.exchangeItems = [];
    this.BillingItems = [];
    this.RetailorDetails = null;
    this.CustomerDetails = null;
    this.SearchRetailersDetails = [];
    this.calculateTotalTaxAndPrice();
    this.calculateExchangeTaxAndPrice();
    this.calculateSericeCharge();
    this.BillingDetails = new Billing();
    this.isLoading = false;
    this.IsTaxable = true;
    this.BillingDetails.IsTaxable=this.IsTaxable;
    this.searchTerm = '';
    this.retailerTotalCredit = 0;
    this.exceedTotalAmount = 0;
    this.IsShipAdd = false;
    this.shipAddress = new Address();
  }
  setDataBilling() {
  // this.getOrgDetails();
    let saleDataArray : Billing[] = localStorage.getItem('SalesInvoiceArr') ? JSON.parse(localStorage.getItem('SalesInvoiceArr')) : [];
    let saleDataArray1 : BillingEditModel = null;
    saleDataArray1 = new BillingEditModel(saleDataArray[this.dataService.salesDraftIndex]);
    saleDataArray1.TotalWithoutRoundOff = saleDataArray[this.dataService.salesDraftIndex].TotalWithoutRoundOff;
    if(saleDataArray1.CustmerId || saleDataArray1.RetailerUserId){
      this.setUserType = true;
      this.CustomerType = saleDataArray1.BillingUserType;
      this.onChangeCustomerType();
      if(this.CustomerType == BillingUserType.Retailer){
        let resultRetailerUserId = saleDataArray1.RetailerUserId.trim();
        this.searchRetailer(resultRetailerUserId);

      }else{
        this.customerSearchTerm =  ''+ saleDataArray1.CustmerId;
        this.searchCustomer();
      }
    }
    (saleDataArray1.IsTaxable)?( (saleDataArray1.IsGstType)? this.InvoiceType = InvoiceType.GST : this.InvoiceType = InvoiceType.NON_GST  ):this.InvoiceType = InvoiceType.NON_TAXABLE;  
    this.IsInclusive = saleDataArray1.IsInclusive;
    this.BillingDetails.OrderNo = saleDataArray1.OrderNo;
    this.BillingDetails.OrderDate = saleDataArray1.OrderDate;
    this.subTotal = saleDataArray1.Sub_Total;
    this.tdsInAmount = saleDataArray1.TDS;
    this.CGST = saleDataArray1.Total_CGST;
    this.SGST = saleDataArray1.Total_SGST;
    this.IGST = saleDataArray1.Total_IGST;
    this.NonGstTax = saleDataArray1.Total_NonGST_Tax;
    this.totalTaxPrice = saleDataArray1.Total_GST;
    this.Cess = saleDataArray1.Total_Cess;
    this.Discount = saleDataArray1.DiscountOnTotal;
    this.discountOnEachInPercent = saleDataArray1.discountOnEachInPercent;
    this.dicountOnEachIsChecked = saleDataArray1.dicountOnEachIsChecked;
    this.totalDiscountChecked = saleDataArray1.totalDiscountChecked;
    this.totalDiscountInPercent = saleDataArray1.totalDiscountInPercent;
    this.totalDiscountInAmount = saleDataArray1.totalDiscountInAmount;
    this.tdsIsChecked = saleDataArray1.tdsIsChecked;
    this.tdsInPercent = saleDataArray1.tdsInPercent;
    this.tdsInAmount = saleDataArray1.tdsInAmount;
    this.tcsIsChecked = saleDataArray1.tcsIsChecked;
    this.tcsInPercent = saleDataArray1.tcsInPercent;
    this.tcsInAmount = saleDataArray1.tcsInAmount;
    this.discountOnEachInAmount = saleDataArray1.discountOnEachInAmount;   
    this.flagCheckbox = saleDataArray1.flagCheckbox; 
    this.TotalWithoutRoundOff = saleDataArray1.TotalWithoutRoundOff;
    this.tcsInAmount = saleDataArray1.TCS;
    this.totalExCost = saleDataArray1.TotalExchangeAmount;
    this.flagRoundOff = saleDataArray1.flagRoundOff;
    this.IsInterState = saleDataArray1.IsInterState;
    this.IsNonGst = saleDataArray1.IsNonGst;
    this.IsTaxable = saleDataArray1.IsTaxable;
    this.RoundOff = saleDataArray1.RoundUp;
    this.GrandTotal = saleDataArray1.TotalAmount;
    this.Total = saleDataArray1.TotalAmount;
    this.ReverseTax = saleDataArray1.ReverseTax;
    // setShipAddress
    if(saleDataArray1.ShipAddress){
     this.IsShipAdd = true
    //  if (this.RetailorDetails) {
    //    this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId);
    //  } else if (this.CustomerDetails){
    //    this.IsInterState = true;
    //  }
    this.BillingDetails.ShipAddress = new Address();
     this.shipAddress = {...saleDataArray1.ShipAddress};
     this.BillingDetails.ShipAddress = {...this.shipAddress};
   }
   this.BillingDetails.IsTaxable = saleDataArray1.IsTaxable;
   this.BillingDetails.IsGstType = saleDataArray1.IsGstType;
   this.BillingDetails.Eway ={...saleDataArray1.Eway};
    this.selectedDraftIndex = this.dataService.salesDraftIndex;
    saleDataArray1.productDetails.forEach((item, index) => {
      // this.BillingItems = [];
      this.lastSelectedItem = Object.assign(new BillingItemDetails(item));
      //   let prodDetails:BillingItemDetails;
      //  prodDetails.ProductName = item.ProductName;
      //  prodDetails.Rate = item.Rate;
      this.lastSelectedItem.ProductID = item.ProductID;
      this.lastSelectedItem.Discount_per = item.Discount_per;
      this.lastSelectedItem.PackedQty = item.PackedQtyD;
      this.lastSelectedItem.LooseQty = item.LooseQtyD;
      this.lastSelectedItem.serialNo = saleDataArray[this.dataService.salesDraftIndex].productDetails[index].SerialNo;
      this.lastSelectedItem.CustomFields = saleDataArray[this.dataService.salesDraftIndex].productDetails[index].CustomFields;   
      this.BillingItems.push(this.lastSelectedItem);
      this.calculateTotalTaxAndPrice();
        });
        // Exchange data
      saleDataArray1.ExchageproductDetails.forEach(Exchangedata => {
        const exProdData = new BillingProductDetails(Exchangedata);
        
        const exchangeProdDetails=new ExchangeProduct();
        exchangeProdDetails.Length_ft = exProdData.Length_ft || 0;
          exchangeProdDetails.Length_inch = exProdData.Length_inch  || 0;
          exchangeProdDetails.Width_ft = exProdData.Width_ft || 0;
          exchangeProdDetails.Width_inch = exProdData.Width_inch || 0;
          exchangeProdDetails.Unit_Sqft = exProdData.Unit_Sqft || 0;
          exchangeProdDetails.Total_Sqft = exProdData.Total_Sqft || 0;
          exchangeProdDetails.ProductCategory = exProdData.ProductCategory;
          exchangeProdDetails.ProductSubCategory = exProdData.ProductSubCategory;
          exchangeProdDetails.ProductSubCategoryName = exProdData.ProductSubCategoryName;
          exchangeProdDetails.ProductClassId = exProdData.ProductClassId;
          exchangeProdDetails.ProductClassName = exProdData.ProductClassName;
          exchangeProdDetails.JwelleryRatePerGram = exProdData.JwelleryRatePerGram;
          exchangeProdDetails.Net_weight = exProdData.Net_weight || 0;
          exchangeProdDetails.Making_charges = exProdData.Making_charges || 0;
          exchangeProdDetails.Gross_weight = exProdData.Gross_weight || 0;
          exchangeProdDetails.Additionalcharge = exProdData.Additionalcharge || 0;
          exchangeProdDetails.ProductStoneCategory = exProdData.ProductStoneCategory;
          exchangeProdDetails.ProductStoneSubCategory = exProdData.ProductStoneSubCategory;
          exchangeProdDetails.ProductStoneCategoryName = exProdData.ProductStoneCategoryName;
          exchangeProdDetails.ProductStoneClassName = exProdData.ProductStoneClassName;
          exchangeProdDetails.ProductStoneClassId = exProdData.ProductStoneClassId;
          exchangeProdDetails.Stone_Weight = exProdData.Stone_Weight;
          exchangeProdDetails.StoneRate = exProdData.StoneRate;
          exchangeProdDetails.Quantity=exProdData.Quantity;
          exchangeProdDetails.Base_Rate=exProdData.Base_Rate;
          exchangeProdDetails.CGSTPercentage=exProdData.CGSTPercentage;
          exchangeProdDetails.SGSTPercentage=exProdData.SGSTPercentage;
          exchangeProdDetails.IGSTPercentage=exProdData.IGSTPercentage;
          exchangeProdDetails.GSTPercentage=exProdData.GSTPercentage;
          exchangeProdDetails.Cess=exProdData.Cess;
          exchangeProdDetails.NonGst_Tax=exProdData.NonGst_Tax;
          exchangeProdDetails.Discount_per=exProdData.Discount_Per;
          exchangeProdDetails.Discount_Amount=(exProdData.Base_Rate*exProdData.Discount_Per)/100;
          exchangeProdDetails.GstTypeId=exProdData.GstTypeId;
          exchangeProdDetails.IsTaxable=(this.IsTaxable)?1:0;
          exchangeProdDetails.ProductID=exProdData.ProductID;
          exchangeProdDetails.ProductName=exProdData.ProductName;
          exchangeProdDetails.Rate=exProdData.Rate;
          exchangeProdDetails.Reason=(exProdData.Reason)?exProdData.Reason: '';
          exchangeProdDetails.ReturnTransactionId=+this.searchExTerm;
          exchangeProdDetails.suggest_price=exProdData.suggest_price;
          exchangeProdDetails.TotalQuantity=exProdData.Quantity;
          exchangeProdDetails.IsTransactionSearch=true;
          exchangeProdDetails.MRP = exProdData.MRP;
          exchangeProdDetails.ProductSize = exProdData.ProductSize;
          exchangeProdDetails.ModelNo = exProdData.ModelNo;
          exchangeProdDetails.ProductColour = exProdData.ProductColour;
          exchangeProdDetails.BrandName = exProdData.BrandName;
          exchangeProdDetails.Expdate = exProdData.Expdate;
          exchangeProdDetails.Manufacturedate = exProdData.Manufacturedate;
          exchangeProdDetails.MetricUnitShortName = exProdData.MetricUnitShortName;
          exchangeProdDetails.ReturnTransactionId = exProdData.ReturnTransactionId;
          exchangeProdDetails.totalTax = this.functionUtil.calculateTotalTaxPercentage(exchangeProdDetails.GstTypeId, exchangeProdDetails.GSTPercentage, exchangeProdDetails.Cess, exchangeProdDetails.NonGst_Tax);
          this.exchangeItems.push(exchangeProdDetails);
          this.calculateExchangeTaxAndPrice();
      });
      // service data
        saleDataArray1.ServiceTypeDetails.forEach(servdata => {
          // const ServiceProductDataa = new BillingServicesTypeDetails(servdata);
          let billingServicesDetails = new BillingSelectedServices();
          billingServicesDetails.Id = servdata.Id;
          billingServicesDetails.Cost = servdata.Cost;
          billingServicesDetails.Service_Name = servdata.Service_Name;
          billingServicesDetails.Note = servdata.Note;
          billingServicesDetails.IsSelected = true;
          billingServicesDetails.GSTPercentage = servdata.GSTPercentage;
          billingServicesDetails.exclusivePrice = servdata.Cost - servdata.GSTAmount;
          billingServicesDetails.GSTAmount = servdata.GSTAmount;
          billingServicesDetails.InclusiveCost = billingServicesDetails.Cost + servdata.GSTAmount;
          this.SelectedServices.push(billingServicesDetails);
          this.calculateSericeCharge();
        });
 
  }
  onCancelTransaction() {
    this.logService.info('BillingComponent', 'onCancelTransaction()', 'on cancel transaction');
    this.isLoading = true;
    if (confirm('Do you want to cancel Transaction?')) {
      this.AllServices.CancelTransaction(this.BillTransactionDetails.TransactionId).subscribe(data => {
        this.logService.log('BillingComponent', ' onCancelTransaction()', 'onSuccess', data)
        this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
        alert('Transaction cancel successfully');
        this.isLoading = false;
        this.IsCheckout = false;
        this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
        this.BillTransactionDetails = null;
        this.onCancelCheckout();
        return true;
      },
        error => {
          this.logService.error('BillingComponent', ' onCancelTransaction()', 'onError', error)
          return throwError(error)
        });
    } else {
      this.isLoading = false;
      return false;
    }


  }
  onSubmitEmiDetails(data: any) {
    this.logService.log('BillingComponent', 'onSubmitEmiDetails()', 'data-', data);
    this.IsOpenAddEmiModal = false;
    // this.addEmiModal.nativeElement.style.display = 'none';
    // this.addEmiModal.nativeElement.className = 'modal  model-form model-sm hide';
    const emiDetails: EMI = data;
    const transactionDate = new Date(this.BillTransactionDetails.TransactionDate);
    const emiDueDate = new Date(emiDetails.Due_date);
    if (transactionDate.toDateString() === emiDueDate.toDateString()) {
      this.emiPaymentDetails.EmiDetails = emiDetails;
      setTimeout(() => {
        this.emiPaymentModalBtn.nativeElement.click();
      }, 1 * 1000)

    } else {
      this.paymentDetailsArray = [];
      this.resetPaymentModel();
      this.model.Amount = 0;
      this.totalPayAmount = 0;

      this.model.Method_Id = Payment_Method.Cash;
      this.model.Transaction_Id = +this.BillTransactionDetails.TransactionId;
      this.model.Retailer_UserId = this.emiPaymentDetails.RetailerUserId;
      this.paymentMethod = Payment_Method.Cash;
      this.onCheckoutBill_Payment();


    }

    // this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
    // this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
  }
  openEmiPaymentModal() {
    this.logService.info('BillingComponent', 'openEmiPaymentModal()', 'open Emi Payment modal');
    this.emiPaymentEleRef.openBillPaymentModal();
  }
  openBillPaymentModal() {
    this.logService.info('BillingComponent', 'openBillPaymentModal()', 'open Emi Payment modal');
    //   this.invalideChequeDate = false;
    //  this.invalideChequeImage = false;
    this.buildForm();
    this.resetPaymentModel();
    this.CreditNoteAmount = 0;
    this.CashAmount = 0;
    this.CardAmount = 0;
    this.UPIAmount = 0;
    this.NEFTAmount = 0;
    this.ChequeAmount = 0;
    this.BalanceAmount = 0;
    this.CardIdSelected = 0;
    this.backupFrontChequeDetails = null;
    this.backupBackChequeDetails = null;
    this.paymentDetailsArray = [];
    this.paymentCheckboxList.forEach(checkbox =>{
        checkbox.isChecked = checkbox.PaymentMethod === Payment_Method.Cash
    })
    this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
    this.model.Method_Id = this.paymentMethod;
    this.cashMethod.push(this.createCashFormGroup());
    this.customerPayAmount =(this.dataService.IsSaleEdit)? this.GrandTotalRecive : this.GrandTotal;
    // this.model.Amount = (this.CustomerType == 1) ?((this.minAmountToPay > 0) ? this.minAmountToPay : 0) : this.customerPayAmount;
    this.model.Amount = (this.dataService.IsSaleEdit)? this.GrandTotalRecive : this.Total;
    this.totalPayAmount = this.model.Amount;
    this.ReceivedAmount = this.model.Amount;
    this.CashAmount = this.model.Amount;
    this.BillingPaymentDate = this.datePipe.transform(this.BillTransactionDetails.TransactionDate, 'yyyy-MM-ddTHH:mm');
    this.setPaymentDate(this.BillingPaymentDate);
    // this.NumberOfcheckedBox = 1; 
    // this.model.Amount = (this.minAmountToPay > 0) ? this.minAmountToPay : 0;
    this.paymentDetailsDiv.nativeElement.childNodes.forEach((eleRef, i) => {
      if (i === 0) {
        this.functionUtil.changeHideClass(eleRef);
      } else {
        this.functionUtil.changeShowClass(eleRef);
      }
    });
  }

  OnClickQty(index) {
    this.logService.log('BillingComponent', 'OnClickQty()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.IsPackedQtyEdit = data.IsLooseQtyEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit = data.Length_ftEdit = data.Length_inchEdit =  data.IsRateEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickLength(index) {
    this.logService.log('BillingComponent', 'OnClickLength()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.Length_ftEdit = data.Length_inchEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit = data.IsRateEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickWidth(index) {
    this.logService.log('BillingComponent', 'OnClickWidth()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.Width_ftEdit = data.Width_inchEdit = (i === index);
      data.Unit_SqftEdit =  data.Length_ftEdit = data.Length_inchEdit =  data.IsRateEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickUnitsqft(index) {
    this.logService.log('BillingComponent', 'OnClickUnitsqft()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.Unit_SqftEdit =  (i === index);
      data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit =  data.IsRateEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeLengthInch(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeLengthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Length_inch = qty;
        item.Length_inch = FunctionUtils.roundDecimal(item.Length_inch, 3); 
        item.Length_ftEdit =  item.Length_inchEdit =  false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateTotalTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeLength_ft(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeLength_ft()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Length_ft = qty;
        item.Length_ft = FunctionUtils.roundDecimal(item.Length_ft, 3); 
        item.Length_ftEdit =  item.Length_inchEdit = false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateTotalTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeWidthFt(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeWidthFt()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Width_ft = qty;
        item.Width_ft = FunctionUtils.roundDecimal(item.Width_ft, 3); 
        item.Width_inchEdit = item.Width_ftEdit = false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateTotalTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeWidthInch(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeWidthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Width_inch = qty;
        item.Width_inch = FunctionUtils.roundDecimal(item.Width_inch, 3); 
        item.Width_inchEdit = item.Width_ftEdit = false;
        item.Unit_Sqft = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
      }      
    });
    this.calculateTotalTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeQTYForLW(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeWidthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Unit_Sqft = qty;
        item.Length_ft = 0;
        item.Length_inch = 0;
        item.Width_ft = 0;
        item.Width_inch = 0;
        item.Unit_SqftEdit = false;
      }      
    });
    this.calculateTotalTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  LenthWidthCalculation(){
    this.BillingItems.forEach((item, i) => {
    item.Quantity = (item.Length_ft+(item.Length_inch/12))*(item.Width_ft+(item.Width_inch/12))
    });
    this.calculateTotalTaxAndPrice(); 
  }


  OnClickPackedQty(index) {
    this.logService.log('BillingComponent', 'OnClickPackedQty()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => data.IsPackedQtyEdit = (i === index) ? true : false);
  }
  OnClickLooseQty(index) {
    this.logService.log('BillingComponent', 'OnClickLooseQty()', 'index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => data.IsLooseQtyEdit = (i === index) ? true : false);
  }
  onClickDiscount(item, index) {
    this.logService.log('BillingComponent', 'onClickDiscount()', 'index-', index);
    if (this.IsCheckout) return false;
    this.SelectedBillingItem= {...item};
    this.dtRadioBtnValue = 1;
    this.dtTotalRadioBtnValue = 1;
    this.SelectedBillingItem.Discount_per = 0;
    this.SelectedBillingItem.Discount_Amount = 0;
    this.SelectedBillingItemIndex = index;
    this.discountModalBtn.nativeElement.click();
  }
  calculateDiscountAmount(value: number) {
    this.logService.log('BillingComponent', 'calculateDiscountAmount()', 'value-', value);
    // const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedBillingItem.Amount : this.SelectedBillingItem.PackedBaseSalePrice;
    const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedBillingItem.Base_Amount : this.SelectedBillingItem.PackedBaseSalePrice;
    let perValue = ((ItemCost * value) / 100);
    perValue = FunctionUtils.roundDecimal(perValue, 2);
    return perValue;
  }
  resetDiscountDetails() {
    this.logService.info('BillingComponent', 'resetDiscountDetails()', 'reset discount details');
    this.SelectedBillingItem.Discount_per = 0;
    this.SelectedBillingItem.Discount_Amount = 0;
    this.disPer.nativeElement.value = 0;
    this.disAmount.nativeElement.value = 0;
    this.disPerAmount.nativeElement.value = 0;

  }

  onChangeDiscountType() {
    this.logService.info('BillingComponent', 'onChangeDiscountType()', 'on change discount type');
    this.resetDiscountDetails();
    switch (this.dtRadioBtnValue) {
      case 1: {
        this.disPer.nativeElement.value = this.SelectedBillingItem.Discount_per;
        this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(this.SelectedBillingItem.Discount_per);
        this.disPerAmount.nativeElement.value = this.SelectedBillingItem.Discount_Amount;
        this.disAmount.nativeElement.value = 0;
        break;
      }
      case 2: {
        this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(this.SelectedBillingItem.Discount_per);
        this.disAmount.nativeElement.value = this.SelectedBillingItem.Discount_Amount;
        this.disPer.nativeElement.value = 0;
        this.disPerAmount.nativeElement.value = 0;
        break;
      }
      default: {
        this.resetDiscountDetails();
        break;
      }
    }
  }
  dtDetails(event) {
    this.logService.log('BillingComponent', 'dtDetails()', 'event-', event);
    this.resetDiscountDetails();
    const radioBtnId = event.target.id;
    this.dtContents.nativeElement.childNodes.forEach(value => {
      if (radioBtnId === value.id) {
        this.functionUtil.changeClass(value);
      } else {
        value.classList.add('none');
      }
    });
    switch (this.dtRadioBtnValue) {
      case 1: {
        this.SelectedBillingItem.Discount_per = this.calculateDiscountPercentage(this.SelectedBillingItem.Discount_Amount);
        this.disPer.nativeElement.value = this.SelectedBillingItem.Discount_per;
        this.disPerAmount.nativeElement.value = this.SelectedBillingItem.Discount_Amount;
        this.disAmount.nativeElement.value = 0;
        break;
      }
      case 2: {

        this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(this.SelectedBillingItem.Discount_per);
        this.disAmount.nativeElement.value = this.SelectedBillingItem.Discount_Amount;
        this.disPer.nativeElement.value = 0;
        this.disPerAmount.nativeElement.value = 0;
        break;
      }
      default: {
        this.resetDiscountDetails();
        break;
      }
    }


}
calculateDiscountPercentage(value:number):number{
  let percentage = 0
if(value > 0){
  // const ItemCost= (this.dtTotalRadioBtnValue > 1) ? this.SelectedBillingItem.Amount:(this.IsInclusive)? this.SelectedBillingItem.PackedSalePrice:this.SelectedBillingItem.PackedBaseSalePrice;
  const ItemCost= (this.dtTotalRadioBtnValue > 1) ? this.SelectedBillingItem.Amount:this.SelectedBillingItem.PackedBaseSalePrice;
percentage = (value *100)/ItemCost;
percentage=FunctionUtils.roundDecimal(percentage,2);
}
return percentage
}
onChangeInputValue(value:number,inputId){
 // value= +value
  this.logService.log('BillingComponent', 'onChangeInputValue', 'value-', value)
  this.logService.log('BillingComponent', 'onChangeInputValue', 'inputId-', inputId)
  let inputValue: number;
  switch (inputId) {

    case 'disPer': {
      this.logService.log('BillingComponent', 'onChangeInputValue', 'this.disPer', this.disPer);
      if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (value > 100)) {
          alert('please enter correct value');

          inputValue = 0;
          this.functionUtil.setDefaultInputValue(this.disPer);
        } else {
          inputValue = +value;
         // inputValue = FunctionUtils.roundDecimal(inputValue, 2);


        }
        this.SelectedBillingItem.itemDiscounts = [];
        this.SelectedBillingItem.Discount_per = inputValue;
        this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(inputValue)
      //  Hides outer input by showing inner itemDiscounts
      this.itemDiscounts = [{  Discount: inputValue,  Amount: this.SelectedBillingItem.Discount_Amount,ProductId:0 }];
        break;
      }
      
  case 'disAmount': {
      this.logService.log('BillingComponent', 'onChangeInputValue', 'this.disAmount', this.disAmount);
      let disper =0;
      if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (value > this.SelectedBillingItem.Amount)) {
          alert(Messsage.Invalid_Numeric_Msg);
          disper=0
          inputValue = 0;
         this.functionUtil.setDefaultInputValue(this.disAmount);
      } else {
        disper=-1;
          inputValue = +value;
          inputValue = FunctionUtils.roundDecimal(inputValue, 2);

        }
    this.SelectedBillingItem.itemDiscounts = [];
    this.SelectedBillingItem.Discount_Amount = inputValue;
    this.SelectedBillingItem.Discount_per = disper;
      // Hides outer input by showing inner itemDiscounts
      this.itemDiscounts = [{  Discount: 0, Amount: inputValue,ProductId:0}];
      break;
  }
      default:{
        break;
      }
    }

}
onSaveDiscount(){
  this.logService.info('BillingComponent', 'onSaveDiscount()', 'on save discount value');
  this.BillingItems[this.SelectedBillingItemIndex].SelectedDiscountAmount = this.SelectedBillingItem.Discount_Amount;
  this.BillingItems[this.SelectedBillingItemIndex].Discount_per = this.SelectedBillingItem.Discount_per;
  this.BillingItems[this.SelectedBillingItemIndex].DiscountBreakdown = [];
  const discountPerQty = ((this.dtTotalRadioBtnValue > 1)? 
                  (this.SelectedBillingItem.Discount_Amount/this.BillingItems[this.SelectedBillingItemIndex].Quantity):(this.SelectedBillingItem.Discount_Amount/this.BillingItems[this.SelectedBillingItemIndex].NoOfUnitPerPacket));
  this.BillingItems[this.SelectedBillingItemIndex].Discount_PerQty=FunctionUtils.roundDecimal(discountPerQty,2);
  this.calculateTotalTaxAndPrice();
  this.disAmount.nativeElement.value = 0;
  this.closeDisModalBtn.nativeElement.click();
  this.dtContents.nativeElement.childNodes.forEach(value => {
    if ( value.id === 'dtInPercentage') {
        this.functionUtil.changeClass(value);
      } else {
        value.classList.add('none');
      }
    });
    this.logService.log('BillingComponent', 'onSaveDiscount()', 'Billing Details after discount', this.BillingItems);
  }
  resetDisModal() {
    this.logService.info('BillingComponent', 'resetDisModal() ', 'on reset discount modal');
    this.resetDiscountDetails();
    this.dtContents.nativeElement.childNodes.forEach(value => {
      if (value.id === 'dtInPercentage') {
        this.functionUtil.changeClass(value);
      } else {
        value.classList.add('none');
      }
    });
    // this.SelectedBillingItem = null;
    this.SelectedBillingItemIndex = -1;
  }

  applyPromo() {
    this.isApplyPromo = true;
    this.logService.log('BillingComponent', 'applyPromo()', 'promo params data-', this.BillingDetails.RetailerUserId.trim(), this.promoCode, this.Total);

    this.AllServices.ApplyPromotion(this.BillingDetails.RetailerUserId.trim(), this.promoCode, this.Total).subscribe(
      data => {
        this.isApplyPromo = false;
        this.logService.error('BillingComponent', 'applyPromo()', 'onError-', data);
        return true;
      },
      error => {
        this.isApplyPromo = false;
        this.logService.log('BillingComponent', 'applyPromo()', 'onError-', error);
        return throwError(error);
      }
    )

  }

  getOrgDetails() {
    this.AllServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log('BillingComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
        } else {
          this.logService.warn('BillingComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('BillingComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }
  getCardDetails() {
      this.AllServices.getCardTypeDetails().subscribe(
        data => {
          data.forEach(item=>{
            this.CardTydeData.push({...item});
          })
          this.logService.info('BillingComponent', 'getCardDetails() ', 'on get CardType Data - ' ,this.CardTydeData );
        });
        
    } 


  resetPaymentModel() {
    this.logService.info('BillingComponent', 'resetDisModal() ', 'on reset payment modal');
    this.invalideChequeDate = false;
    this.invalideChequeImage = false;
    this.isSelectCardType = false;
    this.model = new Bill_Payment();
    this.model.Method_Id = this.paymentMethod;
    this.frontChequeDetails = null;
    this.backChequeDetails = null;
    this.frontChequePreviewUrl = null;
    this.backChequePreviewUrl = null;
    this.IsFrontChequeUploadFailed = false;
    this.backChequeUploadFailed = false;
    this.IsFrontChequeUploaded = false;
    this.backChequeUploaded = false;
    this.IsCreditNoteLoading = false;
    this.IsCreditNoteExist = false;
  }
  getCustomFieldName(){
    this.AllServices.getCutomFieldName().subscribe(
      data => {
        this.customFieldName = data;
      });
  }
  onSelectFieldName(){
   this.fieldValue = '';
  }
  selectAdditionCheckBox(){
    this.isCheckedAdditionalDetails = !this.isCheckedAdditionalDetails;
  }
  // onAddCustomFieldValue(){
  //   const fName =this.fieldName;
  //   const fValue =this.fieldValue;
  //   const index = this.SelectedBillingItemIndex;
  //   if (!(StringUtility.isEmpty(fValue))) {
  //     this.customFieldNameObj.CustomFieldName=fName;
  //     this.customFieldNameObj.CustomFieldValue=fValue;
  //     this.BillingItems
  //      console.log("purchase inv 1",this.SelectedBillingItem)
  //   }else {
  //     alert(Messsage.Empty_CustomField_Details_Warn_Msg);
  //   }   
  // }
  resetPaymentForm(event){
    this.buildForm();
    this.resetPaymentModel();
    const radioBtnId = event.target.id;
    this.logService.info('BillingComponent', 'resetPaymentForm() ', 'on change payment option',radioBtnId);

    // this.model.Amount = (this.CustomerType == 1) ?((this.minAmountToPay > 0) ? this.minAmountToPay : 0) : this.customerPayAmount;
    // this.model.Amount = (this.minAmountToPay > 0) ? this.minAmountToPay : 0;
    this.paymentDetailsDiv.nativeElement.childNodes.forEach(eleRef => {
      if (radioBtnId === eleRef.id) {
        this.logService.info('BillingComponent', 'resetPaymentForm() ', 'on change payment option',eleRef.id +'show');
        this.functionUtil.changeHideClass(eleRef);
      } else {
        this.logService.info('BillingComponent', 'resetPaymentForm() ', 'on change payment option',eleRef.id +'hide');
        this.functionUtil.changeShowClass(eleRef);
      }
    });
    this.onChangePaymentMethod();
  }
  onPayAmountChange(){
    this.logService.info('BillingComponent', 'onPayAmountChange() ', 'on change payment Amount');
    // if(this.form.valid)
    let UpdatedAmount = this.totalAmountOnpaymentDetailsArray();
    this.getPaidAmountDetails()
    switch (this.paymentMethod) {
      case Payment_Method.Cash: {
        this.CashAmount = this.model.Amount;
        this.totalPayAmount = UpdatedAmount+this.CashAmount;
        break;
      }
      case Payment_Method.Card: {
        this.CardAmount = this.model.Amount;
        this.totalPayAmount = UpdatedAmount+this.CardAmount;
        break;
      }
      case Payment_Method.UPI: {
        this.UPIAmount = this.model.Amount;
        this.totalPayAmount = UpdatedAmount+this.UPIAmount;
        break;
      }
      case Payment_Method.NEFT: {
        this.NEFTAmount = this.model.Amount;
        this.totalPayAmount = UpdatedAmount+this.NEFTAmount;
        break;
      }
      case Payment_Method.Cheque: {
        this.ChequeAmount = this.model.Amount;
        this.totalPayAmount = UpdatedAmount+this.ChequeAmount;
        break;
      }
      case Payment_Method.CreditNote: {
        this.CreditNoteAmount = this.model.creditNoteAmount;
        this.totalPayAmount = UpdatedAmount+this.CreditNoteAmount;
        break;
      }
      default: {
        break;
      }
    }
    this.BalanceAmount= this.ReceivedAmount - this.totalPayAmount;

  }
  dataAfterClickAnotherBox(){
    this.buildForm();
    this.resetPaymentModel();
    // this.onChangePaymentMethod();
    this.resetPaymentForm(event);
    this.totalPayAmount = 0;
    let UpdatedAmount = this.totalAmountOnpaymentDetailsArray();
    this.totalPayAmount = UpdatedAmount;
    this.BalanceAmount= this.ReceivedAmount - this.totalPayAmount;
    // this.model.Amount = this.ReceivedAmount - this.totalPayAmount;
    this.getPaidAmountDetails();
    // this.countcheckbox();
    this.AddDatatoModel();
    this.setPaymentDate(this.BillingPaymentDate);
  }
  deleteDulicateData(){
    if(this.paymentDetailsArray.length){
      const findIndex = this.paymentDetailsArray.findIndex(pay => pay.Method_Id === this.prePaymentMethod);
      this.paymentDetailsArray.forEach(box =>{
        if (box.Method_Id == this.model.Method_Id){     
          this.paymentDetailsArray.splice(findIndex,1);
        }
      })
    }
  }
  onPayentOptChange(event) {
    this.BillingPaymentDate = this.model.Payment_date;
    let IsData:boolean = false;
    this.paymentMethod  = +event.target.defaultValue;
    this.logService.info('BillingComponent', 'onPayentOptChange() ', 'on change payment option');
     if (this.paymentMethod === Payment_Method.Online) {
       alert(`Online ${Messsage.Invalid_Pay_Method}`);
       this.paymentCheckboxList[2].isChecked = false;
       this.paymentMethod = this.prePaymentMethod;
       return false;
     }
     if(!(this.prePaymentMethod == this.paymentMethod)){
     if(this.paymentDetailsArray.length){
      this.paymentDetailsArray.forEach(pay=>{
        if(this.paymentMethod == pay.Method_Id){
          IsData = true
          }
      });  
    }
    if(IsData){
      const radioBtnId = event.target.id;
      if( this.isSelectCardType || this.form.invalid || (this.model.Amount < 0)) {
        if(confirm("Payment Details is invalid. Do you want to change payment method ")){
          // const findCheckboxIndex = this.paymentCheckboxList.findIndex(checkbox => checkbox.PaymentMethod === this.prePaymentMethod);
          // this.paymentCheckboxList[findCheckboxIndex].isChecked = false;
          // if(this.paymentDetailsArray.length){
          //   this.paymentDetailsArray.forEach(box =>{
          //     const findIndex = this.paymentDetailsArray.findIndex(pay => pay.Method_Id === box.Method_Id);
          //     if (box.Method_Id == this.model.Method_Id){
          //       this.paymentDetailsArray.splice(findIndex,1);
          //     }
          //   })
          // }
          // this.deleteDulicateData();
          this.SelectChekedbtn();
          this.dataAfterClickAnotherBox();
        }else{
        //  event.target.checked = false;
          const findCheckboxIndex = this.paymentCheckboxList.findIndex(checkbox => checkbox.PaymentMethod === this.paymentMethod);
          this.paymentCheckboxList[findCheckboxIndex].isChecked = false;
          this.paymentMethod = this.prePaymentMethod;
          return ;
        }

      }
      else{
        this.paymentDetailsDiv.nativeElement.childNodes.forEach(eleRef => {
        
          if (radioBtnId === eleRef.id) {
            this.logService.info('BillingComponent', 'onPayentOptChange() ', 'on change payment option',eleRef.id +'--show');
            this.functionUtil.changeHideClass(eleRef);
          }else {
           this.functionUtil.changeShowClass(eleRef);
            }
      });
      if(this.model.Amount > 0 ){
        if(this.paymentDetailsArray.length){
          const findIndex = this.paymentDetailsArray.findIndex(pay => pay.Method_Id === this.model.Method_Id);
          this.paymentDetailsArray.forEach(box =>{
            if (box.Method_Id == this.model.Method_Id){
              this.paymentDetailsArray.splice(findIndex,1);
            }
          })
        }
        // this.deleteDulicateData();
        this.paymentDetailsArray.push({...this.model});

      }
      this.dataAfterClickAnotherBox();
      this.SelectChekedbtn();
      this.setPaymentDate(this.BillingPaymentDate);

      }
     
    }
    else{

      if( this.isSelectCardType || this.form.invalid || (this.model.Amount < 0)) {
        if(confirm("Payment Details is invalid. Do you want to change payment method ")){
          this.resetPaymentForm(event);
          this.getPaidAmountDetails();
          this.totalPayAmount = this.totalAmountOnpaymentDetailsArray();
          this.BalanceAmount= this.ReceivedAmount - this.totalPayAmount;
          this.model.Amount = (this.BalanceAmount>0)? this.BalanceAmount:0;
          this.model.creditNoteAmount = 0;
          this.getPaidAmountDetails();
          this. onPayAmountChange();
          this.SelectChekedbtn();
        }else{
        //  event.target.checked = false;
          const findCheckboxIndex = this.paymentCheckboxList.findIndex(checkbox => checkbox.PaymentMethod === this.paymentMethod);
          this.paymentCheckboxList[findCheckboxIndex].isChecked = false;
          this.paymentMethod = this.prePaymentMethod;
          return ;
        }

      }
      else{
        if(this.model.Amount > 0 ){
          // if(this.paymentDetailsArray.length){
          //   this.paymentDetailsArray.forEach(box =>{
          //     const findIndex = this.paymentDetailsArray.findIndex(pay => pay.Method_Id === box.Method_Id);
          //     if (box.Method_Id == this.model.Method_Id){
          //       this.paymentDetailsArray.splice(findIndex,1);
          //     }
          //   })
          // }
          //  this.deleteDulicateData();
          this.paymentDetailsArray.push({...this.model});

        }
        
        this.resetPaymentForm(event);
        this.totalPayAmount = 0;
        let UpdatedAmount = this.totalAmountOnpaymentDetailsArray();
        this.totalPayAmount = UpdatedAmount;
        this.BalanceAmount= this.ReceivedAmount - this.totalPayAmount;
        this.model.Amount = (this.BalanceAmount > 0)? this.BalanceAmount:0;
        this.model.creditNoteAmount = 0;
        this.getPaidAmountDetails();
        this. onPayAmountChange();
        this.SelectChekedbtn();

      }
  
  }
    this.prePaymentMethod = this.paymentMethod;
    this.BalanceAmount= this.ReceivedAmount - this.totalPayAmount;
  }else {
    return false;
  }
  this.setPaymentDate(this.BillingPaymentDate);
  }
  onChangePaymentMethod() {
    this.isOnlinePaymentLoading=false;
    this.logService.info('BillingComponent', 'onPayentOptChange() ', 'on change payment method');
    this.invalideChequeDate = false;
    this.model.Method_Id = this.paymentMethod;
    switch (this.paymentMethod) {
      case Payment_Method.Cash: {
        this.cashMethod.push(this.createCashFormGroup());
        break;
      }
      case Payment_Method.UPI: {
        this.cashMethod.push(this.createCashFormGroup());
        break;
      }
      case Payment_Method.NEFT: {
        this.cashMethod.push(this.createCashFormGroup());
        break;
      }
      case Payment_Method.Card: {
        this.cardMethod.push(this.createCardFormGroup());
        this.isSelectCardType = true;
        break;
      }
      case Payment_Method.Cheque: {
        // this.invalideChequeDate = true;
        this.chequeMethod.push(this.createChequeFormGroup());
        this.invalideChequeImage = true;
        break;
      }
      case Payment_Method.Online: {
        this.cashMethod.push(this.createCashFormGroup());
        break;
      }
      case Payment_Method.CreditNote: {
        this.creditNoteMethod.push(this.creditNoteFormGroup());
        break;
      }
      default: {
        break;
      }
    }
  }

PostRetailerBalanceSheet(){
  const model = new RetailerBalanceSheet();
  model.Retailer_UserId=this.emiPaymentDetails.UserId;
  model.Transaction_Id=this.BillTransactionDetails.TransactionId;
//  model.Previous_Balance=this.GrandTotal-this.model.Amount;
  model.Previous_Balance=this.emiPaymentDetails.previousBalance -this.model.Amount;
 // model.Previous_Balance=this.emiPaymentDetails.previousBalance;
  model.Latest_payment=this.model.Amount;
  this.logService.log('BillingComponent', 'PostRetailerBalanceSheet()', 'model Details',model);
  this.AllServices.RetailerBalanceDetails(model).subscribe(
    data =>{
      this.logService.log('BillingComponent', 'PostRetailerBalanceSheet()', 'on Success',data);
      alert(Messsage.Payment_Submit_Msg);
        this.closePaymentModal();
          this.isLoading = false;
          this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
      this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
    },
    error =>{
      alert(Messsage.Payment_Submit_Msg);
      this.closePaymentModal();
        this.isLoading = false;
        this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
    this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
      this.logService.error('BillingComponent', 'PostRetailerBalanceSheet()', 'on Error',error);
    }
  )

}
onSkipPayment(){
  this.closePaymentModal();
  this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
  this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
}
PostBill_Payment(modelDetails:Bill_Payment){
  
  if(this.paymentMethod !== Payment_Method.Online){
    modelDetails.Retailer_UserId = this.emiPaymentDetails.RetailerUserId;
   // modelDetails.Method_Id = this.paymentMethod;
    modelDetails.Transaction_Id = +this.BillTransactionDetails.TransactionId;
    //  this.model.Payment_date = new Date(this.BillTransactionDetails.TransactionDate);
    this.logService.log('BillingComponent', ' onCheckoutBill_Payment()', 'model data detail', this.model)
    /*
      if ((this.GrandTotal > 0) && (this.model.Amount <= 0)) {
        alert(Messsage.Invalid_Received_Price);
        this.isLoading = false;
        return false;
      }
      */
    if (modelDetails.Method_Id === Payment_Method.Cheque && !(this.frontChequeDetails && this.backChequeDetails)) {
      alert('Please upload cheque');
      return false;
    } else {
      this.isLoading = true;
      this.AllServices.Bill_Payment(modelDetails).subscribe(data => {
        this.logService.log('BillingComponent', ' onCheckoutBill_Payment()', 'onSuccess', data);
        if (modelDetails.Method_Id === Payment_Method.Cheque) {
          this.uploadChequeFrontImage(this.frontChequeDetails, modelDetails.Cheque_No, this.BillTransactionDetails.TransactionId , modelDetails.Bank);
          this.uploadChequeBackImage(this.backChequeDetails, modelDetails.Cheque_No, this.BillTransactionDetails.TransactionId, modelDetails.Bank);
        } else {
         // this.PostRetailerBalanceSheet();
         alert(Messsage.Payment_Submit_Msg);
          
          this.closePaymentModal();
          this.isLoading = false;
          this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
         this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
        }
        return true;
      },
        error => {
          this.logService.error('BillingComponent', ' onCheckoutBill_Payment()', 'on Error', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.isLoading = false;
          return throwError(error)
        });
    }
  }else{
    const payload = new CashFreeCreateOrder();
    payload.order_id=Math.random().toString(36).slice(2);
    payload.order_amount=this.totalPayAmount;
    payload.order_note='test order '
    payload.customer_details=new PayCustomerDetails({customer_id:'ytfyfy',customer_name:'Test1',customer_email:'test@gmail.com',customer_phone:'7878787877'})
    this.onlinePaymentEleRef.initialisePayment(payload,true);
    this.isOnlinePaymentLoading = true;
    this.onlinePaymentEleRef.onSuccessCallback =  (data)=> {    
      this.logService.log('BillingComponent', 'onCheckoutBill_Payment()', 'onSuccessCallback',data);
        if (data.order && data.order.status == "PAID") {
          alert(Messsage.Payment_Submit_Msg);
          this.closePaymentModal();
          this.isOnlinePaymentLoading = false;
          this.isLoading = false;
          this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
         this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
        } 
      
      };
  this.onlinePaymentEleRef.onFailuerCallback = (data)=> {
    this.logService.error('BillingComponent', 'onCheckoutBill_Payment()', 'onFailuerCallback',data);
        alert(data.order.errorText)
      }
      this.isLoading = false;
  
  }
}
onCompletePayment(){
  const findIndex = this.paymentDetailsArray.findIndex(pay=>!pay.IsPaymentDone)
  if(findIndex < 0){
  alert(Messsage.Payment_Submit_Msg);
  this.isLoading = false;
  this.closePaymentModal();
  this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
 this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
  }
}
  onCheckoutBill_Payment() {
    this.deleteDulicateData();
    this.paymentDetailsArray.push({...this.model})
    this.logService.log('BillingComponent', 'onCheckoutBill_Payment()', 'on checkout bill payment',this.paymentDetailsArray);
    if (!(this.frontChequeDetails && this.backChequeDetails)) {
      this.paymentDetailsArray.forEach(box =>{
        if (box.Method_Id == Payment_Method.Cheque){     
          this.fileProgress(this.backupFrontChequeDetails, 1);
          this.fileProgress(this.backupBackChequeDetails, 2);
        }
      })
      
    }
        this.paymentDetailsArray.forEach(modelDetails=>{
          if(modelDetails.Method_Id !== Payment_Method.Online){
            modelDetails.Retailer_UserId = this.emiPaymentDetails.RetailerUserId;
           // modelDetails.Method_Id = this.paymentMethod;
            modelDetails.Transaction_Id = +this.BillTransactionDetails.TransactionId;
            //  this.model.Payment_date = new Date(this.BillTransactionDetails.TransactionDate);
            this.logService.log('BillingComponent', ' onCheckoutBill_Payment()', 'model data detail', this.model)
            /*
              if ((this.GrandTotal > 0) && (this.model.Amount <= 0)) {
                alert(Messsage.Invalid_Received_Price);
                this.isLoading = false;
                return false;
              }
              */
            if (modelDetails.Method_Id === Payment_Method.Cheque && !(this.frontChequeDetails && this.backChequeDetails)) {
              alert('Please upload cheque');
              return false;
            } else {
              this.isLoading = true;
              this.AllServices.Bill_Payment(modelDetails).subscribe(data => {

                this.logService.log('BillingComponent', ' onCheckoutBill_Payment()', 'onSuccess', data);
                if (modelDetails.Method_Id === Payment_Method.Cheque) {
                  this.uploadChequeFrontImage(this.frontChequeDetails, modelDetails.Cheque_No, this.BillTransactionDetails.TransactionId, modelDetails.Bank);
                  this.uploadChequeBackImage(this.backChequeDetails, modelDetails.Cheque_No, this.BillTransactionDetails.TransactionId, modelDetails.Bank);
                } else {
                  modelDetails.IsPaymentDone = true;
                 // this.PostRetailerBalanceSheet();
                 this.onCompletePayment();
                
                }
                return true;
              },
                error => {
                  this.logService.error('BillingComponent', ' onCheckoutBill_Payment()', 'on Error', error)
                  if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                  }
                  this.isLoading = false;
                  return throwError(error)
                });
            }
          }else{
            const payload = new CashFreeCreateOrder();
            payload.order_id=Math.random().toString(36).slice(2);
            payload.order_amount=this.totalPayAmount;
            payload.order_note='test order '
            payload.customer_details=new PayCustomerDetails({customer_id:'ytfyfy',customer_name:'Test1',customer_email:'test@gmail.com',customer_phone:'7878787877'})
            this.onlinePaymentEleRef.initialisePayment(payload,true);
            this.isOnlinePaymentLoading = true;
            this.onlinePaymentEleRef.onSuccessCallback =  (data)=> {    
              this.logService.log('BillingComponent', 'onCheckoutBill_Payment()', 'onSuccessCallback',data);
                if (data.order && data.order.status == "PAID") {
                  alert(Messsage.Payment_Submit_Msg);
                  this.closePaymentModal();
                  this.isOnlinePaymentLoading = false;
                  this.isLoading = false;
                  this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
                 this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
                } 
              
              };
          this.onlinePaymentEleRef.onFailuerCallback = (data)=> {
            this.logService.error('BillingComponent', 'onCheckoutBill_Payment()', 'onFailuerCallback',data);
                alert(data.order.errorText)
              }
              this.isLoading = false;
          
          }
        })
    
   

  }
  setDefaultValue() {
    this.model = new Bill_Payment();
  }
  closePaymentModal() {
    this.paymentCloseBtn.nativeElement.click();
  }

  onClickOpenDirectory(event) {
    event.click();
  }

  fileProgress(fileInput: any, id: number) {
    const fileData: File = <File>fileInput;
    this.logService.log('BillingComponent', 'fileProgress()', 'file data-', fileData);
    if (fileData != null) {
      if ((fileData.type.match(/image\/*/))) {
        if (fileData.size > File_Size_Limit.ALL_IMAGE) {
          alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
          return false;
        } else {
          switch (id) {
            case 1: {
              this.frontChequeDetails = fileData;
              this.backupFrontChequeDetails = fileData
              break;
            }
            case 2: {
              this.backChequeDetails = fileData;
              this.backupBackChequeDetails = fileData;
              break;
            }
            default: {
              break;
            }
          }
        }
        this.previewChequeImage(fileData, id);
        this.invalideChequeImage = (this.frontChequeDetails && this.backChequeDetails) ? false : true;
        return true;
      } else {
        alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
        return false;
      }
    }
    return false;
  }
  previewChequeImage(fileData: File, id: number) {
    this.logService.log('BillingComponent', 'previewChequeImage()', 'file data-', fileData);
    if (fileData.type.match('image.*')) {
      const reader = new FileReader();
      reader.readAsDataURL(fileData);
      reader.onload = (_event) => {
        switch (id) {
          case 1: {
            this.frontChequePreviewUrl = reader.result;
            break;
          }
          case 2: {
            this.backChequePreviewUrl = reader.result;
            break;
          }
          default: {
            break;
          }
        }
      }
    }
  }

  uploadChequeFrontImage(fileData: File, Id: string, BillNo: string , Bank: string) {
    this.logService.log('BillingComponent', 'uploadChequeFrontImage()', 'file data-', fileData);
    this.isLoading = true;
    this.AllServices.UploadChequeFrontImage(fileData, Id, BillNo,Bank)
      .subscribe(events => {
        this.IsFrontChequeUploadFailed = false;
        this.IsFrontChequeUploaded = true;
        this.logService.log('BillingComponent', 'uploadChequeFrontImage()', 'on Success ', events);
        if (this.IsFrontChequeUploaded && this.backChequeUploaded) {
         // this.PostRetailerBalanceSheet();
         this.paymentDetailsArray.forEach(pay=>{
          if(pay.Method_Id === Payment_Method.Cheque)
          pay.IsPaymentDone = true;
         })
         this.onCompletePayment();
          return true;
        }
      },
        error => {
          //   this.fileUploadProgress = '';
       //   this.isLoading = false;
          this.logService.error('BillingComponent', 'uploadChequeFrontImage()', 'error inside upload cheque front image', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.error);
          }
          this.IsFrontChequeUploadFailed = true;
          this.IsFrontChequeUploaded = false;
          return throwError(error);
        });
  }
  uploadChequeBackImage(fileData: File, Id: string, BillNo: string , Bank:string) {
    this.logService.log('BillingComponent', 'uploadChequeBackImage()', 'file data-', fileData);
    this.isLoading = true;
    this.AllServices.UploadChequeBackImage(fileData, Id, BillNo,Bank)
      .subscribe(events => {
        this.logService.log('BillingComponent', 'uploadChequeBackImage()', 'on Success ', events);

        this.backChequeUploadFailed = false;
        this.backChequeUploaded = true;
        if (this.IsFrontChequeUploaded && this.backChequeUploaded) {
           // this.PostRetailerBalanceSheet();
           this.paymentDetailsArray.forEach(pay=>{
            if(pay.Method_Id === Payment_Method.Cheque)
            pay.IsPaymentDone = true;
           })
           this.onCompletePayment();
          return true;
        }
      },
        error => {
          //   this.fileUploadProgress = '';
       //   this.isLoading = false;
          this.logService.error('BillingComponent', 'uploadChequeBackImage()', 'error inside upload cheque front image', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.error);
          }
          this.backChequeUploadFailed = true;
          this.backChequeUploaded = false;
          return throwError(error);
        });
  }
  onRefreshUploadCheque(id) {
    this.logService.info('BillingComponent', 'onRefreshUploadCheque()', 'on Refresh upload check');
    switch (id) {
      case 1: {
        this.uploadChequeFrontImage(this.frontChequeDetails, this.model.Cheque_No, this.BillTransactionDetails.TransactionId, this.model.Bank);
        break;
      }
      case 2: {
        this.uploadChequeBackImage(this.backChequeDetails, this.model.Cheque_No, this.BillTransactionDetails.TransactionId, this.model.Bank);
        break;
      }
      default: {
        break;
      }
    }
  }
  readMoreOfLastSelectedProd() {
    this.logService.info('BillingComponent', 'readMoreOfLastSelectedProd()', 'read more description of last selected product');
    const innerText = this.readMoreDiv1.nativeElement.innerHTML;
    if (innerText === 'Read More...') {
      this.detailDiv1.nativeElement.classList.remove('desc-text-overflow-ellipsis');
      this.readMoreDiv1.nativeElement.innerHTML = 'Read Less...'
    } else {
      this.detailDiv1.nativeElement.classList.add('desc-text-overflow-ellipsis');
      this.readMoreDiv1.nativeElement.innerHTML = 'Read More...'
    }
  }
  readMore(index) {
    this.logService.info('BillingComponent', 'readMore()', 'read more function call');
    this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
  }
  openNextTour(tourNo: any) {
    this.logService.log('BillingComponent', 'openNextTour()', 'tourNo: ', tourNo);
    switch (+tourNo) {
      case 1:
        this.functionUtil.setFocus(this.firstTourDiv.nativeElement);
        this.tour2CloseBtn.nativeElement.click();
        this.tour1StartBtn.nativeElement.click();
        break;
      case 2:
        this.functionUtil.setFocus(this.firstTourDiv.nativeElement);
        if(!this.tour2StartBtn.nativeElement) return false;
        this.tour2StartBtn.nativeElement.click();
        break;
      case 3:
        this.functionUtil.setFocus(this.lastElement.nativeElement)
        this.tour1CloseBtn.nativeElement.click();
        // this.tour3StartBtn.nativeElement.click();
        break;
      default:
        break;
    }

  }


  closeTourModel() {
    this.logService.info('BillingComponent', 'closeTourModal()', 'close tour modal ');
    this.functionUtil.setFocus(this.topElement.nativeElement);
  }
  // Future Implelementation
  structureProductListAlphabetically() {
    this.logService.info('BillingComponent', 'structureProductListAlphabetically()', 'structure product list alphabetically ');
    let data = [];
    this.searchProductByImageList = [];
    const number = this.iterateAlphabet();
    for (let i = 0; i < number.length; i++) {
      for (let j = 0; j < this.InventoryProductsByImage.length; j++) {
        let tmp = new BillingSearchProduct();
        const letter = this.InventoryProductsByImage[j].ProductName.toUpperCase().charAt(0);

        if (letter === number[i]) {
          tmp.title = number[i];
          if (tmp.items == undefined) {
            tmp.items = []
          }
          tmp.items.push(this.InventoryProductsByImage[j]);
          data.push(tmp);
        }
      }

    }
    this.searchProductByImageList = data;
    // console.log(this.searchProductByImageList)
  }

  iterateAlphabet() {
    this.logService.info('BillingComponent', 'iterateAlphabet()', 'iterate Alphabat');
    const str = Key_Name.ALL_ALPHABET;
    const numbers = new Array();
    for (let i = 0; i < str.length; i++) {
      const nextChar = str.charAt(i);
      numbers.push(nextChar);
    }
    return numbers;
  }
  scrollToElement(index, id) {
    this.logService.info('BillingComponent', 'scrollToElement()', 'scroll to element');
    let element = document.getElementById(index + id);
    if (element == null) {
      element = this.parentNode.nativeElement;

    } else {
      const topElement = this.parentNode.nativeElement;
      const children = topElement.children;
      const length = children.length;
      for (let i = 0; i <= length - 1; i++) {
        const childNodes = children[i].childNodes;
        const childNodeElement = childNodes[0];
        const childNodesId = childNodes[0].id;
        const childNodeElementClassList = childNodeElement.classList.value;
        if (childNodesId === id) {
          childNodeElement.classList.add(CSS_STYLE_ClassName.Active_Class);

        } else {
          if (childNodeElementClassList === CSS_STYLE_ClassName.Alphabet_Active_classList) {

            childNodeElement.classList.remove(CSS_STYLE_ClassName.Active_Class);

          }
        }
      }

    }
    // element.scrollTop = 0;

    element.scrollIntoView({ behavior: Scroll_Property.Smooth_Behaviour, block: Scroll_Property.Start_Block, inline: Scroll_Property.Nearest_Inline });
  }



  onChangeIsTaxable(event) {
    this.logService.log('BillingComponent', 'onChangeIsTaxable()', 'event-', event);
    const id: string = event;
    switch (id) {
      case Key_Name.GST: {
        this.IsTaxable = true;
        this.IsNonGst = false;
        break;
      }
      case Key_Name.NON_GST: {
        this.IsTaxable = true;
        this.IsNonGst = true;
        break;
      }
      case Key_Name.NON_TAXABLE: {
        this.IsTaxable = false;
        this.IsNonGst = false;
        this.IsInclusive=false;
        break;
      }
      default: {
        this.IsTaxable = true;
        this.IsNonGst = false;    
        break;
      }
    }
    this.isprodcutSearch = false;
    this.BillingDetails.IsTaxable = this.IsTaxable;
    this.BillingDetails.IsGstType = !this.IsNonGst;
    this.BillingItems = [];
    this.searchTerm = '';
    if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
    this.searchInventoryMessage='';
    this.inventorySearchProductList = [];
    this.IsItemSelected = false;
    this.isLoading = false;
    this.retailerTotalCredit = 0;
    this.exceedTotalAmount = 0;
    this.calculateTotalTaxAndPrice();
    this.calculateSericeCharge();
  }

  onChangeIsNonGst(event) {
    this.logService.log('BillingComponent', 'onChangeIsNonGst()', 'event-', event);
    const value = event.currentTarget.checked;
    this.NonGstTax = value;
  }

  openSearchProductModel() {
    this.logService.info('BillingComponent', 'openSearchProductModel()', 'open search product modal');
    this.searchProductBtn.nativeElement.click();
  }
  closeModel() {
    this.logService.info('BillingComponent', 'closeModel()', 'close modal');
    this.closeBtn.nativeElement.click();
  }

  onChangeInclusive() {
    this.logService.info('BillingComponent', 'onChangeInclusive()', 'on click inclusive flag');
    this.calculateTotalTaxAndPrice();
    this.calculateSericeCharge();
  }


  PositiveNumericValidation(): AsyncValidatorFn {
    this.logService.info('BillingComponent', 'PositiveNumericValidation()', 'positive numeric validation fn');
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (this.GrandTotal > 0 && (!isNumeric(control.value) || !(FunctionUtils.number_test(control.value) > 0))) { //
              if(this.Total === 0 && (FunctionUtils.number_test(control.value) >= 0)) resolve(null);
            resolve({ invalidPositiveNumeric: true });
          } else if (this.GrandTotal <= 0 && (!isNumeric(control.value) || !(FunctionUtils.number_test(control.value) >= 0))) {
            resolve({ invalidPositiveNumeric: true });
          // } else if (((this.exceedTotalAmount > 0) && (+control.value < this.minAmountToPay))) {
          //   resolve({ invalidMinimumAmount: true });
           }else if (((this.model.creditnoteId != null) && (+control.value > this.maxCreditAmount))) {
            resolve({ invalidCreditAmount: true });
           }
          else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  searchServices() {
    this.logService.info('BillingComponent', 'searchServices()', 'search services');
    this.noSearchServiceData = true;
    this.AllServices.SearchServices(this.searchServicesTerm).subscribe(
      data => {
        if (data.length > 0) {
          this.logService.log('BillingComponent', ' searchServices()', 'onSuccess', data)
          const proarry = [];
          this.searchServicesDetails = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new ServicesDetails(item));
            }
          });
          this.searchServicesDetails = proarry;
        } else {
          this.logService.warn('BillingComponent', ' searchServices()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('BillingComponent', ' searchServices()', 'onError', error);
        return throwError(error);
      });
  }
  onSelectServices(service) {
    this.logService.log('BillingComponent', ' onSelectServices()', 'data - ', service);
    const selectedData: ServicesDetails = {...service};
    const dublicateIndex = this.SelectedServices.findIndex(data1 => data1.Id === selectedData.Id)
    if (dublicateIndex < 0) {
      const billingServicesDetails = new BillingSelectedServices();     
      billingServicesDetails.Id = selectedData.Id;
      billingServicesDetails.Cost = selectedData.Cost;
      billingServicesDetails.Service_Name = selectedData.Service_Name;
      billingServicesDetails.Note = selectedData.Service_Details;
      billingServicesDetails.IsSelected = true;
      billingServicesDetails.GSTPercentage = selectedData.GSTPercentage;
      billingServicesDetails.exclusivePrice = selectedData.Cost;
      const gstPer = (this.IsTaxable) ? selectedData.GSTPercentage : 0
      let gstAmount = (selectedData.Cost * gstPer) / 100;
      gstAmount = FunctionUtils.roundDecimal(gstAmount, 2);
      billingServicesDetails.InclusiveCost = billingServicesDetails.Cost + gstAmount;
      this.SelectedServices.push(billingServicesDetails);
      this.calculateSericeCharge();
    }
    this.closeSearchServicesData();
  }
  updateServiceDetails(event) {
    this.logService.log('BillingComponent', 'updateServiceDetails()', 'update services details');
    this.onSelectServices(event);
  }
 calculateSericeCharge(){
  this.logService.info('BillingComponent', 'calculateSericeCharge()', 'calculate services charge');
  const cost=[0];
  const gst=[0];
  const cgst=[0];
  const subtotal = [0];
  if(this.SelectedServices && this.SelectedServices.length){
  this.SelectedServices.forEach(data =>{
    data.exclusivePrice = data.exclusivePrice || 0;
     const gstPer =(this.IsTaxable) ? data.GSTPercentage:0;
    let gstAmount=0;
    let cgstAmount=0;
    let totalCost=0;
if(this.IsInclusive){
  const price = data.InclusiveCost;
  data.exclusivePrice = ((price * 100)/(100+gstPer)) || 0;
  data.exclusivePrice= FunctionUtils.roundDecimal(data.exclusivePrice,2);
  gstAmount= price - data.exclusivePrice;
  data.Cost =totalCost= price;
}else{
  const price = data.exclusivePrice ;
   gstAmount = (price * gstPer)/100;
  totalCost = price + gstAmount;
  totalCost = FunctionUtils.roundDecimal(totalCost,2);
  data.InclusiveCost = totalCost;
  data.Cost = price;
}
gstAmount= FunctionUtils.roundDecimal(gstAmount,2);
cgstAmount = gstAmount/2;
cgstAmount=FunctionUtils.roundDecimal(cgstAmount,2);
data.CGSTAmount = data.SGSTAmount=cgstAmount;
data.IGSTAmount =data.GSTAmount= gstAmount;
    cost.push(totalCost);
    gst.push(gstAmount);
    cgst.push(cgstAmount);
    subtotal.push(data.exclusivePrice);
  });
  this.totalServiceTax = gst.reduce((a, b) => a + b);
  this.totalServiceCost = cost.reduce((a, b) => a + b);
  this.totalServiceCGST = cgst.reduce((a, b) => a + b);
  this.totalServiceSGST = cgst.reduce((a, b) => a + b);
  this.totalServiceIGST = gst.reduce((a, b) => a + b);
  this.totalServiceSubtotal = subtotal.reduce((a, b) => a + b);
  this.totalServiceTax = FunctionUtils.roundDecimal(this.totalServiceTax,2);
}else{
  this.totalServiceTax = 0;
  this.totalServiceCost = 0;
  this.totalServiceCGST = 0;
  this.totalServiceSGST = 0;
  this.totalServiceIGST = 0;
  this.totalServiceSubtotal = 0;
}
this.calculateTotal();
 }


 calculateTotal(){
  this.logService.info('BillingComponent', 'calculateTotal()', 'calculate service and bill details');
  this.subTotal = this.TotalItemsubTotal + this.totalServiceSubtotal;
  this.CGST = this.TotalItemCGST + this.totalServiceCGST;
  this.SGST = this.TotalItemSGST + this.totalServiceSGST;
  this.IGST = this.TotalItemIGST + this.totalServiceTax;
  this.totalTaxPrice = this.TotalItemGst + this.totalServiceTax;
  this.Total = this.TotalItemCost + this.totalServiceCost - this.totalExCost;
  this.TotalWithoutDiscount = this.TotalWithoutRoundOff = this.Total;
  // this.TotalWithoutRoundOff = this.totalDiscountChecked ? this.TotalWithoutDiscount - this.totalDiscountInAmount :  this.TotalWithoutDiscount;
  this.subTotal = FunctionUtils.roundDecimal(this.subTotal,2);
  this.CGST = FunctionUtils.roundDecimal(this.CGST,2);
  this.SGST = FunctionUtils.roundDecimal(this.SGST,2);
  this.IGST = FunctionUtils.roundDecimal(this.IGST,2);
  this.totalTaxPrice= FunctionUtils.roundDecimal(this.totalTaxPrice,2);
  this.TotalWithoutRoundOff = FunctionUtils.roundDecimal(this.TotalWithoutRoundOff,2);
  this.calculateTotalDiscount();
  
  this.TotalTaxableAmt = this.subTotal - this.discountOnEachInAmount;
  const totalForTDS = this.subTotal - this.discountOnEachInAmount;
  const TotalForTCS = this.TotalWithoutDiscount - this.totalDiscountInAmount ;
  this.tdsInAmount = this.isPerTdsCheck ? this.functionUtil.calculateTotalDiscountAmount(this.tdsInPercent,totalForTDS).totalDiscountInAmount : this.tdsInAmount;
  this.tcsInAmount = this.isPerTcsCheck ? this.functionUtil.calculateTotalDiscountAmount(this.tcsInPercent,TotalForTCS).totalDiscountInAmount : this.tcsInAmount;
  this.TotalWithoutDiscount = this.TotalWithoutDiscount - this.tdsInAmount + this.tcsInAmount;
  this.TotalWithoutRoundOff = this.totalDiscountChecked ? this.TotalWithoutDiscount - this.totalDiscountInAmount :  this.TotalWithoutDiscount;

  this.calculateRoundOffAndTotal();
 }
 calculateTotalDiscount(){
  if(this.totalDiscountChecked){
  if(!this.isPerChange){
  this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,this.TotalWithoutRoundOff).totalDiscountInAmount;
  if(this.totalDiscountInAmount){

  }
}else{
  this.totalDiscountInPercent = this.functionUtil.calculateTotalDiscountPercent(this.totalDiscountInAmount,this.TotalWithoutRoundOff).totalDiscountInPercent;
}
  this.Discount = this.discountOnEachInAmount + this.totalDiscountInAmount;
  // this.TotalWithoutRoundOff -= this.totalDiscountInAmount;
}
}

 calculateRoundOffAndTotal(){
  if(this.flagRoundOff){
    const totalAndRoundOffDetails=this.functionUtil.calculateRoundOff(this.TotalWithoutRoundOff);
    this.Total = totalAndRoundOffDetails.roundOffTotal;
    this.RoundOff = totalAndRoundOffDetails.roundOffValue;
   }else{
    const totalAndRoundOffDetails=this.functionUtil.calculateRoundOff(this.TotalWithoutRoundOff, this.RoundOff);
     this.Total = totalAndRoundOffDetails.roundOffTotal;
   }
 }

 onDeleteService(index){
  this.logService.info('BillingComponent', ' onDeleteService()', 'calculate service and bill details');
  if (this.IsCheckout) return false;
    this.SelectedServices.splice(index, 1);
   this.calculateSericeCharge();
  
 }

 onClickServiceCost(index){
  this.logService.info('BillingComponent', ' onClickServiceCost()', 'on click service cost');
  if (this.IsCheckout) return false;
  this.SelectedServices.map((data, i) =>
  {
     data.IsCostEdit = (i === index);
     data.IsNoteEdit = false;

  });
 }
 onChangeServiceCost(){
  this.logService.info('BillingComponent', ' onChangeServiceCost()', 'on change service cost');
  this.calculateSericeCharge();
  if (this.IsCheckout) return false;
this.SelectedServices.map((data, i) =>
{
   data.IsCostEdit = false;
   data.IsNoteEdit = false;

});
}
 onClickRoundOff(e, roundOff:string){
  this.flagRoundOff=e.target.checked;
   if(this.flagRoundOff){
    this.calculateRoundOffAndTotal();  //with autoroundoff
   }else{
     this.RoundOff= + roundOff || 0;
     this.RoundOff=FunctionUtils.roundDecimal(this.RoundOff,2);
     this.calculateRoundOffAndTotal(); //without roundoff
   }
   
 }
 


  


 

  onClickServiceNote(index) {
    this.logService.info('BillingComponent', 'onClickServiceNote()', 'on change service note');
    if (this.IsCheckout) return false;
    this.SelectedServices.map((data, i) => {
      data.IsNoteEdit = ((i === index));
      data.IsCostEdit = false;
    });
  }

  onChangeServiceNote() {
    this.logService.info('BillingComponent', 'onChangeServiceNote()', 'on change service note');
    this.SelectedServices.map((data, i) => {
      data.IsNoteEdit = false;
      data.IsCostEdit = false;
    });
  }
  closeSearchServicesData() {
    this.logService.info('BillingComponent', 'closeSearchServicesData()', 'on close service data');
    this.functionUtil.closeModal(this.SearchServiceModalCloseBtn);
    this.searchServicesDetails = [];
    this.noSearchServiceData = false;
    this.searchServicesTerm = '';
  }
  openAddServiceModal() {
    this.logService.info('BillingComponent', 'openAddServiceModal()', 'open add service modal');
    this.addServicesEleRef.openServiceModel(this.searchServicesTerm);
  }
  openEmiModal() {
    this.logService.info('BillingComponent', 'openEmiModal()', 'open emi modal');
    // this.addEmiModal.nativeElement.style.display = 'block';
    // this.addEmiModal.nativeElement.className = 'modal  model-form model-sm show';
    this.addEmiEleRef.openModel();
  }
  updateEmiPayment() {
    this.logService.info('BillingComponent', 'updateEmiPayment()', 'update emi payment');
    this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
    this.router.navigate(['../Account'], { relativeTo: this.activedRouter })
  }
  getStatesforPlaceofSupply(CountryId){
    if (CountryId !== 0) {

      this.AllServices.getStates(CountryId).subscribe(data => {
        this.logService.log('BillingComponent', 'getStates()', 'onSuccess', data);
        this.StatesforPlaceofSupply = data;
      });
    }
  }
  onChangeCreditNote(){
    this.getCreditNoteByCreditNoteId(this.model.creditnoteId);
  }
  onChangeCreditNoteAmout(){
    if(this.model.creditNoteAmount > this.searchCreditNoteData.AvailableCredit){
      alert(`you can applied max ${this.currency} ${this.searchCreditNoteData.AvailableCredit}`);
      this.model.Amount = this.model.creditNoteAmount =  (this.searchCreditNoteData.AvailableCredit > 0)? this.searchCreditNoteData.AvailableCredit:0;
    }else{
    this.model.Amount = this.model.creditNoteAmount;
   
    }
   this.onPayAmountChange();

  }
  getCreditNoteByCreditNoteId(creditNoteId:string){
    this.IsCreditNoteLoading = false;
    this.IsCreditNoteExist = false;
    this.AllServices.GetCreditnoteByCreditNoteId(creditNoteId).subscribe(
      data=>{
        if(data.length){
          this.IsCreditNoteLoading = true;
          this.searchCreditNoteData = data[0];
          this.model.Amount = (this.searchCreditNoteData.AvailableCredit > 0)? this.searchCreditNoteData.AvailableCredit:0;
          this.IsCreditNoteExist = (this.searchCreditNoteData.AvailableCredit > 0)?true: false;
          this.model.creditNoteAmount = this.model.Amount;
          this.onPayAmountChange();
          this.logService.log('BillingComponent', 'getCreditNoteByCreditNoteId()', 'onSuccess', data);
        }else{
          this.IsCreditNoteLoading = true;
          this.IsCreditNoteExist = false;
          this.model.Amount = this.model.creditNoteAmount = 0;
          this.logService.warn('BillingComponent', 'getCreditNoteByCreditNoteId()', 'data not found');  
        }
     
      },
      error=>{
        this.IsCreditNoteLoading = true;
        this.IsCreditNoteExist = false;
        this.logService.error('BillingComponent', 'getCreditNoteByCreditNoteId()', 'onError', error);  
      }
    )
  }
  getPaidAmountDetails(){
    this.CreditNoteAmount = 0;
    this.CashAmount = 0;
    this.CardAmount = 0;
    this.UPIAmount = 0;
    this.NEFTAmount = 0;
    this.ChequeAmount = 0;
    this.paymentDetailsArray.forEach(model=>{
    switch (model.Method_Id) {
      case Payment_Method.Cash: {
        this.CashAmount = model.Amount
        break;
      }
      case Payment_Method.Card: {
        this.CardAmount = model.Amount
        break;
      }
      case Payment_Method.UPI: {
        this.UPIAmount = model.Amount
        break;
      }
      case Payment_Method.NEFT: {
        this.NEFTAmount = model.Amount
        break;
      }
      case Payment_Method.Cheque: {
        this.ChequeAmount = model.Amount
        break;
      }
      case Payment_Method.CreditNote: {
        this.CreditNoteAmount = model.creditNoteAmount
        break;
      }
      default: {
        break;
      }
    }
  });
  }
  totalAmountOnpaymentDetailsArray(){
    let UpdatedAmount:number = 0;
    if(this.paymentDetailsArray.length){
        this.paymentDetailsArray.forEach(pay=>{
          UpdatedAmount += pay.Amount;
        });
      }
    return UpdatedAmount
  }
  // countcheckbox(){
  //   this.NumberOfcheckedBox = 0;
  //     this.paymentCheckboxList.forEach(box =>{
  //       if ((box.isChecked)){
  //         this.NumberOfcheckedBox += 1
  //       }
  //     })
  // }
  AddDatatoModel(){
    const findCheckboxIndex = this.paymentDetailsArray.findIndex(pay=> pay.Method_Id == this.paymentMethod)
    if(this.paymentDetailsArray.length){
      this.paymentDetailsArray.forEach(pay=>{
        if(this.paymentMethod == pay.Method_Id){
          if(pay.Amount){
            this.model.Amount = pay.Amount;
            this.model.Bank = pay.Bank;
            this.model.Cheque_No = pay.Cheque_No;
            this.model.Cheque_Date = pay.Cheque_Date;
            this.model.Method_Id = pay.Method_Id;
            this.model.Pay_to = pay.Pay_to;
            this.model.MR_no = pay.MR_no;
            this.model.creditnoteId = pay.creditnoteId;
            this.model.creditNoteAmount = pay.creditNoteAmount;
            this.model.IsPaymentDone = pay.IsPaymentDone;
            this.model.Lastdigit = pay.Lastdigit;
            if(pay.CardType){
              this.onChangeCardType(pay.CardType);
            }
            this.paymentDetailsArray.splice(findCheckboxIndex,1);
           
          }
        }
        if(pay.Method_Id ==Payment_Method.Cheque){
          this.fileProgress(this.backupFrontChequeDetails, 1);
          this.fileProgress(this.backupBackChequeDetails, 2);
        }
      });  
    }
  }
  SelectChekedbtn(){
    this.paymentCheckboxList.forEach(box =>{
          if (box.PaymentMethod == this.paymentMethod){
            box.isChecked = true;
          }else{
            box.isChecked = false;
          }
        })
  }
  // jewellery 
  getCategoryDetailsByIndustryid(IndsID: number) {
    this.AllServices.getCategoryDetailsByIndustryid(IndsID)
    .subscribe(data => {
      this.logService.log('BillingComponent', 'getCategoryDetailsByIndustryid()', 'onSuccess', data)
      this.getJewelleryCatatogydetails = [...data]
      map(this.getJewelleryCatatogydetails, (item)=> {
        if (item.Name == JewelleryName.Metal) {
         this.MetalTypeCatagoryID = item.Id;
         this.getJwelleryAllDetails(this.MetalTypeCatagoryID);
        }
        if (item.Name == JewelleryName.Stone) {
         this.StoneTypeCatagoryID = item.Id;
         this.getStoneAllDetails(this.StoneTypeCatagoryID);
        }
        
      });
      return true;
    });
  }
  getCategoryDetailstoshow() {
    this.AllServices.getLattestJwelleryRate()
    .subscribe(data => {
      this.logService.log('BillingComponent', 'getCategoryDetailstoshow()', 'onSuccess', data);
      const proarry = [];
      map(data, (item, i) => {
          if (item) {
              proarry.push(new JewelleryRate(item));
          }
      });
      this.JwelleryRates = [...proarry];
      const propertyName = "IsUpdateRate";
      const JwelleryRatesUpdateData:JewelleryRate[] = (this.JwelleryRates.length)?this.functionUtil.removePropertyFromObjects(propertyName, this.JwelleryRates):[]
      this.JwelleryRatesShow = this.functionUtil.stringifyJweleryData(JwelleryRatesUpdateData);
      return true;
    });
  }
  getJwelleryAllDetails(Id: number  ){
    this.AllServices.getJwelleryAllDetails(Id)
    .subscribe(data => {
      const proarry = [];
      const otherData:JewellerySubCatagoryAllDetails = { SubCategoryId: -1, SubCategoryName: "Others", lstClassData: [] }
      if (data != null) {
        this.logService.log('BillingComponent', 'getJwelleryAllDetails()', 'onSuccess', data)
        const JewelleryAlldetails = Object.assign(new JewelleryAllDetails(data));
        this.getJewelleryAlldetails = JewelleryAlldetails;
      }
      map(this.getJewelleryAlldetails.lstCategoryData[0].lstSubCategoryData, function (item, i) {
        if (item) {
          proarry.push(new JewellerySubCatagoryAllDetails(item));
        }
      });
      this.getJewelleryItemSubCatagory = [...proarry];
      this.getJewellerySubCatagory = [...proarry,otherData];
      if(this.BillingItems && this.BillingItems.length && !this.flagUpdateRate){
        this.BillingItems.forEach(item => {item.lstSubCategoryData = [...this.getJewellerySubCatagory];});  
        const subcat = this.getJewellerySubCatagory.length - 2 ;
        const subcatId = (this.AddJewelleryDetails.id)?this.AddJewelleryDetails.id:this.BillingItems[this.SelectedJewelryIndex].lstSubCategoryData[subcat].SubCategoryId;
        this.onChangeProductSubCategory(this.SelectedJewelryIndex,subcatId);
      }
      return true;
    });
  }
  getStoneAllDetails(Id: number  ){
    this.AllServices.getJwelleryAllDetails(Id)
    .subscribe(data => {
      const proarry = [];
      const otherData:JewellerySubCatagoryAllDetails = { SubCategoryId: -1, SubCategoryName: "Others", lstClassData: [] }
      if (data != null) {
        this.logService.log('BillingComponent', 'getStoneAllDetails()', 'onSuccess', data)
        const JewelleryAlldetails = Object.assign(new JewelleryAllDetails(data));
        this.getStoneAlldetails = JewelleryAlldetails;
      }
      map(this.getStoneAlldetails.lstCategoryData[0].lstSubCategoryData, function (item, i) {
        if (item) {
          proarry.push(new JewellerySubCatagoryAllDetails(item));
        }
      });
      this.getStoneSubCatagory = [...proarry,otherData];
      if(this.BillingItems && this.BillingItems.length){
        this.BillingItems.forEach(item => {item.lstStoneSubCategoryData = [...this.getStoneSubCatagory];});  
        const subcat = this.getStoneSubCatagory.length - 2 ;
        const subcatId = (this.AddJewelleryDetails.id)?this.AddJewelleryDetails.id:this.BillingItems[this.SelectedJewelryIndex].lstStoneSubCategoryData[subcat].SubCategoryId;
        this.onChangeStoneSubCategory(this.SelectedJewelryIndex,subcatId);
      }
     
      return true;
    });
  }
  onclickAddstone(index){
    if (this.IsCheckout) return false;
    this.BillingItems.map((item, i) => {
      if (i === index) {
        item.lstStoneSubCategoryData = this.getStoneSubCatagory;
        item.IsStoneEdit = true;
      }
    })
  }
  onChangeStoneSubCategory(index,data){ 
    this.IsMetal = false;
    this.SelectedJewelryIndex = +index;
    const CatogoryId:number = +data
    const otherData:JewelleryClassIdCatagoryAllDetails = { ClassId: -1, ClassName: "Others", JwelleryRatePerGram: [] }
    if (this.IsCheckout) return false;
    this.BillingItems.map((item, i) => {
      if (i === index) {
        if(CatogoryId > 0){
        item.lstStoneSubCategoryData.map((Catagogyitem, i) => {
         if( Catagogyitem.SubCategoryId ==  CatogoryId){
          item.lstStoneClassData =[ ...Catagogyitem.lstClassData , otherData];
          item.ProductStoneSubCategory = CatogoryId;
          item.ProductStoneClassId = item.lstStoneClassData[0].ClassId;
          this.onChangeStonePurity(index,item.ProductStoneClassId);
         }
        })
      }else{
        this.AddJewelleryDetails = new  JewelleryAddDetails();
        this.AddJewelleryDetails.ProductCategoryId = this.StoneTypeCatagoryID;
        this.openAddJewelryModal(false);
      }
      }
    })
  }
  onChangeStonePurity(index,data){
    this.IsMetal = false;
    this.SelectedJewelryIndex = +index;
    const classId= +data
    if (this.IsCheckout) return false;
    this.BillingItems.map((item, i) => {
      if (i === index) {
        if(classId > 0){
        item.lstStoneClassData.map((Catagogyitem, i) => {
         if( Catagogyitem.ClassId ==  classId){
          this.onChangeStoneRate(index,Catagogyitem.JwelleryRatePerGram)
         }
        })
        item.ProductStoneClassId = classId;
         item.ProductSubCategoryEdit = false;
        } else{
          this.AddJewelleryDetails = new  JewelleryAddDetails();
          this.AddJewelleryDetails.ProductCategoryId = this.StoneTypeCatagoryID;
          this.AddJewelleryDetails.id = this.BillingItems[this.SelectedJewelryIndex].ProductStoneSubCategory;
          const indexToUpdate = this.BillingItems.findIndex((item, i) => i === index);
          if (indexToUpdate !== -1 && this.AddJewelleryDetails.id > 0) {
            const categoryItem = this.BillingItems[indexToUpdate].lstStoneSubCategoryData.find(Catagogyitem => Catagogyitem.SubCategoryId === this.AddJewelleryDetails.id);
            if (categoryItem) {
                this.AddJewelleryDetails.SubCategoryName = categoryItem.SubCategoryName;
            }
          }
          this.openAddJewelryModal(false);
        }
      }
    })
   
  }
  onChangeProductSubCategory(index,data){
    this.IsMetal = true;
    this.SelectedJewelryIndex = +index;
    const CatogoryId:number = +data
    const otherData:JewelleryClassIdCatagoryAllDetails = { ClassId: -1, ClassName: "Others", JwelleryRatePerGram: [] }
    if (this.IsCheckout) return false;
    this.BillingItems.map((item, i) => {
      if (i === index) {
        if(CatogoryId > 0){
        item.lstSubCategoryData.map((Catagogyitem, i) => {
         if( Catagogyitem.SubCategoryId ==  CatogoryId){
          item.lstClassData =[ ...Catagogyitem.lstClassData, otherData];
         }
        })
        item.ProductSubCategory = CatogoryId;
        if(item.lstClassData && item.lstClassData.length > 1){
          const Selecteddata:number =  item.lstClassData.length - 2
          item.ProductClassId =(this.IsJewelryNewDataInsert)?  item.lstClassData[Selecteddata].ClassId : (item.lstClassData[1].ClassId > 0) ? item.lstClassData[1].ClassId : item.lstClassData[0].ClassId ;
          this.onChangeProductPurity(index,item.ProductClassId);
        }
        }else{
          this.AddJewelleryDetails = new  JewelleryAddDetails();
          this.AddJewelleryDetails.ProductCategoryId = this.MetalTypeCatagoryID;
          this.openAddJewelryModal(false);
        }
      }
    })
  }
  onChangeProductPurity(index,data){
    this.IsMetal = true;
    this.SelectedJewelryIndex = +index;
    const classId= +data
    if (this.IsCheckout) return false;
    this.BillingItems.map((item, i) => {
      if (i === index) {
        if(classId > 0){
        item.lstClassData.map((Catagogyitem, i) => {
         if( Catagogyitem.ClassId ==  classId){
          this.onChangeRate(index,Catagogyitem.JwelleryRatePerGram)
         }
        })
        item.ProductClassId = classId;
         item.ProductSubCategoryEdit = false;
        } else{
          this.AddJewelleryDetails = new  JewelleryAddDetails();
          this.AddJewelleryDetails.ProductCategoryId = this.MetalTypeCatagoryID;
          this.AddJewelleryDetails.id = this.BillingItems[this.SelectedJewelryIndex].ProductSubCategory;
          const indexToUpdate = this.BillingItems.findIndex((item, i) => i === index);
          if (indexToUpdate !== -1 && this.AddJewelleryDetails.id > 0) {
            const categoryItem = this.BillingItems[indexToUpdate].lstSubCategoryData.find(Catagogyitem => Catagogyitem.SubCategoryId === this.AddJewelleryDetails.id);
            if (categoryItem) {
                this.AddJewelleryDetails.SubCategoryName = categoryItem.SubCategoryName;
            }
          }
          this.openAddJewelryModal(false);
        }
      }
    })
   
  }
  onClickProductNetweight(index) {
    this.logService.info('BillingComponent', 'onClickProductNetweight()', 'on click Net Weight');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.ProductNet_weightEdit = (i === index);
      data.ProductAdditionalchargeEdit = data.ProductGross_weightEdit = data.ProductMaking_chargesEdit =  data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductNetweight(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('BillingComponent', 'onChangeProductNetweight()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Net_weight = EditAmount;
        item.Gross_weight = Math.max(item.Gross_weight, item.Net_weight + item.Stone_Weight);
        item.ProductNet_weightEdit = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  this.calculateTotalTaxAndPrice();
  }
  onClickProductMakingCharges(index) {
    this.logService.info('BillingComponent', 'onClickProductMakingCharges()', 'on click Making Charges');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.ProductMaking_chargesEdit =  (i === index);
      data.ProductAdditionalchargeEdit = data.ProductGross_weightEdit = data.ProductNet_weightEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductMakingCharges(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('BillingComponent', 'onChangeProductMakingCharges()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Making_charges = EditAmount;
        item.ProductMaking_chargesEdit = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  this.calculateTotalTaxAndPrice();
  }
  onClickProductGrossWeight(index) {
    this.logService.info('BillingComponent', 'onClickProductGrossWeight()', 'on click Gross Weight');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.ProductGross_weightEdit = (i === index);
      data.ProductMaking_chargesEdit =  data.ProductAdditionalchargeEdit =  data.ProductNet_weightEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductGrossweight(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('BillingComponent', 'onChangeProductGrossweight()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Gross_weight = EditAmount;
        item.ProductGross_weightEdit = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }

  }
  onClickProductAdditionalCharges(index) {
    this.logService.info('BillingComponent', 'onClickProductAdditionalCharges()', 'on click Additional Charges');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.ProductAdditionalchargeEdit = (i === index);
      data.ProductGross_weightEdit =  data.ProductNet_weightEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductAdditionalCharges(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('BillingComponent', 'onChangeProductAdditionalCharges()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Additionalcharge = EditAmount;
        item.ProductAdditionalchargeEdit = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  this.calculateTotalTaxAndPrice();
  }
  OnClickStoneRate(index) {
    this.logService.info('BillingComponent', 'OnClickStoneRate()', 'on click stone Rate');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.StoneRateEdit = (i === index);
      data.Stone_WeightEdit =  data.ProductGross_weightEdit =  data.ProductMaking_chargesEdit =  data.ProductAdditionalchargeEdit =  data.ProductNet_weightEdit =  data.IsRateEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeStoneRate(index,amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('BillingComponent', 'onChangeStoneRate()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.StoneRate = EditAmount;
        item.StoneRateEdit = false;
        this.calculateTotalTaxAndPrice();
      }
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  OnClickStoneWeight(index) {
    this.logService.info('BillingComponent', 'OnClickStoneWeight()', 'on click stone weight');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.Stone_WeightEdit = (i === index);
      data.StoneRateEdit =  data.ProductGross_weightEdit =  data.ProductMaking_chargesEdit =  data.ProductAdditionalchargeEdit =  data.ProductNet_weightEdit =  data.IsRateEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeStoneWeight(index,amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('BillingComponent', 'onChangeStoneWeight()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.Stone_Weight = EditAmount;
        item.Gross_weight = Math.max(item.Gross_weight, item.Net_weight + item.Stone_Weight);
        item.Stone_WeightEdit = false;
        this.calculateTotalTaxAndPrice();
      }
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onClickdeleteStonedetails(index){
    this.logService.info('BillingComponent', 'onClickdeleteStonedetails()', 'delete stone data ','index-', index);
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      if (i === index) {
        data.IsStoneEdit = false;
        data.lstStoneSubCategoryData =[];
        data.lstStoneClassData= [];
        data.ProductStoneSubCategory=0;
        data.ProductStoneClassId=0;
        data.Stone_Weight=0;
        data.StoneRate=0;
        data.StoneRateEdit = false;
        data.Stone_WeightEdit = false;
        data.Gross_weight = data.Net_weight + data.Stone_Weight;
        this.calculateTotalTaxAndPrice();
      }

    });
  }
  createMakingChargesTypeList(){
    this.MakingChargesType = [{Id:MakingChargesType.PerGm,Name:MakingChargesType[1]},
                              {Id:MakingChargesType.Flat,Name:MakingChargesType[2]}]
  }
  onChangeMakingChargesType(index,value){
    const Value = +value
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.MakingChargesId = Value
        if(MakingChargesType.Flat == Value){
        item.IsMakingChargesFlat = true;
        }else{
          item.IsMakingChargesFlat = false;
        }
        this.calculateTotalTaxAndPrice();
      }
    });
  }
  openAddJewelryModal(data:boolean){
    this.IsJeweleryDetails = data;
    this.openJeweleryModalBtn.nativeElement.click();
  }
 AddJewelleryData(){
  if (!this.flagUpdateRate) {
    let isAvailable = false;
    const subCategoryStoredList:JewellerySubCatagoryAllDetails[] = this.IsMetal ?[...this.getJewellerySubCatagory]:[...this.getStoneSubCatagory];
    const issubcatAvailable = subCategoryStoredList.findIndex(item => item.SubCategoryName === this.AddJewelleryDetails.SubCategoryName);
    if(issubcatAvailable>=0){
      const classStoredList:JewelleryClassIdCatagoryAllDetails[] =  subCategoryStoredList[issubcatAvailable].lstClassData
      isAvailable = classStoredList.some(item => item.ClassName === this.AddJewelleryDetails.ClassType);
    }
    if(isAvailable){
       alert("Entry already found. Enter unique data");
       return false;
    }
  }
  this.AllServices.AddJwelleryOtherData(this.AddJewelleryDetails).subscribe(data => {
    this.logService.log('BillingComponent', ' AddJewelleryData()', 'onSuccess', data);
    this.alertUtility.successAlert(Messsage.ADDED); 
    this.getCategoryDetailstoshow();
    this.IsJewelryNewDataInsert = true;
    this.SelectedclassId = +data
    if(this.IsMetal){
      this.getJwelleryAllDetails(this.MetalTypeCatagoryID);
    }else{
      this.getStoneAllDetails(this.StoneTypeCatagoryID);
    }
    this.getJewelleryItemPurity = [];
    ( this.flagUpdateRate) ? this.IsJeweleryDetails = true:this.functionUtil.closeModal(this.closeJeweleryModalBtn);
    const categoryItemIndex = this.JwelleryRates.findIndex(Catagogyitem => Catagogyitem.ProductSubCategory === this.AddJewelleryDetails.SubCategoryName && Catagogyitem.ProductClass === this.AddJewelleryDetails.ClassType);
    if (categoryItemIndex) {
      this.JwelleryRates[categoryItemIndex].IsUpdateRate = true;
    }
    
    return true;
  },
    error => {
      this.logService.error('BillingComponent', ' AddJewelleryData()', 'on Error', error)
      if ((error.status) || error.status === 0) {
        this.alertUtility.errorAlert(error.status);
      }
      return throwError(error)
    });
  }
  oncloseAddJewelryModel(){
    this.getJewelleryItemPurity = [];
    if(!this.flagUpdateRate){
      const subcatId = (this.BillingItems[this.SelectedJewelryIndex].ProductSubCategory)? this.BillingItems[this.SelectedJewelryIndex].ProductSubCategory: this.BillingItems[this.SelectedJewelryIndex].lstSubCategoryData[0].SubCategoryId;
      this.onChangeProductSubCategory(this.SelectedJewelryIndex,subcatId);
    }else{
      this.flagUpdateRate = false;
    }
  }
  onclickRateedit(index,data:JewelleryRate){
    this.logService.log('BillingComponent', ' onclickRateedit()', 'onClick', data);
    this.flagUpdateRate = true;
    this.AddJewelleryDetails = new  JewelleryAddDetails();
    if(data.ProductCategory == JewelleryName.Metal){
      this.AddJewelleryDetails.ProductCategoryId = this.MetalTypeCatagoryID
      this.IsMetal = true;
      this.getJewelleryItemSubCatagory = this.getJewellerySubCatagory.slice(0, -1);
    }else{
      this.AddJewelleryDetails.ProductCategoryId = this.StoneTypeCatagoryID;
      this.getJewelleryItemSubCatagory = this.getStoneSubCatagory.slice(0, -1);
    }
    this.AddJewelleryDetails.SubCategoryName =  data.ProductSubCategory;
    const categoryItem = this.getJewelleryItemSubCatagory.find(Catagogyitem => Catagogyitem.SubCategoryName ===  data.ProductSubCategory);
    if (categoryItem) {
      this.getJewelleryItemPurity = [...categoryItem.lstClassData];
    }
    this.AddJewelleryDetails.ClassType =  data.ProductClass;
    this.IsJeweleryDetails = false;
  }                                                       
  ShowSubCategoryName(){
    this.flagShowSubCategoryName =  !this.flagShowSubCategoryName 
  }
  ShowClassName(){
    this.flagShowClassName =  !this.flagShowClassName 
  }
  onClickSubCategoryName(data:JewellerySubCatagoryAllDetails){
    this.logService.log('BillingComponent', ' onClickSubCategoryName()', 'onClick', data);
    this.AddJewelleryDetails.SubCategoryName =  data.SubCategoryName;
    this.AddJewelleryDetails.id =  data.SubCategoryId;
    this.getJewelleryItemPurity = [...data.lstClassData];
    this.ShowSubCategoryName();
  }
  onClickClassName(data:JewelleryClassIdCatagoryAllDetails){
    this.logService.log('BillingComponent', ' onClickClassName()', 'onClick', data);
    this.AddJewelleryDetails.ClassType =  data.ClassName;
    this.ShowClassName();
  }
  getDateinputed(datedata){
    const dateParts = datedata.split('/');
    const month = parseInt(dateParts[0], 10) - 1;
    const day = parseInt(dateParts[1], 10) + 1;
    const year = parseInt(dateParts[2], 10); 
    let parsedDate = new Date(year, month, day);
    return (parsedDate)? parsedDate.toISOString().split('T')[0] : '';
  }
  ngOnDestroy() {
    this.logService.info('BillingComponent', 'ngOnDestroy()', 'On destroy component');
    this.functionUtil.closeModal(this.tour1CloseBtn);
    this.functionUtil.closeModal(this.tour2CloseBtn);
    this.functionUtil.closeModal(this.tour3CloseBtn);
    this.functionUtil.closeModal(this.closeBtn);
    this.functionUtil.closeModal(this.paymentCloseBtn);
    this.functionUtil.closeModal(this.closeDisModalBtn);
    this.functionUtil.closeModal(this.closeCreditModelBtn);
    this.functionUtil.closeModal(this.closeShipAddBtn);
    this.functionUtil.closeModal(this.CloseEwayModalBtn);
    this.functionUtil.closeModal(this.SearchServiceModalCloseBtn);
    this.functionUtil.closeModal(this.closeJeweleryModalBtn);
    this.functionUtil.closeModal(this.oncloseScanDataBtn);
    this.dataService.salesDraftIndex = null;
    this.dataService.IsSaleEdit = false;
    if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
  }


}
