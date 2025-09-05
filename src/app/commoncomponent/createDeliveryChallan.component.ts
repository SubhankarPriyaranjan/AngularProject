import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList,  } from '@angular/core';
import { AllService, PagerService, LogService, DataService } from 'app/_services';
import { Subscription, throwError } from 'rxjs';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { map } from 'underscore';
import {  Inventory, BillingSearchProduct,   InventorySearchProductDetails, BillingItemDetails, UserDetails, OrganisationDetails,  LoginData, Bill_Payment,  CustomerDetails, Address, Countries, States, Cities, Districts, BillingServicesTypeDetails} from 'app/_models';
import { UserType, ElementRef_Name, RandomItems_Array, Key_Name, CSS_STYLE_ClassName, Scroll_Property, Messsage, File_Size_Limit, currency, BillingUserType,  InvoiceType, TaxTypes } from 'app/constants/AllConstrants';
import { FormBuilder, FormGroup, Validators,  FormArray, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { Router, ActivatedRoute } from '@angular/router';
import { isNumeric } from 'rxjs/internal-compatibility';
import { AddUserComponent } from './addUser.component';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';
import { AddCustomerComponent } from './addCustomer.component';
import { BillingSelectedServices, ServicesDetails } from 'app/_models/service';
import { DeliveryChallan, DeliveryChallanResponseDetails, DelliveryChallanProductDetails, TransportDetails } from 'app/_models/deliveryChallan';

@Component({
  moduleId: module.id,
  templateUrl: 'createDeliveryChallan.component.html'
})

export class CreateDeliveryChallanComponent implements OnInit {
  @ViewChild(ElementRef_Name.SearchProductBtn, { static: true }) searchProductBtn: ElementRef;
  @ViewChild(ElementRef_Name.CloseBtn, { static: true }) closeBtn: ElementRef;
  @ViewChild(ElementRef_Name.ParentNode, { static: true }) parentNode: ElementRef;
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
  @ViewChild('lastElement', { static: true }) lastElement: ElementRef;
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
 @ViewChild('closeShipAddBtn', { static: false }) closeShipAddBtn: ElementRef;
 @ViewChild('addShipAddBtn', { static: false }) addShipAddBtn: ElementRef;
 @ViewChild('addCustomerEleRef',{ static: true }) addCustomerEleRef: AddCustomerComponent;
 @ViewChild('SearchServiceModalCloseBtn', { static: true }) SearchServiceModalCloseBtn: ElementRef;
 @ViewChild('addTransportBtn', { static: false }) addTransportBtn: ElementRef;
 @ViewChild('closeTransportModalBtn', { static: true }) closeTransportModalBtn: ElementRef;
 @ViewChildren('taxEle') taxEle: QueryList<ElementRef>;

  slideIndex = 1;
  pager: any = {};
  pagedItems: any[];
  items: any[];
  isLoading: boolean;
  RetailorDetails: UserDetails = null;
  SearchRetailersDetails:UserDetails[]=[];
  searchInventoryMessage: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  IsRetailerData: boolean;
  IsSearchProduct: boolean;
  inventoryDetails: Inventory[] = [];
  inventorySearchProductList: InventorySearchProductDetails[] = [];
  searchProductList: Inventory[];
  alphabet: any[];
  searchProductByImageList: BillingSearchProduct[];
  InventoryProductsByImage: any[];
  lastSelectedItem: BillingItemDetails = null;
  IsItemSelected: boolean;
  BillingItems: BillingItemDetails[] = [];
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
  TotalItemCost =0;
  TotalItemGst = 0;
  PreviousBalance: number = 0;
  GrandTotal: number = 0;
  Discount: number = 0;
  PromoDiscount: number = 0;
  IsCheckout: boolean;
  BillingDetails = new DeliveryChallan();
  BillingProductDetails: DelliveryChallanProductDetails[];
  orgDetails:OrganisationDetails = null;
  BillTransactionDetails: DeliveryChallanResponseDetails;
  logdata = new LoginData();
  managerName: string;
  searchRetailerMessage: string;
  form: FormGroup;
  shipAddForm:FormGroup;
  model = new Bill_Payment();
  paymentMethod: number;
  today: Date;
  dueDate: Date;
  invalideChequeDate: boolean;
  cashMethod: FormArray;
  chequeMethod: FormArray;
  onlineMethod: FormArray;
  prePaymentMethod: number;
  chequeMinDate: string;
  isflag = false;
  filesData: any[];
  frontChequeDetails:any = null;
  backChequeDetails:any = null;
  invalideChequeImage: boolean;
  frontChequePreviewUrl: any;
  backChequePreviewUrl: any;
  IsFrontChequeUploadFailed: boolean;
  backChequeUploadFailed: boolean;
  IsFrontChequeUploaded: boolean;
  backChequeUploaded: boolean;
  currency: currency;
  SelectedBillingItem: BillingItemDetails;
  SelectedBillingItemIndex: number;
  dtRadioBtnValue:number;
  dtTotalRadioBtnValue:number;
  promoCode:string;
  isApplyPromo: boolean;
  retailerTotalCredit: number;
  exceedTotalAmount: number;
  minAmountToPay: number;
  searchTerm:string;
  CustomerType:number;
  customerSearchTerm: string='';
  IsCustomerSearch: boolean;
  searchCustomerMessage: string;
  retailerId: number;
  searchCustomerDetails:CustomerDetails[]=[]
  CustomerDetails: CustomerDetails = null;
  IsCustomerData: boolean;
  BillingUserType:any;
  Cess: number = 0;
  NonGstTax: number = 0;
  IsTaxable:boolean;
  ReverseTax = 0;
  IsNonGst:boolean;
  InvoiceType:number;
  IsShipAdd:boolean;
  shipAddress =  new Address();
  country: Countries[];
  state: States[];
  city: Cities[];
  district: Districts[];
  IsInterState: boolean;
  IsInclusive = false;
  placeOfSupplyId:number;
  searchServicesTerm:string;
  searchServicesDetails: any[];
  SelectedServices:BillingSelectedServices[]=[];
  noSearchServiceData: boolean;
  totalServiceCost: number = 0;
  totalServiceTax: number =0;
  totalServiceCGST: number=0;
  totalServiceSGST: number=0;
  totalServiceIGST: number=0;
  totalServiceSubtotal: number=0;
  addTransportForm: FormGroup;
  transportModel = new TransportDetails();
  searchInventorySubscription:  Subscription;
  IsRestrictMode:boolean;
  billingMode: boolean;
  dicountOnEachIsChecked: boolean = false;
  discountOnEachInPercent: number;
  discountOnEachInAmount: number;
  TotalDiscount: number;
  totalDiscountChecked: boolean = false;
  totalDiscountInAmount: number;
  totalDiscountInPercent: number;
  TotalWithoutDiscount: number;
  isPerChange : boolean;
  StatesforPlaceofSupply:States[];
  isMrpUI:boolean;
  isSizeUI:boolean;
  isBrandUI:boolean;
  isModelNoUI:boolean;
  isColorUI:boolean;
  isMfgDateUI:boolean;
  isExpDateUI:boolean;
  noOfUIColumnSelected:number;
  ProductSize:string;

  constructor(
    private AllServices: AllService,
    private pagerService: PagerService,
    private functionUtil: FunctionUtils,
    private formBuilder: FormBuilder,
    private formvalidate: FormValidator,
    private logService: LogService,
    private router: Router,
    private activedRouter: ActivatedRoute,
    private dataService: DataService
  ) {
  }
  ngOnInit() {
    this.shipAddress.CountryId=101;
    this.ProductSize = "Enter Size";
  //  window.scrollTo(0, 0);
  //  this.openNextTour(2);
    this.getCountries();
    this.getStates();
    this.buildShipAddForm();
    this.IsRestrictMode=localStorage.getItem(Key_Name.IS_STRICT_MODE)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IS_STRICT_MODE))):false;
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
    }
    this.retailerId = UserType.Retailer;
    this.searchTerm = '';
    this.IsNonGst = false;
    this.IsTaxable = true;
    this.InvoiceType = InvoiceType.GST;
    this.managerName = this.logdata.Name;
    this.BillingUserType = BillingUserType;
    this.billingMode = localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE))):false;
    this.CustomerType = this.billingMode == false ? 2 : 1;
    // this.CustomerType = BillingUserType.Retailer;
    this.getItems();
    this.BillingDetails = new DeliveryChallan();
    this.IsRetailerData = false;
    this.IsSearchProduct = false;
    this.alphabet = this.iterateAlphabet();
    this.IsItemSelected = false;
    this.BillingItems = [];
    this.IsCheckout = false;
    this.searchInventoryMessage = '';
    this.searchRetailerMessage = '';
 //   this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
    this.buildForm();
    this.today = new Date();
  //  this.dueDate = new Date(this.today.setDate(this.today.getDate() - 90));
 //   this.chequeMinDate = this.today.toISOString().substr(0, 10);
    this.getOrgDetails();
    this.isflag = false;
    this.currency = FunctionUtils.getCurrency();
    this.dtRadioBtnValue = 1;
    this.dtTotalRadioBtnValue = 1;
    this.buildTransportForm();
    this.dicountOnEachIsChecked=false;
    this.discountOnEachInAmount=0;
    this.discountOnEachInPercent =0;
    this.TotalDiscount = 0;
    this.totalDiscountChecked=false;
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    this.isMrpUI = localStorage.getItem(Key_Name.isMrpUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isMrpUI))):false;
    this.isSizeUI = localStorage.getItem(Key_Name.isSizeUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isSizeUI))):false;
    this.isBrandUI = localStorage.getItem(Key_Name.isBrandUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isBrandUI))):false;
    this.isModelNoUI = localStorage.getItem(Key_Name.isModelNoUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isModelNoUI))):false;
    this.isColorUI = localStorage.getItem(Key_Name.isColorUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isColorUI))):false;
    this.isMfgDateUI = localStorage.getItem(Key_Name.isMfgDateUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isMfgDateUI))):false;
    this.isExpDateUI = localStorage.getItem(Key_Name.isExpDateUI)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.isExpDateUI))):false;
    const data = +localStorage.getItem(Key_Name.noOfUIColumnSelected);
    this.noOfUIColumnSelected = (localStorage.getItem(Key_Name.noOfUIColumnSelected))?(data):0;
  
    if( this.isMfgDateUI && this.isExpDateUI){
      this.noOfUIColumnSelected -= 2
    }else if(this.isMfgDateUI || this.isExpDateUI){
      this.noOfUIColumnSelected -= 1
    }
  }


  buildForm() {
    this.cashMethod = this.formBuilder.array([]);
    this.chequeMethod = this.formBuilder.array([]);
    this.onlineMethod = this.formBuilder.array([]);
    this.form = this.formBuilder.group({
      cashMethodGroup: this.cashMethod,
      chequeMethodGroup: this.chequeMethod,
      onlineMethodGroup: this.onlineMethod
    });
  }
 
