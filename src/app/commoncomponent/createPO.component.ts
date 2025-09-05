import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { throwError , Subscription} from 'rxjs';
import { FormBuilder, FormGroup, Validators, } from '@angular/forms';
import { AllService, PagerService, LogService, DataService } from '../_services/index';
import { Common, PurchaseOrder, PODetails, LoginData,  OrganisationDetails, SearchProductCostDetails, SuppliersDetails, Countries, States, Cities, Districts, Suppliers, Address, Product, ProductCost, OrgProductCost, Manufacturer, MetricsUnit, MetricsType, ProductType, ProductSubCategory, ProductCategory, ProductClass, ProductAttribute, ProductProfitLossDetails, HsnCode, HsnCodeDetails, ProductDetails } from '../_models/index';
import {  map } from 'underscore';
import { Router, ActivatedRoute } from '@angular/router';
import { Key_Name, Messsage, ROW_COUNT, PageNo, currency, InvoiceType } from 'app/constants/AllConstrants';
import { AlertUtility, FunctionUtils, StringUtility } from 'app/Utils';
import { DatePipe } from '@angular/common';
import { FormValidator } from 'app/validators/validators';
import { AddSupplierComponent } from './addSupplier.component';
import { AddProductComponent } from './addProduct.component';




@Component({
  moduleId: module.id,
  templateUrl: 'createPO.component.html',
  providers: [DatePipe]
})



