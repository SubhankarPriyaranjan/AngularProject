import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { throwError , Subscription } from 'rxjs';
import { AbstractControl, AsyncValidatorFn, FormArray, FormBuilder, FormGroup, Validators, } from '@angular/forms';
import { AllService, PagerService, LogService, DataService } from '../_services/index';
import {
  Common, PurchaseOrder, PODetails, LoginData, OrganisationDetails, SearchProductCostDetails, SuppliersDetails,
  Countries, States, Cities, Districts, Address,
  AddToInventoryProductDetails, AddToInventory, WarehouseDetails, RackDetails, ProductWarehouseDetails, WarehouseRack, SerialNumberDetails, SerialNo, PurchaseTransactionDetail, Purchase_Payment, BillingServicesTypeDetails, PurchaseEwayDetails, JewelleryAllDetails, JewellerySubCatagoryAllDetails, JewelleryClassIdCatagoryAllDetails, JewelleryCatagory, BatchNumberDetails, ProductWarehouseDetailsWithBatchlot,
  JewelleryAddDetails,
  JewelleryRate
} from '../_models/index';
import {  map } from 'underscore';
import { Router, ActivatedRoute } from '@angular/router';
import { Key_Name, Messsage, ROW_COUNT, PageNo, currency, InvoiceType, Status_Array, Status_Code, TaxTypes, Payment_Method, File_Size_Limit, Cheque_Side, MakingChargesType, JewelleryName } from 'app/constants/AllConstrants';
import { AlertUtility, FunctionUtils, StringUtility } from 'app/Utils';
import { DatePipe } from '@angular/common';
import { FormValidator } from 'app/validators/validators';
import { AddSupplierComponent } from './addSupplier.component';
import { AddProductComponent } from './addProduct.component';
import { isNumeric } from 'rxjs/internal/util/isNumeric';
import { LoaderService } from 'app/services/loader.service';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';
import { AddServicesComponent } from './addServices.component';
import { BillingSelectedServices, ServicesDetails } from 'app/_models/service';


@Component({
  moduleId: module.id,
  templateUrl: 'createPurchaseInvoice.component.html',
  providers: [DatePipe]
})



export class createPurchaseInvoiceComponent implements OnInit {
  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  @ViewChild('supplierDetails', { static: true }) supplierDetail: ElementRef;
  @ViewChild('modelpurchase', { static: true }) modalPurchase: ElementRef;
  @ViewChildren('packedQty') packedQty: QueryList<ElementRef>;
  @ViewChildren('looseQty') looseQty: QueryList<ElementRef>;
  @ViewChild('addSupplierchildCom', { static: true }) addSupplierchildComRef: AddSupplierComponent;
  @ViewChild('addProductChildComRef', { static: true }) addProductChildComRef: AddProductComponent;
  @ViewChild('addShipAddBtn', { static: false }) addShipAddBtn: ElementRef;
  @ViewChild('closeShipAddBtn', { static: false }) closeShipAddBtn: ElementRef;
  @ViewChild('singlePackedQty', { static: false }) singlePackedQty: ElementRef;
  @ViewChild('singleLooseQty', { static: false }) singleLooseQty: ElementRef;
  @ViewChild('wareHouse', { static: false }) wareHouse: ElementRef;
  @ViewChild('rackDetails', { static: false }) rackDetails: ElementRef;
  @ViewChild('rows', { static: false }) rows: ElementRef;
  @ViewChild('cols', { static: false }) cols: ElementRef;
  @ViewChild('warehouseInput', { static: false }) warehouseInput: ElementRef;
  @ViewChild('rackInput', { static: false }) rackInput: ElementRef;
  @ViewChild('rowsInput', { static: false }) rowsInput: ElementRef;
  @ViewChild('colsInput', { static: false }) colsInput: ElementRef;
  @ViewChildren('rateEle') rateEle: QueryList<ElementRef>;
  @ViewChildren('taxEle') taxEle: QueryList<ElementRef>;
  @ViewChild('discountModalBtn', { static: false }) discountModalBtn: ElementRef;
  @ViewChild('dtContents', { static: false }) dtContents: ElementRef;
  @ViewChild('disAmount', { static: false }) disAmount: ElementRef;
  @ViewChild('disPer', { static: false }) disPer: ElementRef;
  @ViewChild('disPerAmount', { static: false }) disPerAmount: ElementRef;
  @ViewChild('closeDisModalBtn', { static: false }) closeDisModalBtn: ElementRef;
  @ViewChild('invoiceTypeModalBtn', { static: false }) invoiceTypeModalBtn: ElementRef;
  @ViewChild('closeInvoiceTypeModalBtn', { static: false }) closeInvoiceTypeModalBtn: ElementRef;
  @ViewChild('serialNoInput', { static: false }) serialNoInput: ElementRef;
  @ViewChild('BatchIdInputQty', { static: false }) BatchIdInputQty: ElementRef;
  @ViewChild('BatchIdInput', { static: false }) BatchIdInput: ElementRef;
  @ViewChild('BatchIdMfgDate', { static: false }) BatchIdMfgDate: ElementRef;
  @ViewChild('BatchIdExpDate', { static: false }) BatchIdExpDate: ElementRef;
  @ViewChild('paymentCloseBtn', { static: false }) paymentCloseBtn: ElementRef;
  @ViewChild('paymentDetailsDiv', { static: false }) paymentDetailsDiv: ElementRef;
  @ViewChild('SearchServiceModalCloseBtn', { static: true }) SearchServiceModalCloseBtn: ElementRef;
  @ViewChild('addServicesEleRef', { static: true }) addServicesEleRef: AddServicesComponent;   
  @ViewChild('CloseEwayModalBtn', { static: false }) CloseEwayModalBtn: ElementRef;
  @ViewChild('AddEwayModalBtn', { static: false }) AddEwayModalBtn: ElementRef;
  @ViewChild('openJeweleryModalBtn', { static: true }) openJeweleryModalBtn: ElementRef;
  @ViewChild('closeJeweleryModalBtn', { static: true }) closeJeweleryModalBtn: ElementRef;
  public selectUndefinedOptionValue: any;
  model = new PurchaseOrder();
  common: Common[];
  pager: any = {};
  // paged items
  supplierDetails: any[] = [];
  pagedItems = [];
  logdata = new LoginData();
  isPurchaseEdit = false;
  txtName: any;
  prodtxt: any;
  isflag = false;
  isprodcutSearch = false;
  filterData: any[];
  supplier: SuppliersDetails;
  isSupplierAdded = false;
  today: string;
  date: Date = new Date();
  productData: any[];
  filterProductData: SearchProductCostDetails[] = [];
  productDataAdded: SearchProductCostDetails[] = [];
  isItemAdded = false;
  orgDetails: OrganisationDetails = null;
  totalTaxPrice: number = 0;
  subTotal: number = 0;
  TotalTaxableAmt: number = 0;
  GrandTotal: number = 0;
  Discount: number = 0;
  PromoDiscount: number = 0;
  Cess: number = 0;
  nonGstTax: number = 0;
  CGST: number = 0;
  SGST: number = 0;
  IGST: number = 0;
  totalItem: number;
  totalQuantity: number;
  managerName: string;
  isLoading: boolean;
  mPageNo: number;
  searchSupplierMsg = '';
  serachProductMsg = '';
  stringUtility = new StringUtility();
  productTerm: string;
  supplierTerm: string;
  myDate: any;
  totalPackedQty: number;
  totalLooseQty: number;
  currency: currency;
  ReverseTax = 0;
  IsGstType: number;
  InvoiceType: number;
  IsShipAdd: boolean;
  shipAddress = new Address();
  shipAddForm: FormGroup;
  country: Countries[];
  state: States[];
  city: Cities[];
  district: Districts[];
  IsInterState: boolean;
  IsInclusive = false;
  alertUtility = new AlertUtility();
  addToInventoryModel = new AddToInventory();
  purchaseOrderId: string;
  IsManufactureAndExpiryDateInValid: boolean;
  selectedProductDetails: SearchProductCostDetails;
  selectedIndex: number;
  WareHouseDetails: WarehouseDetails[];
  RackDetails: RackDetails[];
  isOpenRackDetails: boolean;
  RackRows: any[];
  RackCols: any[];
  open: boolean;
  WarehouseId: any[];
  RackId: any[];
  NoOfRows: any[];
  NoOfCols: any[];
  productWarehouseObj = new ProductWarehouseDetails();
  // productBatchNoObj = new BatchNumberDetails();
  productSerialNoObj = new SerialNumberDetails();
  productWarehouseDetails: ProductWarehouseDetails[] = [];
  productSerialNo: SerialNumberDetails[] = [];
  warehouseRackObj = new WarehouseRack();
  serialNo = new SerialNo();
  serialNumber: SerialNo[] = [];
  warehouseRack: WarehouseRack[] = [];
  productArray: any;
  dtRadioBtnValue: number;
  dtTotalRadioBtnValue: number;
  SelectedDisItemDetails: SearchProductCostDetails;
  IsTaxable:boolean;
  TotalWithoutRoundOff: number = 0;
  flagRoundOff: boolean = true;
  RoundOff: number = 0;
  isSupplierDataLoading: boolean;
  FlagAddSerialNo: boolean;
  FlagBatchID: boolean;
  flagIsEditBatchID:boolean = false;
  FlagWareHouse: boolean;
  quantitySerialNoBtn: number;
  slNoindex:number;
  flagIsEditSlNo:boolean = false;
  productName: string;
  productCode: string;
  totalDiscountChecked: boolean = false;
  dicountOnEachIsChecked: boolean = false;
  tdsIsChecked: boolean = false;
  tcsIsChecked: boolean = false;
  totalDiscountInAmount: number;
  totalDiscountInPercent: number;
  tdsInPercent: number;
  tcsInPercent: number;
  tdsInAmount: number;
  tcsInAmount: number;
  isPerTdsCheck : boolean = false;
  isPerTcsCheck : boolean = false;
  IsPerTotalDiscClick : boolean = false;
  TotalWithoutDiscount: number;
  discountOnEachInPercent: number;
  discountOnEachInAmount: number;
  TotalDiscount: number;
  IsCheckout: boolean = false;
  PurchaseTransactionDetails: PurchaseTransactionDetail;
  form: FormGroup;
  cashMethod: FormArray;
  chequeMethod: FormArray;
  onlineMethod: FormArray;
  invalideChequeDate: boolean;
  invalideChequeImage: boolean;
  paymentMethod: number;
  modelPayment = new Purchase_Payment();
  frontChequeDetails: any = null;
  backChequeDetails: any = null;
  prePaymentMethod: number;
  dueDate: Date;
  frontChequePreviewUrl: any;
  backChequePreviewUrl: any;
  IsFrontChequeUploadFailed: boolean;
  backChequeUploadFailed: boolean;
  IsFrontChequeUploaded: boolean;
  backChequeUploaded: boolean;
  taxType: any;
  isMrpUI:boolean;
  isSizeUI:boolean;
  isBrandUI:boolean;
  isModelNoUI:boolean;
  isColorUI:boolean;
  isMfgDateUI:boolean;
  isExpDateUI:boolean;
  noOfUIColumnSelected:number;
  ProductSize:string;
  searchServicesDetails: any[];
  noSearchServiceData: boolean;
  searchServicesTerm: string;
  SelectedServices: BillingSelectedServices[] = [];
  totalServiceCost: number = 0;
  totalServiceTax: number = 0;
  totalServiceCGST: number = 0;
  totalServiceSGST: number = 0;
  totalServiceIGST: number = 0;
  totalServiceSubtotal: number = 0;
  ewayDetails : PurchaseEwayDetails;
  colSpanNumber : number = 2;
  IsIndTypeJewellery : boolean;
  IsGrossWeight:boolean;
  IsNetWeight:boolean;
  IsMakingCharges:boolean;
  IsPurity:boolean;
  IsQty:boolean;
  IsOrnamentCatagory:boolean;
  IsStone:boolean;
  getJewelleryAlldetails:JewelleryAllDetails;
  getStoneAlldetails:JewelleryAllDetails;
  getJewellerySubCatagory:JewellerySubCatagoryAllDetails[] = [];
  getJewelleryPurity:JewelleryClassIdCatagoryAllDetails[] = [];
  getStoneSubCatagory:JewellerySubCatagoryAllDetails[] = [];
  getStonePurity:JewelleryClassIdCatagoryAllDetails[] = [];
  MakingChargesType:Common[]=[];
  IsLenthWidthColShow:boolean;
  getJewelleryCatatogydetails:JewelleryCatagory[] = [];
  MetalTypeCatagoryID : number;
  StoneTypeCatagoryID : number;
  ProductWarehouseDetailsWithBatchlot = new ProductWarehouseDetailsWithBatchlot();
  JwelleryRates:JewelleryRate[] = [];
  JwelleryRatesShow :string;
  AddJewelleryDetails = new  JewelleryAddDetails();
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
  searchInventorySubscription:  Subscription;
  IsAddProductSeparate : boolean;

  constructor(
    private allService: AllService,
    private formBuilder: FormBuilder,
    public formBuilder1: FormBuilder,
    private pagerService: PagerService,
    private router: Router,
    private activedRouter: ActivatedRoute,
    private logService: LogService,
    private functionUtil: FunctionUtils,
    private datePipe: DatePipe,
    private Formvalidate: FormValidator,
    public dataserve: DataService,
    private loaderService:LoaderService
  ) {
  }
  get address() {
    return this.shipAddForm.controls.Address as FormGroup;
  }
  buildShipAddForm() {
    this.shipAddForm = this.formBuilder.group({

      Address: this.formBuilder.group({
        Address1: ['', Validators.required],
        Address2: [''],
        CountryId: [0, Validators.required, this.Formvalidate.selectTagValidation()],
        StateId: [0, Validators.required, this.Formvalidate.selectTagValidation()],
        City: [0, Validators.required, this.Formvalidate.selectTagValidation()],
        District: [0, Validators.required, this.Formvalidate.selectTagValidation()],
        Pin: ['', Validators.required, this.Formvalidate.PinValidation()],
      }),
    });
  }