buildShipAddForm(){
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

buildTransportForm(){
  this.addTransportForm = this.formBuilder.group({
    TransportId:['',Validators.required, this.formvalidate.alphanumericNameValidator()],
    Transportname:[''],
    Eway_No:[''],
    LRNo:['']
  })
}

  createCashFormGroup(): FormGroup {
    return this.formBuilder.group({
      Amount: [0, Validators.required, this.PositiveNumericValidation()],
    });
  }
  createChequeFormGroup(): FormGroup {
    return this.formBuilder.group({
      Cheque_No: ['', Validators.required, this.formvalidate.chequeNoValidator()],
      Bank: ['', Validators.required, this.formvalidate.nameValidator()],
      Cheque_Date: ['',Validators.required],
      PayTo: ['', Validators.required, this.formvalidate.nameValidator()],
      Cheque_Amount: [0, Validators.required, this.PositiveNumericValidation()],
    });
  }
  get address() {
    return this.shipAddForm.controls.Address as FormGroup;
  }

  getItems() {
    this.items = RandomItems_Array;
    this.setPage(1);
  }
  productNameClass(){
    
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
  OnClickMrp(index) {
    this.logService.info('CreateDeliveryChallanComponent', 'OnClickMrp()', 'on click Mrp');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.IsMrpEdit = (i === index);
      data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickFreeQty(index) {
    this.logService.info('CreateProformaInvoiceComponent', 'OnClickFreeQty()', 'on click Free Qty');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.IsFreeQtyClick = (i === index);
      data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsSizeEdit = false;

    });
   }
 onChangeFreeQty(index, amount){
    const qty = +amount;
    this.logService.log('CreateProformaInvoiceComponent', 'onChangeFreeQty()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.FreeProdQty = qty;
        item.IsFreeQtyClick = false;
      }      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  onChangeMrp(index, amount){
    if (this.IsCheckout) return false;
    const mrp = +amount;
    this.logService.log('CreateDeliveryChallanComponent', 'onChangeMrp()', 'index-', index, 'amount-', amount);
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
  OnClickSize(index) {
    this.logService.info('CreateDeliveryChallanComponent', 'OnClickSize()', 'on click Size');
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => {
      data.IsSizeEdit = (i === index);
      data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsMrpEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeSize(index, amount){
    if (this.IsCheckout) return false;
    const size = amount;
    this.logService.log('CreateDeliveryChallanComponent', 'onChangeSize()', 'index-', index, 'amount-', amount);
    this.BillingItems.map((item, i) =>{
      if (i === index) {
        item.productSize = size;
        item.IsSizeEdit = false;
      }
      
    });
  }

  setPage(page: number) {
    this.pager = this.pagerService.getPager(this.items.length, page, 2);
    this.pagedItems = this.items.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }
  onChangeCustomerType(){
    this.isflag = false;
    this.IsRetailerData = false;
    this.searchRetailerMessage = '';
    this.SearchRetailersDetails= [];
    this.RetailorDetails = null;
    this.IsCustomerSearch = false;
    this.searchCustomerMessage = '';
    this.IsCustomerData = false;
    this.CustomerDetails = null;
    this.searchCustomerDetails = [];
    this.BillingDetails.RetailerUserId ='';
    this.BillingDetails.CustomerId = 0;
    this.customerSearchTerm = '';

  }

  onChangePlaceOfSupply(){
    this.IsInterState = (this.orgDetails.Address.StateId != this.placeOfSupplyId) ;
  }
  searchRetailer(data) {
    this.IsRetailerData = false;
    this.RetailorDetails = null;
    this.isflag = true;
      this.searchRetailerMessage = this.stringUtility.loadingMessage;
      this.AllServices.SearchUserByUserTypeAndName(data,UserType.Retailer).subscribe(
        data => {
          this.logService.log( 'CreateDeliveryChallanComponent', ' searchRetailer()', 'on Success-', data);
          if (data.length > 0) {
            let proarry = [];
            this.SearchRetailersDetails = [];
            map(data, (item, i) => {
              if (item) {
                  proarry.push(new UserDetails(item));
              }
            });
            this.SearchRetailersDetails = proarry;
            this.logService.log( 'CreateDeliveryChallanComponent', ' searchRetailer()', 'retailer details-', this.SearchRetailersDetails);
            this.searchRetailerMessage = '';
        } else {
          this.logService.warn( 'CreateDeliveryChallanComponent', ' searchRetailer()', 'no retailers found', data);
          this.SearchRetailersDetails = [];
          this.searchRetailerMessage = this.stringUtility.unAvailableMessage;
        }
          return true;
        },
        error => {
          this.logService.error( 'CreateDeliveryChallanComponent', ' searchRetailer()', 'on Error', error);
          /*
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          */
          this.searchRetailerMessage = this.stringUtility.errorMessage;
          return throwError(error);
        });

  }
  onSelectRetailer(user){
    this.RetailorDetails = null;
    this.isflag = false;
    this.RetailorDetails ={...user};
    this.IsRetailerData = true;
    this.BillingDetails.BillUserType = BillingUserType.Retailer;
    this.BillingDetails.RetailerUserId = this.RetailorDetails.UserId;
    this.placeOfSupplyId = this.RetailorDetails.Address.StateId;
    const CountryId = this.RetailorDetails.Address.CountryId;
    this.getStatesforPlaceofSupply(CountryId);
  //  this.BillingDetails.ShipAddress = (!this.IsShipAdd)?(this.RetailorDetails.Address):(this.BillingDetails.ShipAddress);
    this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId) ;
  }
  openShipAddModel(){
    this.shipAddress = new Address();
    }

    OnClickRate(index){
      if (this.IsCheckout) return false;
      this.BillingItems.map((data, i) =>
      {
         data.IsRateEdit = (i === index);
         data.IsPackedQtyEdit =data.IsLooseQtyEdit = data.IsTaxEdit = data.IsMrpEdit = data.IsSizeEdit = data.IsFreeQtyClick = false;

      });
    }

    onClickShipAddress(){
      if(this.IsShipAdd){
        this.addShipAddBtn.nativeElement.click();
      }else{
        if( this.RetailorDetails){
          this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId) ;
          }else if(this.CustomerDetails)
          this.IsInterState = true;
      }

    }

  getCountries(): void {
    this.AllServices.getCountries().subscribe(
      data => {
        this.country = data;
      });
  }

  getStates() {

    if (this.shipAddress.CountryId !== 0) {

      this.AllServices.getStates(101).subscribe(data => {
        this.state = data
      });
    }
  }

  getDistricts() {
    if (this.shipAddress.StateId !== 0) {

      this.AllServices.getDistricts(this.shipAddress.StateId).subscribe(data => {
        this.district = data
      });
    }
  }

  getCity() {
    if (this.shipAddress.DistrictId !== 0) {

      this.AllServices.getCities(this.shipAddress.DistrictId).subscribe(data => {
        this.city = data
      });
    }
  }


  onChangeCountry() {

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
    if (this.shipAddress.DistrictId !== 0) {
      this.shipAddress.City = null;
      this.shipAddress.Pin = null;
      this.city = [];
      this.getCity();
    }
  }
  onChangeCity() {
    if (this.shipAddress.City !== 0)
      this.shipAddress.Pin = null;
  }

  onSubmitShipAdd(){
    this.BillingDetails.ShipAddress = {...this.shipAddress};
    this.closeShipAddBtn.nativeElement.click();

  }
  searchCustomer(){
    this.IsCustomerSearch = true;
    this.IsCustomerData = false;
    this.CustomerDetails = null;
    this.searchCustomerMessage = this.stringUtility.loadingMessage;
    this.AllServices.SearchCustomerUserMgnt(this.customerSearchTerm).subscribe(data =>{
      if(data.length){
        this.logService.log( 'CreateDeliveryChallanComponent', ' searchCustomer()', 'on Success', data);
        let proarry = [];
        this.searchCustomerDetails = [];
        map(data, (item, i) => {
          if (item) {
              proarry.push(new CustomerDetails(item));
          }
        });
        this.searchCustomerDetails = proarry;
        this.searchCustomerMessage = '';

      }else{
        this.logService.warn( 'CreateDeliveryChallanComponent', ' searchCustomer()', 'on Success', data);
        this.searchCustomerMessage = this.stringUtility.unAvailableMessage;
        // this.addCustomerModalBtn.nativeElement.click();
      }
    },
    error =>{
      this.searchCustomerMessage = this.stringUtility.errorMessage;
      this.logService.error( 'CreateDeliveryChallanComponent', ' searchCustomer()', 'on Error', error);
      return throwError(error);

    })
  }
  updateCustomerDetails(event){
      this.onSelectCustomer(event);
      /*
        this.customerSearchTerm  = String(event.Mobile_No);
      this.closeAddCustomerModal();
      this.searchCustomer();
      */
     
  }
  onSelectCustomer(user){
    this.IsCustomerSearch = false;
    this.CustomerDetails = {...user};
    this.IsCustomerData = true;
    this.customerSearchTerm = '';
    this.BillingDetails.BillUserType = BillingUserType.Custmer;
    this.BillingDetails.CustomerId = this.CustomerDetails.Id;
    this.placeOfSupplyId = this.orgDetails.Address.StateId;
    this.IsInterState = false;
    const CountryId = this.orgDetails.Address.CountryId;
    this.getStatesforPlaceofSupply(CountryId);
   // this.IsShipAdd = true;
   // this.onClickShipAddress();

  }
  openCustomerModel(){
   this.addCustomerEleRef.openCustomerModel();
  }

  searchInventoryProducts() {
    if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
    this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
    this.searchInventoryMessage = this.stringUtility.loadingMessage;
    this.searchInventorySubscription=this.AllServices.Search_InventoryDetailsOnStrictMode(this.searchTerm,this.IsTaxable,!this.IsNonGst,this.IsRestrictMode).subscribe(
      data => {
        this.inventorySearchProductList = [];
        if (data.length > 0) {
          this.logService.log( 'CreateDeliveryChallanComponent', '  searchInventoryProducts()', 'onSuccess', data)
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new InventorySearchProductDetails(item));
            }
          });
          this.inventorySearchProductList = proarry;
          this.inventorySearchProductList.sort(this.functionUtil.sortInventoryProductByName);
          this.logService.log( 'CreateDeliveryChallanComponent', '  searchInventoryProducts()', 'serch inventory details', this.inventorySearchProductList)
          this.searchInventoryMessage = '';
        } else {
          this.inventorySearchProductList = [];
          this.logService.warn( 'CreateDeliveryChallanComponent', '  searchInventoryProducts()', 'no items found', data)
          this.searchInventoryMessage = this.stringUtility.unAvailableMessage;
          //   this.alertUtility.errorAlert(this.message)
        }
        return true;
      },
      error => {
        this.logService.error( 'CreateDeliveryChallanComponent', '  searchInventoryProducts()', 'onError', error);
        /*
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        */
        this.searchInventoryMessage = this.stringUtility.errorMessage;
        return throwError(error);
      });


  }

  addItemToCart(data) {
    this.logService.log('CreateDeliveryChallanComponent', '  addItemToCart()', 'selected data', data)
    if (this.IsCheckout) return false;
    const item: InventorySearchProductDetails = {...data};
    let remaingQty = 0;
    let qty = 1;
    let totalQty = item.TotalQuantity;
    let isProductExist = false;
    item.totalTax = this.functionUtil.calculateTotalTaxPercentage(item.GstTypeId, item.GSTPercentage, item.Cess, item.NonGst_Tax);
    if (this.BillingItems.length) {
      this.BillingItems.map(data1 => {
        if (data1.ProductID === item.ProductId && data1.Rate === item.Sale_Price) {
          const value1 = data1.Quantity;
          const noOfUnitPerPacket = data1.NoOfUnitPerPacket;
          qty = 1 + value1;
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
    }
   // remaingQty = totalQty - qty;
  //  if (remaingQty >= 0) {
      if (!isProductExist) {
        this.lastSelectedItem = Object.assign(new BillingItemDetails(item));
        this.logService.log('CreateDeliveryChallanComponent', '   addItemToCart()', 'last selected items', this.lastSelectedItem)
        this.BillingItems.push(this.lastSelectedItem);
        this.IsItemSelected = true;
      }
      this.calculateDiscountOnEach();
      this.calculateTotalTaxAndPrice();
      this.logService.log('CreateDeliveryChallanComponent', '  addItemToCart()', 'billing data', this.BillingItems)
  //  } else {
  //    alert(Messsage.PRODUCT_EXHAUSTED);
   // }

  }

  calculateTotalTaxAndPrice() {
    const subTotals = [0];
    const sgst = [0];
    const cgst = [0];
    const igst = [0];
    const gst = [0];
    const cess = [0];
    const nonGstTax = [0];
    const discount = [0];
    const reverseTax=[0];
    if (this.BillingItems.length > 0) {
     
      this.BillingItems.forEach((item, i) => {
        let cgstPer =item.CGSTPercentage;
        let sgstPer=item.SGSTPercentage;
        let igstPer =item.IGSTPercentage;
        let gstPer=item.GSTPercentage;
        let cessPer =item.Cess;
        let nonGstPer = item.NonGst_Tax;
        if(!this.IsTaxable){
         cgstPer=0;
         sgstPer=0;
         igstPer=0;
         gstPer=0;
         cessPer=0;
         nonGstPer=0;
        }
        if(item.Quantity){
          item.InclusiveAmount = item.Rate * item.Quantity;
          item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
        // item.Amount = (this.IsInclusive)?(item.Rate * item.Quantity):(item.Base_Rate * item.Quantity)
        item.Amount = item.Base_Rate * item.Quantity;
        item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
        if(item.Discount_per > 0){
          item.Discount_Amount = ((item.Amount * item.Discount_per)/100)
        }else{
          item.Discount_Amount = item.Discount_PerQty *item.Quantity;
        }

       item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount,2);
        item.AmountWithDiscount = item.Amount - item.Discount_Amount;
     //   item.AmountWithDiscount = FunctionUtils.roundDecimal(item.AmountWithDiscount,2);
        }else{
          item.Amount = 0;
          item.AmountWithDiscount = 0;
          item.InclusiveAmount=0;
          item.Discount_Amount = 0;
        }
        const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.Amount, cgstPer, sgstPer,igstPer,gstPer,cessPer,nonGstPer, item.Discount_Amount, this.IsInclusive,item.GstTypeId);
        item.Subtotal = taxDetails.subTotal;
        item.GST_Amount = taxDetails.gstValue;
        item.CGST_Amount = taxDetails.cgstValue;
        item.SGST_Amount = taxDetails.sgstValue;
        item.IGST_Amount = taxDetails.igstValue;
        item.Tax_Amount = taxDetails.nonGstTaxValue;
        item.Cess_Amount = taxDetails.cessValue;
        item.BasePrice = taxDetails.basePrice;
        reverseTax.push(taxDetails.reverseGstValue);
        const totalTax =  taxDetails.gstValue + taxDetails.cessValue+taxDetails.nonGstTaxValue;
        item.InclusiveAmount = taxDetails.subTotal - item.Discount_Amount + totalTax;
        item.InclusiveAmount = FunctionUtils.roundDecimal(item.InclusiveAmount,2);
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
      const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst, gst,cess,nonGstTax, subTotals, discount,reverseTax);
      this.TotalItemCGST = totalTaxAndPriceDetails.cgstValue;
      this.TotalItemSGST = totalTaxAndPriceDetails.sgstValue;
      this.TotalItemIGST = totalTaxAndPriceDetails.igstValue;
      this.Cess = totalTaxAndPriceDetails.cessValue;
      this.ReverseTax =  totalTaxAndPriceDetails.reverseTaxValue;
      this.NonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
      this.TotalItemsubTotal = totalTaxAndPriceDetails.subTotals;
      this.TotalItemGst= totalTaxAndPriceDetails.gstValue;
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
      this.TotalWithoutRoundOff=0;
      this.TotalWithoutDiscount = 0;
      this.discountOnEachInAmount = 0;
      this.totalDiscountChecked = false;
      this.dicountOnEachIsChecked = false;
      this.totalDiscountInAmount = 0;
      this.totalDiscountInPercent = 0;
      
    }
    this.calculateTotal();

  }
  onChangeTotalDiscountPercent(){
    this.isPerChange = true;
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
    // this.calculateTotalTaxAndPrice();  
  }
  onChangeDiscountOnEachPercent(){
    if(this.discountOnEachInAmount < this.GrandTotal){
    this.discountOnEachInPercent = this.functionUtil.calculateTotalDiscountPercent(this.discountOnEachInAmount,this.subTotal).totalDiscountInPercent;
    this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountPercent(this.discountOnEachInAmount,this.subTotal).totalDiscountInAmount;
   }else{
    this.discountOnEachInPercent=0;
    this.discountOnEachInAmount =0;
    alert(Messsage.TotalDiscount_Amount_GreaterthanTotal);

   }
   this.calculateDiscountOnEach();  
  //  this.calculateTotalTaxAndPrice();  
  }
  calculateDiscountOnEach(){
    if(this.dicountOnEachIsChecked){
      if (this.BillingItems.length > 0) {
        this.BillingItems.forEach((item, i) => {
          if(item.Quantity > 0){
            item.Discount_Amount = this.discountOnEachInAmount;
           item.Discount_per = this.discountOnEachInPercent;
            const discountPerQty = ((this.dtTotalRadioBtnValue > 1)? 
                            (this.discountOnEachInAmount/item.Quantity):(this.discountOnEachInAmount/item.NoOfUnitPerPacket));
            item.Discount_PerQty=FunctionUtils.roundDecimal(discountPerQty,2);            
          }    
       
         }); 
         this.calculateTotalTaxAndPrice();  
        }
    }else{
      this.discountOnEachInPercent=0;
      this.discountOnEachInAmount =0;
    }
  }


  onClickTotalDiscount(){
 
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    this.calculateTotalTaxAndPrice();
}
onClickDiscountOnEachCheckbox(){
  if (this.BillingItems.length > 0) {
    this.BillingItems.forEach((item, i) => {
      if(item.Quantity > 0){
        item.Discount_Amount = 0;
         item.Discount_per = 0;
          item.Discount_PerQty =0;
          this.discountOnEachInPercent=0;
          this.discountOnEachInAmount =0;
          this.calculateTotalTaxAndPrice();              
        }           
      });}
}

  onChangePackedQuantity(index, inputValue) {
    let value = +inputValue;
    value = FunctionUtils.roundDecimal(value, 3);
    // if (FunctionUtils.IsInteger(value) && value > -1 ) {
    if (value >= 0 ) {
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
  onChangeLooseQuantity(index, inputValue) {
    let looseQty = +inputValue;
    looseQty = FunctionUtils.roundDecimal(looseQty, 3);
    // if (FunctionUtils.IsInteger(looseQty) && looseQty > -1) {
    if (looseQty >= 0) {
      const noOfUnitPerPkt = this.BillingItems[index].NoOfUnitPerPacket;
      if (looseQty >= noOfUnitPerPkt) {
     //   alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPkt)
        const val1 = Math.floor(looseQty / noOfUnitPerPkt);
        this.BillingItems[index].PackedQty += val1;
        looseQty = (looseQty % noOfUnitPerPkt);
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
  onCancelShipAdd(){
    this.IsShipAdd = false;
    this.shipAddress = new Address();
    if( this.RetailorDetails){
    this.IsInterState = (this.orgDetails.Address.StateId != this.RetailorDetails.Address.StateId) ;
    }else if(this.CustomerDetails)
    this.IsInterState = false;
  }
  closeShipAddModal(){
    this.shipAddForm.reset();
    this.shipAddress = new Address()
  }
  onChangeRate(index,amount){
    let newRate = 0;
    const rate = +amount;
    if ( FunctionUtils.IsPositiveNum(rate)) {
    this.BillingItems.map((item, i) => {
      if (i === index) {
        newRate = rate;
      
        if( this.IsTaxable){
          if(this.IsInclusive){
            item.Rate = newRate;
            item.Base_Rate = ((newRate * 100)/(100+item.totalTax));
          }else{
            item.Base_Rate = newRate;
            item.Rate = (item.Base_Rate + ((item.Base_Rate * item.totalTax)/100))
          }

        }else{
          item.Rate =item.Base_Rate = newRate;
        }
        item.PackedSalePrice = item.Rate * item.NoOfUnitPerPacket;
        item.PackedBaseSalePrice = item.Base_Rate * item.NoOfUnitPerPacket;
       item.Rate = FunctionUtils.roundDecimal(item.Rate,2);
       item.Base_Rate = FunctionUtils.roundDecimal(item.Base_Rate,2);
       item.PackedSalePrice = FunctionUtils.roundDecimal(item.PackedSalePrice,2);
       item.PackedBaseSalePrice = FunctionUtils.roundDecimal(item.PackedBaseSalePrice,2);
      item.IsRateEdit = false;
      }
    });

  }else{
    if(this.IsInclusive){
      newRate = this.BillingItems[index].Rate;
    }else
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
  onChangeTax(index,value,gstTypeId){
    let newTax = 0;
    const taxPer = +value;
    if ( FunctionUtils.IsPositiveNum(value) && taxPer > -1) {
    this.BillingItems.map((item, i) => {
      if (i === index) {
        newTax = taxPer;
      switch(item.GstTypeId){
        case TaxTypes.NonGST:{
          item.NonGst_Tax = newTax;
          break;
        }
        default :{
          item.GSTPercentage = newTax;
          item.IGSTPercentage = newTax;
          item.CGSTPercentage =item.SGSTPercentage =FunctionUtils.roundDecimal((newTax/2),2);
          break;
        }
      }
      item.totalTax = this.functionUtil.calculateTotalTaxPercentage(item.GstTypeId,item.GSTPercentage,item.Cess,item.NonGst_Tax);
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

  }else{
   newTax =(gstTypeId == TaxTypes.NonGST)?this.BillingItems[index].NonGst_Tax:this.BillingItems[index].GSTPercentage;;
    alert(Messsage.Invalid_Numeric_Msg);

  }
  this.taxEle.forEach((data1, k) => {
    if (k === index) 
      data1.nativeElement.value = newTax;
    
  });
  this.calculateTotalTaxAndPrice();

  }
  onClickTax(index){
    if (this.IsCheckout){
      return false;
    } else if(this.BillingItems[index].GstTypeId == TaxTypes.Exempted || this.BillingItems[index].GstTypeId == TaxTypes.NillRated || this.BillingItems[index].GstTypeId == TaxTypes.ZeroRated)
    {
      alert(Messsage.GstType_NilRated_Exempted_ZeroRated);
    return false;
    }
    this.BillingItems.map((data, i) =>
    {
       data.IsTaxEdit = (i === index);
       data.IsPackedQtyEdit =data.IsLooseQtyEdit = data.IsRateEdit  = data.IsSizeEdit = data.IsMrpEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeItemQuantity(index) {
    this.logService.log('CreateDeliveryChallanComponent', 'onChangeItemQuantity()', 'index-', index);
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
        // item.PackedQty = Math.floor(productQty / noOfUnitPerPacket);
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

  onLongPressBillingItem(index) {
    if (this.IsCheckout) return false;
    this.BillingItems[index].IsClick = !this.BillingItems[index].IsClick;
  }
  deleteBillingItem(index) {
    if (this.IsCheckout) return false;
    if (index != null) {
      this.BillingItems.splice(index, 1);
      this.calculateTotalTaxAndPrice();
    }
  }
  onAgreeCreditWarning(){
    this.PostBillingDetails();
  }
  onDisagreeCreditWarning(){
    this.onCancelCheckout()
  }
  onCheckoutBillingItemDetails() {
    this.isLoading = true;
    if ( this.BillingItems.length && (this.RetailorDetails || this.CustomerDetails)) {
    this.addTransportBtn.nativeElement.click();
    } else {
      if (!(this.RetailorDetails || this.CustomerDetails)) {
        alert(Messsage.Empty_Retailer_Detail);
      } else if (!this.BillingItems.length)
        alert(Messsage.Empty_Billing_Item);
      this.isLoading = false;
      return false;
    }
  }

  
PostBillingDetails(){
  this.BillingProductDetails = [];
  this.BillingItems.forEach(data => {
    if(data.Quantity){
    const productDetails:DelliveryChallanProductDetails = Object.assign(new DelliveryChallanProductDetails(data));
    productDetails.Amount = data.InclusiveAmount;
    productDetails.Rate = (this.IsInclusive)?data.Rate:data.Base_Rate;
    if(this.IsInterState){
      productDetails.CGST_Per = productDetails.SGST_Per=0;
      productDetails.CGST_Amount = productDetails.SGST_Amount = 0;
    }else{
      productDetails.IGST_Per =0;
      productDetails.IGST_Amount = 0;
    }
    this.BillingProductDetails.push(productDetails);
    }
  });
  this.SelectedServices.forEach(data => {
   
    const servicesDetails:BillingServicesTypeDetails = Object.assign(new BillingServicesTypeDetails(data));
    if(this.IsInterState){
      servicesDetails.CGSTAmount = servicesDetails.SGSTAmount = 0;
    }else{
      servicesDetails.IGSTAmount = 0;
    }
    servicesDetails.Cost = data.InclusiveCost;
    this.BillingDetails.ServiceTypeDetails.push(servicesDetails);
    
  });
  this.BillingDetails.placeofsupplyId = this.placeOfSupplyId;
 this.BillingDetails.ChallanDate = new Date(this.today + "UTC")
  this.BillingDetails.Sub_Total = this.subTotal;
  this.BillingDetails.TotalAmount = this.Total;
  this.BillingDetails.productDetails = this.BillingProductDetails;
  this.BillingDetails.IsInclusive =this.IsInclusive;
  this.BillingDetails.TransportDetails.RetailerUserId = this.BillingDetails.RetailerUserId;
  this.BillingDetails.TransportDetails.customerId = this.BillingDetails.CustomerId;
  this.BillingDetails.RoundUp= this.RoundOff;
  this.BillingDetails.DiscountOnTotal= this.Discount;
  if(this.CustomerType === BillingUserType.Retailer)
this.BillingDetails.ShipAddress = (this.IsShipAdd)?(this.BillingDetails.ShipAddress):(this.RetailorDetails.Address);
else{
  this.BillingDetails.ShipAddress = (this.IsShipAdd)?(this.BillingDetails.ShipAddress):(this.orgDetails.Address);
}
this.logService.log( 'CreateDeliveryChallanComponent', ' onCheckout()', 'billingDetails-', this.BillingDetails);
  this.AllServices.CreateDeliveryChallan(this.BillingDetails).subscribe(data => {
    this.logService.log( 'CreateDeliveryChallanComponent', ' onCheckout()', 'onSuccess', data)
    this.alertUtility.successAlert(Key_Name.SUBMIT)
  this.BillTransactionDetails = new DeliveryChallanResponseDetails();
    this.BillTransactionDetails.TransactionId = data.TransactionId;
    this.BillTransactionDetails.TransactionDate = data.TransactionDate;
    this.dataService.ChallanId = this.BillTransactionDetails.TransactionId;
    this.router.navigate(['../DeliveryChallanDetails'], { relativeTo: this.activedRouter });
  
    this.GrandTotal = this.Total;
    this.IsCheckout = true;
    this.BillingItems.forEach(item =>{
      item.IsClick = false;
      item.IsPackedQtyEdit = false;
      item.IsLooseQtyEdit = false;
      item.IsMrpEdit = item.IsSizeEdit = item.IsFreeQtyClick = false;
    });
    this.isLoading = false;
    return true;
  },
    error => {
      this.logService.error( 'CreateDeliveryChallanComponent', ' onCheckout()', 'onError', error);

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
}

  onCancelCheckout(){
    this.BillingItems = [];
    this.RetailorDetails = null;

    this.SearchRetailersDetails = [];
    this.calculateTotalTaxAndPrice();
    this.BillingDetails = new DeliveryChallan();
    this.isLoading = false;
    this.IsTaxable = true;
    this.searchTerm =''
    this.retailerTotalCredit = 0;
    this.exceedTotalAmount =0;
    this.IsShipAdd = false;
    this.shipAddress = new Address();
  }
  /*
  onCancelTransaction(){
      this.isLoading = true;
      if(confirm('Do you want to cancel Transaction?')){
      this.AllServices.CancelTransaction(this.BillTransactionDetails.TransactionId).subscribe(data =>{
        this.logService.log( 'CreateDeliveryChallanComponent', ' onCancelTransaction()', 'onSuccess', data)
        this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
        alert('Transaction cancel successfully');
        this.isLoading = false;
        this.IsCheckout = false;
        this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
        this.BillTransactionDetails = null;
        this.onCancelCheckout();
        return true;
      },
      error =>{
        this.logService.error( 'CreateDeliveryChallanComponent', ' onCancelTransaction()', 'onError', error)
        return throwError(error)
      });
    }else{
      this.isLoading = false;
      return false;
    }


  }
*/
 

  OnClickQty(index){
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) =>
    {
       data.IsPackedQtyEdit =data.IsLooseQtyEdit = (i === index);
       data.IsRateEdit  = data.IsMrpEdit = data.IsSizeEdit =false;

    });
  }


  OnClickPackedQty(index) {
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => data.IsPackedQtyEdit = (i === index) ? true : false);
  }
  OnClickLooseQty(index) {
    if (this.IsCheckout) return false;
    this.BillingItems.map((data, i) => data.IsLooseQtyEdit = (i === index) ? true : false);
  }
  onClickDiscount(item,index){
    if (this.IsCheckout) return false;
    this.SelectedBillingItem = {...item};
    this.dtRadioBtnValue = 1;
    this.dtTotalRadioBtnValue = 1;
    this.SelectedBillingItem.Discount_per = 0;
    this.SelectedBillingItem.Discount_Amount = 0;
    this.SelectedBillingItemIndex = index;
    this.discountModalBtn.nativeElement.click();
  }
  calculateDiscountAmount(value: number) {
  //  const ItemCost= (this.dtTotalRadioBtnValue > 1) ? this.SelectedBillingItem.Amount:(this.IsInclusive)? this.SelectedBillingItem.PackedSalePrice:this.SelectedBillingItem.PackedBaseSalePrice;
  const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedBillingItem.Base_Amount : this.SelectedBillingItem.PackedBaseSalePrice;  
  let perValue = ((ItemCost * value) / 100);
    perValue = FunctionUtils.roundDecimal(perValue, 2);
    return perValue;
}
resetDiscountDetails(){
       this.SelectedBillingItem.Discount_per = 0;
        this.SelectedBillingItem.Discount_Amount = 0;
        this.disPer.nativeElement.value =0;
        this.disAmount.nativeElement.value =  0;
        this.disPerAmount.nativeElement.value = 0;

}

onChangeDiscountType(){
  this.resetDiscountDetails();
  switch(this.dtRadioBtnValue){
    case 1:{
      this.disPer.nativeElement.value = this.SelectedBillingItem.Discount_per;
      this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(this.SelectedBillingItem.Discount_per);
      this.disPerAmount.nativeElement.value = this.SelectedBillingItem.Discount_Amount;
      this.disAmount.nativeElement.value =  0;
      break;
    }
    case 2:{
      this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(this.SelectedBillingItem.Discount_per);
      this.disAmount.nativeElement.value =  this.SelectedBillingItem.Discount_Amount;
      this.disPer.nativeElement.value = 0;
      this.disPerAmount.nativeElement.value = 0;
      break;
    }
    default:{
      this.resetDiscountDetails();
      break;
    }
  }
}
  dtDetails(event) {
    this.resetDiscountDetails();
    const radioBtnId = event.target.id;
    this.dtContents.nativeElement.childNodes.forEach(value => {
        if (radioBtnId === value.id) {
            this.functionUtil.changeClass(value);
        } else {
            value.classList.add('none');
        }
    });
    switch(this.dtRadioBtnValue){
      case 1:{
        this.SelectedBillingItem.Discount_per = this.calculateDiscountPercentage(this.SelectedBillingItem.Discount_Amount);
        this.disPer.nativeElement.value = this.SelectedBillingItem.Discount_per;
        this.disPerAmount.nativeElement.value = this.SelectedBillingItem.Discount_Amount;
        this.disAmount.nativeElement.value =  0;
        break;
      }
      case 2:{

        this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(this.SelectedBillingItem.Discount_per);
        this.disAmount.nativeElement.value =  this.SelectedBillingItem.Discount_Amount;
        this.disPer.nativeElement.value = 0;
        this.disPerAmount.nativeElement.value = 0;
        break;
      }
      default:{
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
onChangeInputValue(val,inputId){
  const value = +val
  this.logService.log('CreateDeliveryChallanComponent', 'onChangeInputValue', 'value-', value)
  this.logService.log('CreateDeliveryChallanComponent', 'onChangeInputValue', 'inputId-', inputId)
  let inputValue: number;
  switch (inputId) {

    case 'disPer': {
      this.logService.log('CreateDeliveryChallanComponent', 'onChangeInputValue', 'this.disPer', this.disPer);
      if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (value > 100)) {
          alert('please enter correct value');

          inputValue = 0;
          this.functionUtil.setDefaultInputValue(this.disPer);
      } else {
          inputValue = +value;
      //    inputValue = FunctionUtils.roundDecimal(inputValue, 2);
      }
      this.SelectedBillingItem.Discount_per = inputValue;
      this.SelectedBillingItem.Discount_Amount = this.calculateDiscountAmount(inputValue)
      break;
  }
  case 'disAmount': {
      this.logService.log('CreateDeliveryChallanComponent', 'onChangeInputValue', 'this.disAmount', this.disAmount);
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
    this.SelectedBillingItem.Discount_Amount = inputValue;
    this.SelectedBillingItem.Discount_per = disper;
      break;
  }
      default:{
        break;
      }
    }

}
onSaveDiscount(){
  
  this.BillingItems[this.SelectedBillingItemIndex].SelectedDiscountAmount = this.SelectedBillingItem.Discount_Amount;
  this.BillingItems[this.SelectedBillingItemIndex].Discount_per = this.SelectedBillingItem.Discount_per;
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
}
resetDisModal(){
  this.resetDiscountDetails();
  this.dtContents.nativeElement.childNodes.forEach(value => {
    if ( value.id === 'dtInPercentage') {
        this.functionUtil.changeClass(value);
    } else {
        value.classList.add('none');
    }
});
 // this.SelectedBillingItem = null;
  this.SelectedBillingItemIndex = -1;
}

applyPromo(){
  this.isApplyPromo = true;
  this.logService.log( 'CreateDeliveryChallanComponent', 'applyPromo()', 'promo params data-',this.BillingDetails.RetailerUserId.trim(),this.promoCode,this.Total);

  this.AllServices.ApplyPromotion(this.BillingDetails.RetailerUserId.trim(),this.promoCode,this.Total).subscribe(
    data =>{
      this.isApplyPromo = false;
      this.logService.error( 'CreateDeliveryChallanComponent', 'applyPromo()', 'onError-',data);
      return true;
    },
    error=>{
      this.isApplyPromo = false;
      this.logService.log( 'CreateDeliveryChallanComponent', 'applyPromo()', 'onError-',error);
    return throwError(error);
    }
  )

}

  getOrgDetails() {
    this.AllServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log( 'CreateDeliveryChallanComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
        }else{
          this.logService.warn( 'CreateDeliveryChallanComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error( 'CreateDeliveryChallanComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }

/*
 openBillPaymentModal() {
 //   this.invalideChequeDate = false;
  //  this.invalideChequeImage = false;
    this.buildForm();
    this.resetPaymentModel();
    this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
    this.cashMethod.push(this.createCashFormGroup());
    this.model.Amount =(this.minAmountToPay > 0) ? this.minAmountToPay:0;
    this.paymentDetailsDiv.nativeElement.childNodes.forEach((eleRef, i) => {
      if (i === 0) {
        this.functionUtil.changeHideClass(eleRef);
      } else {
        this.functionUtil.changeShowClass(eleRef)
      }
    });
  }
  resetPaymentModel() {
    this.invalideChequeDate = false;
    this.invalideChequeImage = false;
    this.model = new Bill_Payment();
    this.frontChequeDetails = null;
    this.backChequeDetails = null;
    this.frontChequePreviewUrl = null;
    this.backChequePreviewUrl = null;
    this.IsFrontChequeUploadFailed = false;
    this.backChequeUploadFailed = false;
    this.IsFrontChequeUploaded = false;
    this.backChequeUploaded = false;
  }
  onPayentOptChange(event) {
    if (this.paymentMethod === Payment_Method.Online) {
      alert(`Online ${Messsage.Invalid_Pay_Method}`);
      this.paymentMethod = this.prePaymentMethod;
      return false;
    }
    this.prePaymentMethod = this.paymentMethod;
    this.buildForm();
    this.resetPaymentModel();
    const radioBtnId = event.target.id;
    this.model.Amount =(this.minAmountToPay > 0) ? this.minAmountToPay:0;
    this.paymentDetailsDiv.nativeElement.childNodes.forEach(eleRef => {
      if (radioBtnId === eleRef.id) {
        this.functionUtil.changeHideClass(eleRef);
      } else {
        this.functionUtil.changeShowClass(eleRef);
      }
    });
    this.onChangePaymentMethod();
  }
  onChangePaymentMethod() {
    this.invalideChequeDate = false;
    switch (this.paymentMethod) {
      case Payment_Method.Cash: {
        this.cashMethod.push(this.createCashFormGroup());
        break;
      }
      case Payment_Method.Cheque: {
        this.invalideChequeDate = true;
        this.chequeMethod.push(this.createChequeFormGroup());
        this.invalideChequeImage = true;
        break;
      }
      case Payment_Method.Online: {
        break;
      }
      default: {
        break;
      }

    }

  }


  onChangeChequeDate(data: any) {
    this.model.Cheque_Date = new Date(data +"UTC")
    this.invalideChequeDate = (this.model.Cheque_Date < this.dueDate) ? true : false;
  }

  onCheckoutBill_Payment() {
    if(this.RetailorDetails)
    this.model.Retailer_UserId = this.RetailorDetails.UserId;
    else
    this.model.Retailer_UserId = '';

    this.model.Method_Id = this.paymentMethod;
    //  this.model.Payment_date = new Date(this.BillTransactionDetails.TransactionDate);
    this.logService.log( 'CreateDeliveryChallanComponent', ' onCheckoutBill_Payment()', 'model data detail', this.model)
    if ((this.GrandTotal > 0) && (this.model.Amount <= 0)) {
      alert(Messsage.Invalid_Received_Price);
      this.isLoading = false;
      return false;
    }
    else if(this.paymentMethod ===2 && !(this.frontChequeDetails && this.backChequeDetails)){
        alert('Please upload cheque');
        return false;
    }else{
      this.isLoading = true;
      this.AllServices.Bill_Payment(this.model).subscribe(data => {
        this.logService.log( 'CreateDeliveryChallanComponent', ' onCheckoutBill_Payment()', 'onSuccess', data);
        if(this.model.Method_Id === 2){
          this.uploadChequeFrontImage(this.frontChequeDetails,this.model.Cheque_No,this.BillTransactionDetails.TransactionId);
          this.uploadChequeBackImage(this.backChequeDetails,this.model.Cheque_No,this.BillTransactionDetails.TransactionId);
        }else{
          alert(Messsage.Payment_Submit_Msg);
          this.closePaymentModal();
        this.isLoading = false;
        this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
        this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
        }
        return true;
      },
        error => {
          this.logService.error( 'CreateDeliveryChallanComponent', ' onCheckoutBill_Payment()', 'on Error', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.isLoading = false;
          return throwError(error)
        });
    }

  }
  
  setDefaultValue(){
    this.model = new Bill_Payment();
  }
  closePaymentModal() {
    this.paymentCloseBtn.nativeElement.click();
  }

  onClickOpenDirectory(event){
    event.click();
    }
*/
    fileProgress(fileInput: any,id:number) {
      const fileData: File = <File>fileInput.target.files[0];
      if (fileData != null) {
          if ((fileData.type.match(/image\/*/))) {
              if (fileData.size > File_Size_Limit.ALL_IMAGE) {
                  alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
                  return false;
              } else {
               switch(id){
                 case 1:{
                   this.frontChequeDetails = fileData;
                  break;
                 }
                 case 2:{
                   this.backChequeDetails = fileData;
                  break;
                 }
                 default:{
                   break;
                 }
               }
              }
           //   this.previewChequeImage(fileData,id);
              this.invalideChequeImage = (this.frontChequeDetails && this.backChequeDetails) ? false : true;
              return true;
          } else {
                alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
              return false;
          }
      }
      return false;
  }
  /*
  previewChequeImage(fileData:File,id:number) {
    if (fileData.type.match('image.*')) {
        const reader = new FileReader();
        reader.readAsDataURL(fileData);
        reader.onload = (_event) => {
          switch(id){
            case 1:{
              this.frontChequePreviewUrl = reader.result;
             break;
            }
            case 2:{
              this.backChequePreviewUrl = reader.result;
             break;
            }
            default:{
              break;
            }
          }
        }
    }
}

  uploadChequeFrontImage(fileData:File,Id:string,BillNo:string){
    this.isLoading = true;
    this.AllServices.UploadChequeFrontImage(fileData,Id,BillNo)
    .subscribe(events => {
      this.IsFrontChequeUploadFailed = false;
      this.IsFrontChequeUploaded = true;
      this.logService.log( 'CreateDeliveryChallanComponent', 'uploadChequeFrontImage()', 'on Success ', events);
           if(this.IsFrontChequeUploaded && this.backChequeUploaded){
            alert(Messsage.Payment_Submit_Msg);
            this.closePaymentModal();
            this.isLoading = false;
            this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
            this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
            return true;
           }
    },
        error => {
         //   this.fileUploadProgress = '';
            this.logService.error( 'CreateDeliveryChallanComponent', 'uploadChequeFrontImage()', 'error inside upload cheque front image', error)
            if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
            }
            this.IsFrontChequeUploadFailed = true;
            this.IsFrontChequeUploaded = false;

            return throwError(error);

        });

  }
  uploadChequeBackImage(fileData:File,Id:string,BillNo:string){
    this.isLoading = true;
    this.AllServices.UploadChequeBackImage(fileData,Id,BillNo)
    .subscribe(events => {
              this.logService.log( 'CreateDeliveryChallanComponent', 'uploadChequeBackImage()', 'on Success ', events);

             this.backChequeUploadFailed = false;
             this.backChequeUploaded = true;
             if(this.IsFrontChequeUploaded && this.backChequeUploaded){
              alert(Messsage.Payment_Submit_Msg);
              this.isLoading = false;
              this.closePaymentModal();
              this.dataService.TransactionId = this.BillTransactionDetails.TransactionId;
              this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
              return true;
             }
    },
        error => {
         //   this.fileUploadProgress = '';
            this.logService.error( 'CreateDeliveryChallanComponent', 'uploadChequeBackImage()', 'error inside upload cheque front image', error)
            if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
            }
            this.backChequeUploadFailed = true;
            this.backChequeUploaded = false;
            return throwError(error);

        });

  }
  onRefreshUploadCheque(id){
    switch(id){
      case 1:{
        this.uploadChequeFrontImage(this.frontChequeDetails,this.model.Cheque_No,this.BillTransactionDetails.TransactionId);
       break;
      }
      case 2:{
        this.uploadChequeBackImage(this.backChequeDetails,this.model.Cheque_No,this.BillTransactionDetails.TransactionId);
       break;
      }
      default:{
        break;
      }
    }
  }
  */
  readMoreOfLastSelectedProd() {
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
    this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
  }


 openNextTour(tourNo: any) {
    this.logService.log('Createdeliverychallan', 'openNextTour()', 'tourNo: ', tourNo );
    switch (+tourNo) {
      case 1:
        this.functionUtil.setFocus(this.firstTourDiv.nativeElement);
        this.tour2CloseBtn.nativeElement.click();
        this.tour1StartBtn.nativeElement.click();
        break;
      case 2:
        this.functionUtil.setFocus(this.firstTourDiv.nativeElement);
        this.tour2StartBtn.nativeElement.click();
        break;
      case 3:
        this.functionUtil.setFocus(this.lastElement.nativeElement)
        this.tour1CloseBtn.nativeElement.click();
        this.tour3StartBtn.nativeElement.click();
        break;
      default:
        break;
    }

  }


  closeTourModel() {
    this.functionUtil.setFocus(this.topElement.nativeElement);
  }



  // Future Implelementation
  structureProductListAlphabetically() {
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
    const str = Key_Name.ALL_ALPHABET;
    const numbers = new Array();
    for (let i = 0; i < str.length; i++) {
      const nextChar = str.charAt(i);
      numbers.push(nextChar);
    }
    return numbers;
  }
  scrollToElement(index, id) {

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

resetSearchProductDetails(){
  //this.BillingDetails = new Billing();

  //  this.RetailorDetails = null;
  //  this.SearchRetailersDetails = [];

}

  onChangeIsTaxable(event) {
   const id:string = event.currentTarget.id;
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
        break;
      }
      default: {
        this.IsTaxable = true;
        this.IsNonGst = false;
        break;
      }
    }

    this.BillingDetails.IsTaxable = this.IsTaxable;
    this.BillingDetails.IsGstType = !this.IsNonGst;
    this.BillingItems = [];
    this.searchTerm = '';
    if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
    this.searchInventoryMessage='';
    this.inventorySearchProductList = [];
    this.IsItemSelected = false;
    this.calculateTotalTaxAndPrice();
    this.isLoading = false;
    
    this.retailerTotalCredit = 0;
    this.exceedTotalAmount =0;
    this.calculateSericeCharge();
  }

 onChangeIsNonGst(event){
  const value = event.currentTarget.checked;
  this.NonGstTax= value;
  this.resetSearchProductDetails();
 }

  openSearchProductModel() {
    this.searchProductBtn.nativeElement.click();
  }
  closeModel() {
    this.closeBtn.nativeElement.click();
  }

  onChangeInclusive(){
    this.calculateTotalTaxAndPrice();
    this.calculateSericeCharge();
  }


  PositiveNumericValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (this.GrandTotal > 0  && (!isNumeric(control.value) || !(FunctionUtils.number_test(control.value) > 0) )) { //

                resolve({ invalidPositiveNumeric: true });

          }else if(this.GrandTotal <= 0 && (!isNumeric(control.value) ||  !(FunctionUtils.number_test(control.value) >= 0))){
            resolve({ invalidPositiveNumeric: true });
          }else if(((this.exceedTotalAmount > 0)  &&  (control.value < this.minAmountToPay))){
            resolve({ invalidMinimumAmount: true });
          }else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  searchServices(){
    this.noSearchServiceData = true;
    this.AllServices.SearchServices(this.searchServicesTerm).subscribe(
      data => {
        if (data.length > 0) {
          this.logService.log( 'CreateDeliveryChallanComponent', ' searchServices()', 'onSuccess', data)
          const proarry = [];
          this.searchServicesDetails = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new ServicesDetails(item));
            }
          });
          this.searchServicesDetails = proarry;
        }else{
          this.logService.warn( 'CreateDeliveryChallanComponent', ' searchServices()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error( 'CreateDeliveryChallanComponent', ' searchServices()', 'onError', error);
        /*
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        */
      
        return throwError(error);
      });
  }
  onSelectServices(service){
    this.logService.log( 'CreateDeliveryChallanComponent', ' onSelectServices()', 'data - ', service);
    const selectedData:ServicesDetails={...service};
  const dublicateIndex = this.SelectedServices.findIndex(data1 => data1.Id === selectedData.Id)
   if(dublicateIndex < 0){
    const billingServicesDetails = new BillingSelectedServices();
    billingServicesDetails.Id = selectedData.Id;
   billingServicesDetails.Cost = selectedData.Cost;
   billingServicesDetails.Service_Name = selectedData.Service_Name;
   billingServicesDetails.Note = selectedData.Service_Details;
   billingServicesDetails.IsSelected = true;
   billingServicesDetails.GSTPercentage = selectedData.GSTPercentage;
   billingServicesDetails.exclusivePrice = selectedData.Cost;
   const gstPer = (this.IsTaxable)?selectedData.GSTPercentage:0
   let gstAmount = (selectedData.Cost * gstPer)/100;
   gstAmount = FunctionUtils.roundDecimal(gstAmount,2);
   billingServicesDetails.InclusiveCost = billingServicesDetails.Cost + gstAmount;
   this.SelectedServices.push(billingServicesDetails);
   this.calculateSericeCharge();
   }
  
    this.closeSearchServicesData();
  }
  updateServiceDetails(event){
    this.onSelectServices(event);
  }
 calculateSericeCharge(){
  const cost=[0];
  const gst=[0];
  const cgst=[0];
  const subtotal = [0];
  if(this.SelectedServices && this.SelectedServices.length){
  this.SelectedServices.forEach(data =>{
     const gstPer =(this.IsTaxable) ? data.GSTPercentage:0;
    let gstAmount=0;
    let cgstAmount=0;
    let totalCost=0;
if(this.IsInclusive){
  const price = data.InclusiveCost;
  data.exclusivePrice = ((price * 100)/(100+gstPer));
  data.exclusivePrice= FunctionUtils.roundDecimal(data.exclusivePrice,2);
  gstAmount= price - data.exclusivePrice;
  data.Cost =totalCost= price;
}else{
  const price = data.exclusivePrice;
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
  this.subTotal = this.TotalItemsubTotal + this.totalServiceSubtotal;
  this.CGST = this.TotalItemCGST + this.totalServiceCGST;
  this.SGST = this.TotalItemSGST + this.totalServiceSGST;
  this.IGST = this.TotalItemIGST + this.totalServiceTax;
  this.totalTaxPrice = this.TotalItemGst + this.totalServiceTax;
  this.Total = this.TotalItemCost + this.totalServiceCost;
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
  this.TotalWithoutRoundOff -= this.totalDiscountInAmount;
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
  if (this.IsCheckout) return false;
    this.SelectedServices.splice(index, 1);
   this.calculateSericeCharge();
  
 }

 onClickServiceCost(index){
  if (this.IsCheckout) return false;
  this.SelectedServices.map((data, i) =>
  {
     data.IsCostEdit = (i === index);
     data.IsNoteEdit = false;

  });
 }
 onChangeServiceCost(){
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
    this.calculateRoundOffAndTotal();  //with auto-roundoff
   }else{
     this.RoundOff= +roundOff || 0;
     this.RoundOff=FunctionUtils.roundDecimal(this.RoundOff,2);
     this.calculateRoundOffAndTotal(); //without roundoff
   }
   
 }
 onClickServiceNote(index){
  if (this.IsCheckout) return false;
  this.SelectedServices.map((data, i) =>
  {
     data.IsNoteEdit = ((i === index));
     data.IsCostEdit = false;

  });
 }
 
 onChangeServiceNote(){
  this.SelectedServices.map((data, i) =>
  {
     data.IsNoteEdit = false;
     data.IsCostEdit = false;

  });
 }
  closeSearchServicesData(){
    this.functionUtil.closeModal(this.SearchServiceModalCloseBtn);
    this.searchServicesDetails = [];
    this.noSearchServiceData = false;
    this.searchServicesTerm = '';
  }
  openTransportModel(){
    this.resetTransportModel();
    this.addTransportForm.reset();
  }
  onSaveTransportDetails(){
    this.BillingDetails.TransportDetails = {...this.transportModel};
    this.closeTransportModal();
    this.PostBillingDetails();
  }
  onCancelTransport(){
    this.resetTransportModel();
    this.isLoading = false;

  }
closeTransportModal(){
  this.functionUtil.closeModal(this.closeTransportModalBtn);
}
  resetTransportModel(){
    this.transportModel = new TransportDetails(); 

  }
  getStatesforPlaceofSupply(CountryId){
    if (CountryId !== 0) {

      this.AllServices.getStates(CountryId).subscribe(data => {
        this.logService.log('BillingComponent', 'getStates()', 'onSuccess', data);
        this.StatesforPlaceofSupply = data;
      });
    }
  }

  ngOnDestroy(){
    this.functionUtil.closeModal(this.tour1CloseBtn);
    this.functionUtil.closeModal(this.tour2CloseBtn);
    this.functionUtil.closeModal(this.tour3CloseBtn);
    this.functionUtil.closeModal(this.closeBtn);
    this.functionUtil.closeModal(this.paymentCloseBtn);
    this.functionUtil.closeModal(this.closeDisModalBtn);
    this.functionUtil.closeModal(this.closeCreditModelBtn);
    this.functionUtil.closeModal(this.closeShipAddBtn);
    this.functionUtil.closeModal(this.SearchServiceModalCloseBtn);
    if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
  }


}
