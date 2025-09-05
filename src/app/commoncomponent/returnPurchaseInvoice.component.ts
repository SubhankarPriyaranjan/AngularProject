import { Component, OnInit, ViewChildren, QueryList, ElementRef, ViewChild } from "@angular/core";
import { DataService, LogService, AllService } from 'app/_services';
import { ActivatedRoute, Router } from '@angular/router';
import {  ReturnProduct,
    ReturnTransactionDetails, Common, CreditNoteDetails,  Return_ProductAvailablility, ReturnDebitDetails, } from 'app/_models';
import { FunctionUtils, StringUtility, AlertUtility } from 'app/Utils';
import { currency, Key_Name, Messsage, PageNo, ReturnMode } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { POInvoice, PurchaseInvoiceProductDetails, ReturnPoInvoiceProductDetails } from "app/_models/poInvoice";

@Component({
    moduleId: module.id,
    templateUrl: 'returnPurchaseInvoice.component.html',
})

export class ReturnPurchaseInvoiceComponent implements OnInit {
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    @ViewChildren('inputQty') inputQty: QueryList<ElementRef>;
    @ViewChildren('packedQty') packedQty: QueryList<ElementRef>;
    @ViewChildren('looseQty') looseQty: QueryList<ElementRef>;
    @ViewChild('closeReturnModalCloseBtn', { static: false }) closeReturnModalCloseBtn: ElementRef;

    purchaseInvoiceDetails: POInvoice = null;
    selectedProduct: ReturnPoInvoiceProductDetails[] = [];
    searchProductMessage: string;
    filterProductList: PurchaseInvoiceProductDetails[] = [];

