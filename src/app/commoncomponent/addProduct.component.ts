import { OnInit, Component, ViewChild, ElementRef, Output, EventEmitter, Input } from '@angular/core';
import { HsnCodeDetails, Product, ProductCost, OrgProductCost, Manufacturer, MetricsType, MetricsUnit, ProductType, ProductCategory, ProductSubCategory, ProductClass, ProductAttribute, ProductProfitLossDetails, HsnCode, ProductDetails, Countries, Common, GstRate, OpeningStock, Services, OpeningStBatchNumberDetails, BatchWiseSalePriceDetails, BatchWiseSalePriceProductDetails, InventoryProductPrice } from 'app/_models';
import { AlertUtility, FunctionUtils, StringUtility } from 'app/Utils';
import { FormGroup, FormBuilder, Validators, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { AllService, LogService, DataService } from 'app/_services';
import { FormValidator } from 'app/validators/validators';
import { currency, PageNo, ROW_COUNT, Messsage, Key_Name, GstTypes, TaxTypes, AddProductType, InclusiveType } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';

@Component({
    moduleId: module.id,
    templateUrl: 'addProduct.component.html',
    selector:'add-product'
  })



  export class AddProductComponent implements OnInit {
    @ViewChild('searchGlobalProductBtn', { static: false }) searchGlobalProductBtn: ElementRef;
    @ViewChild('addProductModalBtn', { static: false }) addProductModalBtn: ElementRef;
    @ViewChild('searchProductModal', { static: false }) searchProductModal: ElementRef;
    @ViewChild('searchProductCloseBtn', { static: false }) searchProductCloseBtn: ElementRef;
    @ViewChild('updateProductModalBtn', { static: false }) updateProductModalBtn: ElementRef;
    @ViewChild('closeAddProductModalBtn', { static: false }) closeAddProductModalBtn: ElementRef;
    @ViewChild('productCodeField', { static: false }) productCodeField: ElementRef;
    @ViewChild('plContents', { static: false }) plContents: ElementRef;
    @ViewChild('plPer', { static: false }) plPer: ElementRef;
    @ViewChild('plPerValue', { static: false }) plPerValue: ElementRef;
    @ViewChild('plAmount', { static: false }) plAmount: ElementRef;
    @ViewChild('plMinPer', { static: false }) plMinPer: ElementRef;
    @ViewChild('plMinPerValue', { static: false }) plMinPerValue: ElementRef;
    @ViewChild('plMaxPer', { static: false }) plMaxPer: ElementRef;
    @ViewChild('plMaxPerValue', { static: false }) plMaxPerValue: ElementRef;
    @ViewChild('plMinAmount', { static: false }) plMinAmount: ElementRef;
    @ViewChild('plMaxAmount', { static: false }) plMaxAmount: ElementRef;
    @ViewChild('BatchwiseOpeningStock', { static: false }) BatchwiseOpeningStock: ElementRef;
    @ViewChild('BatchIdInput', { static: false }) BatchIdInput: ElementRef;
    @ViewChild('mfgDate', { static: false }) mfgDate: ElementRef;
    @ViewChild('expDate', { static: false }) expDate: ElementRef;
    @ViewChild('openBatchWiseBtn', { static: false }) openBatchWiseBtn: ElementRef;
    @ViewChild('closeBatchWiseBtn', { static: false }) closeBatchWiseBtn: ElementRef;
    @Output() searchProdct = new EventEmitter();
    @Output() updateProdctList = new EventEmitter();
    @Output() updateServiceDetails = new EventEmitter();
    @Input() IsProductDataAvailable:boolean;
    searchProText: string;
    noProducts: boolean;
    openSearchProDetails: boolean;
    searchProductDetails: any[];
    searchProductMsg: string;
    productTerm: string = '';
    selectUndefinedOptionValue: any;
    form1: FormGroup;
    form2: FormGroup;
    isLoading: boolean;
    mPageNo: number;
    country: Countries[];
    alertUtility = new AlertUtility();
    stringUtility = new StringUtility();
    productDetailsModel = new Product();
    prodCost = new ProductCost();
    orgprodCost = new OrgProductCost();
    manufactureModel = new Manufacturer()
     manufact: Common[];
    metricsType: MetricsType[];
    metricsUnit: MetricsUnit[];
    productType: ProductType[];
    prodCat: ProductCategory[];
     prodSubCat: Common[];
     productClass: ProductClass[];
     ProductAttribute: ProductAttribute[];
     products = false;
     productCost = false;
    productProfitLossDetails = new ProductProfitLossDetails();
    isProductExist: boolean;
    isbargening: boolean;
    PLRadioBtnValue: number;
    IsFocusPLInput: boolean;
    IsFocusMaxValue: boolean;
    IsFocusMinValue: boolean;
    IsPackaged: boolean;
    IsBatchwiseProduct: boolean;
    IsInclusive: boolean;
    IsFocusBasicPrice: boolean;
    IsProductUpdate: boolean;
    isProductEdit : boolean;
    hsnCodeModel = new HsnCode();
    hsnCodeDetail: HsnCodeDetails;
    searchTerm: string;
    IsHsnCodeExist: boolean;
    prodDetails: ProductDetails[]=[];
    currency: any;
    common:Common[];
    gstTypes:Common[];
    selectedProductDetails: ProductDetails;
    AjData: any;
    IsAddManufactureForm: boolean;
    gstRates: GstRate[];
    IsOpeningStockModal:boolean;
    form3: FormGroup;
    openingStockModel = new OpeningStock();
    openingStockBatchModel = new OpeningStBatchNumberDetails();
    selectedGSTTypeID: number;
    addType:number;
    inclusiveType:number;
    IsAddServices:boolean;
    model = new Services();
    oldProductCode: string;
    otherManufacture:Common;
    IsNameInvalid: boolean;
    batchWiseSalePriceDetailsArray: BatchWiseSalePriceDetails[] = [];
    selectAllBatchFlag:boolean;
   batchProductDetails = new  BatchWiseSalePriceProductDetails();
   inventoryProductPrice: InventoryProductPrice[] = [];

    constructor(
        private allService: AllService,
        private formBuilder: FormBuilder,
        private formBuilder1: FormBuilder,
        private logService: LogService,
        private functionUtil: FunctionUtils,
        private Formvalidate: FormValidator,
        public dataserve: DataService,
    ){}
    buildForm1() {
        this.form1 = this.formBuilder.group({
          Name: ['', Validators.required,this.Formvalidate.alphanumericNameValidator()],
          ModelNo:[''],
          ProductSize:[''],
          ProductColour:[''],
          Description: [''],
          ProductCode: [''],
       //   IndsType: [0, Validators.required],
       //   CountryID: [0, Validators.required],
         ManufactureId: [0],
         OtherManufactureName: [''],
      //   ManufactureName:[''],
      //  ManufactureDescription:[''],
         ProductCategoryId: [0, ], // Validators.required
      //  ProductSubCategoryId: [0, Validators.required],
       //   ProductClassId: [],
       //   ProductAttributeId: [],
       //   Type: [0, Validators.required],

          MetricUnitId: [0],
          Metricavlunit: [1,Validators.min(1)],
          NoofunitperPacket: [1,Validators.min(1)],
          IsPackaged: [0],
          IsBatchwiseProduct: [],
          ExpiryAlertDate:[0],
          LowStockLevel:[0],
          MRP: [0,Validators.min(0)],
          BasicPrice: [0,Validators.min(0)],
      //    PurchaseCost: [0,Validators.min(0)],
      //    SellPrice: [0, ],// Validators.required,this.validateSellPrice()
          // SellBasePrice: [0, Validators.required,this.validateSellPrice()],
          SellBasePrice: [0, Validators.min(0)],
          HSNCode: [''],
          GstRate:[0],
          isbargening: [0],
          Cess:[0,Validators.min(0)],
          NonGst_Tax:[0,Validators.min(0)],
          GstTypeId:[6],
          OpeningStock:[0],
        });
      }
      buildForm2() {
        this.form2 = this.formBuilder1.group({
          Name: ['', Validators.required,this.Formvalidate.alphanumericNameValidator()],
          Service_Details: [''],
          GstRate:[''],
          HSNCode: [''],
          Cost:['',Validators.required,this.Formvalidate.PositiveNumericValidation()]
        });
      }     
    buildForm3(){
      this.form3 = this.formBuilder1.group({
                  OpeningStock:[0],
      });
    }
    ngOnInit(){
        this.selectAllBatchFlag = false;
        this.otherManufacture =  {Id:-1,Name:'Others'};
        this.IsNameInvalid = false;
        this.addType= AddProductType.ProductType;
        this.inclusiveType= InclusiveType.Exclusive;
        this.mPageNo=PageNo;
        this.productTerm='';
        this.getIndustryTpe();
        this.getCountries();
        this.getGstTypes();
        this.getGstRate();
        this.getMetricsType();
        this.buildForm1();
        this.buildForm2();
      //  this.buildForm3();
        this.getMetricsUnitByMetricId(101);
        this.ResetModelData();
        if(!this.IsProductDataAvailable)
        this.GetproductbyOrgid();
        this.openingStockBatchModel = new OpeningStBatchNumberDetails();
    }
    SetupSearchProductModel(IsGlobalSearchModal=false) {
      if(IsGlobalSearchModal){
      this.searchGlobalProductBtn.nativeElement.click();
      this.selectedProductDetails = null;
      this.searchProductDetails = [];
      this.openSearchProDetails = false;
      this.searchProText = '';
      this.searchProductMsg = '';
      this.noProducts = false;
      this.searchProductModal.nativeElement.style.display = 'block';
      this.searchProductModal.nativeElement.className = 'modal  model-form model-sm show';
      }else{
        this.addProductModalBtn.nativeElement.click();
      }
  }
  resetSearchModal() {
      this.searchProductDetails = [];
      this.searchProductMsg = '';
      this.searchProductModal.nativeElement.style.display = 'none';
      this.searchProductModal.nativeElement.className = 'modal  model-form model-sm hide';
  }
  closeSearchProData() {
    this.functionUtil.closeModal(this.searchProductCloseBtn)
  }

  searchGlobalProducts() {
      this.noProducts = true;
      this.searchProductMsg = this.stringUtility.loadingMessage;
      this.searchProText = this.functionUtil.splitString(this.searchProText).searchText;
      this.allService.GetSearchproductDetails(this.searchProText).subscribe(data => {
          this.searchProductMsg = this.stringUtility.waitingMessage;
          if (data.length > 0) {


              this.logService.log('ProductComponent', 'searchProducts()', 'onSuccess', 'search product data-', data)
              const proarry = [];
              map(data, (item, i) => {
                  if (item) {
                      proarry.push(new ProductDetails(item));

                  }
              });

              this.searchProductDetails = proarry;
              this.searchProductMsg = '';

          } else {
              this.searchProductMsg = this.stringUtility.unAvailableMessage;
              this.logService.warn('ProductComponent', 'searchProducts()', 'onSuccess', 'search product data-', data)
              this.searchProductDetails = data;

          }
          return true;
      },
          error => {
              this.searchProductMsg = this.stringUtility.errorMessage;
              this.searchProductDetails = null;
              this.logService.error('ProductComponent', 'searchProducts()', 'onError', error)

              return throwError(error);
          });
  }

    resetManufactureForm(){
      this.manufactureModel = new Manufacturer();
      this.IsAddManufactureForm = false;
    }

    ResetModelData() {
        this.buildForm1();
        this.buildForm2();
        this.buildForm3();
        this.IsAddServices=false;
        this.productDetailsModel = new Product();
        this.productCost = false;
        this.model= new Services();
        this.addType= AddProductType.ProductType;
        this.IsOpeningStockModal= false;
        this.prodCost = new ProductCost();
        this.orgprodCost = new OrgProductCost();
        this.openingStockModel = new OpeningStock();
        this.resetManufactureForm();
        this.currency = FunctionUtils.getCurrency();
        this.PLRadioBtnValue = 0;
        this.isbargening = false;
        this.isProductExist = false;
        this.oldProductCode=null;
        this.IsPackaged = false;
        this.IsBatchwiseProduct = false;
        this.productDetailsModel.IsInclusive = this.IsInclusive = false;
        this.productProfitLossDetails = new ProductProfitLossDetails();
        this.IsFocusMinValue = false;
        this.IsFocusMaxValue = false;
        this.IsFocusPLInput = false;
        this.PLRadioBtnValue = 0;
        this.IsProductUpdate = false;
        this.hsnCodeDetail = null;
        this.isLoading = false;
        this.hsnCodeModel = new HsnCode();
        this.products = true;
        this.selectedGSTTypeID=-1;
        this.productTerm='';
      }

    getCountries(): void {
        this.allService.getCountries().subscribe(
          data => {
            this.country = data;
            if(data.length)
            this.getMetricsUnitByMetricId(101);
          });
      }
      getIndustryTpe() {

        this.allService.getIndustryType().subscribe(
          data => {
            this.common = data;
            if(data.length){
            this.getManufactureByIndustry(this.common[0].Id);
            this.getPrdCategoryByIndId(this.common[0].Id);
            this.getProductTypeByIndustryId(this.common[0].Id)
            }

          });
      }

      getGstTypes() {

        this.allService.getGstType().subscribe(
          data => {
            this.gstTypes = data;
          });
      }

      getGstRate() {

        this.allService.getGstRate().subscribe(
          data => {
            this.gstRates = data;
          });
      }
      postAddProduct(){
        this.isLoading = true;
        this.logService.log('AddProductComponent', 'AddProduct()', 'add product modal details', this.productDetailsModel);   
        this.allService.addProduct(this.productDetailsModel).subscribe(
          data => {
            this.logService.log('AddProductComponent', 'AddProduct()', 'add Product on success data-', data);
          // This Product Code is  already associated to different product ! ;
            if (data === 'This Product already addeded') {
              this.isLoading = false;
              this.alertUtility.successAlert(Messsage.Product_Exist_MSG);
              this.closeProductModal();
            } else {
              let productId=(this.productDetailsModel.ID)?this.productDetailsModel.ID:
                                                           FunctionUtils.IsPositiveNum(data)?data:0;
            
              this.dataserve.dataserve =  productId;     
              this.openingStockModel.ProductID=+productId;
              this.calculatePurchaseCostByGstTypeId();
              this.onClickAddProductCost();
            }
            return true;
          },
          error => {
            this.logService.error('AddProductComponent', 'AddProduct()', 'error found', 'error details-', error)
            if ((error.status) || error.status === 0) {
              this.alertUtility.errorAlert(error.status);
            }
            this.isLoading = false;
            return throwError(error);
          });
      }
      AddProduct() {
        this.isLoading = true;
        
        this.batchProductDetails.ProductId = this.productDetailsModel.ID;
        this.batchProductDetails.batchProductCode = this.productDetailsModel.ProductCode;
        this.batchProductDetails.batcProductName = this.productDetailsModel.Name;
        this.batchProductDetails.IsBatchWiseSalePrice = this.productDetailsModel.IsBatchwiseProduct;
        this.batchProductDetails.inclusiveTypeBatch = this.inclusiveType;
        if(this.IsProductUpdate ){
          (this.productDetailsModel.IsVerified)? this.onClickAddProductCost(): this.postAddProduct();
          return true;
        }
        if(this.country.length && this.common.length && this.manufact.length
          && this.prodCat.length && this.prodSubCat.length &&
          this.productClass.length && this.ProductAttribute.length && 
          this.productType.length && this.metricsUnit.length){
            this.setDefaultId();
            this.postAddProduct();
        }else{
          // this.isLoading = false;
          // this.alertUtility.errorAlert("Technical Issue");
          this.getIndustryTpe();
          this.getCountries();
          this.getMetricsUnitByMetricId(101);
          setTimeout(() => {
            this.setDefaultId();
            this.postAddProduct();
          }, 5000)
        }


      }
    addManufacturer(){
      this.isLoading = true;
      this.manufactureModel.Industryid = [this.productDetailsModel.IndsType];
      this.allService.addManufacture(this.manufactureModel).subscribe(data =>{
        this.logService.log('AddProductComponent','addManufacturer()','success data-',data)
        this.productDetailsModel.ManufactureId = data;
        this.isLoading = false;
        this.postAddProduct();
        return true;
      },
      error =>{
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.isLoading = false;
        this.logService.error('AddProductComponent','addManufacturer()','error-',error);
        return throwError(error);
      })
    }
      setProductCostDefaultValue() {
        this.prodCost.MRP=(this.prodCost.MRP > 0 )?this.prodCost.MRP:0;
        this.prodCost.BasePrice=(this.prodCost.BasePrice > 0 )?this.prodCost.BasePrice:0;
        this.prodCost.Cess=(this.prodCost.Cess > 0 )?this.prodCost.Cess:0;
        this.prodCost.ActualBasePrice=(this.prodCost.ActualBasePrice > 0 )?this.prodCost.ActualBasePrice:0;
        this.prodCost.PurchaseCost=(this.prodCost.PurchaseCost > 0 )?this.prodCost.PurchaseCost:0;
        this.prodCost.PurchaseCostPerUnit=(this.prodCost.PurchaseCostPerUnit > 0 )?this.prodCost.PurchaseCostPerUnit:0;
        this.prodCost.BasicPrice=(this.prodCost.BasicPrice > 0 )?this.prodCost.BasicPrice:0;
        this.prodCost.NonGst_Tax=(this.prodCost.NonGst_Tax > 0 )?this.prodCost.NonGst_Tax:0;

        this.prodCost.ProductId = this.dataserve.dataserve;
        this.prodCost.MRPPerUnit = this.prodCost.MRP / this.productDetailsModel.NoofunitperPacket;
        this.prodCost.MRPPerUnit = FunctionUtils.roundDecimal(this.prodCost.MRPPerUnit, 2);
        this.prodCost.PurchaseCostPerUnit = (this.prodCost.PurchaseCost / this.productDetailsModel.NoofunitperPacket);
        this.prodCost.PurchaseCostPerUnit = FunctionUtils.roundDecimal(this.prodCost.PurchaseCostPerUnit, 2);
        this.prodCost.SellPrice = this.prodCost.SellPrice || 0;
        this.prodCost.ActualSellPrice = this.prodCost.SellPrice;
        this.prodCost.BasePrice = this.prodCost.ActualBasePrice;
        const cgst = (this.prodCost.GSTPercentage/2);
        this.prodCost.CGSTPercentage = this.prodCost.SGSTPercentage = FunctionUtils.roundDecimal(cgst,2);
        this.prodCost.IGSTPercentage = this.prodCost.GSTPercentage;

      }
      onClickAddProductCost() {
        this.AddProductCost();

      }
      AddProductCost() {
        this.isLoading = true;
        this.setProductCostDefaultValue();
        this.logService.log('AddProductComponent', 'AddProductCost()', 'add product cost model data', this.prodCost);
        if (!this.IsProductUpdate) {
          this.allService.addProductCost(this.prodCost).subscribe(
            data => {
             // this.isLoading = false;
              this.logService.log('AddProductComponent', 'AddProductCost()', 'on success', 'data-', data)
              this.dataserve.dataserve = data;
              this.AddOrgProductCost();
            //  this.products = false;
            //  this.IsOpeningStockModal=false;
              return true;
            },
            error => {
              this.isLoading = false;
              this.logService.error('AddProductComponent', 'AddProductCost()', 'on error-', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
              return throwError(error);
            });
        } else {
          this.AddOrgProductCost();
        }


      }

      AddOrgProductCost() {
        this.isLoading = true;
        this.orgprodCost = Object.assign(this.orgprodCost, this.prodCost);
        this.batchProductDetails.newBaseSalePrice = this.orgprodCost.SellBasePrice;
        this.batchProductDetails.newSalePrice = this.orgprodCost.SellPrice;
        this.logService.log('AddProductComponent', 'AddOrgProductCost()', 'orgprodcost  model data-', this.orgprodCost)
        this.allService.addOrgProductCost(this.orgprodCost).subscribe(
          data => {
            const ProductId = this.prodCost.ProductId;
            if (this.prodCost.HSNCode && this.hsnCodeDetail == null) {
              this.hsnCodeModel = new HsnCode();
              this.hsnCodeModel.HSNCode = this.prodCost.HSNCode;
              this.hsnCodeModel.CGST = this.prodCost.CGSTPercentage;
              this.hsnCodeModel.SGST = this.prodCost.SGSTPercentage;
              this.hsnCodeModel.IGST = this.prodCost.IGSTPercentage;
              this.hsnCodeModel.GST = this.prodCost.GSTPercentage;
              this.addHsnCodeDetails();
            }
            this.productTerm = this.productDetailsModel.Name;

          //  this.searchProdct.emit(ProductId);
            this.searchProdct.emit(this.productTerm);
            this.getOrgProductDetailsById(ProductId);
            this.logService.log('AddProductComponent', 'AddOrgProductCost()', 'onSuccess', ' data-', data)
           // this.alertUtility.successAlert(Messsage.Product_Added_MSG);
            this.dataserve.dataserve = data;
            this.productCost = false;
        
           (this.openingStockBatchModel.BatchwiseOpStQty)?this.onAddBatchIdst():this.stockmodelreset();
           if(this.openingStockModel.OpeningSt){
            this.AddOpeningStock();
           }else{
            if(this.productDetailsModel.ID){
              this.isLoading = false;
              this.closeProductModal();
                          
            !this.isProductEdit ? 
               this.alertUtility.successAlert(Key_Name.SUBMIT) :
              this.getAllBatchDetailsByProductCode();
            }else{
              this.openingStockBatchModel.BatchwiseOpStQty = 0;
              this.openingStockBatchModel.BatchnoLotNo = '';
              this.openingStockModel.OpeningSt = 0;
              this.openingStockModel.batchLotNoProd.push(this.openingStockBatchModel);
              this.AddOpeningStock();
            }
           }
          //  this.ResetModelData();
         //   this.closeProductModal();
            return true;
          },
          error => {
            this.logService.error('AddProductComponent', 'AddOrgProductCost()', 'on error ', 'error-', error)
            if ((error.status) || error.status === 0) {
              this.alertUtility.errorAlert(error.status);
            }
            this.isLoading = false;
            return throwError(error);
          });
      }
      openBatchwiseSalepriceModal(){
        this.openBatchWiseBtn.nativeElement.click();
      }
      oncloseSalePriceModel(){
        this.closeBatchWiseBtn.nativeElement.click();
      }
      skipBatch(){
        this.oncloseSalePriceModel();
      }
      getAllBatchDetailsByProductCode(){
        this.logService.log('AddProductComponent', 'getAllBatchDetailsByProductCode()', 'add opening stock model data', this.openingStockModel);
        this.inventoryProductPrice = [];
        this.allService.GetProductAllBatchNo(this.batchProductDetails.batchProductCode).subscribe(
          data => {
            this.batchWiseSalePriceDetailsArray = data.map(data1 => 
              new BatchWiseSalePriceDetails(data1, this.batchProductDetails.newSalePrice, this.batchProductDetails.newBaseSalePrice)
      );
             this.onChangeIsInclusiveBatch();
             this.logService.log('AddProductComponent', 'getAllBatchDetailsByProductCode()', 'get API data', this.batchWiseSalePriceDetailsArray);
              if((this.batchWiseSalePriceDetailsArray.length > 0) && (this.batchProductDetails.oldSalePrice !== this.batchProductDetails.newSalePrice)){
                this.openBatchwiseSalepriceModal();
              }else{
                this.alertUtility.successAlert(Key_Name.SUBMIT);
              }
     
            return true;
          },
          error => {
            this.isLoading = false;
            this.logService.error('AddProductComponent', 'getAllBatchDetailsByProductCode()', 'on error-', error)
            if ((error.status) || error.status === 0) {
              this.alertUtility.errorAlert(error.status);
            }
            return throwError(error);
          });
      }
    
      selectAll(){
        this.batchWiseSalePriceDetailsArray.forEach(batchData => {
          batchData.selected = this.selectAllBatchFlag;
          batchData.EditFlag = this.selectAllBatchFlag ? 1 : 0; //EditFlag 1 is for checked state
        });
        this.updateInventoryData();
      }
      selectBatch(){
        this.batchWiseSalePriceDetailsArray.forEach(batchData => {
          this.selectAllBatchFlag = batchData.selected ? this.selectAllBatchFlag : false;
          batchData.EditFlag = batchData.selected ? 1 : 0; 
        });
        this.updateInventoryData();
      }

      updateInventoryData(){
        this.inventoryProductPrice = this.batchWiseSalePriceDetailsArray
        .filter(batchData => batchData.selected)
        .map(batchData => new InventoryProductPrice({
          // ProductId : batchData.ProductId,
          ProductName: batchData.ProductName,
          ProductCode: batchData.ProductCode,
          Batchno: batchData.Batchno,
          BatchLotNo: batchData.BatchLotNo,
          Total_Receiveqty: batchData.Total_Receiveqty,
          Sale_Price: batchData.Sale_Price,
          Sale_BasePrice: batchData.Sale_Base_Price,
          EditFlag: batchData.EditFlag
        }));
        // this.isSaveButtonDisabled();
      }
      saveBatch() {
      
        const finalData = {
          "inventoryProductPrice" : this.inventoryProductPrice
        }
        this.logService.log('AddProductComponent', 'saveBatch()', 'Save botton final data', finalData);
        this.allService.PostBatchWiseData(finalData).subscribe(data => {
          this.logService.log('AddProductComponent', 'saveBatch()', 'Save botton final data', finalData);
          this.inventoryProductPrice = [];
          this.closeBatchWiseBtn.nativeElement.click();
          this.alertUtility.successAlert(Key_Name.SUBMIT);
          return true;
      },
          error => {
            this.logService.error('AddProductComponent', 'saveBatch()', 'on error-', error)
              if ((error.status) || error.status === 0) {
                  this.alertUtility.errorAlert(error.status);
              }
              return throwError(error);
          })
      }

      onChangeIsInclusiveBatch() { 
        this.IsInclusive= (this.inclusiveType === InclusiveType.Inclusive)?true:false;
        this.logService.log('AddProductComponent', 'onChangeIsInclusiveBatch()', 'On change inclusive exclusive', this.IsInclusive);
      }

      updateSalePrice(index: number , newPrice: number) {
        // 
        let totalTax = 0;
        if ( this.batchProductDetails.GstTypeId !== TaxTypes.NonGST)
          totalTax = this.batchProductDetails.GSTPercentage ;
        else
          totalTax = this.batchProductDetails.NonGst_Tax;
        if (this.IsInclusive) {
          this.batchWiseSalePriceDetailsArray[index].Sale_Price = +newPrice;
          this.batchWiseSalePriceDetailsArray[index].Sale_Price = FunctionUtils.roundDecimal(this.batchWiseSalePriceDetailsArray[index].Sale_Price , 2);
          if ( this.batchProductDetails.GstTypeId === TaxTypes.ReverseCharge)
            this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price = this.batchWiseSalePriceDetailsArray[index].Sale_Price;
          else
          this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price = (this.batchWiseSalePriceDetailsArray[index].Sale_Price * 100) / (100 + totalTax);
          this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price = FunctionUtils.roundDecimal(this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price , 2);
  
        } else {
          this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price = +newPrice;
          this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price = FunctionUtils.roundDecimal(this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price , 2);
          if ( this.batchProductDetails.GstTypeId === TaxTypes.ReverseCharge)
            this.batchWiseSalePriceDetailsArray[index].Sale_Price = this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price;
          else
          this.batchWiseSalePriceDetailsArray[index].Sale_Price = this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price + ((this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price * totalTax) / 100);
          this.batchWiseSalePriceDetailsArray[index].Sale_Price = FunctionUtils.roundDecimal(this.batchWiseSalePriceDetailsArray[index].Sale_Price, 2);
        }
        // 
      
        let productIndex;
        if (this.batchProductDetails.IsBatchWiseSalePrice) {
          productIndex = this.inventoryProductPrice.findIndex(
            item => item.BatchLotNo === this.batchWiseSalePriceDetailsArray[index].BatchLotNo
          );
        } else {
          productIndex = this.inventoryProductPrice.findIndex(
            item => item.Batchno === this.batchWiseSalePriceDetailsArray[index].Batchno
          );
        }
    if (productIndex !== -1) {
      // this.inventoryProductPrice[productIndex].Sale_Price = +newPrice;
      // this.inventoryProductPrice[productIndex].Sale_BasePrice = +newPrice;
      this.inventoryProductPrice[productIndex].Sale_Price = this.batchWiseSalePriceDetailsArray[index].Sale_Price;
      this.inventoryProductPrice[productIndex].Sale_BasePrice = this.batchWiseSalePriceDetailsArray[index].Sale_Base_Price;
    }
      }

      get isSaveButtonDisabled() {
        return this.inventoryProductPrice.length === 0;
      }
    

      AddOpeningStock() {
        this.isLoading = true;
        this.openingStockModel.ProductID= +this.prodCost.ProductId;
        this.logService.log('AddProductComponent', 'AddOpeningStock()', 'add opening stock model data', this.openingStockModel);
          this.allService.addOpeningStock(this.openingStockModel).subscribe(
            data => {
              this.closeProductModal();
              this.logService.log('AddProductComponent', 'AddOpeningStock()', 'on success', 'data-', data)
              this.IsOpeningStockModal = false;
              this.isLoading = false;
            
              !this.isProductEdit ? 
              this.alertUtility.successAlert(Key_Name.SUBMIT) :
             this.getAllBatchDetailsByProductCode();
              return true;
            },
            error => {
              this.isLoading = false;
              this.logService.error('AddProductComponent', 'AddOpeningStock()', 'on error-', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
              return throwError(error);
            });
      }
      onClickSkip(){
        this.closeProductModal();
      }

      getHsnCodeDetails() {
        if (this.prodCost.HSNCode) {
          this.isLoading = true;
          this.allService.GetHsnCodeDetails(this.prodCost.HSNCode).subscribe(data => {
            this.logService.log('AddProductComponent', 'getHsnCodeDetails()', 'onSuccess-', data);
            if (data.length > 0) {
              const proarry = [];
              map(data, (item, i) => {
                if (item) {
                  proarry.push(new HsnCodeDetails(item));
                }
              });
              this.hsnCodeDetail = proarry[0];
              this.prodCost.CGSTPercentage = this.hsnCodeDetail.CGST;
              this.prodCost.SGSTPercentage = this.hsnCodeDetail.SGST;
              this.prodCost.IGSTPercentage = this.hsnCodeDetail.IGST;
              this.prodCost.GSTPercentage = this.hsnCodeDetail.GST;
              this.onchangeGstRate();
        //      this.handleTax();
              this.calculatePurchaseCostByGstTypeId();
            } else {
              this.hsnCodeDetail = null;
            }

            this.isLoading = false;
            return true;
          },
            error => {
              this.isLoading = false;
              this.logService.error('AddProductComponent', 'getHsnCodeDetails()', 'onError-', error);
              return throwError(error);
            }
          )
        } else {
          this.isLoading = false;
        }
      }

      addHsnCodeDetails() {
        if (this.prodCost.HSNCode) {
          this.allService.AddHsnCodeDetails(this.hsnCodeModel).subscribe(data => {
            this.logService.log('AddProductComponent', 'addHsnCodeDetails()', 'onSuccess-', data);
            return true;
          },
            error => {
              this.logService.error('AddProductComponent', 'addHsnCodeDetails()', 'onError-', error);
              return throwError(error);
            }
          )
        }
      }


     

    EditProductOrgCost(data) {
        this.allService.GetOrgProductCostByOrgId(data.OrgCostId).subscribe(
            pOrgdData => {
                this.prodCost = pOrgdData;
                this.products = false;
                this.productCost = true;
                this.IsOpeningStockModal=false;
            });
    }

    DeleteOrgProductCost(data) {
        //   this.AjData.Token = this.logdata.Token;
        this.AjData.Data = data.OrgCostId;
        this.allService.deleteOrgProductCost(this.AjData).subscribe(
            opcdata => {
                this.dataserve.dataserve = opcdata;
                return true;
            },
            error => {
                alert(error.message);
                return throwError(error);
            });
    }

    AddOrgGlobalCost(data) {
        this.EditProductOrgCost(data);
    }
      onclickIndstry() {
       const id=  this.productDetailsModel.IndsType;
        this.IsAddManufactureForm = false;
        this.getManufactureByIndustry(id);
        this.getPrdCategoryByIndId(id);
        this.getProductTypeByIndustryId(id)
      }
    setDefaultId(){
      if(!this.productDetailsModel.MetricId){
      const metuni=  this.metricsUnit.find( ({ Name }) => Name.toLowerCase().trim() === Key_Name.piece);
      this.productDetailsModel.MetricId=metuni ? metuni.Id : 0;
      }
 // this.productDetailsModel.MetricId=(this.productDetailsModel.MetricId)?this.productDetailsModel.MetricId : this.metricsUnit[0].Id; 
      this.prodCost.CountryId = this.productDetailsModel.MetricType = this.productDetailsModel.CountryID = this.country[0].Id;
      this.productDetailsModel.IndsType = this.common[0].Id;
      // this.productDetailsModel.ManufactureId = this.manufact[0].Id;
      this.productDetailsModel.ProductCategoryId =(this.productDetailsModel.ProductCategoryId != null)?this.productDetailsModel.ProductCategoryId: this.prodCat[0].Id;
      this.productDetailsModel.ProductSubCategoryId = this.prodSubCat[0].Id;
      this.productDetailsModel.ProductClassId = this.productClass[0].Id;
      this.productDetailsModel.ProductAttributeId =  this.ProductAttribute[0].Id;
      this.productDetailsModel.Type = +this.productType[0].id;
      this.productDetailsModel.Metricavlunit=!(this.productDetailsModel.Metricavlunit>=1) ? 1 : this.productDetailsModel.Metricavlunit;
      this.productDetailsModel.NoofunitperPacket=this.productDetailsModel.NoofunitperPacket ? this.productDetailsModel.NoofunitperPacket : 1;
    }

      onclickCountry() {
        this.prodCost.CountryId = this.productDetailsModel.MetricType = this.productDetailsModel.CountryID = this.country[0].Id;
        this.getMetricsUnitByMetricId(this.productDetailsModel.MetricType);

      }
      onClickManufacture(){
        this.IsNameInvalid = false;
        this.form1.get('OtherManufactureName').clearValidators();
        // this.form1.get('ManufactureDescription').clearValidators();
        // this.form1.get('OtherManufactureName').markAsUntouched();
        this.form1.get('OtherManufactureName').reset();
        // this.form1.get('ManufactureDescription').markAsUntouched();
        const manufactureId = this.productDetailsModel.ManufactureId;      
        if(manufactureId > -1){
          this.IsAddManufactureForm = false;
        }else{
          this.manufactureModel = new Manufacturer();
          // this.form1.get('ManufactureName').setValidators([Validators.required]);
          // this.form1.get('ManufactureDescription').setValidators([Validators.required]);
          this.IsAddManufactureForm = true;
        }
        // this.form1.get('ManufactureName').updateValueAndValidity();
        // this.form1.get('ManufactureDescription').updateValueAndValidity();
      }

      onclickCategory() {
        const catId = this.productDetailsModel.ProductCategoryId = this.prodCat[0].Id;
        this.getProdSubCatBYCatId(catId);
      }

      onclickSubCategory() {
        const subcatId = this.productDetailsModel.ProductSubCategoryId = this.prodSubCat[0].Id;
        this.getClassBySubCatId(subcatId);
      }

      onclickProdClass() {
        const prodclsId = this.productDetailsModel.ProductClassId = this.productClass[0].Id;
        this.getProdAttributeByClassId(prodclsId);
      }

      onChangeManufactureName(){
            this.IsNameInvalid =(this.productDetailsModel.ManufName && this.productDetailsModel.ManufName.trim().length > 0) ? false:true;
           }

      getMetricUnitByMetricId() {
        this.getMetricsUnitByMetricId(this.productDetailsModel.MetricType);
      }

      getManufactureByIndustry(id: number) {
        this.manufact = [];
        this.productDetailsModel.ManufactureId = null;
       this.getManufactByInd(id);
      }
      getManufactByInd(id: number){
        this.allService.getManufacturebyInd(id).subscribe(
          data => {
            this.manufact =[]
            this.manufact = data;
            (this.manufact.length)? this.manufact=[...this.manufact,this.otherManufacture]: [this.otherManufacture];

          });
      }

      getMetricsType() {
        this.allService.getMetricsType().subscribe(
          data => {
            this.metricsType = data;
            this.logService.log('AddProductComponent', 'getMetricsType()', 'onSuccess-', data);
            return true;
          },
          error => {
            this.logService.error('AddProductComponent', 'getMetricsType()', 'onError-', error)
           return throwError(error);
          });
      }
      getMetricsUnitByMetricId(mtypeid: number) {
      this.productDetailsModel.MetricId = null;
        this.metricsUnit = [];
        this.allService.getMetricsUnit(101).subscribe(
          data => {
            this.metricsUnit = data;
          },
          error => {
           return throwError(error);
          });
        }
      getProductTypeByIndustryId(industryId: number) {
        this.productType = [];
        this.productDetailsModel.Type = null;
        this.allService.GetProductType(industryId).subscribe(
          data => {
            this.productType = data;
          },
          error => {
           return throwError(error);
          });
      }

      getPrdCategoryByIndId(indId) {
        this.prodCat = [];
        this.prodSubCat = [];
        this.productClass = [];
        this.ProductAttribute = [];
        this.productDetailsModel.ProductCategoryId = null;
        this.productDetailsModel.ProductAttributeId = null;
        this.productDetailsModel.ProductSubCategoryId = null;
        this.productDetailsModel.ProductClassId = null;
        this.allService.getPrdCategoryByIndId(indId).subscribe(
          data => {
            this.prodCat = data;
            if(data.length) this.getProdSubCatBYCatId(this.prodCat[0].Id);
          });
      }

      getProdSubCatBYCatId(catId) {
        this.prodSubCat = [];
        this.productClass = [];
        this.ProductAttribute = [];
        this.productDetailsModel.ProductAttributeId = null;
        this.productDetailsModel.ProductSubCategoryId = null;
        this.productDetailsModel.ProductClassId = null;
        this.allService.getProdSubCategoryByCatId(catId).subscribe(
          data => {
            this.prodSubCat = data;
            if(data.length)
            this.getClassBySubCatId(data[0].Id);
          });
      }

      getClassBySubCatId(subcatId) {
        this.productClass = [];
        this.ProductAttribute = [];
        this.productDetailsModel.ProductAttributeId = null;
        this.productDetailsModel.ProductClassId = null;
        this.allService.getClassBySubCatId(subcatId).subscribe(
          data => {
            this.productClass = data;
            this.ProductAttribute = [];
            if(data.length) this.getProdAttributeByClassId(data[0].Id);
          });
      }

      getProdAttributeByClassId(classId) {
        this.ProductAttribute = [];
        this.productDetailsModel.ProductAttributeId = null;
        this.allService.getProdAttributeByClassId(classId).subscribe(
          data => {
            this.ProductAttribute = data;
            this.productDetailsModel.ProductAttributeId = this.ProductAttribute[0].Id;
          });
      }

      enableDisableProductField(){
        if(this.IsProductUpdate && this.productDetailsModel.IsVerified){
        this.form1.get('Name').disable();
        this.form1.get('ModelNo').disable();
        this.form1.get('ProductSize').disable();
        this.form1.get('ProductColour').disable();
        this.form1.get('Description').disable();
        this.form1.get('ProductCode').disable();
        this.form1.get('ProductCategoryId').disable();
        this.form1.get('MetricUnitId').disable();
        this.form1.get('Metricavlunit').disable();
        this.form1.get('NoofunitperPacket').disable();
        this.form1.get('IsPackaged').disable();
        this.form1.get('IsBatchwiseProduct').disable();
        this.form1.get('ExpiryAlertDate').disable();
        // this.form1.get('OtherManufactureName').disable();
        }else{
          this.form1.get('Name').enable();
          this.form1.get('ModelNo').enable();
          this.form1.get('ProductSize').enable();
          this.form1.get('ProductColour').enable();
          this.form1.get('Description').enable();
          this.form1.get('ProductCode').enable();
          this.form1.get('ProductCategoryId').enable();
          this.form1.get('MetricUnitId').enable();
          this.form1.get('Metricavlunit').enable();
          this.form1.get('NoofunitperPacket').enable();
          this.form1.get('IsPackaged').enable();
          this.form1.get('IsBatchwiseProduct').enable();
          this.form1.get('ExpiryAlertDate').enable();
          // this.form1.get('OtherManufactureName').enable();
        }
      }

      SetupAddProductModel() {
        this.form1.get('OtherManufactureName').reset();
        this.IsNameInvalid = false;
        this.IsAddServices=false;
        this.enableDisableProductField();
        this.addType=AddProductType.ProductType;
        this.activeDefaultAddProductTab();
        this.productDetailsModel = new Product();
        this.prodCost= new ProductCost();
        this.openingStockModel = new OpeningStock();
        this.productDetailsModel.Name=this.productTerm;
        const metuni=  this.metricsUnit.find( ({ Name }) => Name.toLowerCase().trim() === Key_Name.piece);
        this.productDetailsModel.MetricId=metuni ? metuni.Id : 0;
        this.prodCost.GSTPercentage=0;
        this.prodCost.GstTypeId=TaxTypes.GST;
        this.form1.get('GstRate').enable();
        this.isLoading=false;
        this.IsInclusive=false;
        this.products = true;
        this.productCost = false;
        this.IsProductUpdate = false;
        this.isProductEdit = false;
        this.IsOpeningStockModal=false;
        this.IsHsnCodeExist = false;
        this.oldProductCode=null;
        this.inclusiveType = 2;

    //    this.form1.get('PurchaseCost').disable();
     //   this.form1.get('BasicPrice').enable();
     //   this.form1.get('SellPrice').disable();
     //   this.form1.get('SellBasePrice').enable();
        this.calculatePurchaseCostByGstTypeId();
      
      }
      onChangeOpeningStock(){
        this.openingStockModel.OpeningSt = FunctionUtils.roundDecimal(this.openingStockModel.OpeningSt, 3);
      }

      OnChangeAddProductType(){
        this.IsAddServices=(this.addType === AddProductType.ServiceType);
      }

      SetupAddHsnCodeModel() {
        this.hsnCodeModel = new HsnCode();
        this.hsnCodeDetail = null;
      }
      onClickAddProduct(){
        this.productTerm=this.searchProText;
        this.closeSearchProData();
        this.openAddProductModal();
      }
      openAddProductModal() {
        this.addProductModalBtn.nativeElement.click(); // changes done to temp hide LookUp
        this.SetupAddProductModel();
      }
      onModelKeyUp(event) {
        if (event.key === 'Escape') this.ResetModelData();
      }

      closeProductModal() {
        this.closeAddProductModalBtn.nativeElement.click();
      }
      OpenProdEdit(data) {
        data.IsVisible = true;
    }

    CloseEdit(data) {
        data.IsVisible = false;
    }
    EditProduct(data:ProductDetails) {
      this.productDetailsModel = new Product();
      const pdata:ProductDetails={...data};
      this.logService.log('ProductComponent', 'EditProduct()', 'prod detail-', pdata);
      // this.productDetailsModel = Object.assign(pdata);
      // this.getManufactureByIndustry(pdata.IndustryType);
      // this.getMetricsUnitByMetricId(pdata.MetricId);
      // this.getPrdCategoryByIndId(pdata.IndustryType);
      // this.getProdSubCatBYCatId(pdata.ProductCategoryId);
      // this.getClassBySubCatId(pdata.ProductSubCategoryId);
      // this.getProdAttributeByClassId(pdata.ProductClassId);
      // this.getProductTypeByIndustryId(pdata.IndustryType);
      this.productDetailsModel.ID=pdata.ProductId;
      this.productDetailsModel.Name=pdata.Name;
      this.productDetailsModel.ProductCode=this.oldProductCode=pdata.ProductCode; 
      this.productDetailsModel.Description=pdata.Description;
      this.productDetailsModel.CountryID=pdata.CountryId;
      this.productDetailsModel.IndsType=pdata.IndustryType;
      this.productDetailsModel.ManufactureId=pdata.ManufactureId;
      this.productDetailsModel.ProductCategoryId=pdata.ProductCategoryId;
      this.productDetailsModel.ProductSubCategoryId=pdata.ProductSubCategoryId;
      this.productDetailsModel.ProductClassId=pdata.ProductClassId;
      this.productDetailsModel.ProductAttributeId=pdata.ProductAttributeId;
      this.productDetailsModel.MetricId=pdata.MetricId;
      this.productDetailsModel.MetricUnitId=pdata.MetricUnitId;
      this.productDetailsModel.Metricavlunit=pdata.Metricavailableunit || 1;
      this.productDetailsModel.NoofunitperPacket=pdata.NoOfUnitPerPacket;
      this.productDetailsModel.ModelNo=pdata.ModelNo;
      this.productDetailsModel.ProductSize=pdata.ProductSize;
      this.productDetailsModel.ProductColour=pdata.ProductColour;
      this.productDetailsModel.Type=pdata.ProductType;
      this.productDetailsModel.IsPackaged=pdata.IsPackaged?1:0;
      this.IsPackaged = pdata.IsPackaged;
      this.productDetailsModel.IsBatchwiseProduct=pdata.IsBatchwiseProduct? true : false;
      this.IsBatchwiseProduct = pdata.IsBatchwiseProduct;
      this.productDetailsModel.ExpiryAlertDate=pdata.ExpiryAlertDate;
      this.productDetailsModel.LowStock_Levels=pdata.LowStock_Levels;
      this.productDetailsModel.IsVerified=pdata.IsVerified;
      this.logService.log('ProductComponent', 'EditProduct()', 'prod detail-', this.productDetailsModel);
 
}
activeDefaultAddProductTab(){
  const element1 = document.getElementById('vert-tabs-stock-tab');
  const element2 = document.getElementById('vert-tabs-pricing-tab');
  const element3 = document.getElementById('vert-tabs-general-tab');
  const element4 = document.getElementById('vert-tabs-stock');
  const element5 = document.getElementById('vert-tabs-pricing');
  const element6 = document.getElementById('vert-tabs-general');
  element2.classList.remove('active');
  element3.classList.remove('active');
  element5.classList.remove('active');
  element6.classList.remove('active');
  element5.classList.remove('show');
  element6.classList.remove('show');

  if(element1.className != 'nav-link active'){
    element1.classList.add('active');
    element4.classList.add('active');
    element4.classList.add('show');
  }
   
  
  }
      onSelectProduct(data: ProductDetails) {
        this.IsNameInvalid = false;
        // this.form1.get('OtherManufactureName').markAsUntouched();
        this.form1.get('OtherManufactureName').reset();
        this.addType=AddProductType.ProductType;
        this.IsAddServices=false;
        this.activeDefaultAddProductTab();
        const proDetails = {...data};
        this.getManufactByInd(proDetails.IndustryType);
        this.EditProduct(data);
        this.logService.log('ProductComponent', 'onSelectProduct()', 'prod detail-', proDetails);
        this.closeSearchProData();
        this.updateProductModalBtn.nativeElement.click();
        this.hsnCodeDetail = null;
        this.IsProductUpdate = true;
        this.isProductEdit = true;
        this.selectedProductDetails = proDetails;
        this.selectedGSTTypeID = proDetails.GstTypeId;
        this.products = false;
        this.productCost = true;
        this.IsOpeningStockModal=false;
        this.productDetailsModel.IsInclusive = this.IsInclusive = (proDetails.IsInclusive)?proDetails.IsInclusive:false;
        this.enableDisableProductField();
        // this.form1.get('PurchaseCost').disable();
        // this.form1.get('BasicPrice').enable();
        // this.form1.get('SellPrice').disable();
        // this.form1.get('SellBasePrice').enable();
        this.prodCost = new ProductCost();
        this.orgprodCost = new OrgProductCost();
        this.productProfitLossDetails = new ProductProfitLossDetails();
        this.dataserve.dataserve = proDetails.ProductId;
        this.prodCost.HSNCode = proDetails.HSNCode || null;
        this.IsHsnCodeExist = (proDetails.HSNCode) ? true: false;
        // this.prodCost.Id = proDetails.ProdCostId;
        // this.orgprodCost.Id = proDetails.OrgCostId;
        this.prodCost.MRP = proDetails.MRP;
        this.prodCost.CGSTPercentage = proDetails.CGSTPercentage;
        this.prodCost.SGSTPercentage = proDetails.SGSTPercentage;
        this.prodCost.IGSTPercentage = proDetails.IGSTPercentage;
        this.prodCost.GSTPercentage = proDetails.GSTPercentage;
        this.prodCost.NonGst_Tax = proDetails.NonGst_Tax;
        this.prodCost.Cess = proDetails.Cess;
        this.prodCost.ActualBasePrice =proDetails.BasePrice;
        this.prodCost.GstTypeId = proDetails.GstTypeId;
        this.inclusiveType = 2;
        switch(proDetails.GstTypeId){
          case TaxTypes.NillRated:{
            this.prodCost.NonGst_Tax = 0;
            this.form1.get('GstRate').disable();
            break;
          }
          case  TaxTypes.Exempted :{
            this.prodCost.NonGst_Tax = 0;
            this.form1.get('GstRate').disable();
    
            break;
          }
          case  TaxTypes.ZeroRated:{
         
            this.prodCost.NonGst_Tax = 0;
            this.form1.get('GstRate').disable();
    

            break;
          }
          case TaxTypes.NonGST:{
            this.prodCost.CGSTPercentage = 0;
            this.prodCost.SGSTPercentage = 0;
            this.prodCost.IGSTPercentage = 0;
            this.prodCost.GSTPercentage = 0;
            this.form1.get('NonGst_Tax').setValidators(Validators.min(0));
           // this.form2.get('NonGst_Tax').setValidators(Validators.required);
           // this.form2.get('NonGst_Tax').setAsyncValidators(this.Formvalidate.PositiveNumericValidation());
            this.form1.get('NonGst_Tax').updateValueAndValidity();
            break;
          }
          case TaxTypes.ReverseCharge:{
            this.prodCost.ActualBasePrice =proDetails.PurchaseCost;
            break;
          }
          default:{
            this.form1.get('GstRate').enable();
           break;
          }
        }

    //    const totalTax = this.prodCost.GSTPercentage +this.prodCost.Cess + this.prodCost.NonGst_Tax;
        this.prodCost.BasicPrice = proDetails.BasePrice || 0;
      //  this.prodCost.BasicPrice = FunctionUtils.roundDecimal(this.prodCost.BasicPrice, 2)
        
        this.prodCost.PurchaseCost = proDetails.PurchaseCost || 0;
        this.prodCost.SellPrice = proDetails.SellPrice || 0;
        this.batchProductDetails.oldSalePrice = this.prodCost.SellPrice;
        this.calculateSellPrice(true);
        this.prodCost.GstTypeId = proDetails.GstTypeId || 6;
        this.prodCost.Maximumsellingprice = proDetails.Maximumsellingprice;
        this.orgprodCost.Minimumsellingprice = proDetails.Minimumsellingprice;
        this.orgprodCost.MinimumProfitlossPercentage = proDetails.MinimumProfitlossPercentage=20;
        this.productProfitLossDetails.MaxAmount = this.productProfitLossDetails.MinAmount = (proDetails.PurchaseCost * proDetails.MinimumProfitlossPercentage) / 100;
        this.productProfitLossDetails.MaxAmount = this.productProfitLossDetails.MinAmount = FunctionUtils.roundDecimal(this.productProfitLossDetails.MaxAmount, 2)
        this.prodCost.Discount = proDetails.Discount;
        this.prodCost.CountryId = 101;
        this.prodCost.isbargening = (proDetails.Isbargening) ? 1 : 0;
        this.isbargening = !!proDetails.Isbargening;
        this.PLRadioBtnValue = (this.isbargening) ? 2 : 0;
        this.handleGstType();
        const SaleAndTaxDetails = this.functionUtil.calculateSalePrice(this.prodCost.BasicPrice, proDetails.CGSTPercentage, proDetails.SGSTPercentage, proDetails.IGSTPercentage, proDetails.GSTPercentage,proDetails.Cess,proDetails.NonGst_Tax,this.productProfitLossDetails.MinAmount, proDetails.Discount,false,this.prodCost.GstTypeId);
        this.productProfitLossDetails.maxcgstAmount = this.productProfitLossDetails.mincgstAmount = SaleAndTaxDetails.cgstValue;
        this.productProfitLossDetails.maxigstAmount = this.productProfitLossDetails.minigstAmount = SaleAndTaxDetails.igstValue;
        this.productProfitLossDetails.maxsgstAmount = this.productProfitLossDetails.minsgstAmount = SaleAndTaxDetails.sgstValue;
        this.productProfitLossDetails.maxgstAmount = this.productProfitLossDetails.minsgstAmount = SaleAndTaxDetails.gstValue;
        this.productProfitLossDetails.maxCessAmount = this.productProfitLossDetails.minCessAmount = SaleAndTaxDetails.cessValue;
        this.productProfitLossDetails.maxNonGstTaxAmount = this.productProfitLossDetails.minNonGstTaxAmount = SaleAndTaxDetails.nonGstTaxAmount;
        const radioBtnId = this.selectPLRadioButton();
        this.inclusiveType = (proDetails.IsInclusive)? InclusiveType.Inclusive: InclusiveType.Exclusive;

        if (this.plContents != null) {
            this.plContents.nativeElement.childNodes.forEach(value => {
                (radioBtnId === value.id) ?  this.changeClass(value):  value.classList.add('none');
            });

        }
    }
    onAddStock(data:ProductDetails){
      this.logService.log('ProductComponent', 'onAddStock()', 'prod detail-', data);
      this.IsOpeningStockModal=true;
      this.products = false;
      this.productCost= false;
      this.openingStockModel=new OpeningStock;
      const prodDetails = {...data};
      this.openingStockModel.ProductID=prodDetails.ProductId;
      this.IsProductUpdate=true;
      this.updateProductModalBtn.nativeElement.click();
    }
  
    onSubmitServiceDetails() {
      this.logService.log('AddServicesComponent', 'onSubmitReturnPolicy()', 'model data-', this.model);
      this.isLoading = true;
      this.allService.addServices(this.model).subscribe(
          data => {
              this.logService.log('AddServicesComponent', 'onSubmitReturnPolicy()', 'onSuccess body-', data);
              this.alertUtility.successAlert(Key_Name.SUBMIT);
              this.model.IsNewData = true;
              this.model.Id = data;
              const service = {...this.model};
                this.updateServiceDetails.emit(service);
                this.closeProductModal();
              this.isLoading = false;
              return true;
          },
          error => {
              this.logService.error('AddServicesComponent', 'onSubmitReturnPolicy()', error);
              // this.IsOrgDetailsUpdate = false;
              if ((error.status) || error.status === 0) this.alertUtility.errorAlert(error.status );
              this.isLoading = false;
              return throwError(error)
          })
  }
      validatePurchaseCost(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              if (control.value === '') {
                resolve(null);
              } else if (!((FunctionUtils.number_test(control.value)) > 0)) {
                resolve({ invalidPositiveNumeric: true });
              } else if ((this.prodCost.MRP == null) || (this.prodCost.MRP < +control.value)) {
                resolve({ invalidPurchaseCost: true });
              } else {
                resolve(null);
              }
            });
          return reqProm;
        }
      }
      validateSellPrice(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              if (control.value === '') {
                resolve(null);
              } else if (!((FunctionUtils.number_test(control.value)) > 0)) {
                resolve({ invalidPositiveNumeric: true });
           //   } else if ( (+control.value > this.prodCost.MRP) || (this.prodCost.PurchaseCost > +control.value)) {
           //     resolve({ invalidSellPrice: true });
              } else {
                resolve(null);
              }
            });
          return reqProm;
        }
      }

      validateMinSellPrice(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              if (control.value === '') {
                resolve(null);
              } else if (!((FunctionUtils.number_test(control.value)) > 0)) {
                resolve({ invalidPositiveNumeric: true });
              } else if ((this.prodCost.SellPrice == null) || (this.prodCost.PurchaseCost == null) || (this.prodCost.MRP < +control.value)) {
                resolve({ invalidMinSellPrice: true });
              } else {
                resolve(null);
              }
            });
          return reqProm;
        }
      }
      validateMaxSellPrice(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              if (control.value === '') {
                resolve(null);
              } else if (!((FunctionUtils.number_test(control.value)) > 0)) {
                resolve({ invalidPositiveNumeric: true });
              } else if ((this.prodCost.SellPrice == null) || (this.prodCost.SellPrice < +control.value)) {
                resolve({ invalidMaxSellPrice: true });
              } else if ((this.orgprodCost.Minimumsellingprice == null) || (this.orgprodCost.Minimumsellingprice > +control.value) || (this.prodCost.MRP < +control.value)) {
                resolve({ MaxSellLessthanMinSell: true });
              }

              else {
                resolve(null);
              }
            });
          return reqProm;
        }
      }

      onChangeProductCode() {
        if (this.prodDetails.length && this.productDetailsModel.ProductCode && this.productDetailsModel.ProductCode != this.oldProductCode) {
          let productCode = this.productDetailsModel.ProductCode
          let productName = this.productDetailsModel.Name

          productName = this.functionUtil.splitString(productName).searchText;
          productCode = this.functionUtil.splitString(productCode).searchText;
          this.productDetailsModel.ProductCode = productCode;


          const existProductIndex = this.prodDetails.findIndex(item => {
            let existProductCode = item.ProductCode;
            let existProductName = item.Name;
        
            if (!StringUtility.isEmpty(existProductCode) && !StringUtility.isEmpty(existProductName)) {
                existProductCode = existProductCode.toUpperCase().trim();
                existProductName = existProductName.toUpperCase().trim();
                productName = productName.toUpperCase().trim();
                productCode = productCode.toUpperCase().trim();
                return (existProductCode === productCode && existProductName === productName);
            } else {
                return false;
            }

          });
          if (existProductIndex >= 0) {
            this.isProductExist = true
          } else {
            this.isProductExist = false;
          }
        }else{
          this.isProductExist = false
        }
      }
      calculateSellPrice(IsInclusive:boolean){
        let totalTax = 0;
        if (this.prodCost.GstTypeId !== TaxTypes.NonGST)
          totalTax = this.prodCost.GSTPercentage + this.prodCost.Cess;
        else
          totalTax = this.prodCost.NonGst_Tax + this.prodCost.Cess;
        if (IsInclusive) {
          this.prodCost.SellPrice = FunctionUtils.roundDecimal(this.prodCost.SellPrice, 2);
          if (this.prodCost.GstTypeId === TaxTypes.ReverseCharge)
            this.prodCost.SellBasePrice = this.prodCost.SellPrice
          else
            this.prodCost.SellBasePrice = (this.prodCost.SellPrice * 100) / (100 + totalTax);
          this.prodCost.SellBasePrice = FunctionUtils.roundDecimal(this.prodCost.SellBasePrice, 2);
  
        } else {
          this.prodCost.SellBasePrice = FunctionUtils.roundDecimal(this.prodCost.SellBasePrice, 2);
          if (this.prodCost.GstTypeId === TaxTypes.ReverseCharge)
            this.prodCost.SellPrice = this.prodCost.SellBasePrice;
          else
            this.prodCost.SellPrice = this.prodCost.SellBasePrice + ((this.prodCost.SellBasePrice * totalTax) / 100);
          this.prodCost.SellPrice = FunctionUtils.roundDecimal(this.prodCost.SellPrice, 2);
        }
        this.batchProductDetails.GstTypeId = this.prodCost.GstTypeId;
        this.batchProductDetails.GSTPercentage = this.prodCost.GSTPercentage;
        this.batchProductDetails.NonGst_Tax = this.prodCost.NonGst_Tax;

      }
  onChangeSellingPrice(event:any) {

  const price = +event.currentTarget.value;
    if (price > 0) {
     this.calculateSellPrice(this.IsInclusive);
      this.prodCost.Maximumsellingprice = this.orgprodCost.Minimumsellingprice = this.prodCost.SellPrice;
    }

    //  this.prodCost.SellPrice=this.prodCost.SellPrice||0;
    //  if ((this.prodCost.SellPrice) || (this.prodCost.SellPrice > this.prodCost.MRP) || (this.prodCost.PurchaseCost > this.prodCost.SellPrice) ) {
    //   this.IsFocusPLInput = true;
    //  alert(Messsage.Sell_Price_Lessthan_Purchase_Msg);
    //  }else
    //  this.IsFocusPLInput = false;
  }

      handleTax() {
        if (this.prodCost.CGSTPercentage || this.prodCost.SGSTPercentage) {
          this.prodCost.IGSTPercentage = 0;
          this.form1.get('CGSTPercentage').enable();
          this.form1.get('SGSTPercentage').enable();
          this.form1.get('IGSTPercentage').disable();
        } else if (this.prodCost.IGSTPercentage) {
          this.prodCost.CGSTPercentage = 0;
          this.prodCost.SGSTPercentage = 0;
          this.form1.get('CGSTPercentage').disable();
          this.form1.get('IGSTPercentage').enable();
          this.form1.get('SGSTPercentage').disable();
        } else {
          this.form1.get('CGSTPercentage').enable();
          this.form1.get('IGSTPercentage').enable();
          this.form1.get('SGSTPercentage').enable();
        }
      }

      onChangeTax() {
        this.handleTax();
        this.prodCost.NonGst_Tax = 0;
        this.calculatePurchaseCostByGstTypeId();
      }


      onChangeMinSellPrice() {
        if ((this.prodCost.SellPrice < this.orgprodCost.Minimumsellingprice)) {
          this.orgprodCost.Minimumsellingprice = 0;
        }
      }
      onChangeIsBarganing(event: any) {
        const value = event.currentTarget.checked;
        if (value) {
          this.prodCost.isbargening = 1;
          this.PLRadioBtnValue = 2;
        }
        else {
          this.prodCost.isbargening = 0;
          this.PLRadioBtnValue = 0;
          this.orgprodCost.Minimumsellingprice = this.prodCost.SellPrice;
          this.prodCost.Maximumsellingprice = this.prodCost.SellPrice;
        }
        this.onChangeRadioBtn();
      }
      onChangeIsPackaged(event) {
        const value = event.currentTarget.checked;
        this.productDetailsModel.IsPackaged = (value) ? 1 : 0;
      }
      onChangeIsBatchwiseProduct(event) {
        const value = event.currentTarget.checked;
        this.productDetailsModel.IsBatchwiseProduct = (value) ? true : false;
      }
      onChangeIsInclusive(event) { 
        this.IsInclusive= (this.inclusiveType === InclusiveType.Inclusive)?true:false;
        // const cheked = event.currentTarget.value === 'on';
        this.productDetailsModel.IsInclusive = this.IsInclusive;
        // this.IsInclusive = cheked;
        // if (cheked) {
        //   this.form2.get('PurchaseCost').enable();
        //   this.form2.get('BasicPrice').disable();
        //   this.form2.get('SellPrice').enable();
        //   this.form2.get('SellBasePrice').disable();
        // } else {
        //   this.form2.get('BasicPrice').enable();
        //   this.form2.get('PurchaseCost').disable();
        //   this.form2.get('SellBasePrice').enable();
        //   this.form2.get('SellPrice').disable();
        // }
       
      }
      onchangeGstRate(){
        if(this.addType === AddProductType.ProductType){
        this.prodCost.NonGst_Tax = 0;
        const cgstPer = this.prodCost.GSTPercentage/2;
        this.prodCost.CGSTPercentage = this.prodCost.SGSTPercentage = FunctionUtils.roundDecimal(cgstPer,2);
        this.prodCost.IGSTPercentage = this.prodCost.GSTPercentage;
        this.calculatePurchaseCostByGstTypeId();
        }else{
          const cgstPer = this.model.GSTPercentage/2;
          this.model.CGSTPercentage = this.model.SGSTPercentage = FunctionUtils.roundDecimal(cgstPer,2);
          this.model.IGSTPercentage = this.model.GSTPercentage;
        }
      }


      selectPLRadioButton() {
        let id: string = '';
        switch (this.PLRadioBtnValue) {
          case 0: {
            id = 'plInAmount'
            break;
          }
          case 1: {
            id = 'plInPercentage';
            break;
          }
          case 2: {
            id = 'plInBtnAmount';
            break;
          }
          case 3: {
            id = 'plInBtnPercentage';
            break;
          }

          default: {
            id = '';
            break;
          }
        }
        return id;
      }

      changeClass(value) {
        value.classList.add('showDiv');
        value.classList.remove('none');
      }
      setDefaultProfitLossValue(id: string) {
        this.productProfitLossDetails = new ProductProfitLossDetails();
        this.prodCost = new ProductCost();
        this.orgprodCost = new OrgProductCost();

      }

      onChangeRadioBtn() {
        /*
        if (this.productProfitLossDetails.MinAmount || this.productProfitLossDetails.MaxAmount || this.productProfitLossDetails.MinPercentage || this.productProfitLossDetails.MaxPercentage) {
          alert(Messsage.Reset_Alert_Msg);
        }
        */
        this.productProfitLossDetails.MinAmount = 0;
        this.productProfitLossDetails.MaxAmount = 0;
        this.productProfitLossDetails.MinPercentage = 0;
        this.productProfitLossDetails.MaxPercentage = 0;
        this.IsFocusMaxValue = false;
        this.IsFocusMinValue = false;
        this.logService.log('AddProductComponent', 'onSelectProfitLoss', 'event details on select profit Loss checkbox-', event)

        //  const radioBtnId = event.target.id;
        const radioBtnId = this.selectPLRadioButton();
        if (this.plContents != null) {
          this.plContents.nativeElement.childNodes.forEach(value => {

            this.logService.log('AddProductComponent', 'onSelectProfitLoss', 'value of selected child node of prifit loss content', typeof value)
            if (radioBtnId === value.id) {
              this.changeClass(value);
            } else {
              value.classList.add('none');
            }
          });

        }
        this.calculatePurchaseCostByGstTypeId()
      }

      calculatePercentAmount(value: number) {
        let perValue = (((this.prodCost.PurchaseCost) * value) / 100);
        perValue = FunctionUtils.roundDecimal(perValue, 2);
        return perValue;
      }
      setElementValue(value: number, element: ElementRef) {
        const perValue = this.calculatePercentAmount(value)
        //  element.nativeElement.innerHTML = perValue;
        return perValue;
      }
      calculateAmountPercent(value: number) {
        const purchaseCost = this.prodCost.PurchaseCost;
        let per = ((100 * value) / purchaseCost);
        per = FunctionUtils.roundDecimal(per, 2)
        return per;

      }
      setDefaultInputValue(element: ElementRef, value?: number) {
        let data = value;
        if (value == null) {
          data = value || 1;
        }
        element.nativeElement.value = data;
      }

      onChangePurchaseCost() {
      //  this.prodCost.BasicPrice=+this.prodCost.BasicPrice;
      //  this.prodCost.PurchaseCost=+this.prodCost.PurchaseCost;
        this.calculatePurchaseCostByGstTypeId();
      }
  updateProfitLossAmount() {
    let totalTax=0;
    if(this.prodCost.GstTypeId !== TaxTypes.NonGST)
      totalTax= this.prodCost.GSTPercentage  + this.prodCost.Cess;
    else  
    totalTax= this.prodCost.NonGst_Tax + this.prodCost.Cess;
    if (this.IsInclusive) {
      this.prodCost.BasicPrice = (this.prodCost.PurchaseCost * 100) / (100 + totalTax);
      this.prodCost.BasicPrice = FunctionUtils.roundDecimal(this.prodCost.BasicPrice, 2);
      if(this.prodCost.GstTypeId === TaxTypes.ReverseCharge)
      this.prodCost.ActualBasePrice = this.prodCost.PurchaseCost
      else
      this.prodCost.ActualBasePrice = this.prodCost.BasicPrice
    } else {
      if(this.prodCost.GstTypeId === TaxTypes.ReverseCharge)
      this.prodCost.PurchaseCost = this.prodCost.ActualBasePrice
      else
      this.prodCost.PurchaseCost = this.prodCost.ActualBasePrice + ((this.prodCost.ActualBasePrice * totalTax) / 100);
      this.prodCost.PurchaseCost = FunctionUtils.roundDecimal(this.prodCost.PurchaseCost, 2);
    }
    const minPLPer = 20;
    const maxPLPer = 20;//this.productProfitLossDetails.MaxPercentage
    this.productProfitLossDetails.MinAmount = this.productProfitLossDetails.MaxAmount = this.calculatePercentAmount(maxPLPer);
    /*
    switch (this.PLRadioBtnValue) {
      case 0: {

        break;
      }
      case 1: {
        //       const maxPLAmount = this.calculatePercentAmount(maxPLPer);
        this.productProfitLossDetails.MinAmount = this.productProfitLossDetails.MaxAmount = this.calculatePercentAmount(maxPLPer);
        break;
      }
      case 2: {
        break;
      }
      case 3: {
        //    const minPLAmount = this.calculatePercentAmount(minPLPer);
        //   const maxPLAmount = this.calculatePercentAmount(maxPLPer);
        this.productProfitLossDetails.MaxAmount = this.calculatePercentAmount(maxPLPer);
        this.productProfitLossDetails.MinAmount = this.calculatePercentAmount(minPLPer);
        break;
      }

      default: {

        break;
      }
    }
    */
  }
  handleGstType(){
    switch(this.prodCost.GstTypeId){
      case 1: {

        this.prodCost.GSTPercentage = 0;
        this.prodCost.NonGst_Tax = 0;


        break;
      }
      case 2: {

        this.prodCost.NonGst_Tax = 0;
       this.prodCost.GSTPercentage = 0;
        break;
      }
      case 3: {

      this.prodCost.GSTPercentage = 0;
      this.prodCost.NonGst_Tax = 0;

        break;
      }
      case 4: {
        this.prodCost.GSTPercentage = 0;
        break;
      }
      case 5: {
        this.prodCost.NonGst_Tax = 0;
        break;
      }
      case 6: {
        this.prodCost.NonGst_Tax = 0;
         break;
      }
    }
  }
  onChangeGstType(){
    // if(this.IsProductUpdate){
    //   alert(Messsage.GstTypeErrorMsg); 
    //  // this.prodCost.GstTypeId=this.selectedGSTTypeID;
    //   setTimeout(()=>{
    //     this.prodCost.GstTypeId=this.selectedGSTTypeID;
    //   },0);
    //   return false;
    //   }
    this.handleGstType();
    this.form1.get('NonGst_Tax').clearValidators();
    this.form1.get('NonGst_Tax').clearAsyncValidators();
    this.form1.get('NonGst_Tax').updateValueAndValidity();
    this.IsInclusive = false;
    // this.form2.get('PurchaseCost').disable();
    // this.form2.get('BasicPrice').enable();
    // this.form2.get('SellPrice').disable();
    // this.form2.get('SellBasePrice').enable();
    if(this.form1.get('GstRate'))
    this.form1.get('GstRate').enable();

    switch(this.prodCost.GstTypeId){
      case 1:{

        this.form1.get('GstRate').disable();

        this.onchangeGstRate();
        break;
      }
      case  2 :{

        this.form1.get('GstRate').disable();

        this.onchangeGstRate();
        break;
      }
      case  3:{
        this.form1.get('GstRate').disable();

        this.onchangeGstRate();
        break;
      }
      case 4:{
        this.form1.get('NonGst_Tax').setValidators(Validators.min(0));
      //  this.form2.get('NonGst_Tax').setValidators(Validators.required);
     //   this.form2.get('NonGst_Tax').setAsyncValidators(this.Formvalidate.PositiveNumericWithZeroValidation());
        this.form1.get('NonGst_Tax').updateValueAndValidity();
        break;
      }
      default:{
       break;
      }
    }



    this.calculatePurchaseCostByGstTypeId();
  }

  calculatePurchaseCostByGstTypeId(){
    this.handleGstType();
    this.calculateSellPrice(this.IsInclusive);
    this.calculateMinMaxSalePrice();
  }


      calculateMinMaxSalePrice() {
        const mrp = this.prodCost.MRP;
        const cgstPer = this.prodCost.CGSTPercentage;
        const igstPer = this.prodCost.IGSTPercentage;
        const sgstPer = this.prodCost.SGSTPercentage;
        const gstPer = this.prodCost.GSTPercentage;
        const cessPercentage =  this.prodCost.Cess;
        const nonGstTax = this.prodCost.NonGst_Tax;
        this.updateProfitLossAmount();
        const minPLPer =20 ; //TODO: this.productProfitLossDetails.MinPercentage it should be remove from product cost
        const maxPLPer = 20; //TODO:  this.productProfitLossDetails.MaxPercentage
        const minPLAmount = this.productProfitLossDetails.MinAmount;
        const maxPLAmount = this.productProfitLossDetails.MaxAmount;
        const discount = this.prodCost.Discount;
        let minSaleAndTaxDetails;
        let maxSaleAndTaxDetails;
        if (this.IsInclusive) {
          const purchaseCost = this.prodCost.PurchaseCost;
          minSaleAndTaxDetails = this.functionUtil.calculateSalePrice(purchaseCost, cgstPer, sgstPer, igstPer,gstPer,cessPercentage,nonGstTax, minPLAmount, discount, true,this.prodCost.GstTypeId);
          maxSaleAndTaxDetails = this.functionUtil.calculateSalePrice(purchaseCost, cgstPer, sgstPer, igstPer,gstPer,cessPercentage,nonGstTax, maxPLAmount, discount, true,this.prodCost.GstTypeId);
          //    this.prodCost.BasicPrice = minSaleAndTaxDetails.basicPrice;

        } else {
          const basicPrice = this.prodCost.ActualBasePrice;
          minSaleAndTaxDetails = this.functionUtil.calculateSalePrice(basicPrice, cgstPer, sgstPer, igstPer,gstPer,cessPercentage,nonGstTax, minPLAmount, discount, false,this.prodCost.GstTypeId);
          maxSaleAndTaxDetails = this.functionUtil.calculateSalePrice(basicPrice, cgstPer, sgstPer, igstPer,gstPer,cessPercentage,nonGstTax, maxPLAmount, discount, false,this.prodCost.GstTypeId)
          // this.prodCost.PurchaseCost = this.functionUtil.calculatePurchaseCost(basicPrice, cgstPer, sgstPer, igstPer)

        }
        this.productProfitLossDetails.subtotal = maxSaleAndTaxDetails.subTotal;
        this.productProfitLossDetails.maxcgstAmount = maxSaleAndTaxDetails.cgstValue;
        this.productProfitLossDetails.maxsgstAmount = maxSaleAndTaxDetails.sgstValue;
        this.productProfitLossDetails.maxigstAmount = maxSaleAndTaxDetails.igstValue;
        this.productProfitLossDetails.maxCessAmount = maxSaleAndTaxDetails.cessValue;
        this.productProfitLossDetails.maxNonGstTaxAmount = maxSaleAndTaxDetails.nonGstTaxAmount;
        this.productProfitLossDetails.mincgstAmount = minSaleAndTaxDetails.cgstValue;
        this.productProfitLossDetails.minsgstAmount = minSaleAndTaxDetails.sgstValue;
        this.productProfitLossDetails.minigstAmount = minSaleAndTaxDetails.igstValue;
        this.productProfitLossDetails.minCessAmount = minSaleAndTaxDetails.cessValue;
        this.productProfitLossDetails.minNonGstTaxAmount = maxSaleAndTaxDetails.nonGstTaxAmount;
        this.productProfitLossDetails.mingstAmount = minSaleAndTaxDetails.gstValue;
        this.productProfitLossDetails.maxgstAmount = maxSaleAndTaxDetails.gstValue;
        this.prodCost.Maximumsellingprice = this.prodCost.SellPrice
        this.orgprodCost.Minimumsellingprice = this.prodCost.SellPrice;
     //   this.prodCost.SellPrice = maxSaleAndTaxDetails.SalePrice;
        //this.orgprodCost.MinimumProfitlossPercentage = minPLPer;
  //      if (mrp < this.prodCost.PurchaseCost) {
          //   alert('Basic Price and Purchase cost should be less than MRP');
   //       this.IsFocusBasicPrice = true;
    //    } else {
    //      this.IsFocusBasicPrice = false;
   //     }
        
       
        

      }

      onChangeInputValue(value: any, inputId: string) {
        this.IsFocusMaxValue = false;
        this.IsFocusMinValue = false;
        this.logService.log('AddProductComponent', 'onChangeInputValue', 'value-', value)
        this.logService.log('AddProductComponent', 'onChangeInputValue', 'inputId-', inputId)
        const mrp = FunctionUtils.roundDecimal(this.prodCost.MRP, 2);
        const purchaseCost = this.prodCost.PurchaseCost;
        const maxPlAmount = mrp - purchaseCost;
        const maxPlPercentage = this.calculateAmountPercent(maxPlAmount)

        let inputValue: number;
        switch (inputId) {

          case 'plPer': {
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'this.plPer', this.plPer);
            if (!FunctionUtils.IsInteger(value)) {
              alert(Messsage.Invalid_Numeric_Msg);

              inputValue = 1;
              this.setDefaultInputValue(this.plPer);
            } else {

              inputValue = +value;
              inputValue = FunctionUtils.roundDecimal(inputValue, 2);

            }
            this.productProfitLossDetails.MinPercentage = this.productProfitLossDetails.MaxPercentage = inputValue;
            this.productProfitLossDetails.MinAmount = this.productProfitLossDetails.MaxAmount = this.calculatePercentAmount(inputValue);

            break;

          }
          case 'plAmount': {
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'this.plAmount', this.plAmount);
            if (!FunctionUtils.IsInteger(value)) {
              alert(Messsage.Invalid_Numeric_Msg);

              inputValue = 1;
              this.setDefaultInputValue(this.plAmount);
            } else {
              inputValue = +value;
              inputValue = FunctionUtils.roundDecimal(inputValue, 2);

            }
            this.productProfitLossDetails.MinAmount = this.productProfitLossDetails.MaxAmount = inputValue;
            this.productProfitLossDetails.MinPercentage = this.productProfitLossDetails.MaxPercentage = this.calculateAmountPercent(inputValue);
            break;

          }
          case 'plMinPer': {
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'this.plMinPer', this.plMinPer);
            if (!FunctionUtils.IsInteger(value)) {
              alert(Messsage.Invalid_Numeric_Msg);
              inputValue = this.productProfitLossDetails.MaxPercentage - 1;
              this.setDefaultInputValue(this.plMinPer, inputValue);
            } else {
              inputValue = +value;
              inputValue = FunctionUtils.roundDecimal(inputValue, 2);
              if ((this.productProfitLossDetails.MaxPercentage !== 0) && (inputValue > this.productProfitLossDetails.MaxPercentage)) {
                inputValue = this.productProfitLossDetails.MaxPercentage - 1;
                this.setDefaultInputValue(this.plMinPer, inputValue);
                alert(Messsage.Invalid_Profit_Loss_Value_Msg)
              } else if (inputValue > this.productProfitLossDetails.MaxPercentage) {
                this.IsFocusMaxValue = true;
              }
            }
            this.productProfitLossDetails.MinPercentage = inputValue;
            this.productProfitLossDetails.MinAmount = this.calculatePercentAmount(inputValue);
            break;
          }
          case 'plMaxPer': {
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'this.plMaxPer', this.plMaxPer);
            if (!FunctionUtils.IsInteger(value)) {
              alert(Messsage.Invalid_Numeric_Msg);

              inputValue = this.productProfitLossDetails.MinPercentage + 1;
              this.setDefaultInputValue(this.plMaxPer, inputValue);
            } else {
              inputValue = +value;
              inputValue = FunctionUtils.roundDecimal(inputValue, 2);
              if ((this.productProfitLossDetails.MinPercentage !== 0) && (inputValue < this.productProfitLossDetails.MinPercentage)) {
                inputValue = this.productProfitLossDetails.MinPercentage + 1;
                this.setDefaultInputValue(this.plMaxPer, inputValue);
                alert(Messsage.Invalid_Profit_Loss_Value_Msg)
              } else if (inputValue < this.productProfitLossDetails.MinPercentage) {
                this.IsFocusMinValue = true;
              }

            }
            this.productProfitLossDetails.MaxPercentage = inputValue;
            this.productProfitLossDetails.MaxAmount = this.calculatePercentAmount(inputValue);


            break;
          }
          case 'plMinAmount': {
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'this.plMinAmount', this.plMinAmount);
            if (!FunctionUtils.IsInteger(value)) {
              alert(Messsage.Invalid_Numeric_Msg);

              inputValue = this.productProfitLossDetails.MaxAmount - 1;
              this.setDefaultInputValue(this.plMinAmount, inputValue);
            } else {
              inputValue = +value;
              inputValue = FunctionUtils.roundDecimal(inputValue, 2);
              if ((this.productProfitLossDetails.MaxAmount !== 0) && (inputValue > this.productProfitLossDetails.MaxAmount)) {
                inputValue = this.productProfitLossDetails.MaxAmount - 1;
                this.setDefaultInputValue(this.plMinAmount, inputValue);
                alert(Messsage.Invalid_Profit_Loss_Value_Msg)
              } else if (inputValue > this.productProfitLossDetails.MaxAmount) {
                this.IsFocusMaxValue = true;
              }

            }
            this.productProfitLossDetails.MinAmount = inputValue;
            this.productProfitLossDetails.MinPercentage = this.calculateAmountPercent(inputValue);
            break;
          }
          case 'plMaxAmount': {
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'this.plMaxAmount', this.plMaxAmount);
            if (!FunctionUtils.IsInteger(value)) {
              alert(Messsage.Invalid_Numeric_Msg);

              inputValue = this.productProfitLossDetails.MinAmount + 1;
              this.setDefaultInputValue(this.plMaxAmount, inputValue);
            } else {
              inputValue = +value;
              inputValue = FunctionUtils.roundDecimal(inputValue, 2);
              if ((this.productProfitLossDetails.MinAmount !== 0) && (inputValue < this.productProfitLossDetails.MinAmount)) {
                inputValue = this.productProfitLossDetails.MinAmount + 1;
                this.setDefaultInputValue(this.plMaxAmount, inputValue);
                alert(Messsage.Invalid_Profit_Loss_Value_Msg);
              } else if (inputValue < this.productProfitLossDetails.MinAmount) {
                this.IsFocusMinValue = true
              }

            }
            this.productProfitLossDetails.MaxAmount = inputValue;
            this.productProfitLossDetails.MaxPercentage = this.calculateAmountPercent(inputValue);
            break;
          }

          default:
            this.logService.log('AddProductComponent', 'onChangeInputValue', 'default case');
            break;

        }
        this.calculatePurchaseCostByGstTypeId()

      }

      getOrgProductDetailsById(ProductId: string) {
        this.allService.GetOrgProductById(ProductId).subscribe(
          data => {
            this.logService.log('AddProductComponent', 'getOrgProductDetailsById()', 'onSuccess', ' product data-', data);
            if (data.length) {
              const proarry: ProductDetails[] = [];
              map(data, (item, i) => {
                if (item) {
                  proarry.push(new ProductDetails(item));

                }
              });
              const newProductDetails = proarry[0];
              newProductDetails.IsNewProduct = true;
              this.logService.log('AddProductComponent', 'getOrgProductDetailsById()', 'onSuccess', ' proarry data-', proarry)
         if(this.prodDetails && this.prodDetails.length)
              this.prodDetails = this.prodDetails.filter(data => data.ProductId !== +ProductId)
              this.prodDetails = [newProductDetails, ...this.prodDetails];
              this.logService.log('AddProductComponent', 'getOrgProductDetailsById()', 'product data in local array-', this.prodDetails);
              this.updateProdctList.emit();

            } else {
              this.logService.log('AddProductComponent', 'getOrgProductDetailsById()', 'onSuccess', ' no product data found');
            }
            return true;

          },
          error => {
            this.logService.error('AddProductComponent', 'getOrgProductDetailsById()', 'onError()', 'error-', error)
            return throwError(error);
          });

      }

      GetproductbyOrgid(pageNumber = PageNo, rowCount = ROW_COUNT) {

        this.allService.GetproductbyOrgid(pageNumber, rowCount).subscribe(
          data => {
            if (data.length > 0) {
              this.logService.log('AddProductComponent', 'GetproductbyOrgid()', 'onSuccess', ' product data-', data)
              const proarry = [];
              this.prodDetails = (pageNumber === 1)?[]:this.prodDetails;
              map(data, (item, i) => {
                if (item) {
                  proarry.push(new ProductDetails(item));

                }
              });
              this.prodDetails = [...this.prodDetails, ...proarry];


              const totalRowCount = proarry[0].totalRowCount;
              let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
              if ((totalRowCount % ROW_COUNT) > 0) {
                ++totalPageCount;
              }
              if (++this.mPageNo <= totalPageCount) {
                this.GetproductbyOrgid(this.mPageNo, ROW_COUNT);
              } else {
                //Reset to 1 once fetched
                this.mPageNo = 1;
              }
              //  this.onChangeProductCode();

            } else {
              this.logService.warn('AddProductComponent', 'GetproductbyOrgid()', 'onSuccess product data is empty')

            }

            return true;
          },
          error => {
            this.logService.error('AddProductComponent', 'GetproductbyOrgid()', 'onError()', 'error-details-', error);
            return throwError(error);
          });
      }
      onChangeBatchwiseOpeningStock(data){
        const openingst = FunctionUtils.roundDecimal(data, 3);
        this.openingStockBatchModel.BatchwiseOpStQty = openingst;
      }
      onAddBatchIdst(){
        const batchID =this.BatchIdInput.nativeElement.value;
        const BatchIdMfgDate = this.mfgDate.nativeElement.value;
        const BatchIdExpDate = this.expDate.nativeElement.value;
        this.openingStockBatchModel.BatchnoLotNo = batchID;
        this.openingStockBatchModel.Show_Mfg_Date = BatchIdMfgDate;
        this.openingStockBatchModel.Mfg_Date = new Date(BatchIdMfgDate + "UTC");
        this.openingStockBatchModel.Show_Exp_Date = BatchIdExpDate;
        this.openingStockBatchModel.Exp_Date = new Date(BatchIdExpDate + "UTC");
        if(this.openingStockBatchModel.BatchwiseOpStQty){
          this.openingStockModel.batchLotNoProd.push(this.openingStockBatchModel);
          this.openingStockModel.OpeningSt = this.openingStockModel.OpeningSt || 0;
          this.openingStockModel.OpeningSt = this.openingStockModel.OpeningSt + this.openingStockBatchModel.BatchwiseOpStQty;
          this.stockmodelreset();
          this.openingStockBatchModel = new OpeningStBatchNumberDetails();

        }else{
          alert(Messsage.Empty_stockQty_Warn_Msg); 
        }   
      }
      removeBatchId(i){
        this.openingStockModel.OpeningSt = this.openingStockModel.OpeningSt -  this.openingStockModel.batchLotNoProd[i].BatchwiseOpStQty;
        this.openingStockModel.batchLotNoProd.splice(i, 1);
      }
      stockmodelreset(){
        this.BatchwiseOpeningStock.nativeElement.value = '';
        this.BatchIdInput.nativeElement.value = '';
        this.mfgDate.nativeElement.value = '';
        this.expDate.nativeElement.value = '';
      }

   ngOnDestroy(){
       this.functionUtil.closeModal(this.closeAddProductModalBtn);
       this.functionUtil.closeModal(this.searchProductCloseBtn);
   }

  }