  ngOnInit(): void {
    this. createMakingChargesTypeList();
    this.IsTaxable= true;
    this.buildShipAddForm();
    this.getCountries();
    this.isLoading = false;
    this.isSupplierDataLoading = false;
    this.searchSupplierMsg = '';
    this.IsGstType = InvoiceType.GST;
    this.taxType = InvoiceType;
    this.serachProductMsg = '';
    this.mPageNo = PageNo;
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
    }
    this.managerName = this.logdata.Name;
    this.model = new PurchaseOrder();
    this.model.Details = [];
    this.getSuppliers();
    this.getOrgDetails();
    this.productTerm = '';
    this.supplierTerm = '';
    this.currency = FunctionUtils.getCurrency();
    this.InvoiceType = InvoiceType.GST;
    this.getWareHouseDetails();
    this.today = this.date.toISOString().substring(0, 10);
    this.dtRadioBtnValue = 1;
    this.dtTotalRadioBtnValue = 1;
    this.FlagAddSerialNo=false;
    this.FlagBatchID = false;
    this.FlagWareHouse = true;
    this.totalDiscountChecked=false;
    this.dicountOnEachIsChecked=false;
    this.tdsIsChecked=false;
    this.tdsInPercent = 0;
    this.tdsInAmount = 0;
    this.isPerTdsCheck = false;
    this.tcsIsChecked=false;
    this.tcsInPercent = 0;
    this.tcsInAmount = 0;
    this.isPerTcsCheck = false;
    this.IsPerTotalDiscClick = false;
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    this.discountOnEachInAmount=0;
    this.discountOnEachInPercent =0;
    this.TotalDiscount = 0;
    this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
    this.buildForm();
    this.dueDate = new Date(this.date.setDate(this.date.getDate() - 90));
    this.IsLenthWidthColShow=localStorage.getItem(Key_Name.IsLenthWidthColShow)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsLenthWidthColShow))):false;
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
    const data = +localStorage.getItem(Key_Name.noOfUIColumnSelected);
    this.noOfUIColumnSelected = (localStorage.getItem(Key_Name.noOfUIColumnSelected))?(data):0;
    this.noOfUIColumnSelected = (this.isMfgDateUI)? this.noOfUIColumnSelected - 1 :  this.noOfUIColumnSelected;
    this.noOfUIColumnSelected = (this.isExpDateUI)? this.noOfUIColumnSelected - 1 :  this.noOfUIColumnSelected;
    // this.colSpanNumber =(this.IsIndTypeJewellery)?7:2;
    this.colSpanNumber += this.noOfUIColumnSelected ;
    this.ProductSize = "Enter Size";
    this.ewayDetails = new PurchaseEwayDetails();
    this.getCategoryDetailsByIndustryid(1015);
    this.getCategoryDetailstoshow();
    this.IsJeweleryDetails = true;
    this.flagUpdateRate = false;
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
  createCashFormGroup(): FormGroup {
    return this.formBuilder.group({
      Amount: [0, Validators.required, this.PositiveNumericValidation()],
    });
  }
  createChequeFormGroup(): FormGroup {
    return this.formBuilder.group({
      Cheque_No: ['', Validators.required, this.Formvalidate.chequeNoValidator()],
      Bank: ['', Validators.required, this.Formvalidate.nameValidator()],
      Cheque_Date: ['', Validators.required],
      PayTo: ['', Validators.required, this.Formvalidate.nameValidator()],
      Cheque_Amount: [0, Validators.required, this.PositiveNumericValidation()],
    });
  }

  PositiveNumericValidation(): AsyncValidatorFn {
    this.logService.info('createPurchaseInvoiceComponent', 'PositiveNumericValidation()', 'positive numeric validation fn');
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (this.GrandTotal > 0 && (!isNumeric(control.value) || !(FunctionUtils.number_test(control.value) > 0))) { //
              // if(this.Total === 0 && (FunctionUtils.number_test(control.value) >= 0)) resolve(null);
            resolve({ invalidPositiveNumeric: true });
          } else if (this.GrandTotal <= 0 && (!isNumeric(control.value) || !(FunctionUtils.number_test(control.value) >= 0))) {
            resolve({ invalidPositiveNumeric: true });
          // } else if (((this.exceedTotalAmount > 0) && (control.value < this.minAmountToPay))) {
            resolve({ invalidMinimumAmount: true });
           }
          else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }

  onCheckoutPurchase_Payment() {
    this.logService.info('createPurchaseInvoiceComponent', 'onCheckoutPurchase_Payment()', 'on checkout Purchase payment');
    this.modelPayment.Supplier_UserId = this.model.Supplierid;
    this.modelPayment.Method_Id = this.paymentMethod;
    this.modelPayment.Invoiceno = +this.PurchaseTransactionDetails.InvoiceNo;
    this.logService.log('createPurchaseInvoiceComponent', ' onCheckoutPurchase_Payment()', 'model data detail', this.modelPayment)
    
    if (this.paymentMethod === Payment_Method.Cheque && !(this.frontChequeDetails && this.backChequeDetails)) {
      alert('Please upload cheque');
      return false;
    } else {
      this.isLoading = true;
      this.allService.Purchase_Payment(this.modelPayment).subscribe(data => {
        this.logService.log('createPurchaseInvoiceComponent', ' onCheckoutPurchase_Payment()', 'onSuccess', data);
        if (this.modelPayment.Method_Id === Payment_Method.Cheque) {
          this.uploadChequeFrontImage(this.frontChequeDetails, this.modelPayment.Cheque_No, this.PurchaseTransactionDetails.InvoiceNo,this.modelPayment.Bank);
          this.uploadChequeBackImage(this.backChequeDetails, this.modelPayment.Cheque_No, this.PurchaseTransactionDetails.InvoiceNo,this.modelPayment.Bank);
        } else {
        //  this.PostRetailerBalanceSheet();
         alert(Messsage.PurchasePayment_Submit_Msg);
          
          this.closePaymentModal();
          this.isLoading = false;
          this.dataserve.TransactionId = this.PurchaseTransactionDetails.InvoiceNo;
          this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
        }
        return true;
      },
        error => {
          this.logService.error('createPurchaseInvoiceComponent', ' onCheckoutPurchase_Payment()', 'on Error', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.isLoading = false;
          return throwError(error)
        });
    }

  }

  updateSupplierList(list: SuppliersDetails) {
    this.supplierDetails = [...this.supplierDetails, list];
  }

  async getSuppliers(pageNumber = PageNo, rowCount = ROW_COUNT) {
    this.searchSupplierMsg = this.stringUtility.loadingMessage;
    this.isSupplierDataLoading = true;
    if (pageNumber === 1) {
      this.supplierDetails = [];
    }
    this.allService.GetSuppliers(pageNumber, rowCount).subscribe(
      data => {
        if (data.length > 0) {
          this.logService.log('createPurchaseInvoiceComponent', 'getSuppliers()', 'onSuccess ', 'data-', data);
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new SuppliersDetails(item));
            }
          });
          this.supplierDetails = [...this.supplierDetails, ...proarry];
          this.logService.log('createPurchaseInvoiceComponent', 'getSuppliers()', 'onSuccess ', 'supplier data in local array-', this.supplierDetails);
          const totalRowCount = proarry[0].totalRowCount;
          let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
          if ((totalRowCount % ROW_COUNT) > 0) {
            ++totalPageCount;
          }
          if (++this.mPageNo <= totalPageCount) {
            this.getSuppliers(this.mPageNo, ROW_COUNT);
          } else {
            this.searchSupplierMsg = '';
            this.filterSupplierData();
            this.isSupplierDataLoading = false;
            //Reset to 1 once fetched
            this.mPageNo = 1;
          }
        } else {
          this.searchSupplierMsg = this.stringUtility.unAvailableMessage;
          this.logService.warn('createPurchaseInvoiceComponent', 'getSuppliers()', 'onSuccess ', 'data is empty, data-', data);
          this.isSupplierDataLoading = false;
        }
        return true;
      },
      error => {
        this.isSupplierDataLoading = false;
        if (pageNumber === 1) {

          this.searchSupplierMsg = this.stringUtility.errorMessage;
        } else
          this.searchSupplierMsg = '';

        this.logService.error('createPurchaseInvoiceComponent', 'getSuppliers()', 'getError()', 'onSuccess ', 'error details-', error);
        return throwError(error);
      });
  }

  getOrgDetails() {
    this.allService.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
          //  this.model.Organizationid = data[0].ID
          this.logService.log('createPurchaseInvoiceComponent', 'getOrgDetails()', 'onScuccess-', 'org details-', this.orgDetails)

        } else {
          this.logService.warn('createPurchaseInvoiceComponent', 'getOrgDetails()', 'onScuccess-', 'org details is null-', this.orgDetails)
        }
        return true;
      },
      error => {
        return throwError(error);
      });
  }

  onAddProduct() {
    this.addProductChildComRef.productTerm=this.productTerm;
    this.addProductChildComRef.SetupSearchProductModel();
  }
  onChangeIsGstType(event) {
    const id = event;
    switch (id) {
      case Key_Name.GST: {
        this.IsGstType = InvoiceType.GST;
        this.IsTaxable = true;
        break;
      }
      case Key_Name.NON_GST: {
        this.IsGstType = InvoiceType.NON_GST;
        this.IsTaxable = true;
        break;
      }
      case Key_Name.NON_TAXABLE: {
        this.IsGstType = InvoiceType.NON_TAXABLE;
        this.IsTaxable = false;
        this.IsInclusive=false;
        break;
      }
      default: {
        this.IsGstType = InvoiceType.GST;
        this.IsTaxable = true;
        break;
      }
    }
    this.productTerm = '';
    this.isItemAdded = false;
    this.isprodcutSearch = false;
    this.filterProductData = [];
    this.serachProductMsg = '';
    this.productDataAdded = [];
    this.model.Details = [];
    this.SelectedServices = [];
    this.calculateSericeCharge();
    // this.calculateTotalTaxAndPrice();

  }
  searchProdct(term = null) {
    //  if (!this.productTerm) {
    //    this.isprodcutSearch = false;
    //    return null;
    //  }
    // if (this.productTerm.length > 2) {
      if (this.IsCheckout) return false;
    if (term)
      this.productTerm = term;
    this.productTerm = this.functionUtil.splitString(this.productTerm).searchText
    this.filterProductData = [];
    this.isprodcutSearch = true;
    this.serachProductMsg = this.stringUtility.loadingMessage;
    if(this.searchInventorySubscription)
      this.searchInventorySubscription.unsubscribe();
    this.searchInventorySubscription = this.allService.SearchproductByNameAndCode(this.productTerm, this.IsGstType).subscribe(
      data => {
        this.logService.log('createPurchaseInvoiceComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'onScuccess-', 'product details-', data)
        if (data.length > 0) {
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new SearchProductCostDetails(item));

            }
          });
          this.serachProductMsg = '';
          this.filterProductData = proarry;
          this.logService.log('createPurchaseInvoiceComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'data in local array-', this.filterProductData)
        } else {
          this.serachProductMsg = this.stringUtility.unAvailableMessage;
        }
        return true;
      },
      error => {
        this.serachProductMsg = this.stringUtility.errorMessage;
        this.logService.log('createPurchaseInvoiceComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'onError-', 'error details-', error)
        return throwError(error);
      });
    // }
  }

  filterSupplierData() {
    if (this.supplierDetails.length) {
      const searchTermRegExp = new RegExp(this.supplierTerm, 'i')
      this.filterData = this.supplierDetails.filter((item) => {
        return ((item.id !== this.model.Supplierid) && ((searchTermRegExp.test(item.SupplierName)) || (searchTermRegExp.test(item.id))
          || (searchTermRegExp.test(item.ContactNo)) || (searchTermRegExp.test(item.EmailId))));
      });
    } else
      this.filterData = [];


  }
  resetPaymentModel() {
    this.logService.info('createPurchaseInvoiceComponent', 'resetDisModal() ', 'on reset payment modal');
    this.invalideChequeDate = false;
    this.invalideChequeImage = false;
    this.modelPayment = new Purchase_Payment();
    this.frontChequeDetails = null;
    this.backChequeDetails = null;
    this.frontChequePreviewUrl = null;
    this.backChequePreviewUrl = null;
    this.IsFrontChequeUploadFailed = false;
    this.backChequeUploadFailed = false;
    this.IsFrontChequeUploaded = false;
    this.backChequeUploaded = false;
  }
  openPurchasePaymentModal() {
    this.logService.info('createPurchaseInvoice', 'openPurchasePaymentModal()', 'open purchase Payment modal');
    this.buildForm();
    this.resetPaymentModel();
    this.paymentMethod  = this.prePaymentMethod = Payment_Method.Cash;
    this.cashMethod.push(this.createCashFormGroup());
    this.modelPayment.Amount =  this.GrandTotal;
    this.paymentDetailsDiv.nativeElement.childNodes.forEach((eleRef, index) => {
      if (index === 0) {
        this.functionUtil.changeHideClass(eleRef);
      } else {
        this.functionUtil.changeShowClass(eleRef)
      }
    });
  }

  onCancelCheckout() {
    if (confirm(Messsage.ClearData)) {
    this.logService.info('createPurchaseInvoiceComponent', 'onCancelCheckout()', 'on cancel Generate Purchase'); 
    this.supplierTerm = ''; 
    this.productTerm = '';
    this.supplier =  null;
    this.addToInventoryModel = null;
    this.addToInventoryModel = new AddToInventory();
    this.productDataAdded = [];
    this.model = null;
    this.model = new PurchaseOrder();
     this.onChangeIsGstType(Key_Name.GST);
    }else
    return false
    
  }

  onPayentOptChange(event) {
    this.logService.info('createPurchaseInvoiceComponent', 'onPayentOptChange() ', 'on change payment option');
    if (this.paymentMethod === Payment_Method.Online) {
      alert(`Online ${Messsage.Invalid_Pay_Method}`);
      this.paymentMethod = this.prePaymentMethod;
      return false;
    }
    this.prePaymentMethod = this.paymentMethod;
    this.buildForm();
    this.resetPaymentModel();
    const radioBtnId = event.target.id;
    this.modelPayment.Amount =  this.GrandTotal;
    // this.model.Amount = (this.minAmountToPay > 0) ? this.minAmountToPay : 0;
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
    this.logService.info('createPurchaseInvoiceComponent', 'onChangePaymentMethod() ', 'on change payment method');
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
    this.logService.info('createPurchaseInvoiceComponent', 'onChangeChequeDate() ', 'on change cheque date');
    this.modelPayment.Cheque_Date = new Date(data + "UTC")
    this.invalideChequeDate = (this.modelPayment.Cheque_Date < this.dueDate) ? true : false;
  }
  onSkipPayment(){
    this.closePaymentModal();
    this.dataserve.TransactionId = this.PurchaseTransactionDetails.InvoiceNo;
    this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
  }

  // cheque
  closePaymentModal() {
    this.paymentCloseBtn.nativeElement.click();
  }

  onClickOpenDirectory(event) {
    event.click();
  }

  fileProgress(fileInput: any, id: number) {
    const fileData: File = <File>fileInput.target.files[0];
    this.logService.log('createPurchaseInvoiceComponent', 'fileProgress()', 'file data-', fileData);
    if (fileData != null) {
      if ((fileData.type.match(/image\/*/))) {
        if (fileData.size > File_Size_Limit.ALL_IMAGE) {
          alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
          return false;
        } else {
          switch (id) {
            case Cheque_Side.Front: {
              this.frontChequeDetails = fileData;
              break;
            }
            case Cheque_Side.Back: {
              this.backChequeDetails = fileData;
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
    this.logService.log('createPurchaseInvoiceComponent', 'previewChequeImage()', 'file data-', fileData);
    if (fileData.type.match('image.*')) {
      const reader = new FileReader();
      reader.readAsDataURL(fileData);
      reader.onload = (_event) => {
        switch (id) {
          case Cheque_Side.Front: {
            this.frontChequePreviewUrl = reader.result;
            break;
          }
          case Cheque_Side.Back: {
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

  uploadChequeFrontImage(fileData: File, Id: string, BillNo: string, Bank:string) {
    this.logService.log('createPurchaseInvoiceComponent', 'uploadChequeFrontImage()', 'file data-', fileData);
    this.isLoading = true;
    this.allService.UploadChequeFrontImage(fileData, Id, BillNo,Bank)
      .subscribe(events => {
        this.IsFrontChequeUploadFailed = false;
        this.IsFrontChequeUploaded = true;
        this.logService.log('createPurchaseInvoiceComponent', 'uploadChequeFrontImage()', 'on Success ', events);
        if (this.IsFrontChequeUploaded && this.backChequeUploaded) {
         // this.PostRetailerBalanceSheet();
          alert(Messsage.PurchasePayment_Submit_Msg);
          this.closePaymentModal();
          this.isLoading = false;
          this.dataserve.TransactionId = this.PurchaseTransactionDetails.InvoiceNo;
          this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
          return true;
        }
      },
        error => {
          //   this.fileUploadProgress = '';
       //   this.isLoading = false;
          this.logService.error('createPurchaseInvoiceComponent', 'uploadChequeFrontImage()', 'error inside upload cheque front image', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.error);
          }
          this.IsFrontChequeUploadFailed = true;
          this.IsFrontChequeUploaded = false;
          return throwError(error);
        });
  }
  uploadChequeBackImage(fileData: File, Id: string, BillNo: string, Bank:string) {
    this.logService.log('createPurchaseInvoiceComponent', 'uploadChequeBackImage()', 'file data-', fileData);
    this.isLoading = true;
    this.allService.UploadChequeBackImage(fileData, Id, BillNo,Bank)
      .subscribe(events => {
        this.logService.log('createPurchaseInvoiceComponent', 'uploadChequeBackImage()', 'on Success ', events);

        this.backChequeUploadFailed = false;
        this.backChequeUploaded = true;
        if (this.IsFrontChequeUploaded && this.backChequeUploaded) {
           // this.PostRetailerBalanceSheet();
          alert(Messsage.PurchasePayment_Submit_Msg);
          this.closePaymentModal();
          this.isLoading = false;
          this.dataserve.TransactionId = this.PurchaseTransactionDetails.InvoiceNo;
          this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
          return true;
        }
      },
        error => {
          //   this.fileUploadProgress = '';
       //   this.isLoading = false;
          this.logService.error('createPurchaseInvoiceComponent', 'uploadChequeBackImage()', 'error inside upload cheque front image', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.error);
          }
          this.backChequeUploadFailed = true;
          this.backChequeUploaded = false;
          return throwError(error);
        });
  }
  onRefreshUploadCheque(id) {
    this.logService.info('createPurchaseInvoiceComponent', 'onRefreshUploadCheque()', 'on Refresh upload check');
    switch (id) {
      case Cheque_Side.Front: {
        this.uploadChequeFrontImage(this.frontChequeDetails, this.modelPayment.Cheque_No, this.PurchaseTransactionDetails.InvoiceNo,this.modelPayment.Bank);
        break;
      }
      case Cheque_Side.Back: {
        this.uploadChequeBackImage(this.backChequeDetails, this.modelPayment.Cheque_No, this.PurchaseTransactionDetails.InvoiceNo,this.modelPayment.Bank);
        break;
      }
      default: {
        break;
      }
    }
  }
  // cheque
  searchSupplier() {
    if (this.IsCheckout) return false;
    this.searchSupplierMsg=this.stringUtility.loadingMessage;
    this.isflag = true;
    if (!this.supplierTerm) {
      this.filterData = this.supplierDetails;
    }else
    this.filterSupplierData();
    if (!this.isSupplierDataLoading) {
      this.searchSupplierMsg = (!this.filterData.length) ? this.stringUtility.unAvailableMessage : '';
    }
    return this.filterData;
  }
  onClickShipAddress() {
    if (this.IsShipAdd) {
      this.addShipAddBtn.nativeElement.click();
    } else {
      this.model.ShipToPoAddress = null;
      //   if( this.supplier)
      //    this.IsInterState = (this.orgDetails.Address.StateId != this.supplier.Address.StateId) ;


    }
  }
  openShipAddModel() {
    this.shipAddress = new Address();
  }
  onCancelShipAdd() {
    this.IsShipAdd = false;
    this.shipAddress = new Address();
    //if( this.supplier)
    // this.IsInterState = (this.orgDetails.Address.StateId != this.supplier.Address.StateId) ;
  }
  closeShipAddModal() {
    this.shipAddForm.reset();
    this.shipAddress = new Address()
  }
  getCountries(): void {
    this.allService.getCountries().subscribe(
      data => {
        this.country = data;
      });
  }

  getStates() {

    if (this.shipAddress.CountryId !== 0) {

      this.allService.getStates(this.shipAddress.CountryId).subscribe(data => {
        this.state = data
      });
    }
  }

  getDistricts() {
    if (this.shipAddress.StateId !== 0) {

      this.allService.getDistricts(this.shipAddress.StateId).subscribe(data => {
        this.district = data
      });
    }
  }

  getCity() {
    if (this.shipAddress.DistrictId !== 0) {

      this.allService.getCities(this.shipAddress.DistrictId).subscribe(data => {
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

  onSubmitShipAdd() {
    this.model.ShipToPoAddress = {...this.shipAddress};
    //  this.IsInterState = (this.orgDetails.Address.StateId != this.model.ShipToPoAddress.StateId) ;
    this.closeShipAddBtn.nativeElement.click();

  }
  onSupplierSelect(data) {
    this.supplierTerm = '';
    this.isflag = false;
    this.isSupplierAdded = true;
    this.supplier = {...data};
    this.model.Supplierid = data.id;

    this.IsInterState = (this.orgDetails.Address.StateId != this.supplier.Address.StateId);
    // this.closeSupplier();
    // this.openModal();
  }
  IsPositiveInteger(number: number) {
    return Number.isInteger(number) && number > 0;
  }

  onProductSelect(data: any) {
    const poData: SearchProductCostDetails = {...data};
    poData.Unit_Sqft = 0;
    poData.Length_ft = 0;
    poData.Length_inch = 0;
    poData.Width_ft = 0;
    poData.Width_inch = 0;
    poData.StoneRate = 0;
    poData.Stone_Weight = 0;
    poData.Net_weight = 0;
    poData.Making_charges = 0;
    poData.Gross_weight = 0;
    poData.Additionalcharge = 0;
    poData.ProductStoneCategory = 78;
    poData.ProductCategory = 77;
    poData.lstSubCategoryData=[...this.getJewellerySubCatagory];
    poData.MakingChargesType=[...this.MakingChargesType];
    poData.MakingChargesId = MakingChargesType.PerGm;
    poData.lstClassData =[];
    poData.lstStoneSubCategoryData =[];
    poData.lstStoneClassData =[];
    this.isprodcutSearch = false;
    this.productTerm = '';
    let IsProductExist = false;
    poData.totalTax=this.functionUtil.calculateTotalTaxPercentage(poData.GstTypeId,poData.GSTPercentage, poData.Cess,poData.NonGst_Tax);
    if(!this.IsAddProductSeparate){
    if (this.productDataAdded.length) {
      this.productDataAdded.forEach(data1 => {
        if (data1.ProductId === poData.ProductId && data1.BasePricePerUnit === poData.BasePricePerUnit) {
          data1.LooseQty += 1;
          IsProductExist = true;
          data1.POQuantity = ((data1.PackedQty * data1.noOfUnitPerPacket) + data1.LooseQty);
          data1.ItemCost = (data1.POQuantity * data1.BasePricePerUnit);
          data1.ItemCost = FunctionUtils.roundDecimal(data1.ItemCost, 2);
       //   data1.totalTax = this.functionUtil.calculateTotalTaxPercentage(data1.GstTypeId,data1.GSTPercentage, data1.Cess,data1.NonGst_Tax);
        }
      
      });
    }}
    if (!IsProductExist) {
      this.productDataAdded.push(poData);
      const obj = {
        ProductID: poData.ProductId,
        ProductName: poData.Name,
        ProductCode: poData.ProductCode,
        OrderPrice: poData.ItemCost,
        TolerancePercentage: poData.TolerancePercentage,
        ProductDesc: poData.Description,
        CGSTPercentage: poData.CGSTPercentage,
        SGSTPercentage: poData.SGSTPercentage,
        IGSTPercentage: poData.IGSTPercentage,
        GSTPercentage: poData.GSTPercentage,
        ProductImagePath: poData.ImagePath,
        Discount: poData.Discount,
        NoOfUnitPerPacket: poData.noOfUnitPerPacket,
        IsPackaged: poData.IsPackaged,
        Cess: poData.Cess,
        NonGst_Tax: poData.NonGst_Tax,
        GstTypeId: poData.GstTypeId,
        GstTypeName: poData.GstTypeName,
        HSNCode: poData.HSNCode,
        MRP: poData.MRP,
        ProductSize: poData.ProductSize,
        FreeProdQty: poData.ProductSize,
        // Length_ft : poData.Length_ft,
        // Length_inch : poData.Length_inch,
        // Width_ft : poData.Width_ft,
        // Width_inch : poData.Width_inch,

      }

      this.model.Details.push(new PODetails(obj));

      // console.log(this.model);
      this.isItemAdded = true;
    }
    this.calculateDiscountOnEach();  
    this.calculateTotalTaxAndPrice();
    poData.remainingBatchNoQty = poData.POQuantity;
    this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity =  poData.remainingBatchNoQty;  

  }

  onClickIsInclusive() {
    this.calculateTotalTaxAndPrice()
  }

  calculateTotalTaxAndPrice() {
    const subTotals = [0];
    const sgst = [0];
    const cgst = [0];
    const igst = [0];
    const gst = [0];
    const nonGstTax = [0];
    const cess = [0];
    const totalQuantity = [0];
    const discount = [0];
    const totalPackedQty = [0];
    const totalLooseQty = [0];
    const reverseTax = [0];
    this.logService.log('createPurchaseInvoiceComponent', 'calculateTotalTaxAndPrice()', 'calculate product details-', this.productDataAdded)
    if (this.productDataAdded.length > 0) { 
      this.productDataAdded.forEach((item, i) => {
        if(item.POQuantity > 0){
          if(this.IsIndTypeJewellery){
            const Making_charges = (item.IsMakingChargesFlat) ? item.Making_charges :(item.Making_charges * item.Net_weight);
            const amountFromStone = item.StoneRate*item.Stone_Weight
            item.Net_weight = FunctionUtils.roundDecimal(item.Net_weight, 3); 
            item.InclusiveItemCost = (item.IsStoneEdit)? ((item.PurchaseCostPerUnit * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.PurchaseCostPerUnit * item.Net_weight)+Making_charges+item.Additionalcharge);
            item.InclusiveItemCost = item.InclusiveItemCost - item.Discount_Amount;
            item.ItemCost = ((item.IsStoneEdit)? ((item.BasePricePerUnit * item.Net_weight)+Making_charges+item.Additionalcharge)+amountFromStone :((item.BasePricePerUnit * item.Net_weight)+Making_charges+item.Additionalcharge));
            item.ItemCost = FunctionUtils.roundDecimal(item.ItemCost, 2);

            item.Discount_Amount=(item.Discount > 0)?((item.ItemCost * item.Discount)/100):item.Discount_PerQty *item.POQuantity;
            item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount, 2);
          }else if(this.IsLenthWidthColShow){
            item.POQuantity = FunctionUtils.roundDecimal(item.POQuantity, 3);
            item.Unit_Sqft = FunctionUtils.roundDecimal(item.Unit_Sqft, 3);
            item.Total_Sqft = item.POQuantity * (item.Unit_Sqft ? item.Unit_Sqft: 1);
            item.Total_Sqft = FunctionUtils.roundDecimal(item.Total_Sqft, 3);
            item.InclusiveItemCost = item.PurchaseCostPerUnit * item.Total_Sqft;
            item.InclusiveItemCost = item.InclusiveItemCost- item.Discount_Amount;
            item.ItemCost = (item.BasePricePerUnit * item.Total_Sqft);
            item.ItemCost = FunctionUtils.roundDecimal(item.ItemCost, 2);
      
            item.Discount_Amount=(item.Discount > 0)?((item.ItemCost * item.Discount)/100):item.Discount_PerQty *item.Total_Sqft;
            item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount, 2);
          }
          else{
            item.POQuantity = FunctionUtils.roundDecimal(item.POQuantity, 3);
        item.InclusiveItemCost = item.PurchaseCostPerUnit * item.POQuantity;
        item.InclusiveItemCost = item.InclusiveItemCost- item.Discount_Amount;
        // item.ItemCost = (this.IsInclusive)?(item.PurchaseCostPerUnit * item.POQuantity):(item.BasePricePerUnit * item.POQuantity)
        item.ItemCost = item.BasePricePerUnit * item.POQuantity;
        item.ItemCost = FunctionUtils.roundDecimal(item.ItemCost, 2);
  
        item.Discount_Amount=(item.Discount > 0)?((item.ItemCost * item.Discount)/100):item.Discount_PerQty *item.POQuantity;
        item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount, 2);
          }
      }else{
        item.InclusiveItemCost=0;
        item.ItemCost=0;
        item.Discount_Amount=0;
      }  
      if(!this.IsTaxable){
        item.CGSTPercentage=0;
        item.SGSTPercentage=0;
        item.IGSTPercentage=0;
        item.GSTPercentage=0;
        item.Cess=0;
        item.NonGst_Tax=0;
      }
        const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.ItemCost, item.CGSTPercentage, item.SGSTPercentage, item.IGSTPercentage, item.GSTPercentage, item.Cess, item.NonGst_Tax, item.Discount_Amount, this.IsInclusive, item.GstTypeId)      
        let itemQty = ((item.PackedQty * item.noOfUnitPerPacket) + item.LooseQty);
        itemQty= FunctionUtils.roundDecimal(itemQty, 3);
        item.PackedQty= FunctionUtils.roundDecimal(item.PackedQty, 3);
        totalPackedQty.push(item.PackedQty);
        item.LooseQty= FunctionUtils.roundDecimal(item.LooseQty, 3);
        totalLooseQty.push(item.LooseQty);
        totalQuantity.push(itemQty);
        const discountValue = item.Discount_Amount;
        discount.push(discountValue);
        cgst.push(taxDetails.cgstValue);
        sgst.push(taxDetails.sgstValue);
        igst.push(taxDetails.igstValue);
        cess.push(taxDetails.cessValue);
        reverseTax.push(taxDetails.reverseGstValue);
        nonGstTax.push(taxDetails.nonGstTaxValue);
        subTotals.push(taxDetails.subTotal);
        item.SubTotal = taxDetails.subTotal;
        gst.push(taxDetails.gstValue);
        item.CESS_Amount = taxDetails.cessValue;
        item.CGST_Amount = taxDetails.cgstValue;
        item.SGST_Amount = taxDetails.sgstValue;
        item.IGST_Amount = taxDetails.igstValue;
        item.GST_Amount = taxDetails.gstValue;
        item.Tax_Amount = taxDetails.nonGstTaxValue;
        item.Base_price = taxDetails.basePrice;
        const totalTax = taxDetails.gstValue + taxDetails.cessValue + taxDetails.nonGstTaxValue;
        item.InclusiveItemCost = taxDetails.subTotal - item.Discount_Amount + totalTax;
        item.InclusiveItemCost = FunctionUtils.roundDecimal(item.InclusiveItemCost, 2);

      });
      const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst, gst, cess, nonGstTax, subTotals, discount, reverseTax);

      this.CGST = totalTaxAndPriceDetails.cgstValue + this.totalServiceCGST;
      this.SGST = totalTaxAndPriceDetails.sgstValue + this.totalServiceSGST;
      this.IGST = totalTaxAndPriceDetails.igstValue+ this.totalServiceTax;
      this.ReverseTax = totalTaxAndPriceDetails.reverseTaxValue;
      this.Cess = totalTaxAndPriceDetails.cessValue;
      this.nonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
      this.subTotal = totalTaxAndPriceDetails.subTotals + this.totalServiceSubtotal;
      this.totalQuantity = totalQuantity.reduce((a, b) => a + b);
      this.totalPackedQty = totalPackedQty.reduce((a, b) => a + b);
      this.totalLooseQty = totalLooseQty.reduce((a, b) => a + b);
      this.totalTaxPrice = totalTaxAndPriceDetails.gstValue + this.totalServiceTax;
      this.totalItem = this.productDataAdded.length;
      this.Discount = totalTaxAndPriceDetails.discounts;
      this.discountOnEachInAmount = this.dicountOnEachIsChecked ? this.Discount : 0 ;
      this.GrandTotal = totalTaxAndPriceDetails.grandTotalWithoutRoundOff + this.totalServiceCost;     
      this.TotalWithoutRoundOff= this.TotalWithoutDiscount= this.GrandTotal;
      const totalForDiscOnBill = this.TotalWithoutDiscount;
      this.totalDiscountInAmount = this.IsPerTotalDiscClick ? this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,totalForDiscOnBill).totalDiscountInAmount : this.totalDiscountInAmount;
      // this.TotalDiscount = this.Discount + this.totalDiscountInAmount;
      this.Discount += this.totalDiscountInAmount;
      this.TotalTaxableAmt = this.subTotal - totalTaxAndPriceDetails.discounts;
      const totalForTDS = this.subTotal - totalTaxAndPriceDetails.discounts;
      const TotalForTCS = this.TotalWithoutDiscount - this.totalDiscountInAmount;
      this.tdsInAmount = this.isPerTdsCheck ? this.functionUtil.calculateTotalDiscountAmount(this.tdsInPercent,totalForTDS).totalDiscountInAmount : this.tdsInAmount;
      this.tcsInAmount = this.isPerTcsCheck ? this.functionUtil.calculateTotalDiscountAmount(this.tcsInPercent,TotalForTCS).totalDiscountInAmount : this.tcsInAmount;
      this.TotalWithoutDiscount = this.TotalWithoutDiscount - this.tdsInAmount + this.tcsInAmount;
      this.TotalWithoutRoundOff = this.totalDiscountChecked ? this.TotalWithoutDiscount - this.totalDiscountInAmount :  this.TotalWithoutDiscount;
      this.calculateRoundOffAndTotal();
    
  } else {
      this.CGST = 0;
      this.SGST = 0;
      this.IGST = 0;
      this.subTotal = 0;
      this.Cess = 0;
      this.nonGstTax = 0;
      this.ReverseTax = 0;
      this.totalTaxPrice = 0;
      this.GrandTotal = 0;
      this.totalQuantity = 0;
      this.totalPackedQty = 0;
      this.totalLooseQty = 0;
      this.totalItem = 0;
      this.Discount = 0;
      this.RoundOff= 0;
            this.flagRoundOff = true;
            this.TotalWithoutRoundOff = 0;
            this.TotalWithoutDiscount = 0;
            this.totalDiscountChecked = false;
            this.dicountOnEachIsChecked = false;
            this.tdsIsChecked = false;
            this.tdsInAmount = 0;
            this.tdsInPercent = 0;
            this.isPerTdsCheck = false;
            this.tcsIsChecked = false;
            this.tcsInAmount = 0;
            this.tcsInPercent = 0;
            this.isPerTcsCheck = false;
            this.IsPerTotalDiscClick = false;
            this.totalDiscountInAmount = 0;
            this.totalDiscountInPercent = 0;
            if(this.searchInventorySubscription)
              this.searchInventorySubscription.unsubscribe();
    }
    // this.model.TotalCost = this.GrandTotal;
  }
  onChangeTotalDiscountAmount(){
    if(this.totalDiscountInPercent >= 0 && this.totalDiscountInPercent <= 100){
    this.IsPerTotalDiscClick = true;
    this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,this.TotalWithoutDiscount).totalDiscountInAmount;
   this.totalDiscountInPercent = this.functionUtil.calculateTotalDiscountAmount(this.totalDiscountInPercent,this.TotalWithoutDiscount).totalDiscountInPercent;
    }
    else{
    this.IsPerTotalDiscClick = false;
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    alert(Messsage.TotalDiscount_percent_GreaterthanTotal);      
    }
    this.calculateTotalTaxAndPrice();  
  }

  onChangeTotalDiscountPercent(){
    if(this.discountOnEachInPercent >= 0 && this.totalDiscountInAmount < this.GrandTotal){
    this.IsPerTotalDiscClick = false;
    this.totalDiscountInPercent = this.functionUtil.calculateTotalDiscountPercent(this.totalDiscountInAmount,this.TotalWithoutDiscount).totalDiscountInPercent;
    this.totalDiscountInAmount = this.functionUtil.calculateTotalDiscountPercent(this.totalDiscountInAmount,this.TotalWithoutDiscount).totalDiscountInAmount;
   }else{
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
    alert(Messsage.TotalDiscount_Amount_GreaterthanTotal);

   }
   this.calculateTotalTaxAndPrice();  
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
    const TdsPerecntage  = this.functionUtil.calculateTotalDiscountPercent(this.tdsInAmount,this.subTotal).totalDiscountInPercent;
    const subtotalAfterDis = this.subTotal - this.Discount;
    if(TdsPerecntage >= 0 && this.totalDiscountInAmount < this.GrandTotal && TdsPerecntage <= 100){
      this.isPerTdsCheck = false;
      this.tdsInAmount = FunctionUtils.roundDecimal(this.tdsInAmount,2);  
      this.tdsInPercent = this.functionUtil.calculateTotalDiscountPercent(this.tdsInAmount,subtotalAfterDis).totalDiscountInPercent;
      
     }else{
      this.tdsInPercent=0;
      this.tdsInAmount =0;
      (TdsPerecntage >= 100)? alert(Messsage.TotalDiscount_percent_GreaterthanTotal):alert(Messsage.Total_TDS_Amount_GreaterthanSubTotal);
  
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
    const tcsPercent = this.functionUtil.calculateTotalDiscountPercent(this.tcsInAmount,this.TotalWithoutDiscount).totalDiscountInPercent;
    if(this.tcsInPercent >= 0 && this.totalDiscountInAmount < this.GrandTotal && tcsPercent <= 100){
      this.isPerTcsCheck = false;
      this.tcsInAmount = FunctionUtils.roundDecimal(this.tcsInAmount,2);  
      this.tcsInPercent = this.functionUtil.calculateTotalDiscountPercent(this.tcsInAmount,this.TotalWithoutDiscount).totalDiscountInPercent;
      
     }else{
      this.tcsInPercent=0;
      this.tcsInAmount =0;
      (tcsPercent >=100)?alert(Messsage.TotalDiscount_percent_GreaterthanTotal):
      alert(Messsage.Total_TDS_Amount_GreaterthanSubTotal);
  
     }
     this.calculateTotalTaxAndPrice();  
  }
  onChangeDiscountOnEachAmount(){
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
      if (this.productDataAdded.length > 0) {
        this.productDataAdded.forEach((item, i) => {
          if(item.POQuantity > 0){
            item.Discount_Amount = this.discountOnEachInAmount;
           item.Discount = this.discountOnEachInPercent;
            const discountPerQty = ((this.dtTotalRadioBtnValue > 1)? 
                            (this.discountOnEachInAmount/item.POQuantity):(this.discountOnEachInAmount/item.noOfUnitPerPacket));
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
  onClickDiscountOnEachCheckbox(){
    if (this.productDataAdded.length > 0) {
      this.productDataAdded.forEach((item, i) => {
        if(item.POQuantity > 0){
          item.Discount_Amount = 0;
           item.Discount = 0;
            item.Discount_PerQty =0;
            this.discountOnEachInPercent=0;
            this.discountOnEachInAmount =0;
            this.calculateTotalTaxAndPrice();              
          }           
        });}
  }
  onClickTotalDiscount(){
 
    this.totalDiscountInPercent=0;
    this.totalDiscountInAmount =0;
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
  calculateRoundOffAndTotal(){
    if(this.flagRoundOff){
      const totalAndRoundOffDetails=this.functionUtil.calculateRoundOff(this.TotalWithoutRoundOff);
      this.GrandTotal = totalAndRoundOffDetails.roundOffTotal;
      this.RoundOff = totalAndRoundOffDetails.roundOffValue;
     }else{
      const totalAndRoundOffDetails=this.functionUtil.calculateRoundOff(this.TotalWithoutRoundOff, this.RoundOff);
       this.GrandTotal = totalAndRoundOffDetails.roundOffTotal;
     }
   }

  handleWarehouseQty(){
      
  }
  handlePackedQtyChange(index, input) {
    let value = +input;
    const j = index;
    // if (FunctionUtils.IsInteger(value)) {
    if (value>=0) {
      this.productDataAdded.map((item, i) => {
        if (i === j) {
          let productQty: number;
          let totalPrice: number;
          let inclusiveTotalPrice: number;
          const noOfUnitPerPacket = item.noOfUnitPerPacket;
          let looseQty = item.LooseQty;
          productQty = ((value * noOfUnitPerPacket) + looseQty);
          const eachItemPrice = item.BasePricePerUnit;
          if (productQty > 0) {
            totalPrice = eachItemPrice * productQty;
            inclusiveTotalPrice = item.PurchaseCost * productQty;
            //     const ItemPrice = item.PurchaseCost;
            //   const productPackedQty = productQty/noOfUnitPerPacket;
            //   totalPrice = ItemPrice * productPackedQty;
          

          } else {
            value = 0;
            looseQty = 1;
            productQty = 1;
            totalPrice = eachItemPrice;
            inclusiveTotalPrice = item.PurchaseCost;
            item.LooseQty = looseQty;
            alert(Messsage.Invalid_Integer)
            this.looseQty.forEach((data3, itemIndex) => {
              if (itemIndex === j) {
                data3.nativeElement.value = looseQty;
              }
            });

          }
          inclusiveTotalPrice = FunctionUtils.roundDecimal(inclusiveTotalPrice, 2)
          totalPrice = FunctionUtils.roundDecimal(totalPrice, 2);
          productQty = FunctionUtils.roundDecimal(productQty, 3);
          item.POQuantity = productQty;
          item.ItemCost = totalPrice;
          item.IsPackedQtyEdit = false;
          item.IsLooseQtyEdit = false;
          item.PackedQty = value;
          item.InclusiveItemCost = inclusiveTotalPrice;
          if(item.addedItem > item.POQuantity){
            item.savedItem =item.savedPackedQty =item.savedLooseQty =0;
            item.addedItem=item.addedLooseQty=item.addedPackedQty=0;
            item.items=[];
            item.WarehouseDetails=[];
            item.productWarehouse=[];
          }
          if(item.addedBatchNoQty > item.POQuantity){
            item.batchLotNos=[];
            item.ProductWarehouseDetailsWithBatchlot=[];
            item.remainingBatchNoQty= 0;
            item.addedBatchNoQty= 0;
          }
          item.remainingBatchNoQty = item.POQuantity - item.addedBatchNoQty;
        }
      });

    } else {

      alert(Messsage.Invalid_Integer);


    }
    this.calculateTotalTaxAndPrice();
    this.handleWarehouseQty()
  }
  handleLooseQtyChange(index, input) {
    let value = +input;
    const j = index;
    // if (FunctionUtils.IsInteger(value)) {
    if (value>=0) {
      this.productDataAdded.map((item, i) => {
        if (i === j) {
          let productQty: number;
          let totalPrice: number;
          let inclusiveTotalPrice: number;
          const noOfUnitPerPacket = item.noOfUnitPerPacket;
          let PackedQty = item.PackedQty;
          let looseQty = value;
          const totalQty =((PackedQty * noOfUnitPerPacket) + looseQty); 
          if (totalQty > 0) {
            if (value >= noOfUnitPerPacket) {
              //   alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPacket)
              PackedQty += (Math.floor(value / noOfUnitPerPacket));
              looseQty = (value % noOfUnitPerPacket);
              this.packedQty.forEach((data3, itemIndex) => {
                if (itemIndex === j) {
                  data3.nativeElement.value = PackedQty;
                }
              });
            }
          } else {
            looseQty =1;
            alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPacket)
          }
          productQty = ((PackedQty * noOfUnitPerPacket) + looseQty);
        //  looseQty = (productQty > 0)?looseQty:1;
          const eachItemPrice = item.BasePricePerUnit;
          totalPrice = eachItemPrice * productQty;
          totalPrice = FunctionUtils.roundDecimal(totalPrice, 2);
          inclusiveTotalPrice = item.PurchaseCost * productQty;
          inclusiveTotalPrice = FunctionUtils.roundDecimal(totalPrice, 2);
          this.looseQty.forEach((data3, itemIndex) => {
            if (itemIndex === j) {
              data3.nativeElement.value = looseQty;
            }
          });

          item.PackedQty = PackedQty;
          item.LooseQty = looseQty;
          productQty = FunctionUtils.roundDecimal(productQty, 3);
          item.POQuantity = productQty;
          item.ItemCost = totalPrice;
          item.IsLooseQtyEdit = false;
          item.IsPackedQtyEdit = false;
          item.InclusiveItemCost = inclusiveTotalPrice;
          if(item.addedItem > item.POQuantity){
            item.savedItem =item.savedPackedQty =item.savedLooseQty =0;
            item.addedItem=item.addedLooseQty=item.addedPackedQty=0;
            item.items=[];
            item.WarehouseDetails=[];
            item.productWarehouse=[];
          }
          if(item.addedBatchNoQty > item.POQuantity){
            item.batchLotNos=[];
            item.ProductWarehouseDetailsWithBatchlot=[];
            item.remainingBatchNoQty= 0;
            item.addedBatchNoQty= 0;
          }
          item.remainingBatchNoQty = item.POQuantity - item.addedBatchNoQty;
        }
      });
      this.calculateTotalTaxAndPrice();
    } else {
      alert(Messsage.Invalid_Integer);
      return false;
    }
  }
  handleToleranceChange(itemData, inputData) {
    //  console.log(inputData,itemData);
    let inputValue = +inputData;

    if (this.IsPositiveInteger(inputValue)) {
      if (inputValue > 5) {
        alert(Messsage.Tolerance_Allowed);
        inputValue = 5;
      }
      this.productDataAdded.map((item) => {
        item.IsToleranceEdit = ((item.ProductId === itemData.ProductId) ? false : item.IsToleranceEdit);
        item.TolerancePercentage = ((item.ProductId === itemData.ProductId) ? inputValue : item.TolerancePercentage);


      });
      // console.log(this.productDataAdded)

    } else {
      if (inputValue) {
        alert(Messsage.Invalid_Integer);
      }
      return
    }
  }

  onClickRoundOff(e, roundOff:string){
    this.flagRoundOff=e.target.checked;
     if(this.flagRoundOff){
      this.calculateRoundOffAndTotal();  
     }else{
       this.RoundOff= +roundOff || 0;
       this.RoundOff=FunctionUtils.roundDecimal(this.RoundOff,2);
       this.calculateRoundOffAndTotal();
     }     
   }
  OnClickRate(index) {
    if (this.IsCheckout) return false;
    this.logService.info('createPurchaseInvoiceComponent', 'OnClickRate()', 'on click Rate');
    this.productDataAdded.map((data, i) => {
      data.IsRateEdit = (i === index);
     data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit =  data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit  = data.IsMrpEdit = data.IsFreeQtyClick = data.IsProductSizeEdit = false;

    });
  }
  onClickTax(index) {
    if (this.IsCheckout){
      return false;
    } else if(this.productDataAdded[index].GstTypeId == TaxTypes.Exempted || this.productDataAdded[index].GstTypeId == TaxTypes.NillRated || this.productDataAdded[index].GstTypeId == TaxTypes.ZeroRated){
      alert(Messsage.GstType_NilRated_Exempted_ZeroRated); 
      return false;
    }
    this.logService.info('createPurchaseInvoiceComponent', 'onClickTax()', 'on click Tax');
    this.productDataAdded.map((data, i) => {
      data.IsTaxEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit =  data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsRateEdit = data.IsFreeQtyClick  = data.IsMrpEdit  = data.IsProductSizeEdit = false;

    });
  }
  onChangeRate(index, amount) {
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeRate()', 'index-', index, 'amount-', amount);
    let newRate = 0;
    const rate = +amount;
    if ( FunctionUtils.IsPositiveNum(rate)) { //rate &&
      this.productDataAdded.map((item, i) => {
        if (i === index) {
          newRate = rate;
          if (this.IsTaxable) { 
            if (this.IsInclusive) {
              item.PurchaseCostPerUnit = newRate;
              item.BasePricePerUnit = ((newRate * 100) / (100 + item.totalTax));
            } else {
              item.BasePricePerUnit = newRate;
              item.PurchaseCostPerUnit = (item.BasePricePerUnit + ((item.BasePricePerUnit * item.totalTax) / 100))
            }

          } else {
            item.PurchaseCostPerUnit = item.BasePricePerUnit = newRate;
          }
          // item.BasePricePerUnit = newRate;
          // item.PurchaseCostPerUnit = (item.BasePricePerUnit + ((item.BasePricePerUnit * item.totalTax) / 100))
          item.PurchaseCost = item.PurchaseCostPerUnit * item.noOfUnitPerPacket;
          item.PackedBasePrice = item.BasePricePerUnit * item.noOfUnitPerPacket;
          item.PurchaseCostPerUnit = FunctionUtils.roundDecimal(item.PurchaseCostPerUnit, 2);
          item.BasePricePerUnit = FunctionUtils.roundDecimal(item.BasePricePerUnit, 2);
          item.PackedBasePrice = FunctionUtils.roundDecimal(item.PackedBasePrice, 2);
          item.PurchaseCost = FunctionUtils.roundDecimal(item.PurchaseCost, 2);
          item.IsRateEdit = false;
        }
      });
    } else {
      // if (this.IsInclusive) {
      //   newRate = this.productDataAdded[index].PurchaseCostPerUnit;
      // } else
      //   newRate = this.productDataAdded[index].BasePricePerUnit;
     
        newRate = this.productDataAdded[index].BasePricePerUnit;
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
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeTax()', 'index-', index, 'value-', value, 'gstTypeId-', gstTypeId);
    let newTax = 0;
    const taxPer = +value;
    if (FunctionUtils.IsPositiveNum(value) && taxPer > -1) {
      this.productDataAdded.map((item, i) => {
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
            item.BasePricePerUnit = ((item.PurchaseCostPerUnit * 100) / (100 + item.totalTax));
            item.PackedBasePrice = item.BasePricePerUnit * item.noOfUnitPerPacket;
            item.PackedBasePrice = FunctionUtils.roundDecimal(item.PackedBasePrice, 2);
          } else {
            item.PurchaseCostPerUnit = (item.BasePricePerUnit + ((item.BasePricePerUnit * item.totalTax) / 100));
            item.PurchaseCost = item.PurchaseCostPerUnit * item.noOfUnitPerPacket;
            item.PurchaseCost = FunctionUtils.roundDecimal(item.PurchaseCost, 2);
          }
        }
      });

    } else {
      newTax = (gstTypeId == TaxTypes.NonGST) ? this.productDataAdded[index].NonGst_Tax : this.productDataAdded[index].GSTPercentage;;
      alert(Messsage.Invalid_Numeric_Msg);
    }
    this.taxEle.forEach((data1, k) => {
      if (k === index)
        data1.nativeElement.value = newTax;

    });
    this.calculateTotalTaxAndPrice();
  }

  onClickDiscount(item, index) {
    if (this.IsCheckout) return false;
    this.logService.log('createPurchaseInvoiceComponent', 'onClickDiscount()', 'index-', index);
    this.SelectedDisItemDetails = {...item};
    this.dtRadioBtnValue = 1;
    this.dtTotalRadioBtnValue = 1;
    this.SelectedDisItemDetails.Discount = 0;
    this.SelectedDisItemDetails.Discount_Amount = 0;
    this.selectedIndex = index;
    this.discountModalBtn.nativeElement.click();
  }
  calculateDiscountAmount(value: number) {
    this.logService.log('createPurchaseInvoiceComponent', 'calculateDiscountAmount()', 'value-', value);
    // const ItemCost= (this.dtTotalRadioBtnValue > 1) ? this.SelectedDisItemDetails.ItemCost: (this.IsInclusive)? this.SelectedDisItemDetails.PurchaseCost :this.SelectedDisItemDetails.PackedBasePrice;
    // const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedDisItemDetails.ItemCost :  this.SelectedDisItemDetails.PackedBasePrice;
    const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedDisItemDetails.ItemCost : this.SelectedDisItemDetails.PackedBasePrice;
    let perValue = ((ItemCost * value) / 100);
    perValue = FunctionUtils.roundDecimal(perValue, 2);
    return perValue;
  }
  resetDiscountDetails() {
    this.logService.info('createPurchaseInvoiceComponent', 'resetDiscountDetails()', 'reset discount details');
    this.SelectedDisItemDetails.Discount = 0;
    this.SelectedDisItemDetails.Discount_Amount = 0;
    this.disPer.nativeElement.value = 0;
    this.disAmount.nativeElement.value = 0;
    this.disPerAmount.nativeElement.value = 0;

  }

  onChangeDiscountType() {
    this.logService.info('createPurchaseInvoiceComponent', 'onChangeDiscountType()', 'on change discount type');
    this.resetDiscountDetails();
    switch (this.dtRadioBtnValue) {
      case 1: {
        this.disPer.nativeElement.value = this.SelectedDisItemDetails.Discount;
        this.SelectedDisItemDetails.Discount_Amount = this.calculateDiscountAmount(this.SelectedDisItemDetails.Discount);
        this.disPerAmount.nativeElement.value = this.SelectedDisItemDetails.Discount_Amount;
        this.disAmount.nativeElement.value = 0;
        break;
      }
      case 2: {
        this.SelectedDisItemDetails.Discount_Amount = this.calculateDiscountAmount(this.SelectedDisItemDetails.Discount);
        this.disAmount.nativeElement.value = this.SelectedDisItemDetails.Discount_Amount;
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
    this.logService.log('createPurchaseInvoiceComponent', 'dtDetails()', 'event-', event);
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
        this.SelectedDisItemDetails.Discount = this.calculateDiscountPercentage(this.SelectedDisItemDetails.Discount_Amount);
        this.disPer.nativeElement.value = this.SelectedDisItemDetails.Discount;
        this.disPerAmount.nativeElement.value = this.SelectedDisItemDetails.Discount_Amount;
        this.disAmount.nativeElement.value = 0;
        break;
      }
      case 2: {

        this.SelectedDisItemDetails.Discount_Amount = this.calculateDiscountAmount(this.SelectedDisItemDetails.Discount);
        this.disAmount.nativeElement.value = this.SelectedDisItemDetails.Discount_Amount;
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
// const ItemCost= (this.dtTotalRadioBtnValue > 1) ? this.SelectedDisItemDetails.ItemCost: (this.IsInclusive)? this.SelectedDisItemDetails.PurchaseCost :this.SelectedDisItemDetails.PackedBasePrice;
const ItemCost= (this.dtTotalRadioBtnValue > 1) ? this.SelectedDisItemDetails.ItemCost:this.SelectedDisItemDetails.PackedBasePrice;
percentage = (value *100)/ItemCost;
percentage=FunctionUtils.roundDecimal(percentage,2);
}
return percentage
}
onChangeInputValue(value : number,inputId){
 // value= +value
  this.logService.log('createPurchaseInvoiceComponent', 'onChangeInputValue', 'value-', value)
  this.logService.log('createPurchaseInvoiceComponent', 'onChangeInputValue', 'inputId-', inputId)
  let inputValue: number;
  switch (inputId) {

    case 'disPer': {
      this.logService.log('createPurchaseInvoiceComponent', 'onChangeInputValue', 'this.disPer', this.disPer);
      if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (+value > 100)) {
          alert('please enter correct value');

          inputValue = 0;
          this.functionUtil.setDefaultInputValue(this.disPer);
        } else {
          inputValue = +value;
        //  inputValue = FunctionUtils.roundDecimal(inputValue, 2);


        }
        this.SelectedDisItemDetails.Discount = inputValue;
        this.SelectedDisItemDetails.Discount_Amount = this.calculateDiscountAmount(inputValue)
        break;
      }
      
  case 'disAmount': {
      this.logService.log('createPurchaseInvoiceComponent', 'onChangeInputValue', 'this.disAmount', this.disAmount);
      let disper =0;
      if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (+value > this.SelectedDisItemDetails.ItemCost)) {
          alert(Messsage.Invalid_Numeric_Msg);
          disper=0
          inputValue = 0;
         this.functionUtil.setDefaultInputValue(this.disAmount);
      } else {
        disper=-1;
          inputValue = +value;
         // inputValue = FunctionUtils.roundDecimal(inputValue, 2);

        }
        
    this.SelectedDisItemDetails.Discount_Amount = inputValue;
    this.SelectedDisItemDetails.Discount = disper;
      break;
  }
      default:{
        break;
      }
    }

}
onSaveDiscount(){
  this.logService.info('createPurchaseInvoiceComponent', 'onSaveDiscount()', 'on save discount value');
  this.productDataAdded[this.selectedIndex].SelectedDiscountAmount = this.SelectedDisItemDetails.Discount_Amount;
  this.productDataAdded[this.selectedIndex].Discount = this.SelectedDisItemDetails.Discount;
  const discountPerQty = ((this.dtTotalRadioBtnValue > 1)? 
                  (this.SelectedDisItemDetails.Discount_Amount/this.productDataAdded[this.selectedIndex].POQuantity):(this.SelectedDisItemDetails.Discount_Amount/this.productDataAdded[this.selectedIndex].noOfUnitPerPacket));
  this.productDataAdded[this.selectedIndex].Discount_PerQty=FunctionUtils.roundDecimal(discountPerQty,2);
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
    this.logService.log('createPurchaseInvoiceComponent', 'onSaveDiscount()', 'Billing Details after discount', this.productDataAdded);
  }
  resetDisModal() {
    this.logService.info('createPurchaseInvoiceComponent', 'resetDisModal() ', 'on reset discount modal');
    this.resetDiscountDetails();
    this.dtContents.nativeElement.childNodes.forEach(value => {
      if (value.id === 'dtInPercentage') {
        this.functionUtil.changeClass(value);
      } else {
        value.classList.add('none');
      }
    });
    // this.SelectedDisItemDetails = null;
    this.selectedIndex = -1;
  }

  onChangeManufactureDate(date: any) {
    this.productDataAdded[this.selectedIndex].IsManufactureDateInValid = (!StringUtility.isEmpty(date)) ? false : true;
    this.productDataAdded[this.selectedIndex].ManufactureDate = (this.productDataAdded[this.selectedIndex].IsManufactureDateInValid) ? null : (new Date(date + "UTC"));
    this.IsManufactureAndExpiryDateInValid = false;
  }

  onChangeExpiryDate(date: any) {
    this.productDataAdded[this.selectedIndex].IsExpiryDateInValid = (!StringUtility.isEmpty(date)) ? false : true;
    this.productDataAdded[this.selectedIndex].ExpiryDate = (this.productDataAdded[this.selectedIndex].IsExpiryDateInValid) ? null : (new Date(date + "UTC"));
    this.IsManufactureAndExpiryDateInValid = false;
  }
  onSelectAdvanceFeature(data: SearchProductCostDetails, index: number) {
    this.selectedProductDetails = {...data};
    this.selectedIndex = index;
    this.productCode = this.selectedProductDetails.ProductCode;
    this.productName = this.selectedProductDetails.Name;
    setTimeout(()=>this.openInventory(),100*1)
   

  }

  getWareHouseDetails() {
    this.allService.getWareHouses().subscribe(
      data => {
        this.WareHouseDetails = [];
        if (data.length > 0) {
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new WarehouseDetails(item));
            }
          });

          this.WareHouseDetails = proarry;

        } else {
          //  alert('Your Warehouse is empty')
        }
        return true;
      },
      error => {
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }

        //      this.message = this.stringUtility.errorMessage;
        return throwError(error);
      }
    );

  }


  getRackDetails(wareHouseId) {
    const id = wareHouseId;
    this.isLoading = true;
    this.allService.getWareHousesRacks(id).subscribe(
      data => {
        if (data.length > 0) {

          const proarry = [];
          this.RackDetails = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new RackDetails(item));
            }
          });

          this.RackDetails = proarry;
          //     this.getWareHouseRackDetails(index, wareHouseItem, this.RackDetails);


        } else {
          this.isLoading = true;
          this.RackDetails = [];
        }
        this.isLoading = false;
        return true;
      },
      error => {
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.isLoading = false;
        return throwError(error);
      }
    );


  }
  setDefaultValue() {
  //  if(this.FlagAddSerialNo){
    // this.warehouseInput.nativeElement.value = '';
    // this.rackInput.nativeElement.value = '';
    // this.rowsInput.nativeElement.value = '';
    // this.colsInput.nativeElement.value = '';
  //  }
  if (this.warehouseInput && this.warehouseInput.nativeElement) {
    this.warehouseInput.nativeElement.value = '';
  }
  
  if (this.rackInput && this.rackInput.nativeElement) {
    this.rackInput.nativeElement.value = '';
  }

  if (this.rowsInput && this.rowsInput.nativeElement) {
    this.rowsInput.nativeElement.value = '';
  }

  if (this.colsInput && this.colsInput.nativeElement) {
    this.colsInput.nativeElement.value = '';
  }

  }
  onChangeServiceCost(){
    this.logService.info('createPurchaseInvoiceComponent', ' onChangeServiceCost()', 'on change service cost');
    this.calculateSericeCharge();
    if (this.IsCheckout) return false;
  this.SelectedServices.map((data, i) =>
  {
     data.IsCostEdit = false;
     data.IsNoteEdit = false;
  
  });
  }
  onClickServiceCost(index){
    this.logService.info('createPurchaseInvoiceComponent', ' onClickServiceCost()', 'on click service cost');
    if (this.IsCheckout) return false;
    this.SelectedServices.map((data, i) =>
    {
       data.IsCostEdit = (i === index);
       data.IsNoteEdit = false;
  
    });
   }
  onDeleteService(index){
    this.logService.info('createPurchaseInvoiceComponent', ' onDeleteService()', 'calculate service and bill details');
    if (this.IsCheckout) return false;
      this.SelectedServices.splice(index, 1);
     this.calculateSericeCharge();
    
   }
  onClickServiceNote(index) {
    this.logService.info('createPurchaseInvoiceComponent', 'onClickServiceNote()', 'on change service note');
    if (this.IsCheckout) return false;
    this.SelectedServices.map((data, i) => {
      data.IsNoteEdit = ((i === index));
      data.IsCostEdit = false;
    });
  }

  onChangeServiceNote() {
    this.logService.info('createPurchaseInvoiceComponent', 'onChangeServiceNote()', 'on change service note');
    this.SelectedServices.map((data, i) => {
      data.IsNoteEdit = false;
      data.IsCostEdit = false;
    });
  }
  closeSearchServicesData() {
    this.logService.info('createPurchaseInvoiceComponent', 'closeSearchServicesData()', 'on close service data');
    this.functionUtil.closeModal(this.SearchServiceModalCloseBtn);
    this.searchServicesDetails = [];
    this.noSearchServiceData = false;
    this.searchServicesTerm = '';
  }

  searchServices() {
    this.logService.info('createPurchaseInvoiceComponent', 'searchServices()', 'search services');
    this.noSearchServiceData = true;
    this.allService.SearchServices(this.searchServicesTerm).subscribe(
      data => {
        if (data.length > 0) {
          this.logService.log('createPurchaseInvoiceComponent', ' searchServices()', 'onSuccess', data)
          const proarry = [];
          this.searchServicesDetails = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new ServicesDetails(item));
            }
          });
          this.searchServicesDetails = proarry;
        } else {
          this.logService.warn('createPurchaseInvoiceComponent', ' searchServices()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('createPurchaseInvoiceComponent', ' searchServices()', 'onError', error);
        return throwError(error);
      });
  }

  openAddServiceModal() {
    this.logService.info('createPurchaseInvoiceComponent', 'openAddServiceModal()', 'open add service modal');
    this.addServicesEleRef.openServiceModel(this.searchServicesTerm);
  }
  updateServiceDetails(event) {
    this.logService.log('createPurchaseInvoiceComponent', 'updateServiceDetails()', 'update services details');
    this.onSelectServices(event);
  }
  onSelectServices(service) {
    this.logService.log('createPurchaseInvoiceComponent', ' onSelectServices()', 'data - ', service);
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
  calculateSericeCharge(){
    this.logService.info('createPurchaseInvoiceComponent', 'calculateSericeCharge()', 'calculate services charge');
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
  this.calculateTotalTaxAndPrice();
   }
  onSubmitewayno() {
    this.addToInventoryModel.purchaseEwayBills = {...this.ewayDetails};
    this.CloseEwayModalBtn.nativeElement.click();
  }
  onClickEway() {
   
    this.AddEwayModalBtn.nativeElement.click();
}
  openEwayModel() {
    
    this.ewayDetails = new PurchaseEwayDetails();
  }
  onCancelEwayNo() {
    
    this.ewayDetails = new PurchaseEwayDetails();
   
  }
  CloseEwayModal(){
    this.CloseEwayModalBtn.nativeElement.click();
  }

  openInventory() {
    this.setDefaultValue();
    // const index = this.selectedIndex;
    // this.selectedProductDetails.savedItem = this.selectedProductDetails.savedItem || 0;
    // this.selectedProductDetails.addedItem = this.selectedProductDetails.addedItem || 0;
    // this.selectedProductDetails.addedPackedQty = Math.floor(this.selectedProductDetails.addedItem / this.selectedProductDetails.noOfUnitPerPacket);
    // this.selectedProductDetails.addedLooseQty = (this.selectedProductDetails.addedItem % this.selectedProductDetails.noOfUnitPerPacket);
    // this.selectedProductDetails.savedPackedQty = Math.floor(this.selectedProductDetails.savedItem / this.selectedProductDetails.noOfUnitPerPacket);
    // this.selectedProductDetails.savedLooseQty = (this.selectedProductDetails.savedItem % this.selectedProductDetails.noOfUnitPerPacket);
    // const remainingQty = this.selectedProductDetails.POQuantity - this.selectedProductDetails.addedItem;
    // this.selectedProductDetails.remainingQty = remainingQty;
    // this.selectedProductDetails.remaningpackedQty = this.selectedProductDetails.PackedQty - this.selectedProductDetails.addedPackedQty;
    // this.selectedProductDetails.remaninglooseQty = this.selectedProductDetails.LooseQty - this.selectedProductDetails.addedLooseQty;
    // this.singlePackedQty.nativeElement.value = this.selectedProductDetails.remaningpackedQty;
    // this.singleLooseQty.nativeElement.value = this.selectedProductDetails.remaninglooseQty;
    // this.warehouseRack = [];
    
    const remainingQty = this.productDataAdded[this.selectedIndex].remainingBatchNoQty ;
    this.selectedProductDetails.addedBatchNoQty = (remainingQty) ?(this.selectedProductDetails.POQuantity - remainingQty): this.selectedProductDetails.addedBatchNoQty || 0;
    // this.selectedProductDetails.addedBatchNoQty = this.selectedProductDetails.addedBatchNoQty || 0;
    const remainingBatchNoQty = this.selectedProductDetails.POQuantity - this.selectedProductDetails.addedBatchNoQty;
    this.selectedProductDetails.remainingBatchNoQty = remainingBatchNoQty;
    this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity = this.selectedProductDetails.remainingBatchNoQty;  

  }
  onChangeSingePackedQty() {
    const index = this.selectedIndex;
    let value = 0;
    this.singlePackedQty.nativeElement.value = FunctionUtils.roundDecimal(this.singlePackedQty.nativeElement.value, 3);
    value = +this.singlePackedQty.nativeElement.value;
    const remainingQty = this.selectedProductDetails.remaningpackedQty;
    //  value = remainingQty ;
    if (FunctionUtils.IsPositiveInteger(value) || (value > -1)) {
      if (value > remainingQty) {
        this.singlePackedQty.nativeElement.value = remainingQty;
        alert(Messsage.Invalid_Integer);
      } else {
        return true;
      }
    } else {
      value = 0;
      alert(Messsage.Invalid_Integer);
      this.singlePackedQty.nativeElement.value = value;
    }
  }
  onChangeBatchnumberQty() {
    const index = this.selectedIndex;
    let value = 0;
    this.BatchIdInputQty.nativeElement.value = FunctionUtils.roundDecimal(this.BatchIdInputQty.nativeElement.value, 3);
    this.BatchIdInputQty.nativeElement.value = FunctionUtils.roundDecimal(this.BatchIdInputQty.nativeElement.value, 3);
    value = +this.BatchIdInputQty.nativeElement.value;
    const remainingQty = this.selectedProductDetails.remainingBatchNoQty ;
    //  value = remainingQty ;
    if (FunctionUtils.IsPositiveInteger(value) || (value > -1)) {
      if (value > remainingQty) {
        this.BatchIdInputQty.nativeElement.value = remainingQty;
        alert(Messsage.Invalid_Integer);
      } else {
        return true;
      }
    } else {
      value = 0;
      alert(Messsage.Invalid_Integer);
      this.singlePackedQty.nativeElement.value = value;
    }
  }
  // onChangeSerialNo(){
  //   let slno = "";
  //  // let slno= this.serialNoInput.nativeElement.value;
  // }
  onChangeSingeLooseQty() {
    const index = this.selectedIndex;
    let value = 0;
    const noOfUnitPerPacket = this.selectedProductDetails.noOfUnitPerPacket;
    this.singleLooseQty.nativeElement.value = FunctionUtils.roundDecimal(this.singleLooseQty.nativeElement.value, 3);
    value = +this.singleLooseQty.nativeElement.value;
    const remainingQty = this.selectedProductDetails.remaninglooseQty;
    if (FunctionUtils.IsPositiveInteger(value) || (value > -1)) {
      if (value >= noOfUnitPerPacket) {
        //    alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPacket)
        const packedValue = +this.singlePackedQty.nativeElement.value;
        let remainingQty = this.selectedProductDetails.remainingQty;
        let val1 = (Math.floor(value / noOfUnitPerPacket));
        let val2 = value % noOfUnitPerPacket;
        const totalQty = (packedValue * noOfUnitPerPacket) + value;
        if (totalQty <= remainingQty) {
          val1 += packedValue;
        } else {
          val1 = (Math.floor(remainingQty / noOfUnitPerPacket));
          val2 = remainingQty % noOfUnitPerPacket;
        }
        this.singlePackedQty.nativeElement.value = val1;
        this.singleLooseQty.nativeElement.value = val2;
      } /*else if (value > remainingQty) {
          this.singlePackedQty.nativeElement.value = remainingQty;
          alert(Messsage.Invalid_Integer);
      }
      */
    } else {
      value = 0;
      alert(Messsage.Invalid_Integer);
      this.singleLooseQty.nativeElement.value = value;
    }
  }

  openWareHouseDetails() {
    const className = this.wareHouse.nativeElement.className;
    if (className === 'dropdwn-box none') {

      this.wareHouse.nativeElement.className = 'dropdwn-box show';
    } else {
      this.wareHouse.nativeElement.className = 'dropdwn-box none';
    }
  }


  onSelectWareHouse(data) {
    this.setDefaultValue();
    const item = {...data};
    const warehouseId = item.ID;
    this.ProductWarehouseDetailsWithBatchlot.WarehouseID = warehouseId;
    this.ProductWarehouseDetailsWithBatchlot.Batch_WarehouseId = warehouseId;
    this.productWarehouseObj.WarehouseID = warehouseId;
    this.warehouseInput.nativeElement.value = item.WareHouseName;
    this.ProductWarehouseDetailsWithBatchlot.WareHouseName = item.WareHouseName;
    this.wareHouse.nativeElement.className = 'dropdwn-box none';
    this.RackDetails = [];
    this.RackRows=[];
    this.RackCols=[];
    this.getRackDetails(warehouseId);
    this.rackDetails.nativeElement.className = 'dropdwn-box none';

  }

  openRackDetails() {
    const className = this.rackDetails.nativeElement.className;
    if (className === 'dropdwn-box none') {
      this.rackDetails.nativeElement.className = 'dropdwn-box show';
    } else {
      this.rackDetails.nativeElement.className = 'dropdwn-box none';
    }
  }

  onSelectRack(item) {
    const rackDetails = {...item};
    this.productWarehouseObj.RackID = item.Rackid;
    this.ProductWarehouseDetailsWithBatchlot.RackID = item.Rackid;
    this.RackRows = [];
    this.RackCols = [];
    const noOfRows = rackDetails.NoofRows;
    const noOfCols = rackDetails.NoofColumns;
    this.rackInput.nativeElement.value = rackDetails.Rackname;
    this.ProductWarehouseDetailsWithBatchlot.Rackname= rackDetails.Rackname;
    this.rackDetails.nativeElement.className = 'dropdwn-box none';
    if (noOfRows > 0) {
      for (let r = 1; r <= noOfRows; r++) {
        this.RackRows.push(r);
      }
    } else {
      this.RackRows = [];
    }
    if (noOfCols > 0) {
      for (let c = 1; c <= noOfCols; c++) {
        this.RackCols.push(c);
      }
    } else {
      this.RackCols = [];
    }
  }
  openRowsDetails() {
    const className = this.rows.nativeElement.className;
    if (className === 'dropdwn-box rows-box none') {
      this.rows.nativeElement.className = 'dropdwn-box rows-box show';
    } else {
      this.rows.nativeElement.className = 'dropdwn-box rows-box none';
    }

  }
  openColsDetails() {
    const className = this.cols.nativeElement.className;
    if (className === 'dropdwn-box column-box none') {
      this.cols.nativeElement.className = 'dropdwn-box column-box show';
    } else {
      this.cols.nativeElement.className = 'dropdwn-box column-box none';
    }

  }

  onSelectRows(item) {

    this.productWarehouseObj.RowNo = item;
    this.ProductWarehouseDetailsWithBatchlot.RowNo = item;
    this.rowsInput.nativeElement.value = item;
    this.rows.nativeElement.className = 'dropdwn-box rows-box none';


  }
  onSelectCols(item) {
    this.productWarehouseObj.ColumnNo = item;
    this.ProductWarehouseDetailsWithBatchlot.ColumnNo = item;
    this.colsInput.nativeElement.value = item
    this.cols.nativeElement.className = 'dropdwn-box none';

  }
  onAddSerialNo(){
    if(this.quantitySerialNoBtn != 0 && (this.quantitySerialNoBtn!= this.productDataAdded[this.selectedIndex].slno.length)){
    const slno =this.serialNoInput.nativeElement.value;
    const selectedIndex = this.selectedIndex;
    if (!(StringUtility.isEmpty(slno))) {
    this.serialNo.ProdutSerialNo=slno;
   
   !this.productDataAdded[selectedIndex].slno.some(item => item.ProdutSerialNo === slno) ? this.productDataAdded[selectedIndex].slno.push(this.serialNo) : alert(Messsage.SerialNumber_Already_Exist);
   
    }else {
      alert(Messsage.Empty_SerialNumber_Details_Warn_Msg);
    }}else{
      alert(Messsage.Quantity_Exhaust_SerialNumber_Warn_Msg);    
    }
    this.serialNoInput.nativeElement.value = '';
    this.serialNo = new SerialNo();
  }
    onAddWarehouse() {
    const warehouseName = this.warehouseInput.nativeElement.value;
    const rackName = this.rackInput.nativeElement.value;
    const rows = this.rowsInput.nativeElement.value;
    const cols = this.colsInput.nativeElement.value;
    const packedQty = +this.singlePackedQty.nativeElement.value;
    const looseQty = +this.singleLooseQty.nativeElement.value;
    const remainingQty = this.selectedProductDetails.POQuantity


    const index = this.selectedIndex;
    const noOfUnitPerPacket = this.selectedProductDetails.noOfUnitPerPacket;
    let receiveQty = ((packedQty * noOfUnitPerPacket) + looseQty);
    if ((!(StringUtility.isEmpty(warehouseName))) && (!(StringUtility.isEmpty(rackName)))
      && (!(StringUtility.isEmpty(rows))) && (!(StringUtility.isEmpty(cols))) && (FunctionUtils.IsPositiveInteger(receiveQty)) && (receiveQty <= remainingQty)) {
      const duplicateItemIndex = this.warehouseRack.findIndex(item =>
      (item.warehouse === warehouseName && item.rack === rackName &&
        item.row === rows && item.cols === cols))

      if (duplicateItemIndex >= 0) {
        const existReceiveQty = this.warehouseRack[duplicateItemIndex].receiveQty;
        const remainingQty = this.selectedProductDetails.remainingQty - receiveQty;
        receiveQty += existReceiveQty;
        this.warehouseRack.map((item, itemIndex) => {
          if (itemIndex === duplicateItemIndex) {
            item.receiveQty = receiveQty;
          }
        });

         this.productDataAdded.map((data, j) => {
          if (j === index) {
            const duplicatePoItemIndex = data.items.findIndex(item =>
            (item.warehouse === warehouseName && item.rack === rackName &&
              item.row === rows && item.cols === cols));
            data.items[duplicatePoItemIndex].receiveQty = receiveQty;
            data.productWarehouse[duplicatePoItemIndex].Receiveqty = receiveQty;
            data.items[duplicatePoItemIndex].packedQty = Math.floor(receiveQty / noOfUnitPerPacket);
            data.items[duplicatePoItemIndex].looseQty = receiveQty % noOfUnitPerPacket;

            /*
            data.items.push(this.warehouseRackObj);
            data.productWarehouse.push(this.productWarehouseObj);
            */
            data.remainingQty = remainingQty;
            data.remaningpackedQty = Math.floor(remainingQty / noOfUnitPerPacket);
            data.remaninglooseQty = remainingQty % noOfUnitPerPacket;
          }
        });
      } else {
        this.warehouseRackObj.warehouse = warehouseName;
        this.warehouseRackObj.rack = rackName;
        this.warehouseRackObj.row = rows;
        this.warehouseRackObj.cols = cols;
        this.warehouseRackObj.receiveQty = receiveQty;
        this.warehouseRackObj.packedQty = Math.floor(receiveQty / noOfUnitPerPacket);
        this.warehouseRackObj.looseQty = receiveQty % noOfUnitPerPacket
        this.productWarehouseObj.Receiveqty = receiveQty;
        this.warehouseRack.push(this.warehouseRackObj);
        const remainingQty = this.selectedProductDetails.remainingQty - receiveQty;
        this.productDataAdded.map((data, j) => {
          if (j === index) {
            data.items.push(this.warehouseRackObj);
            data.productWarehouse.push(this.productWarehouseObj);
            data.remainingQty = remainingQty;
            const noOfUnitPerPacket = data.noOfUnitPerPacket;
            data.remaningpackedQty = Math.floor(remainingQty / noOfUnitPerPacket);
            data.remaninglooseQty = remainingQty % noOfUnitPerPacket;

          }
        });
      }
      this.selectedProductDetails.remainingQty = this.productDataAdded[index].remainingQty;
      this.selectedProductDetails.remaningpackedQty = this.productDataAdded[index].remaningpackedQty;
      this.selectedProductDetails.remaninglooseQty = this.productDataAdded[index].remaninglooseQty;
      this.selectedProductDetails.addedItem =this.productDataAdded[index].addedItem= (this.selectedProductDetails.POQuantity - this.selectedProductDetails.remainingQty);
      this.selectedProductDetails.addedPackedQty =this.productDataAdded[index].addedPackedQty= Math.floor(this.selectedProductDetails.addedItem / this.selectedProductDetails.noOfUnitPerPacket);
      this.selectedProductDetails.addedLooseQty = this.productDataAdded[index].addedLooseQty=(this.selectedProductDetails.addedItem % this.selectedProductDetails.noOfUnitPerPacket);
      this.setDefaultValue();
      this.productWarehouseObj = new ProductWarehouseDetails();
      this.warehouseRackObj = new WarehouseRack();

      const id = this.warehouseRack.length;
      this.warehouseRackObj.id = id;
    } else {
      alert(Messsage.Empty_WarehouseRack_Details_Warn_Msg);
    }
  }
  AddDatatoInventoryWithBatchlot(){
    
  let  BatchLOtObj  = new BatchNumberDetails();
  let  WarehouseDetailsobj  = new ProductWarehouseDetails();
    this.productDataAdded.map((data, j) => {    
      data.WarehouseDetails = [];
    })
    
    this.productDataAdded.map((data, j) => {    

      data.ProductWarehouseDetailsWithBatchlot.map((batchItem, j) => {  
        const warehouseName = batchItem.WareHouseName;
        const rackName =  batchItem.Rackname;
        const rows =  batchItem.RowNo;
        const cols =  batchItem.ColumnNo;
        BatchLOtObj.BatchnoLotNo = batchItem.BatchnoLotNo;
        BatchLOtObj.PurchaseDetail_Quantity = batchItem.PurchaseDetail_Quantity;
        BatchLOtObj.Mfg_Date = batchItem.Mfg_Date;
        BatchLOtObj.Exp_Date = batchItem.Exp_Date;
        BatchLOtObj.Batch_WarehouseId = batchItem.WarehouseID;
        WarehouseDetailsobj.Receiveqty = batchItem.PurchaseDetail_Quantity;
        WarehouseDetailsobj.WarehouseID = batchItem.WarehouseID;
        WarehouseDetailsobj.RackID = batchItem.RackID;
        WarehouseDetailsobj.RowNo = batchItem.RowNo;
        WarehouseDetailsobj.ColumnNo = batchItem.ColumnNo;
        WarehouseDetailsobj.batchLotNos.push(BatchLOtObj);
        
        if ((!(StringUtility.isEmpty(warehouseName))) && (!(StringUtility.isEmpty(rackName)))
      && (!(StringUtility.isEmpty(rows))) && (!(StringUtility.isEmpty(cols)))  ) {
        data.WarehouseDetails.push(WarehouseDetailsobj);
      }else{
        if(data.WarehouseDetails.length){
          const duplicateItemIndex = data.WarehouseDetails.findIndex(item =>
            (item.WarehouseID === batchItem.WarehouseID && item.RackID === batchItem.RackID &&
            item.RowNo === batchItem.RowNo && item.ColumnNo === batchItem.ColumnNo))
            if (duplicateItemIndex >= 0) {
              data.WarehouseDetails.map((item, itemIndex) => {
                if (itemIndex === duplicateItemIndex) {
                  item.Receiveqty = item.Receiveqty +  batchItem.PurchaseDetail_Quantity;
                  item.batchLotNos.push(BatchLOtObj);
                }
        });

            }else{
              data.WarehouseDetails.push(WarehouseDetailsobj);
            }

        }else{
          data.WarehouseDetails.push(WarehouseDetailsobj);
        }
        }
          BatchLOtObj  = new BatchNumberDetails();
          WarehouseDetailsobj  = new ProductWarehouseDetails();
        })
      })
  }
  onAddWarehousewithbatchlot() {
    const selectedIndex = this.selectedIndex;
    const BatchIDQty = this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity;
      this.ProductWarehouseDetailsWithBatchlot.BatchnoLotNo = (this.ProductWarehouseDetailsWithBatchlot.BatchnoLotNo)?this.ProductWarehouseDetailsWithBatchlot.BatchnoLotNo:'';
      this.ProductWarehouseDetailsWithBatchlot.WarehouseID = (this.ProductWarehouseDetailsWithBatchlot.WarehouseID)?this.ProductWarehouseDetailsWithBatchlot.WarehouseID:0;
      let remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty ;
      if(remainingBatchNoQty == 0 && !this.isLoading){
        alert(Messsage.Invalid_Qty);
      }else{
      if ((FunctionUtils.IsPositiveNumber(BatchIDQty))  && (BatchIDQty <= remainingBatchNoQty)) {      
         const remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty - BatchIDQty;
          this.productDataAdded.map((data, j) => {    
            if (j === selectedIndex) {
              data.ProductWarehouseDetailsWithBatchlot.push(this.ProductWarehouseDetailsWithBatchlot);
              data.remainingBatchNoQty = remainingBatchNoQty;
            }})
          this.selectedProductDetails.remainingBatchNoQty = this.productDataAdded[selectedIndex].remainingBatchNoQty;
          this.selectedProductDetails.addedBatchNoQty =this.productDataAdded[selectedIndex].addedBatchNoQty= (this.selectedProductDetails.POQuantity - this.selectedProductDetails.remainingBatchNoQty);
          this.ProductWarehouseDetailsWithBatchlot = new ProductWarehouseDetailsWithBatchlot();
          this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity = this.selectedProductDetails.remainingBatchNoQty;  
          this.flagIsEditBatchID = false;
          this.logService.info('createPurchaseInvoiceComponent', 'onAddWarehousewithbatchlot()', 'ProductWarehouseDetailsWithBatchlot ----',this.productDataAdded[selectedIndex].ProductWarehouseDetailsWithBatchlot);
     }
    }
    this.setDefaultValue();
  }
  updateSerialNo(){
    const slno =this.serialNoInput.nativeElement.value;   
    if (!(StringUtility.isEmpty(slno))) {
        !(this.productDataAdded[this.selectedIndex].slno.some(item => item.ProdutSerialNo === slno)) ? this.productDataAdded[this.selectedIndex].slno[this.slNoindex].ProdutSerialNo= slno : alert(Messsage.SerialNumber_Already_Exist); 
      }else {
        alert(Messsage.Empty_SerialNumber_Details_Warn_Msg);
      }
      this.serialNoInput.nativeElement.value = '';
      this.flagIsEditSlNo=false;     
  }
  editSerialNo(itemIndex){
    this.flagIsEditSlNo=true;
    this.slNoindex=itemIndex;
    const slno =this.serialNoInput.nativeElement.value;
    this.serialNoInput.nativeElement.value = this.productDataAdded[this.selectedIndex].slno[itemIndex].ProdutSerialNo;
  //  this.productDataAdded[this.selectedIndex].slno.splice(itemIndex, 1);
   // const index = this.selectedIndex;
   // this.productDataAdded[this.selectedIndex].slno.splice(itemIndex, 1, slnonew);
  }
removeSerialNo(itemIndex){
  this.productDataAdded[this.selectedIndex].slno.splice(itemIndex, 1);
  this.flagIsEditSlNo = this.productDataAdded[this.selectedIndex].slno.length > 0 ? this.flagIsEditSlNo : false;
}
  // removeWarehouseRack(itemIndex) {
  //   const receiveQty = this.productDataAdded[this.selectedIndex].productWarehouse[itemIndex].Receiveqty || 0;
  //   this.productDataAdded[this.selectedIndex].items.splice(itemIndex, 1);
  //   this.productDataAdded[this.selectedIndex].productWarehouse.splice(itemIndex, 1);
  //   const remainingQty = this.productDataAdded[this.selectedIndex].remainingQty + receiveQty;
  //   this.selectedProductDetails.addedItem = (this.selectedProductDetails.POQuantity - remainingQty);
  //   this.selectedProductDetails.addedPackedQty = Math.floor(this.selectedProductDetails.addedItem / this.selectedProductDetails.noOfUnitPerPacket);
  //   this.selectedProductDetails.addedLooseQty = (this.selectedProductDetails.addedItem % this.selectedProductDetails.noOfUnitPerPacket);
  //   this.productDataAdded.map((data, j) => {
  //     if (j === this.selectedIndex) {
  //       data.remainingQty = remainingQty;
  //       const noOfUnitPerPacket = data.noOfUnitPerPacket;
  //       data.remaningpackedQty = Math.floor(remainingQty / noOfUnitPerPacket);
  //       data.remaninglooseQty = remainingQty % noOfUnitPerPacket;
  //       data.addedItem = this.selectedProductDetails.addedItem;
  //       data.addedPackedQty = this.selectedProductDetails.addedPackedQty;
  //       data.addedLooseQty = this.selectedProductDetails.addedLooseQty;
  //     }
  //   });

  //   this.selectedProductDetails.remainingQty = this.productDataAdded[this.selectedIndex].remainingQty;
  //   this.selectedProductDetails.remaningpackedQty = this.productDataAdded[this.selectedIndex].remaningpackedQty;
  //   this.selectedProductDetails.remaninglooseQty = this.productDataAdded[this.selectedIndex].remaninglooseQty;
  //   //  this.warehouseRack.splice(index, 1);
  // }
  onSave() {
    // const productId = this.selectedProductDetails.ProductId;
    // const warehouseDetails = this.selectedProductDetails.productWarehouse;
    const serialnoDetails = this.selectedProductDetails.slno;
    // let saveItem = 0;
    // warehouseDetails.forEach(data1 => {
    //   const receiveQty = data1.Receiveqty
    //   saveItem += receiveQty;
    // })
    // this.productDataAdded[this.selectedIndex].savedItem =this.selectedProductDetails.savedItem= saveItem;
    // this.productDataAdded[this.selectedIndex].WarehouseDetails = warehouseDetails;
    this.productDataAdded[this.selectedIndex].SerialNoDetails = serialnoDetails;
    if(this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity){
      this.onAddWarehousewithbatchlot();
    }
    this.closeModal();

  }
  closeModal() {
    this.closeBtn.nativeElement.click();
    this.setDefaultValue();
  }
  closeAdvanceModal() {
    this.selectedProductDetails = null;
    this.selectedIndex = -1;
    this.FlagAddSerialNo = false;
    this.FlagBatchID = false;
    this.FlagWareHouse = true;
  }
  skipAdvanceModal(){
    this.productDataAdded[this.selectedIndex].ManufactureDate = this.productDataAdded[this.selectedIndex].ExpiryDate=null
    this.productDataAdded[this.selectedIndex].SerialNoDetails = [];
    this.closeModal();
  }
  onClickSerialNo(e){
    this.FlagAddSerialNo=e.target.checked; 
    this.FlagWareHouse=!e.target.checked;
    this.FlagBatchID=!e.target.checked; 
    this.quantitySerialNoBtn = this.productDataAdded[this.selectedIndex].POQuantity;
     }
     onClickWareHouse(e){
      this.FlagWareHouse=e.target.checked; 
      this.FlagBatchID=!e.target.checked; 
      this.FlagAddSerialNo=!e.target.checked; 
      this.selectedProductDetails.addedBatchNoQty = this.selectedProductDetails.addedBatchNoQty || 0;
      const remainingBatchNoQty = this.selectedProductDetails.POQuantity - this.selectedProductDetails.addedBatchNoQty;
      this.selectedProductDetails.remainingBatchNoQty = remainingBatchNoQty;
      this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity = this.selectedProductDetails.remainingBatchNoQty;  
     }
    //  onClickBatchID(e){
    //   this.FlagBatchID=e.target.checked; 
    //   this.FlagAddSerialNo=!e.target.checked; 
    //   this.FlagWareHouse=!e.target.checked;
    //   this.selectedProductDetails.addedBatchNoQty = this.selectedProductDetails.addedBatchNoQty || 0;
    //   const remainingBatchNoQty = this.selectedProductDetails.POQuantity - this.selectedProductDetails.addedBatchNoQty;
    //   this.selectedProductDetails.remainingBatchNoQty = remainingBatchNoQty;
    //   this.productBatchNoObj.PurchaseDetail_Quantity = this.selectedProductDetails.remainingBatchNoQty;  
    //  }
    //  onAddBatchId(){
    //   // const batchID =this.BatchIdInput.nativeElement.value;
    //   // const BatchIdMfgDate = this.BatchIdMfgDate.nativeElement.value;
    //   // const BatchIdExpDate = this.BatchIdExpDate.nativeElement.value;
    //   const BatchIDQty = this.productBatchNoObj.PurchaseDetail_Quantity;
    //   this.productBatchNoObj.BatchnoLotNo = (this.productBatchNoObj.BatchnoLotNo)?this.productBatchNoObj.BatchnoLotNo:'';
    //   const selectedIndex = this.selectedIndex;
    //   let remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty ;
    //   if(remainingBatchNoQty == 0){
    //     alert(Messsage.Invalid_Qty);
    //   }else{
    //   if ((FunctionUtils.IsPositiveInteger(BatchIDQty))  && (BatchIDQty <= remainingBatchNoQty)) {      
    //      const remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty - BatchIDQty;
    //       this.productDataAdded.map((data, j) => {    
    //         if (j === selectedIndex) {
    //           data.batchLotNos.push(this.productBatchNoObj);
    //           data.remainingBatchNoQty = remainingBatchNoQty;
    //         }})
    //       this.selectedProductDetails.remainingBatchNoQty = this.productDataAdded[selectedIndex].remainingBatchNoQty;
    //       this.selectedProductDetails.addedBatchNoQty =this.productDataAdded[selectedIndex].addedBatchNoQty= (this.selectedProductDetails.POQuantity - this.selectedProductDetails.remainingBatchNoQty);
    //       this.productBatchNoObj =  new BatchNumberDetails();
    //       this.productBatchNoObj.PurchaseDetail_Quantity = this.selectedProductDetails.remainingBatchNoQty;  
    //       this.flagIsEditBatchID = false;
    //  }else{
    //   alert(Messsage.Empty_BatchNo_Details_Warn_Msg);
    //  }
    //  }
    // }
     editBatchId(index){
      let remainBatchNoQty = 0
      const Index = index;
      this.flagIsEditBatchID = true;
      this.productDataAdded[this.selectedIndex].ProductWarehouseDetailsWithBatchlot.map((data, j) => {    
        if (j === Index) {
          this.ProductWarehouseDetailsWithBatchlot.BatchnoLotNo = data.BatchnoLotNo;
          this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity = data.PurchaseDetail_Quantity;
          this.ProductWarehouseDetailsWithBatchlot.Mfg_Date = data.Mfg_Date;
          this.ProductWarehouseDetailsWithBatchlot.Exp_Date = data.Exp_Date;
          this.ProductWarehouseDetailsWithBatchlot.WarehouseID = data.WarehouseID;
          this.warehouseInput.nativeElement.value = (data.WareHouseName)?data.WareHouseName:'';
          this.ProductWarehouseDetailsWithBatchlot.WareHouseName = data.WareHouseName;
          this.rackInput.nativeElement.value = (data.Rackname)?data.Rackname:'';
          this.ProductWarehouseDetailsWithBatchlot.Rackname= data.Rackname;
          this.ProductWarehouseDetailsWithBatchlot.RackID = data.RackID;
          this.rowsInput.nativeElement.value = (data.RowNo)?data.RowNo:'';
          this.ProductWarehouseDetailsWithBatchlot.RowNo = data.RowNo;
          this.colsInput.nativeElement.value = (data.ColumnNo)?data.ColumnNo:'';
          this.ProductWarehouseDetailsWithBatchlot.ColumnNo = data.ColumnNo;
        }})
        const receiveQty = this.productDataAdded[this.selectedIndex].ProductWarehouseDetailsWithBatchlot[Index].PurchaseDetail_Quantity || 0;
        const remainingBatchNoQty = this.productDataAdded[this.selectedIndex].remainingBatchNoQty + receiveQty;
        this.selectedProductDetails.addedBatchNoQty = (this.selectedProductDetails.POQuantity - remainingBatchNoQty);
        this.selectedProductDetails.remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty + this.productDataAdded[this.selectedIndex].ProductWarehouseDetailsWithBatchlot[Index].PurchaseDetail_Quantity
        this.productDataAdded[this.selectedIndex].ProductWarehouseDetailsWithBatchlot.splice(Index, 1);
      
     }
     removeBatchId(itemIndex){
      const selectedIndex = this.selectedIndex;
      const receiveQty = this.productDataAdded[this.selectedIndex].ProductWarehouseDetailsWithBatchlot[itemIndex].PurchaseDetail_Quantity || 0;
      const remainingBatchNoQty = this.productDataAdded[this.selectedIndex].remainingBatchNoQty + receiveQty;
      this.selectedProductDetails.addedBatchNoQty = (this.selectedProductDetails.POQuantity - remainingBatchNoQty);
      this.productDataAdded[this.selectedIndex].remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty = this.selectedProductDetails.remainingBatchNoQty + this.productDataAdded[this.selectedIndex].ProductWarehouseDetailsWithBatchlot[itemIndex].PurchaseDetail_Quantity;
      this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity = remainingBatchNoQty;
      this.productDataAdded[selectedIndex].ProductWarehouseDetailsWithBatchlot.splice(itemIndex, 1);
      this.flagIsEditBatchID = this.productDataAdded[selectedIndex].ProductWarehouseDetailsWithBatchlot.length > 0 ? this.flagIsEditBatchID : false;
      this.flagIsEditBatchID = false;
      this.logService.log('PurchaseOrderComponent', 'removeBatchId()', '  details in productDataAdded remainingBatchNoQty-',  this.selectedProductDetails.remainingBatchNoQty);
     }
  setAddPOModal() {
    this.logService.log('PurchaseOrderComponent', 'setAddPOModal()', 'selected product details in productDataAdded-', this.productDataAdded);
    this.model.Details.map((item, i) => {
      item.Total_Sqft = this.productDataAdded[i].Total_Sqft;
      item.Unit_Sqft = this.productDataAdded[i].Unit_Sqft;
      item.Length_ft = this.productDataAdded[i].Length_ft;
      item.Length_inch = this.productDataAdded[i].Length_inch;
      item.Width_ft = this.productDataAdded[i].Width_ft;
      item.Width_inch = this.productDataAdded[i].Width_inch;
      item.ProductCategory = this.productDataAdded[i].ProductCategory;
      item.ProductSubCategory = this.productDataAdded[i].ProductSubCategory;
      item.ProductSubCategoryName = this.productDataAdded[i].ProductSubCategoryName;
      item.ProductClassId = this.productDataAdded[i].ProductClassId;
      item.ProductClassName = this.productDataAdded[i].ProductClassName;
      item.JwelleryRatePerGram = this.productDataAdded[i].JwelleryRatePerGram;
      item.Net_weight = this.productDataAdded[i].Net_weight;
      item.Making_charges = this.productDataAdded[i].Making_charges;
      item.Gross_weight = this.productDataAdded[i].Gross_weight;
      item.Additionalcharge = this.productDataAdded[i].Additionalcharge;
      item.ProductStoneCategory = this.productDataAdded[i].ProductStoneCategory;
      item.ProductStoneSubCategory = this.productDataAdded[i].ProductStoneSubCategory;
      item.ProductStoneClassId = this.productDataAdded[i].ProductStoneClassId;
      item.Stone_Weight = this.productDataAdded[i].Stone_Weight;
      item.StoneRate = this.productDataAdded[i].StoneRate;
      item.OrderPrice = this.productDataAdded[i].InclusiveItemCost;
      item.Base_price = this.productDataAdded[i].Base_price;
      item.MRP = this.productDataAdded[i].MRP;
      item.ProductSize = this.productDataAdded[i].ProductSize;
      item.FreeProdQty = this.productDataAdded[i].FreeProdQty;
      item.Orderqty = this.productDataAdded[i].POQuantity;
      item.TolerancePercentage = this.productDataAdded[i].TolerancePercentage;
      item.TotalOrder_Packed_Quantity = this.productDataAdded[i].PackedQty;
      item.TotalOrder_Loose_Quantity = this.productDataAdded[i].LooseQty;
      item.CESS_Amount = this.productDataAdded[i].CESS_Amount;
      item.Tax_Amount = this.productDataAdded[i].Tax_Amount;
      item.Subtotal = this.productDataAdded[i].SubTotal;
      item.GST_Amount = this.productDataAdded[i].GST_Amount;
      item.DiscountPer =this.productDataAdded[i].Discount;
      item.DiscountAmount=this.productDataAdded[i].Discount_Amount;
      item.GSTPercentage=this.productDataAdded[i].GSTPercentage;
      item.NonGst_Tax = this.productDataAdded[i].NonGst_Tax;
      if (this.IsGstType == InvoiceType.GST && this.IsInterState) {
        item.CGST_Amount = item.SGST_Amount = 0;
        item.CGSTPercentage = item.SGSTPercentage = 0;
        item.IGSTPercentage = this.productDataAdded[i].IGSTPercentage;
        item.IGST_Amount = this.productDataAdded[i].IGST_Amount;
      } else if (this.IsGstType == InvoiceType.GST) {
        item.CGSTPercentage  = item.CGSTPercentage;
        item.SGSTPercentage = item.SGSTPercentage
        item.CGST_Amount = this.productDataAdded[i].CGST_Amount;
        item.SGST_Amount = this.productDataAdded[i].SGST_Amount;
        item.IGSTPercentage = 0;
        item.IGST_Amount = 0;
      }
    });
    // this.model.Eway = 
    this.model.IsInclusive = this.IsInclusive;
    this.model.RoundUp = this.RoundOff;
    this.model.TDS = this.tdsInAmount;
    this.model.TCS = this.tcsInAmount;
    this.model.DiscountOnTotal = this.Discount;
    if (this.IsInterState) {
      //   this.model.IGST_Amount = this.IGST;
    } else {
      //   this.model.CGST_Amount = this.CGST;
      //  this.model.SGST_Amount = this.SGST;
    }
    //  this.model.GST_Amount = this.totalTaxPrice;
    //  this.model.CESS_Amount = this.Cess;
    //this.model.Base_price = this.subTotal;
    this.model.ShipToPoAddress = (this.IsShipAdd) ? (this.model.ShipToPoAddress) : this.orgDetails.Address;
  }
  addPO() {
    this.loaderService.loaderShowAndHide(true);
    this.logService.log('createPurchaseInvoiceComponent', 'addPO()', 'model details-', this.model)
    this.allService.addPurchaseOrder(this.model).subscribe(
      _data => {
        this.logService.log('createPurchaseInvoiceComponent', 'addPO()', 'onSucess()', 'data= ', _data);
        this.purchaseOrderId = _data;
        this.addToInventoryModel.Orderno = this.purchaseOrderId;
        this.setAddToInventoryProductDetails();
        this.addToInventory();
        //  this.closeModal();
        //  alert(Messsage.SUBMIT);
        //  this.router.navigate(['../PO'], { relativeTo: this.activedRouter });
        //  this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('createPurchaseInvoiceComponent', 'addPO()', 'onError()', 'error details-', error)
        //  console.log(error);
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.isLoading = false;
        this.loaderService.loaderShowAndHide(false);
        return throwError(error);
      });

  }
  notAcceptSpace(event){
   return this.functionUtil.notAcceptSpace(event);
  }
  addPurchaseInvoice() {
    this.isLoading = true;
  //  this.model.RoundUp = this.RoundOff;
 //   this.addToInventoryModel.RoundUp=this.RoundOff;
    if (!this.model.Details.length) {
      alert(Messsage.Empty_Product_Array_Msg);
      this.isLoading = false;
      return;
    } else if (!this.model.Supplierid) {
      alert(Messsage.Empty_Supplier_Details);
      this.isLoading = false;
      return;
    } else if (!this.addToInventoryModel.BillDate) {
      alert(Messsage.Empty_Bill_Date);
      this.isLoading = false;
      return false;
    } else if (!this.addToInventoryModel.BillNo) {
      alert(Messsage.Empty_Bill_No_Msg);
      this.isLoading = false;
      return false;
    } else{
      this.postPurchaseInvoice();
    }
  }
  postPurchaseInvoice(){
    this.productDataAdded.map((item, i) => {
      this.selectedProductDetails = {...item};
      this.selectedIndex = i;
      this.ProductWarehouseDetailsWithBatchlot.PurchaseDetail_Quantity = item.remainingBatchNoQty;
      this.onAddWarehousewithbatchlot();
      this.AddDatatoInventoryWithBatchlot();
    })
    this.loaderService.loaderShowAndHide(true);
    this.setAddPOModal();
    this.setAddToInventoryProductDetails();
    this.addToInventory();
    /*
    if (!this.purchaseOrderId) {
      this.setAddPOModal();
      this.addPO();
    } else {
      this.addToInventoryModel.Orderno = this.purchaseOrderId;
      this.setAddToInventoryProductDetails();
      this.addToInventory();
    }
    */
  }
  setAddToInventoryProductDetails() {
    this.addToInventoryModel.productDetails = [];
    this.addToInventoryModel.Supplierid=this.model.Supplierid;
    this.addToInventoryModel.RoundUp=this.RoundOff;
    this.addToInventoryModel.TDS=this.tdsInAmount;
    this.addToInventoryModel.TCS=this.tcsInAmount;
    this.addToInventoryModel.DiscountOnTotal = this.Discount;
    this.addToInventoryModel.IsGstType=this.IsGstType;
    this.addToInventoryModel.SubTotal=this.subTotal;
    this.addToInventoryModel.TotalAmount=this.GrandTotal;
    this.addToInventoryModel.IsInclusive=this.IsInclusive;

    this.logService.log('PurchaseOrderComponent', 'setAddToInventoryProductDetails()', ' purchase details in model-', this.model);
    this.model.Details.forEach((data, i) => {
      const proData = new AddToInventoryProductDetails();
      proData.ProductID = +data.ProductID;
      proData.DeliveryStatus = Status_Array[3];
      proData.TotalReceiveqty = data.Orderqty;
      proData.TotalPackedQty = data.TotalOrder_Packed_Quantity;
      proData.TotalLooseQty = data.TotalOrder_Loose_Quantity;
      proData.NonGst_Tax = data.NonGst_Tax;
      proData.SGST_Amount = data.SGST_Amount;
      proData.SGST_Percentage = data.SGSTPercentage;
      proData.SubTotal = data.Subtotal;
      proData.Tax_Amount = data.Tax_Amount;
      proData.ActualPrice =( data.OrderPrice)? data.OrderPrice:this.productDataAdded[i].PurchaseCostPerUnit;
      proData.MRP = data.MRP;
      proData.ProductSize = data.ProductSize;
      proData.FreeProdQty = data.FreeProdQty;
      proData.Total_Sqft = data.Total_Sqft;
      proData.Unit_Sqft = data.Unit_Sqft;
      proData.Length_ft = data.Length_ft;
      proData.Length_inch = data.Length_inch;
      proData.Width_ft = data.Width_ft;
      proData.Width_inch = data.Width_inch,
       // JewelleryAllDetails 
      proData.ProductCategory = data.ProductCategory;
      proData.ProductSubCategory = data.ProductSubCategory;
      proData.ProductSubCategoryName = data.ProductSubCategoryName;
      proData.ProductClassId = data.ProductClassId;
      proData.ProductClassName = data.ProductClassName;
      proData.JwelleryRatePerGram = data.JwelleryRatePerGram;
      proData.Net_weight = data.Net_weight;
      proData.Making_charges = data.Making_charges;
      proData.Gross_weight = data.Gross_weight;
      proData.Additionalcharge = data.Additionalcharge;
      proData.ProductStoneCategory = data.ProductStoneCategory;
      proData.ProductStoneSubCategory = data.ProductStoneSubCategory;
      proData.ProductStoneClassId = data.ProductStoneClassId;
      proData.Stone_Weight = data.Stone_Weight;
      proData.StoneRate = data.StoneRate;
      // JewelleryAllDetails 
      proData.Actual_BasePrice = (data.Base_price)? data.Base_price:this.productDataAdded[i].BasePricePerUnit;
      proData.CESS_Percentage = data.CESS_Percentage;
      proData.Cess_Amount = data.CESS_Amount;
      proData.CGST_Percentage = data.CGSTPercentage;
      proData.CGST_Amount = data.CGST_Amount;
      proData.IGST_Percentage = data.IGSTPercentage;
      proData.IGST_Amount = data.IGST_Amount;
      proData.Discount = data.DiscountAmount;
      proData.Discount_Percentage = data.DiscountPer;
      proData.GST_Percentage = data.GSTPercentage;
      proData.GST_Amount = data.GST_Amount;
      proData.Manufacture_Date = this.productDataAdded[i].ManufactureDate;
      proData.Expiry_Date = this.productDataAdded[i].ExpiryDate;
      proData.WarehouseDetails = this.productDataAdded[i].WarehouseDetails;
      proData.SerialNo =  this.productDataAdded[i].SerialNoDetails;
      proData.batchLotNos =  this.productDataAdded[i].batchLotNos;
      proData.Rate = this.productDataAdded[i].PurchaseCostPerUnit;
      proData.Base_Rate = this.productDataAdded[i].BasePricePerUnit;
      proData.Batchno = this.productDataAdded[i].Batchno;
      // proData.remainingBatchNoQty = this.productDataAdded[i].remainingBatchNoQty
      // console.log('trfffffffffffffffffq--------------',this.productDataAdded[i].remainingBatchNoQty);

      this.addToInventoryModel.productDetails = [...this.addToInventoryModel.productDetails, proData]
    });
    this.SelectedServices.forEach((data,i) => {
      const servicesDetails: BillingSelectedServices = Object.assign(new BillingServicesTypeDetails(data));
      if (this.IsInterState) {
        servicesDetails.CGSTAmount = servicesDetails.SGSTAmount = 0;
      } else {
        servicesDetails.IGSTAmount = 0;
      }
      servicesDetails.Cost = data.InclusiveCost;
      this.addToInventoryModel.PurchaseServiceTypeDetails.push(servicesDetails);
    })
  }
  //this function is temporary fix for 'Duplicate bill number' message issue
  checkDuplicateErrorMsg(errorMessage){
    return errorMessage.includes("Unique_Bill") ? true : false;
  }

  addToInventory() {
    this.loaderService.loaderShowAndHide(true);
    this.isLoading = true;
    this.addToInventoryModel.IsTaxable= this.IsTaxable;
    this.logService.log('PurchaseOrderComponent', 'addToInventory()', ' data details in model-', this.addToInventoryModel);
    this.allService.CreatePurchaseInvoice(this.addToInventoryModel).subscribe(
      data => {
        this.logService.log('PurchaseOrderComponent', 'addToInventory()', ' on Success()', 'data-', data)
        this.alertUtility.successAlert(Key_Name.SUBMIT);
      this.PurchaseTransactionDetails = new PurchaseTransactionDetail(data);
        // this.addToInventoryModel = new AddToInventory();
        this.loaderService.loaderShowAndHide(false);
        this.IsCheckout = true;
        this.productDataAdded.forEach(item => {
          item.IsPackedQtyEdit = false;
          item.IsLooseQtyEdit = false;
          item.IsTaxEdit = false;
          item.IsRateEdit = false;
          item.IsMrpEdit = item.IsProductSizeEdit = item.IsFreeQtyClick = false;
        });
        this.SelectedServices.forEach(item => {
          item.IsCostEdit = false;
          item.IsNoteEdit = false;
        });

        // this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
        this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('PurchaseOrderComponent', 'addToInventory()', 'onError-', 'error-', error)
        if ((error.status) || error.status === 0) {
        //  if (error.status === Status_Code.BAD_PARAM) {
          if (error.status === Status_Code.EXPECTATION_FAILED) {
            this.checkDuplicateErrorMsg(error.error.Message) ? this.alertUtility.errorAlert(Messsage.Duplicate_BillNo) : this.alertUtility.errorAlert(error.error.Message);            
          } else
            this.alertUtility.errorAlert(error.status);
        }
        this.loaderService.loaderShowAndHide(false);
        this.isLoading = false;
        return throwError(error);
      }
    );
  }


  OnChangeQty(index) {
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.IsPackedQtyEdit = data.IsLooseQtyEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit =  data.IsTaxEdit=data.IsRateEdit = data.IsFreeQtyClick  = data.IsMrpEdit = data.IsProductSizeEdit = false;
    });

  }
  OnChangePackedQty(data) {
    data.IsPackedQtyEdit = true;
  }
  OnChangeLooseQty(data) {
    data.IsLooseQtyEdit = true;
  }

  OnChangeTolerance(data) {
    data.IsToleranceEdit = true;
  }

  onRemoveItem(index) {
    if (index != null) {
      this.productDataAdded.splice(index, 1);
      this.model.Details.splice(index, 1);
      this.calculateTotalTaxAndPrice();
    }
  //  this.productDataAdded = this.productDataAdded.filter((item) => item.ProductId !== data.ProductId);
  //  this.model.Details = this.model.Details.filter((item) => item.ProductID !== data.ProductId);
   // this.calculateTotalTaxAndPrice();
  }  
 
  OnClickMrp(index) {
    this.logService.info('createPurchaseInvoiceComponent', 'OnClickMrp()', 'on click Mrp');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.IsMrpEdit = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsFreeQtyClick = data.IsRateEdit = data.IsProductSizeEdit = false;

    });
   }
 onChangeMrp(index, amount){
    const mrp = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeMrp()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(mrp)){
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.MRP = mrp;
        item.IsMrpEdit = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }

  }
  OnClickFreeQty(index) {
    this.logService.info('createPurchaseInvoiceComponent', 'OnClickFreeQty()', 'on click Free Qty');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.IsFreeQtyClick = (i === index);
      data.Unit_SqftEdit = data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsProductSizeEdit = false;

    });
   }
 onChangeFreeQty(index, amount){
    const qty = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeFreeQty()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.FreeProdQty = qty;
        item.IsFreeQtyClick = false;
      }
      
    });
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }

  }
  OnClickProductSize(index) {
    this.logService.info('createPurchaseInvoiceComponent', 'OnClickProductSize()', 'on click ProductSize');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.IsProductSizeEdit = (i === index);
      data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit  = data.IsRateEdit = data.IsMrpEdit = data.IsFreeQtyClick =  false;

    });
   }
   onChangeProductSize(index, amount){
    const ProductSize:string = amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeProductSize()', 'index-', index, 'amount-', amount);
    if (ProductSize){
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.ProductSize = ProductSize;
        item.IsProductSizeEdit = false;
      }
      
    });
  }else{
    console.log('--product size require');
  }
 

  }
  // jewellery 
  getCategoryDetailsByIndustryid(IndsID: number) {
    this.allService.getCategoryDetailsByIndustryid(IndsID)
    .subscribe(data => {
      this.logService.log('createPurchaseInvoiceComponent', 'getCategoryDetailsByIndustryid()', 'onSuccess', data)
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
  getJwelleryAllDetails(Id: number  ){
    this.allService.getJwelleryAllDetails(Id)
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
      if(this.productDataAdded && this.productDataAdded.length && !this.flagUpdateRate){
        this.productDataAdded.forEach(item => {item.lstSubCategoryData = [...this.getJewellerySubCatagory];});  
        const subcat = this.getJewellerySubCatagory.length - 2 ;
        const subcatId = (this.AddJewelleryDetails.id)?this.AddJewelleryDetails.id:this.productDataAdded[this.SelectedJewelryIndex].lstSubCategoryData[subcat].SubCategoryId;
        this.onChangeProductSubCategory(this.SelectedJewelryIndex,subcatId);
      }
      return true;
    });
  }
  getStoneAllDetails(Id: number  ){
    this.allService.getJwelleryAllDetails(Id)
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
      if(this.productDataAdded && this.productDataAdded.length){
        this.productDataAdded.forEach(item => {item.lstStoneSubCategoryData = [...this.getStoneSubCatagory];});  
        const subcat = this.getStoneSubCatagory.length - 2 ;
        const subcatId = (this.AddJewelleryDetails.id)?this.AddJewelleryDetails.id:this.productDataAdded[this.SelectedJewelryIndex].lstStoneSubCategoryData[subcat].SubCategoryId;
        this.onChangeStoneSubCategory(this.SelectedJewelryIndex,subcatId);
      }
     
      return true;
    });
  }
  onclickAddstone(index){
    if (this.IsCheckout) return false;
    this.productDataAdded.map((item, i) => {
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
    this.productDataAdded.map((item, i) => {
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
    this.productDataAdded.map((item, i) => {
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
          this.AddJewelleryDetails.id = this.productDataAdded[this.SelectedJewelryIndex].ProductStoneSubCategory;
          const indexToUpdate = this.productDataAdded.findIndex((item, i) => i === index);
          if (indexToUpdate !== -1 && this.AddJewelleryDetails.id > 0) {
            const categoryItem = this.productDataAdded[indexToUpdate].lstStoneSubCategoryData.find(Catagogyitem => Catagogyitem.SubCategoryId === this.AddJewelleryDetails.id);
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
    this.productDataAdded.map((item, i) => {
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
    this.productDataAdded.map((item, i) => {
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
          this.AddJewelleryDetails.id = this.productDataAdded[this.SelectedJewelryIndex].ProductSubCategory;
          const indexToUpdate = this.productDataAdded.findIndex((item, i) => i === index);
          if (indexToUpdate !== -1 && this.AddJewelleryDetails.id > 0) {
            const categoryItem = this.productDataAdded[indexToUpdate].lstSubCategoryData.find(Catagogyitem => Catagogyitem.SubCategoryId === this.AddJewelleryDetails.id);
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
    this.logService.info('createPurchaseInvoiceComponent', 'onClickProductNetweight()', 'on click Net Weight');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.ProductNet_weightEdit = (i === index);
      data.ProductAdditionalchargeEdit = data.ProductGross_weightEdit = data.ProductMaking_chargesEdit =  data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsProductSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductNetweight(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeProductNetweight()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.productDataAdded.map((item, i) =>{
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
    this.logService.info('createPurchaseInvoiceComponent', 'onClickProductMakingCharges()', 'on click Making Charges');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.ProductMaking_chargesEdit =  (i === index);
      data.ProductAdditionalchargeEdit = data.ProductGross_weightEdit = data.ProductNet_weightEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsProductSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductMakingCharges(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeProductMakingCharges()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.productDataAdded.map((item, i) =>{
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
    this.logService.info('createPurchaseInvoiceComponent', 'onClickProductGrossWeight()', 'on click Gross Weight');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.ProductGross_weightEdit = (i === index);
      data.ProductMaking_chargesEdit =  data.ProductAdditionalchargeEdit =  data.ProductNet_weightEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsProductSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductGrossweight(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeProductGrossweight()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.productDataAdded.map((item, i) =>{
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
    this.logService.info('createPurchaseInvoiceComponent', 'onClickProductAdditionalCharges()', 'on click Additional Charges');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.ProductAdditionalchargeEdit = (i === index);
      data.ProductGross_weightEdit =  data.ProductNet_weightEdit = data.IsMrpEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsRateEdit = data.IsProductSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeProductAdditionalCharges(index, amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeProductAdditionalCharges()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.productDataAdded.map((item, i) =>{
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
    this.logService.info('createPurchaseInvoiceComponent', 'OnClickStoneRate()', 'on click stone Rate');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.StoneRateEdit = (i === index);
      data.Stone_WeightEdit =  data.ProductGross_weightEdit =  data.ProductMaking_chargesEdit =  data.ProductAdditionalchargeEdit =  data.ProductNet_weightEdit =  data.IsRateEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsMrpEdit = data.IsProductSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeStoneRate(index,amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeStoneRate()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.productDataAdded.map((item, i) =>{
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
    this.logService.info('createPurchaseInvoiceComponent', 'OnClickStoneWeight()', 'on click stone weight');
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.Stone_WeightEdit = (i === index);
      data.StoneRateEdit =  data.ProductGross_weightEdit =  data.ProductMaking_chargesEdit =  data.ProductAdditionalchargeEdit =  data.ProductNet_weightEdit =  data.IsRateEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsTaxEdit = data.IsMrpEdit = data.IsProductSizeEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeStoneWeight(index,amount){
    if (this.IsCheckout) return false;
    const EditAmount = +amount;
    this.logService.log('createPurchaseInvoiceComponent', 'onChangeStoneWeight()', 'index-', index, 'amount-', amount);
    if ( FunctionUtils.IsPositiveNum(EditAmount)){
    this.productDataAdded.map((item, i) =>{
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
    this.logService.info('createPurchaseInvoiceComponent', 'onClickdeleteStonedetails()', 'delete stone data ','index-', index);
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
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
    this.productDataAdded.map((item, i) =>{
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
  OnClickLength(index) {
    this.logService.log('BillingComponent', 'OnClickLength()', 'index-', index);
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.Length_ftEdit = data.Length_inchEdit = (i === index);
      data.Unit_SqftEdit =   data.Width_ftEdit = data.Width_inchEdit = data.IsRateEdit = data.IsMrpEdit = data.IsProductSizeEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickWidth(index) {
    this.logService.log('BillingComponent', 'OnClickWidth()', 'index-', index);
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.Width_ftEdit = data.Width_inchEdit = (i === index);
      data.Unit_SqftEdit =  data.Length_ftEdit = data.Length_inchEdit =  data.IsRateEdit = data.IsMrpEdit = data.IsProductSizeEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsFreeQtyClick = false;

    });
  }
  OnClickUnitsqft(index) {
    this.logService.log('BillingComponent', 'OnClickUnitsqft()', 'index-', index);
    if (this.IsCheckout) return false;
    this.productDataAdded.map((data, i) => {
      data.Unit_SqftEdit =  (i === index);
      data.Width_ftEdit = data.Width_inchEdit =   data.Length_ftEdit = data.Length_inchEdit =  data.IsRateEdit = data.IsMrpEdit = data.IsProductSizeEdit = data.IsPackedQtyEdit = data.IsLooseQtyEdit = data.IsFreeQtyClick = false;

    });
  }
  onChangeLengthInch(index, amount){
    const qty = +amount;
    this.logService.log('BillingComponent', 'onChangeLengthInch()', 'index-', index, 'qty-', amount);
    if ( FunctionUtils.IsPositiveNum(qty)){
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.Length_inch = qty;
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
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.Length_ft = qty;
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
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.Width_ft = qty;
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
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.Width_inch = qty;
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
   this.productDataAdded.map((item, i) =>{
      if (i === index) {
        item.Unit_Sqft = qty;
        item.Length_ft = 0;
        item.Length_inch = 0;
        item.Width_ft = 0;
        item.Width_inch = 0;
        item.IsLooseQtyEdit = false;
        item.IsPackedQtyEdit = false;
      }      
    });
    this.calculateTotalTaxAndPrice(); 
  }else{
    alert(Messsage.Invalid_Numeric_Msg);
  }
  }
  openAddJewelryModal(data:boolean){
    this.IsJeweleryDetails = data;
    this.openJeweleryModalBtn.nativeElement.click();
  }
  AddJewelleryData(){
    this.allService.AddJwelleryOtherData(this.AddJewelleryDetails).subscribe(data => {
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
      const subcatId = (this.productDataAdded[this.SelectedJewelryIndex].ProductSubCategory)? this.productDataAdded[this.SelectedJewelryIndex].ProductSubCategory: this.productDataAdded[this.SelectedJewelryIndex].lstSubCategoryData[0].SubCategoryId;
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
  getCategoryDetailstoshow() {
    this.allService.getLattestJwelleryRate()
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
  
  ngOnDestroy() {
    this.functionUtil.closeModal(this.closeBtn);
    this.functionUtil.closeModal(this.closeDisModalBtn);
    this.functionUtil.closeModal(this.closeInvoiceTypeModalBtn);
    this.functionUtil.closeModal(this.paymentCloseBtn);
    this.functionUtil.closeModal(this.CloseEwayModalBtn);
    if(this.searchInventorySubscription)
      this.searchInventorySubscription.unsubscribe();
  }

}