    searchTerm: string;
    currency: currency;
    CGST: number = 0;
    SGST: number = 0;
    IGST: number = 0;
    subTotal: number = 0;
    TotalTaxableAmt: number = 0;
    totalTaxPrice: number = 0;
    Discount: number = 0;
    Total: number = 0;
    SelectedReturnItem: ReturnPoInvoiceProductDetails;
    SelectedReturnItemIndex: number;
    dtRadioBtnValue: number;
    dtTotalRadioBtnValue: number;
    isLoading: boolean;
    ReturnTransactionModel = new ReturnTransactionDetails();
    returnTypes: Common[] = [];
    returnModes: Common[] = [];
    Returnform: FormGroup;
    message: string;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    IsCheckout: boolean;
    Cess: number = 0;
    NonGstTax: number = 0;
    ReverseTax = 0;
    return_ProductAvailablility: Return_ProductAvailablility[];
    mPageNo: number;
    TotalWithoutRoundOff: number = 0;
    flagRoundOff: boolean;
    RoundOff: number = 0;
    constructor(
        private router: Router,
        private activedRouter: ActivatedRoute,
        private allServices: AllService,
        private logService: LogService,
        private dataService: DataService,
        private functionUtil: FunctionUtils,
        private formBuilder: FormBuilder,
    ) { }
    buildForm() {
        this.Returnform = this.formBuilder.group({
            Message: ['', Validators.required,],
            ReturnMode: ['', Validators.required],
            ReturnTypeId: [0, Validators.required],


        });
    }
    ngOnInit() {
        this.mPageNo = PageNo;
        this.currency = FunctionUtils.getCurrency();
        this.dtRadioBtnValue = 1;
        this.dtTotalRadioBtnValue = 2;
        if (this.dataService.POInvoiceDetails) {
            this.buildForm();
            this.purchaseInvoiceDetails = this.dataService.POInvoiceDetails;
            this.filterProductList = this.purchaseInvoiceDetails.lstPurchaseInvoiceDetails;
            this.logService.log('ReturnPurchaseInvoiceComponent', ' ngOnInit()', 'Purchase Invoice Details', this.purchaseInvoiceDetails)
         //   this.getReturn_ProductAvailablility(String(this.purchaseInvoiceDetails.InvoiceNo))
            this.getReturnMode();
            this.getReturnType();
        } else
          this.goToPOInvoicePage();

    }
    searchTransactionProducts() {
        if (this.IsCheckout) return false;
        this.filterProductList = [];
        if (this.searchTerm) {
            this.filterProductList = this.purchaseInvoiceDetails.lstPurchaseInvoiceDetails.filter(
                (item) => {
                    return new RegExp(this.searchTerm, 'i').test(item.ProductName) || new RegExp(this.searchTerm, 'i').test(item.ProductId + '');
                }
            );
        } else
            this.filterProductList = this.purchaseInvoiceDetails.lstPurchaseInvoiceDetails;

        this.searchProductMessage = (this.filterProductList.length) ? '' : this.stringUtility.unAvailableMessage;
    }
    onSelectProduct(data: any) {
        if (this.IsCheckout) return false;
        const item: PurchaseInvoiceProductDetails = {...data};
        this.logService.log('ReturnPurchaseInvoiceComponent', 'onSelectProduct()', 'selected Items Details', item)
        let remaingQty = 0;
        let qty = 1;
        let totalQty = item.ReceiveQTY;
        let isProductExist = false;
        if (this.selectedProduct.length) {
            this.selectedProduct.map(data1 => {
                if (data1.ProductID === item.ProductId ) {
                    const value1 = data1.returnQty;
                    //  const noOfUnitPerPacket = data1.NoOfUnitPerPacket;
                    qty = 1 + value1;
                    //  qty = (qty < totalQty) ? qty : totalQty;
                    isProductExist = true;
                    if (qty <= totalQty) {
                        data1.returnQty = qty;
                        //  const packedQty = Math.floor(qty/noOfUnitPerPacket);
                        //  const looseQty = qty % noOfUnitPerPacket;
                        //  data1.PackedQty = packedQty;
                        //   data1.LooseQty = looseQty;
                    }
                }
            });
        }
        remaingQty = totalQty - qty;
        if (remaingQty >= 0) {
            if (!isProductExist) {
                const lastSelectedItem = Object.assign(new ReturnPoInvoiceProductDetails(item));
                this.logService.log('ReturnPurchaseInvoiceComponent', 'onSelectProduct()', 'last selected items', lastSelectedItem)
                this.selectedProduct.push(lastSelectedItem);
            }
          
            this.calculateTotalTaxAndPrice();

        } else {
            alert(Messsage.PRODUCT_EXHAUSTED);
        }
    }

  
   
    goToPOInvoicePage(){
        this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
    }
    OnClickQty(index) {
        if (this.IsCheckout) return false;
        this.selectedProduct.map((data, i) => {
            // data.IsPackedQtyEdit =data.IsLooseQtyEdit =
            data.IsReturnQtyEdit = (i === index) ;

        });
    }

      onChangeItemQuantity(index, inputValue) {
        let totalQty: number;
        inputValue = +inputValue;
        inputValue = FunctionUtils.roundDecimal(inputValue, 3);
        // if (FunctionUtils.IsInteger(inputValue)) {
        if (inputValue >= 0 ) {
            this.selectedProduct.map((item, i) => {
                if (i === index) {
                    const value = inputValue;
                    let productQty: number;
                    let remainingTotalQty: number;
                    totalQty = item.ReceiveQTY;
                    remainingTotalQty = totalQty - value;
                    if (remainingTotalQty >= 0) {
                        productQty = value;
                    } else {
                        productQty = totalQty;
                        alert(Messsage.MAXIMUM_PRODUCT + totalQty + 'qty');
                        this.inputQty.forEach((data1, k) => {
                            if (k === index) {
                                data1.nativeElement.value = +productQty;
                            }
                        })

                    }

                    item.returnQty = productQty;
                    item.IsReturnQtyEdit = false;
                }
            });
        } else {
            inputValue = 0;
            alert(Messsage.Invalid_Integer);
            this.selectedProduct[index].returnQty = inputValue;
            this.inputQty.forEach((data1, k) => {
                if (k === index) {
                    data1.nativeElement.value = inputValue;
                }
            });
        }


        this.calculateTotalTaxAndPrice();
    }

