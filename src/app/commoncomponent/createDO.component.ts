import { Component, OnInit,  ElementRef, ViewChildren, QueryList } from '@angular/core';
import { throwError } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AllService, PagerService, LogService } from '../_services/index';
import { Common, LoginData, OrganisationDetails, UserDetails, InventorySearchProductDetails,
   DoProductCostDetails,  DoPostProductDetails } from '../_models/index';
import { map } from 'underscore';
import { Router, ActivatedRoute } from '@angular/router';
import { Key_Name, Messsage,  PageNo, currency, UserType } from 'app/constants/AllConstrants';
import { FunctionUtils, StringUtility, AlertUtility } from 'app/Utils';
import { DatePipe } from '@angular/common';



@Component({
  moduleId: module.id,
  templateUrl: 'createDO.component.html',
  providers: [DatePipe]
})



export class createDOComponent implements OnInit {

  @ViewChildren('packedQty') packedQty: QueryList<ElementRef>;
  @ViewChildren('looseQty') looseQty: QueryList<ElementRef>;

  public selectUndefinedOptionValue: any;
  model: DoPostProductDetails[];
  common: Common[];
  pager: any = {};
  // paged items
  supplierDetails: any[] = [];
  pagedItems = [];
  form: FormGroup;
  logdata = new LoginData();
  isPurchaseEdit = false;
  txtName: any;
  prodtxt: any;
  isflag = false;
  isprodcutSearch = false;
  today = new Date();
  dueDate = new Date();
  productData: any[];
  filterProductData: InventorySearchProductDetails[] = [];
  productDataAdded: DoProductCostDetails[] = [];
  isItemAdded = false;
  orgDetails = null;
  totalTaxPrice: number = 0;
  subTotal: number = 0;
  GrandTotal: number = 0;
  Discount: number = 0;
  PromoDiscount: number = 0;
  CGST: number = 0;
  SGST: number = 0;
  IGST: number = 0;
  totalItem: number;
  totalQuantity: number;
  managerName: string;
  isLoading: boolean;
  mPageNo: number;
  serachProductMsg = '';
  stringUtility = new StringUtility();
  productTerm: string;
  distributorTerm: string;
  totalPackedQty: number;
  totalLooseQty: number;
  currency: currency;
  SearchDistributorDetails: UserDetails[];
  searchDistributorMessage: string;
  distributorData: any;
  isDistributorAdded: boolean;
  DistributorId: string;
  Cess: number = 0;
  NonGstTax: number = 0;
  ReverseTax = 0;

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
    private alertUtility: AlertUtility,
  ) {
  }

  ngOnInit(): void {
    this.isLoading = false;
    this.searchDistributorMessage = '';
    this.serachProductMsg = '';
    this.mPageNo = PageNo;
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
    }
    this.managerName = this.logdata.Name;

    this.getOrgDetails();
    this.productTerm = '';
    this.distributorTerm = '';

    this.currency = FunctionUtils.getCurrency();
    this.model = [];

  }


  getOrgDetails() {
    this.allService.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
          //  this.model.Organizationid = data[0].ID
          this.logService.log('createDOComponent', 'getOrgDetails()', 'onScuccess-', 'org details-', this.orgDetails)

        }else{
          this.logService.warn('createDOComponent', 'getOrgDetails()', 'onScuccess-', 'org details is null-', this.orgDetails)
        }
        return true;
      },
      error => {
        return throwError(error);
      });
  }



  searchProdct() {
    if (!this.productTerm) {
      this.isprodcutSearch = false;
      return null;
    }
    if (this.productTerm.length > 2) {
      this.productTerm = this.functionUtil.splitString(this.productTerm).searchText;
      this.filterProductData = [];
      this.isprodcutSearch = true;
      this.serachProductMsg = this.stringUtility.loadingMessage;
      this.allService.SearchInventoryProductByName(this.productTerm).subscribe(
        data => {
          this.logService.log('createDOComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'onScuccess-', 'product details-', data)
          if (data.length > 0) {
            const proarry = [];
            map(data, function (item, i) {
              if (item) {
                proarry.push(new InventorySearchProductDetails(item));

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
          this.logService.log('createDOComponent', 'searchProdct()', 'SearchproductByNameAndCode()', 'onError-', 'error details-', error)
          return throwError(error);
        });
    }
  }


  searchDistributor() {
    if (!this.distributorTerm) {
      this.SearchDistributorDetails = [];
      this.isflag = false;
      return null;
    }
    if (this.distributorTerm.length > 2) {
      this.isDistributorAdded = false;
      this.isflag = true;
      this.searchDistributorMessage = this.stringUtility.loadingMessage;
      this.allService.SearchUserByUserTypeAndName(this.distributorTerm, UserType.All).subscribe(
        data => {
          this.logService.log('createDOComponent', 'searchDistributor()', 'on Success-', data);
          if (data.length > 0) {
            let proarry = [];
            this.SearchDistributorDetails = [];
            map(data, (item, i) => {

              proarry.push(new UserDetails(item));

            });
            this.SearchDistributorDetails = proarry;
            this.SearchDistributorDetails = this.SearchDistributorDetails.filter(user => ((user.UserType === UserType.SuperAdmin) || (user.UserType === UserType.Admin) || (user.UserType === UserType.Employee)))
            this.logService.log('createDOComponent', 'searchDistributor()', 'distributor details-', this.SearchDistributorDetails);
            this.searchDistributorMessage = (this.SearchDistributorDetails && this.SearchDistributorDetails.length > 0)? '': this.stringUtility.unAvailableMessage;
          } else {
            this.logService.warn('createDOComponent', ' searchDistributor()', 'no distributor found', data);
            this.SearchDistributorDetails = [];
            this.searchDistributorMessage = this.stringUtility.unAvailableMessage;
          }
          return true;
        },
        error => {
          this.logService.error('createDOComponent', 'searchDistributor()', 'on Error', error)

          this.searchDistributorMessage = this.stringUtility.errorMessage;
          return throwError(error);
        });
    }
  }

  onDistributorSelect(data) {
    this.distributorTerm = '';
    this.distributorData = null;
    this.isflag = false;
    this.isDistributorAdded = true;
    this.distributorData = data;
    this.DistributorId = data.UserId;

  }
  IsPositiveInteger(number: number) {
    return Number.isInteger(number) && number > 0;
  }

  onProductSelect(doData: any) {
    this.isprodcutSearch = false;
    this.productTerm = '';
    const item: InventorySearchProductDetails = {...doData};
    let remaingQty = 0;
    let qty = 1;
    let totalQty = item.TotalQuantity;
    let isProductExist = false;

    if (this.productDataAdded.length) {
      this.productDataAdded.map(data1 => {
        if (data1.ProductId === item.ProductId && data1.Rate === item.Sale_Price) {
          const value1 = data1.Quantity;
          const noOfUnitPerPacket = data1.NoOfUnitPerPacket;
          qty = data1.NoOfUnitPerPacket;
          qty = noOfUnitPerPacket + value1;
          isProductExist = true;
          if (value1 < totalQty) {
            data1.Quantity = qty;
            const packedQty = Math.floor(qty / noOfUnitPerPacket);
            const looseQty = qty % noOfUnitPerPacket;
            data1.PackedQty = packedQty;
            data1.LooseQty = looseQty;
          }
        }
      });
    }
    remaingQty = totalQty - qty;
    if (remaingQty >= 0) {
      if (!isProductExist) {
        const selectedpro = Object.assign(new DoProductCostDetails(item));
        this.logService.log('createDOComponent', 'onProductSelect()', 'last selected items', selectedpro)
        this.productDataAdded.push(selectedpro);
        const obj = {
          ProductId: doData.ProductId,
          Rate: doData.Sale_Price,
       //   ManufactureDate: doData.ManufactureDate,
        //  ExpiryDate: doData.ExpiryDate
        }

        this.model.push(new DoPostProductDetails(obj));
        this.logService.log('createDOComponent', 'onProductSelect()', 'model details', this.model)
        this.isItemAdded = true;
      }

    } else {
      alert(Messsage.PRODUCT_EXHAUSTED);
    }

    this.calculateTotalTaxAndPrice();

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
    if (this.productDataAdded.length > 0) {
      this.productDataAdded.forEach((item, i) => {
        if (item.Quantity) {
          item.Amount = item.Rate * item.Quantity;
        //  const ItemPrice = item.PackedSalePrice;
        //  const productPackedQty = item.Quantity/item.NoOfUnitPerPacket;
       // item.Amount = ItemPrice * productPackedQty;
          item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
        } else {
          item.Amount = 0;
        }
        const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.Amount, item.CGSTPercentage, item.SGSTPercentage, item.IGSTPercentage,item.GSTPercentage,item.Cess,item.NonGst_Tax, 0, false,item.GstTypeId)
        item.Subtotal = taxDetails.subTotal;
        item.GST_Amount = taxDetails.gstValue;
        item.CGST_Amount = taxDetails.cgstValue;
        item.SGST_Amount = taxDetails.sgstValue;
        item.IGST_Amount = taxDetails.igstValue;
        item.CessAmount = taxDetails.cessValue;
        item.NonGst_TaxAmount = taxDetails.nonGstTaxValue;
        item.Discount_Amount = 0;
        sgst.push(taxDetails.sgstValue);
        cgst.push(taxDetails.cgstValue);
        igst.push(taxDetails.igstValue);
        gst.push(taxDetails.gstValue);
        cess.push(taxDetails.cessValue);
        nonGstTax.push(taxDetails.nonGstTaxValue);
        subTotals.push(taxDetails.subTotal);
        reverseTax.push(taxDetails.reverseGstValue);
      });
      const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst,gst,cess,nonGstTax, subTotals, discount,reverseTax);
      this.CGST = totalTaxAndPriceDetails.cgstValue;
      this.SGST = totalTaxAndPriceDetails.sgstValue;
      this.IGST = totalTaxAndPriceDetails.igstValue;
      this.Cess = totalTaxAndPriceDetails.cessValue;
      this.ReverseTax =  totalTaxAndPriceDetails.reverseTaxValue;
      this.NonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
      this.subTotal = totalTaxAndPriceDetails.subTotals;
      this.totalTaxPrice = totalTaxAndPriceDetails.gstValue;
      this.GrandTotal = totalTaxAndPriceDetails.GrandTotal;
      this.Discount = totalTaxAndPriceDetails.discounts;
    } else {
      this.CGST = 0;
      this.SGST = 0;
      this.IGST = 0;
      this.subTotal = 0;
      this.totalTaxPrice = 0;
      this.Discount = 0;
      this.GrandTotal = 0;
      this.Cess = 0;
      this.NonGstTax = 0;
      this.ReverseTax = 0;
    }
  }


  onChangePackedQuantity(index, inputValue) {
    let value = +inputValue
    if (FunctionUtils.IsInteger(value) && value > -1) {
      this.productDataAdded[index].PackedQty = value;
      this.productDataAdded[index].IsPackedQtyEdit = false;

    } else {
      value = 0;
      alert(Messsage.Invalid_Integer);
      this.productDataAdded[index].PackedQty = value;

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
    if (FunctionUtils.IsInteger(looseQty) && looseQty > -1) {
      const noOfUnitPerPkt = this.productDataAdded[index].NoOfUnitPerPacket;
      if (looseQty >= noOfUnitPerPkt) {
        alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPkt)
        const val1 = Math.floor(looseQty / noOfUnitPerPkt);
        this.productDataAdded[index].PackedQty += val1;
        looseQty = (looseQty % noOfUnitPerPkt);
        this.productDataAdded[index].LooseQty = looseQty;
      } else
        this.productDataAdded[index].LooseQty = looseQty;
      this.productDataAdded[index].IsLooseQtyEdit = false;
    } else {
      looseQty = 0;
      alert(Messsage.Invalid_Integer);
      this.productDataAdded[index].LooseQty = 0;

    }
    this.looseQty.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = looseQty;
      }
    });
    this.onChangeItemQuantity(index);

  }
  onChangeItemQuantity(index) {
    let totalQty: number;
    this.productDataAdded.map((item, i) => {
      if (i === index) {
        item.IsQtyEdit = false;
        const packedQty = item.PackedQty;
        const looseQty = item.LooseQty;
        const noOfUnitPerPacket = item.NoOfUnitPerPacket;
        const value = ((packedQty * noOfUnitPerPacket) + looseQty);
        let productQty: number;
        //   let remainingQty: number;
        let remainingTotalQty: number;
        if (value > 0) {
          totalQty = item.TotalQuantity;

          remainingTotalQty = totalQty - value;
          if (remainingTotalQty >= 0) {
            productQty = value;
          } else {

            productQty = totalQty;
            item.PackedQty = Math.floor(productQty / noOfUnitPerPacket);
            item.LooseQty = productQty % noOfUnitPerPacket;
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
            alert(Messsage.MAXIMUM_PRODUCT + item.PackedQty + 'packed qty and ' + item.LooseQty + ' loose qty');
          }
        }
        item.Quantity = productQty;
      }
    });
    this.calculateTotalTaxAndPrice();
  }

  addDO() {
    this.isLoading = true;
    if (this.model.length === 0) {
      alert(Messsage.Empty_Product_Array_Msg);
      this.isLoading = false;
      return;
    } else if (!this.DistributorId) {
      alert(Messsage.Empty_Distributor_Details);
      this.isLoading = false;
      return;
    } else {
      this.model.map((item, i) => {

        item.Quantity = this.productDataAdded[i].Quantity;

      });
      this.logService.log('createDOComponent', 'addDO()', 'model details-', this.model)
      this.allService.createDO(this.DistributorId, this.model).subscribe(
        _data => {
          this.logService.log('createDOComponent', 'addDO()', 'onSucess()', 'data= ', _data)
          //  this.closeModal();
          this.resetModal();
          alert(Messsage.SUBMIT);
          this.router.navigate(['../DistributorOrder'], { relativeTo: this.activedRouter });
          this.isLoading = false;
          this.DistributorId = null;
          return true;
        },
        error => {
          this.logService.error('createDOComponent', 'addDO()', 'onError()', 'error details-', error)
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


  resetModal() {
    this.model = [];
    this.DistributorId = null;
    this.SearchDistributorDetails = [];
    this.productDataAdded = [];
    this.distributorData = null;
  }
  OnChangePackedQty(data) {
    data.IsPackedQtyEdit = true;
  }
  OnChangeLooseQty(data) {
    data.IsLooseQtyEdit = true;
  }


  onRemoveItem(data) {
    this.productDataAdded = this.productDataAdded.filter((item) => item.ProductId !== data.ProductId);
    this.model = this.model.filter((item) => item.ProductId !== data.ProductId);
    this.calculateTotalTaxAndPrice();
  }

}