export class createPOComponent implements OnInit {
  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  @ViewChild('supplierDetails', { static: true }) supplierDetail: ElementRef;
  @ViewChild('modelpurchase', { static: true }) modalPurchase: ElementRef;
  @ViewChildren('packedQty') packedQty: QueryList<ElementRef>;
  @ViewChildren('looseQty') looseQty: QueryList<ElementRef>;
  @ViewChild('addSupplierchildCom', { static: true }) addSupplierchildComRef: AddSupplierComponent;
  @ViewChild('addProductChildComRef', { static: true }) addProductChildComRef: AddProductComponent;
  @ViewChild('addShipAddBtn', { static: false }) addShipAddBtn: ElementRef;
  @ViewChild('closeShipAddBtn', { static: false }) closeShipAddBtn: ElementRef;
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
  supplier:SuppliersDetails;
  isSupplierAdded = false;
  today = new Date();
  dueDate = new Date();
  productData: any[];
  filterProductData: SearchProductCostDetails[] = [];
  productDataAdded: SearchProductCostDetails[] = [];
  isItemAdded = false;
  orgDetails:OrganisationDetails = null;
  totalTaxPrice: number = 0;
  subTotal: number = 0;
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
  IsGstType:number;
  InvoiceType:number;
  IsShipAdd:boolean;
  shipAddress = new Address();
  shipAddForm:FormGroup;
  country: Countries[];
  state: States[];
  city: Cities[];
  district: Districts[];
  IsInterState: boolean;
  IsInclusive=false;
  alertUtility = new AlertUtility();
  TotalWithoutRoundOff: number = 0;
  flagRoundOff: boolean = true;
  RoundOff: number = 0;
  isSupplierDataLoading: any;
  taxType: any;
  searchInventorySubscription:  Subscription;
 // addSupplierchildCom:any;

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
  ) {
  }
  get address() {
    return this.shipAddForm.controls.Address as FormGroup;
  }
  buildShipAddForm(){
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
    this.buildShipAddForm();
    this.getCountries();
    this.isLoading = false;
    this.isSupplierDataLoading=false;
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
  }

  updateSupplierList(list:SuppliersDetails){
    this.supplierDetails = [...this.supplierDetails,list];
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
          this.logService.log('createPOComponent', 'getSuppliers()', 'onSuccess ', 'data-', data);
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new SuppliersDetails(item));
            }
          });
          this.supplierDetails = [...this.supplierDetails, ...proarry];
          this.logService.log('createPOComponent', 'getSuppliers()', 'onSuccess ', 'supplier data in local array-', this.supplierDetails);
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
          this.logService.warn('createPOComponent', 'getSuppliers()', 'onSuccess ', 'data is empty, data-', data);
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

        this.logService.error('createPOComponent', 'getSuppliers()', 'getError()', 'onSuccess ', 'error details-', error);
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
          this.logService.log('createPOComponent', 'getOrgDetails()', 'onScuccess-', 'org details-', this.orgDetails)

        } else {
          this.logService.warn('createPOComponent', 'getOrgDetails()', 'onScuccess-', 'org details is null-', this.orgDetails)
        }
        return true;
      },
      error => {
        return throwError(error);
      });
  }

  onAddProduct(){
    this.addProductChildComRef.productTerm=this.productTerm;
    this.addProductChildComRef.SetupSearchProductModel();
  }
  onChangeIsGstType(event){
    const id= event.currentTarget.id;
    switch (id) {
      case Key_Name.GST: {
        this.IsGstType = InvoiceType.GST;
        break;
      }
      case Key_Name.NON_GST: {
        this.IsGstType = InvoiceType.NON_GST;
        break;
      }

      default: {
        this.IsGstType = InvoiceType.GST;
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
    this.calculateTotalTaxAndPrice();

  }
  searchProdct(term=null) {
  //  if (!this.productTerm) {
  //    this.isprodcutSearch = false;
  //    return null;
  //  }
   // if (this.productTerm.length > 2) {
      if(term)
      this.productTerm = term;
      this.productTerm = this.functionUtil.splitString(this.productTerm).searchText
      this.filterProductData = [];
      this.isprodcutSearch = true;
      this.serachProductMsg = this.stringUtility.loadingMessage;
      if(this.searchInventorySubscription)
        this.searchInventorySubscription.unsubscribe();
      this.searchInventorySubscription = this.allService.SearchproductByNameAndCode(this.productTerm,this.IsGstType).subscribe(
        data => {
          this.logService.log('createPOComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'onScuccess-', 'product details-', data)
          if (data.length > 0) {
            const proarry = [];
            map(data, function (item, i) {
              if (item) {
                proarry.push(new SearchProductCostDetails(item));

              }
            });
            this.serachProductMsg = '';
            this.filterProductData = proarry;
          } else {
            this.serachProductMsg = this.stringUtility.unAvailableMessage;
          }
          return true;
        },
        error => {
          this.serachProductMsg = this.stringUtility.errorMessage;
          this.logService.log('createPOComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'onError-', 'error details-', error)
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
      this.logService.log('createPOComponent', 'filterSupplierData()', 'after filter', 'data-', this.filterData);
    } else
      this.filterData = [];


  }
  searchSupplier() {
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
  onClickShipAddress(){
    if(this.IsShipAdd){
      this.addShipAddBtn.nativeElement.click();
    }else{
      this.model.ShipToPoAddress = null;
   //   if( this.supplier)
  //    this.IsInterState = (this.orgDetails.Address.StateId != this.supplier.Address.StateId) ;


    }
  }
  openShipAddModel(){
    this.shipAddress = new Address();
  }
  onCancelShipAdd(){
    this.IsShipAdd = false;
    this.shipAddress = new Address();
    //if( this.supplier)
// this.IsInterState = (this.orgDetails.Address.StateId != this.supplier.Address.StateId) ;
  }
  closeShipAddModal(){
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

  onSubmitShipAdd(){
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

    this.IsInterState = (this.orgDetails.Address.StateId != this.supplier.Address.StateId) ;
    // this.closeSupplier();
    // this.openModal();
  }
  IsPositiveInteger(number: number) {
    return Number.isInteger(number) && number > 0;
  }

  onProductSelect(data: any) {
    const poData:SearchProductCostDetails = {...data};
    this.isprodcutSearch = false;
    this.productTerm = '';
    let IsProductExist = false;
    if (this.productDataAdded.length) {
      this.productDataAdded.forEach(data1 => {
        if (data1.ProductId === poData.ProductId &&  data1.BasePricePerUnit === poData.BasePricePerUnit) {
          data1.LooseQty += 1;
          IsProductExist = true;
          data1.POQuantity = ((data1.PackedQty * data1.noOfUnitPerPacket) + data1.LooseQty);
          data1.ItemCost = (data1.POQuantity * data1.BasePricePerUnit);
          data1.ItemCost = FunctionUtils.roundDecimal(data1.ItemCost, 2)
        }
      });
    }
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
        Cess:poData.Cess,
        NonGst_Tax:poData.NonGst_Tax,
        GstTypeId:poData.GstTypeId,
        GstTypeName:poData.GstTypeName,
        HSNCode:poData.HSNCode,
      }

      this.model.Details.push(new PODetails(obj));

      // console.log(this.model);
      this.isItemAdded = true;
    }

    this.calculateTotalTaxAndPrice();

  }

  onClickIsInclusive(){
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
    const reverseTax=[0];
    this.logService.log('createPOComponent', 'calculateTotalTaxAndPrice()', 'calculate product details-', this.productDataAdded)
    if (this.productDataAdded.length > 0) {
      this.productDataAdded.forEach((item, i) => {

        // item.ItemCost = (this.IsInclusive)?(item.PurchaseCostPerUnit * item.POQuantity):(item.BasePricePerUnit * item.POQuantity)
        // item.ItemCost = FunctionUtils.roundDecimal(item.ItemCost, 2);

        const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.ItemCost, item.CGSTPercentage, item.SGSTPercentage, item.IGSTPercentage,item.GSTPercentage,item.Cess,item.NonGst_Tax, item.Discount,this.IsInclusive,item.GstTypeId)
        let itemQty = ((item.PackedQty * item.noOfUnitPerPacket) + item.LooseQty);
        itemQty= FunctionUtils.roundDecimal(itemQty, 3);
        item.PackedQty= FunctionUtils.roundDecimal(item.PackedQty, 3);
        item.LooseQty= FunctionUtils.roundDecimal(item.LooseQty, 3);
        totalPackedQty.push(item.PackedQty);
        totalLooseQty.push(item.LooseQty);
        totalQuantity.push(itemQty);
        const discountValue = item.Discount;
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
        // item.InclusiveItemCost = (item.BasePricePerUnit * item.POQuantity)+ item.GST_Amount + item.CESS_Amount + item.Tax_Amount;
        item.InclusiveItemCost = item.ItemCost + item.GST_Amount + item.CESS_Amount + item.Tax_Amount;
        item.InclusiveItemCost = FunctionUtils.roundDecimal(item.InclusiveItemCost,2);

      });
      const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst,gst,cess,nonGstTax, subTotals, discount,reverseTax);

      this.CGST = totalTaxAndPriceDetails.cgstValue;
      this.SGST = totalTaxAndPriceDetails.sgstValue;
      this.IGST = totalTaxAndPriceDetails.igstValue;
      this.ReverseTax =  totalTaxAndPriceDetails.reverseTaxValue;
      this.Cess = totalTaxAndPriceDetails.cessValue;
      this.nonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
      this.subTotal = totalTaxAndPriceDetails.subTotals;
      this.totalQuantity = totalQuantity.reduce((a, b) => a + b);
      this.totalPackedQty = totalPackedQty.reduce((a, b) => a + b);
      this.totalLooseQty = totalLooseQty.reduce((a, b) => a + b);
      this.totalTaxPrice = totalTaxAndPriceDetails.gstValue;
      this.totalItem = this.productDataAdded.length;
      this.Discount = totalTaxAndPriceDetails.discounts;
      this.GrandTotal = totalTaxAndPriceDetails.grandTotalWithoutRoundOff;
      this.TotalWithoutRoundOff=this.GrandTotal;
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
      this.RoundOff = 0;
      this.flagRoundOff = true;
      this.TotalWithoutRoundOff=0;
      if(this.searchInventorySubscription)
        this.searchInventorySubscription.unsubscribe();
    }
    // this.model.TotalCost = this.GrandTotal;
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

  handlePackedQtyChange(index, input) {
    let value = +input;
    const j = index;
    // if (FunctionUtils.IsInteger(value)) {
    if (value>=0) {

      this.productDataAdded.map((item, i) => {
        if (i === j) {
          let productQty: number;
          let totalPrice: number;
          let inclusiveTotalPrice:number;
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
        }
      });

    } else {

      alert(Messsage.Invalid_Integer);


    }
    this.calculateTotalTaxAndPrice();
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
          let inclusiveTotalPrice:number;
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


  addPO() {
    this.isLoading = true;
    if (this.model.Details.length === 0) {
      alert(Messsage.Empty_Product_Array_Msg);
      this.isLoading = false;
      return;
    } else if (!this.model.Supplierid) {
      alert(Messsage.Empty_Supplier_Details);
      this.isLoading = false;
      return;
    } else {
      this.model.Details.map((item, i) => {
        item.OrderPrice = this.productDataAdded[i].InclusiveItemCost;
        item.Orderqty = this.productDataAdded[i].POQuantity;
        item.TolerancePercentage = this.productDataAdded[i].TolerancePercentage;
        item.TotalOrder_Packed_Quantity = this.productDataAdded[i].PackedQty;
        item.TotalOrder_Loose_Quantity = this.productDataAdded[i].LooseQty;
        item.CESS_Amount=this.productDataAdded[i].CESS_Amount;
        item.Tax_Amount= this.productDataAdded[i].Tax_Amount;
        item.GST_Amount=  this.productDataAdded[i].GST_Amount;
        if( (this.IsGstType == InvoiceType.GST || this.IsGstType == InvoiceType.NON_GST) && this.IsInterState ){
          item.CGST_Amount = item.SGST_Amount =0;
          item.CGSTPercentage = item.SGSTPercentage = 0;
          item.IGST_Amount =this.productDataAdded[i].IGST_Amount;
        }else if(this.IsGstType){
          item.CGST_Amount = this.productDataAdded[i].CGST_Amount;
          item.SGST_Amount =this.productDataAdded[i].SGST_Amount;
          item.IGSTPercentage = 0;
          item.IGST_Amount = 0;
        }
      });
      this.model.IsInclusive = this.IsInclusive;
      this.model.RoundUp = this.RoundOff;
      if(this.IsInterState){
     //   this.model.IGST_Amount = this.IGST;
      }else{
     //   this.model.CGST_Amount = this.CGST;
      //  this.model.SGST_Amount = this.SGST;
      }


    //  this.model.GST_Amount = this.totalTaxPrice;
    //  this.model.CESS_Amount = this.Cess;
    //this.model.Base_price = this.subTotal;
      this.model.ShipToPoAddress = (this.IsShipAdd)?(this.model.ShipToPoAddress):this.orgDetails.Address;
      this.logService.log('createPOComponent', 'addPO()', 'model details-', this.model)
      this.allService.addPurchaseOrder(this.model).subscribe(
        _data => {
          this.logService.log('createPOComponent', 'addPO()', 'onSucess()', 'data= ', _data)
          //  this.closeModal();
          alert(Messsage.SUBMIT);
          this.router.navigate(['../PO'], { relativeTo: this.activedRouter });
          this.isLoading = false;
          return true;
        },
        error => {
          this.logService.error('createPOComponent', 'addPO()', 'onError()', 'error details-', error)
          //  console.log(error);
          if ((error.status) || error.status === 0) {
               this.alertUtility.errorAlert(error.status);
             }
          this.isLoading = false;
          return throwError(error);
        });
    }
  }

  setPage(page: number) {

    this.pager = this.pagerService.getPager(this.supplierDetails.length, page);
    this.pagedItems = this.supplierDetails.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }

  openModal() {

    this.modalPurchase.nativeElement.style.display = 'block';
    this.modalPurchase.nativeElement.className = ' modal  model-form show';
  }

  closeModal1() {
    //  this.modalPurchase.nativeElement.style.display = 'none';
    // this.modalPurchase.nativeElement.className = 'modal  model-form hide';
    this.isItemAdded = false;
    this.productDataAdded = [];
  }


  OpenSupplier() {
    this.supplierDetail.nativeElement.style.display = 'block';
    this.supplierDetail.nativeElement.className = 'modal  model-form model-sm show';
  }

  closeSupplier() {
    this.supplierDetail.nativeElement.style.display = 'none';
    this.supplierDetail.nativeElement.className = 'modal  model-form model-sm hide';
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
  OnChangeQty(index){
    this.productDataAdded.map((data, i) =>
    {

       data.IsPackedQtyEdit =data.IsLooseQtyEdit = (i === index);


    });

  }
  OnChangePackedQty(data) {
    data.IsPackedQtyEdit = true;
  }
  OnChangeLooseQty(data) {
    data.IsLooseQtyEdit =  true;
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
  }

ngOnDestroy(){
  this.functionUtil.closeModal(this.closeShipAddBtn);
  if(this.searchInventorySubscription)
    this.searchInventorySubscription.unsubscribe();
}

}