    calculateTotalTaxAndPrice() {
        const subTotals = [0];
        const sgst = [0];
        const cgst = [0];
        const igst = [0];
        const gst= [0];
        const cess = [0];
        const nonGstTax = [0];
        const discount = [0];
        const reverseTax=[0];
        if (this.selectedProduct.length > 0) {
            this.selectedProduct.forEach((item, i) => {
                let cgstPer =item.CGSTPercentage;
                let sgstPer=item.SGSTPercentage;
                let igstPer =item.IGSTPercentage;
                let gstPer=item.GSTPercentage;
                let cessPer =item.Cess;
                let nonGstPer = item.NonGst_Tax;
                if(!this.purchaseInvoiceDetails.IsTaxable){
                cgstPer=0;
                sgstPer=0;
                igstPer=0;
                gstPer=0;
                cessPer=0;
                nonGstPer=0;
                }
                if (item.returnQty) {
                    item.InclusiveAmount = item.Rate * item.returnQty;
                    item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
                    item.Amount = (this.purchaseInvoiceDetails.IsInclusive)?(item.Rate * item.returnQty):(item.BaseRate * item.returnQty);
                    item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
                    if(item.Discount_Per > 0){
                        item.Discount_Amount = ((item.Amount * item.Discount_Per)/100)
                      }else{
                        item.Discount_Amount = (item.TotalDiscount / item.ReceiveQTY) * item.returnQty;
                      }
                    item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount,2);
                    item.AmountWithDiscount = item.Amount - item.Discount_Amount;
                    item.AmountWithDiscount = FunctionUtils.roundDecimal(item.AmountWithDiscount, 2);
                } else {
                    item.Amount = 0;
                    item.AmountWithDiscount = 0;
                }
                const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.Amount, cgstPer, sgstPer, igstPer,gstPer,cessPer,nonGstPer, item.Discount_Amount, this.purchaseInvoiceDetails.IsInclusive,item.GstTypeId)
                item.Subtotal = taxDetails.subTotal;
                item.GST_Amount = taxDetails.gstValue;
                item.CGST_Amount = taxDetails.cgstValue;
                item.SGST_Amount = taxDetails.sgstValue;
                item.IGST_Amount = taxDetails.igstValue;
                item.CessAmount = taxDetails.cessValue;
                item.NonGst_TaxAmount = taxDetails.nonGstTaxValue;
                const totalTax =  taxDetails.gstValue + taxDetails.cessValue+taxDetails.nonGstTaxValue;
                item.InclusiveAmount = taxDetails.subTotal - item.Discount_Amount + totalTax;
                item.InclusiveAmount = FunctionUtils.roundDecimal(item.InclusiveAmount,2);
                reverseTax.push(taxDetails.reverseGstValue);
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
            this.CGST = totalTaxAndPriceDetails.cgstValue;
            this.SGST = totalTaxAndPriceDetails.sgstValue;
            this.IGST = totalTaxAndPriceDetails.igstValue;
            this.subTotal = totalTaxAndPriceDetails.subTotals;
            this.totalTaxPrice = totalTaxAndPriceDetails.gstValue;
            this.Discount = totalTaxAndPriceDetails.discounts;
            this.Total = totalTaxAndPriceDetails.grandTotalWithoutRoundOff;
            this.Cess = totalTaxAndPriceDetails.cessValue;
            this.NonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
            this.ReverseTax =  totalTaxAndPriceDetails.reverseTaxValue;
            this.TotalWithoutRoundOff=this.Total;
            this.TotalTaxableAmt = this.subTotal -  this.Discount;
            this.calculateRoundOffAndTotal();
        } else {
            this.CGST = 0;
            this.SGST = 0;
            this.IGST = 0;
            this.subTotal = 0;
            this.totalTaxPrice = 0;
            this.Total = 0;
            this.Discount = 0;
            this.Cess = 0;
            this.NonGstTax = 0;
            this.ReverseTax = 0;
            this.RoundOff = 0;
            this.flagRoundOff = false;
            this.TotalWithoutRoundOff=0;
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
    onChangeReturnMode() {
        this.ReturnTransactionModel.ReturnMode = this.returnModes[this.ReturnTransactionModel.ReturnModeId].Name;
    }
    onReturnTransaction() {
        if (this.IsCheckout) return false;
        this.isLoading = true;
        this.ReturnTransactionModel.productDetails
        this.logService.log('ReturnPurchaseInvoiceComponent', ' onReturnTransaction()', 'model details-', this.ReturnTransactionModel);
        this.allServices.PurchaseCreate_Debitnote(this.ReturnTransactionModel).subscribe(data => {
            this.logService.log('ReturnPurchaseInvoiceComponent', ' onReturnTransaction()', 'onSuccess-', data);
            this.alertUtility.successAlert(Key_Name.SUBMIT);
            this.isLoading = false;
            this.closeReturnModal();
            this.resetReturnModal();
            this.IsCheckout = true;
            if(data && data.length){
            const returnData:ReturnDebitDetails[] = data[0].lstDebitNoteDeails;
            this.dataService.DebitNoteId = returnData[0].DebitNoteNo;
            this.router.navigate(['../debitNote'], { relativeTo: this.activedRouter });
            }

        },
            error => {
                this.logService.error('ReturnPurchaseInvoiceComponent', ' onReturnTransaction()', 'onError-', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.isLoading = false;
            })
    }
    closeReturnModal() {
        this.functionUtil.closeModal(this.closeReturnModalCloseBtn)
    }
    getReturnType() {
        this.allServices.getReturnTransactionType().subscribe(data => {
            this.returnTypes = data;
            this.logService.log('ReturnPurchaseInvoiceComponent', 'getReturnType()', 'onSuccess-', data);
            return true;
        },
            error => {
                this.logService.error('ReturnPurchaseInvoiceComponent', 'getReturnType()', 'onError-', error)
                return throwError(error);
            });
    }

    getReturnMode() {
        this.allServices.getReturnTransactionMode().subscribe(data => {
            this.returnModes = data;
            this.returnModes = this.returnModes.filter(data => data.Id != ReturnMode.CreditNoteReturn);
            this.returnModes.reverse();
            this.logService.log('ReturnPurchaseInvoiceComponent', 'getReturnMode()', 'onSuccess-', data)
            return true;
        },
            error => {
                this.logService.log('ReturnPurchaseInvoiceComponent', 'getReturnMode()', 'onError-', error)
                return throwError(error);
            });
    }
    resetReturnModal() {
        this.ReturnTransactionModel.ReturnModeId = null;
        this.ReturnTransactionModel.Message = null;
        this.ReturnTransactionModel.ReturnTypeId = null;
        this.ReturnTransactionModel.ReturnMode = null;
        this.buildForm();
    }

    onClickReturn() {
        if (this.IsCheckout) return false;
        this.ReturnTransactionModel = new ReturnTransactionDetails();
        this.ReturnTransactionModel.Invoiceno = String(this.purchaseInvoiceDetails.InvoiceNo);
        this.ReturnTransactionModel.productDetails = [];
        this.ReturnTransactionModel.RoundOff = this.RoundOff;
        this.selectedProduct.forEach(data => {
            data.Rate= FunctionUtils.roundDecimal(data.Rate,2);
            this.ReturnTransactionModel.productDetails.push(new ReturnProduct(data))
            
        });
    }

    onCancelCheckout() {

        this.selectedProduct = [];
        this.calculateTotalTaxAndPrice();
        this.isLoading = false;
        this.IsCheckout = false;
    }


    deletePoInvoiceItem(index) {
        if (this.IsCheckout) return false;
        if (index != null) {
            this.selectedProduct.splice(index, 1);
            this.calculateTotalTaxAndPrice();
        }
    }


    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
    }



 
   
   
  
   
    ngOnDestroy() {

        this.closeReturnModal();
    }

}
