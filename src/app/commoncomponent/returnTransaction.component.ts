import { Component, OnInit, ViewChildren, QueryList, ElementRef, ViewChild } from "@angular/core";
import { DataService, LogService, AllService } from 'app/_services';
import { ActivatedRoute, Router } from '@angular/router';
import { AccountTransactionDetails, BillingProductDetails, ReturnBillingProductDetails, ReturnProduct,
    ReturnTransactionDetails, Common, CreditNoteDetails, Return_ProductAvailablility } from 'app/_models';
import { FunctionUtils, StringUtility, AlertUtility } from 'app/Utils';
import { currency, Messsage, PageNo, ReturnMode, ROW_COUNT } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { map } from "underscore";

@Component({
    moduleId: module.id,
    templateUrl: 'returnTransaction.component.html',
})

export class ReturnTransactionComponent implements OnInit {
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    @ViewChildren('inputQty') inputQty: QueryList<ElementRef>;
    @ViewChildren('packedQty') packedQty: QueryList<ElementRef>;
    @ViewChildren('looseQty') looseQty: QueryList<ElementRef>;
    @ViewChild('discountModalBtn', { static: false }) discountModalBtn: ElementRef;
    @ViewChild('dtContents', { static: false }) dtContents: ElementRef;
    @ViewChild('disAmount', { static: false }) disAmount: ElementRef;
    @ViewChild('disPer', { static: false }) disPer: ElementRef;
    @ViewChild('disPerAmount', { static: false }) disPerAmount: ElementRef;
    @ViewChild('closeDisModalBtn', { static: false }) closeDisModalBtn: ElementRef;
    @ViewChild('closeReturnModalCloseBtn', { static: false }) closeReturnModalCloseBtn: ElementRef;

    transactionDetails: AccountTransactionDetails = null;
    selectedProduct: ReturnBillingProductDetails[] = [];
    searchProductMessage: string;
    filterProductList: BillingProductDetails[] = [];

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
    SelectedReturnItem: ReturnBillingProductDetails;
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
        if (this.dataService.TransactionDetails) {

            this.buildForm();
            this.transactionDetails = this.dataService.TransactionDetails;

            this.getReturn_ProductAvailablility(this.transactionDetails.TransactionId)
            this.getReturnMode();
            this.getReturnType();
        } else
          this.goToAccountPage();

    }

    onSelectProduct(data: any) {
        if (this.IsCheckout) return false;
        const item: BillingProductDetails = {...data};
        let remaingQty = 0;
        let qty = 1;
        let totalQty = item.AvailableReturnQty;
        let isProductExist = false;
        if (this.selectedProduct.length) {
            this.selectedProduct.map(data1 => {
                if (data1.ProductID === item.ProductID && data1.Unit_Rate === item.Unit_Rate) {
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
                const lastSelectedItem = Object.assign(new ReturnBillingProductDetails(item));
                this.logService.log('ReturnTransactionComponent', 'onSelectProduct()', 'last selected items', lastSelectedItem)
                this.selectedProduct.push(lastSelectedItem);
            }
            this.calculateTotalTaxAndPrice();

        } else {
            alert(Messsage.PRODUCT_EXHAUSTED);
        }
    }

    searchTransactionProducts() {
        if (this.IsCheckout) return false;
        this.filterProductList = [];
        if (this.searchTerm) {
            this.filterProductList = this.transactionDetails.productDetails.filter(
                (item) => {
                    return new RegExp(this.searchTerm, 'i').test(item.ProductName) || new RegExp(this.searchTerm, 'i').test(item.ProductID + '');
                }
            );
        } else
            this.filterProductList = this.transactionDetails.productDetails;

        this.searchProductMessage = (this.filterProductList.length) ? '' : this.stringUtility.unAvailableMessage;
    }
    getReturn_ProductAvailablility(transactionId: string, pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1 ) {
            this.return_ProductAvailablility = [];
              this.message = this.stringUtility.loadingMessage;
          }
        this.allServices.GetReturn_ProductAvailablility(transactionId, pageNumber, rowCount).subscribe(data => {
            this.logService.log('ReturnTransactionComponent', 'getReturn_ProductAvailablility()', 'onSuccess-', data);

            if (data.length > 0) {
                    this.message = (pageNumber === 1 ) ? this.stringUtility.waitingMessage : '';
                const proarry = [];
                this.logService.log('AccountComponent', 'getAccountTransactions()', 'onSuccess-', 'data-', data);
                map(data, (item) => {
                    if (item) {
                        proarry.push(new Return_ProductAvailablility(item));
                    }
                });

                this.return_ProductAvailablility = [...this.return_ProductAvailablility, ...proarry];
                this.logService.log('AccountComponent', 'getAccountTransactions()', 'onSuccess-', 'data in local array-', this.return_ProductAvailablility);
                const totalRowCount = proarry[0].totalRowCount;
                let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                if ((totalRowCount % ROW_COUNT) > 0) {
                    ++totalPageCount;
                }
                if (++this.mPageNo <= totalPageCount) {
                    this.getReturn_ProductAvailablility(transactionId, this.mPageNo, ROW_COUNT);
                } else {
                    if(this.transactionDetails.productDetails && this.transactionDetails.productDetails.length){
                        this.transactionDetails.productDetails.forEach(data1 =>{
                        this.return_ProductAvailablility.forEach(data2 =>{
                            if(data2.ProductId === data1.ProductID){
                                data1.TotalReturnQty = data2.TotalQty;
                                data1.ReturnedQty =  data2.ReturnedQty;
                                data1.AvailableReturnQty = data2.AvailableQty;

                            }else{
                                data1.TotalReturnQty = data1.AvailableReturnQty = data1.Quantity
                                data1.ReturnedQty =  0;
                            }
                        })
                        });
                        this.filterProductList = this.transactionDetails.productDetails;
                    }else{
                        this.filterProductList = [];
                    }
                    //Reset to 1 once fetched
                    this.mPageNo = 1;
                }
                this.message = '';
            } else {
                this.logService.warn('ReturnTransactionComponent', 'getReturn_ProductAvailablility()', 'onSuccess-', 'data in local array', this.return_ProductAvailablility);
                     this.message   = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
            }
            return true;
        },
            error => {

                this.logService.error('ReturnTransactionComponent', 'getReturn_ProductAvailablility()', 'onError-', error);
                if (pageNumber === 1 ) {
                    if ((error.status) || error.status === 0) {
                      this.alertUtility.errorAlert(error.status);
                    }
                    this.message = this.stringUtility.errorMessage;
                }else
                this.message = '';
                this.isLoading = false;
                return throwError(error);
            }
        )

    }
    goToAccountPage(){
        this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
    }
    OnClickQty(index) {
        if (this.IsCheckout) return false;
        this.selectedProduct.map((data, i) => {
            // data.IsPackedQtyEdit =data.IsLooseQtyEdit =
            data.IsReturnQtyEdit = (i === index);

        });
    }

    /*
      onChangePackedQuantity(index, inputValue) {
        let value = +inputValue
        if (FunctionUtils.IsInteger(value) && value > -1 ) {
          this.selectedProduct[index].returnPackedQty = value;
          this.selectedProduct[index].IsPackedQtyEdit = false;
          this.selectedProduct[index].IsLooseQtyEdit = false;

        } else {
          value = 0;
          alert(Messsage.Invalid_Integer);
          this.selectedProduct[index].returnPackedQty = value;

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
          const noOfUnitPerPkt = this.selectedProduct[index].NoOfUnitPerPacket;
          if (looseQty >= noOfUnitPerPkt) {
            alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPkt)
            const val1 = Math.floor(looseQty / noOfUnitPerPkt);
            this.selectedProduct[index].returnPackedQty += val1;
            looseQty = (looseQty % noOfUnitPerPkt);
            this.selectedProduct[index].returnLooseQty = looseQty;
          } else
            this.selectedProduct[index].returnLooseQty = looseQty;
          this.selectedProduct[index].IsLooseQtyEdit = false;
          this.selectedProduct[index].IsPackedQtyEdit = false;
        } else {
          looseQty = 0;
          alert(Messsage.Invalid_Integer);
          this.selectedProduct[index].returnLooseQty = 0;

        }
        this.looseQty.forEach((data1, k) => {
          if (k === index) {
            data1.nativeElement.value = looseQty;
          }
        });
        this.onChangeItemQuantity(index);

      }
      */
    onChangeItemQuantity(index, inputValue) {
        let totalQty: number;
        inputValue = +inputValue;
        inputValue = FunctionUtils.roundDecimal(inputValue, 3);
        // if (FunctionUtils.IsInteger(inputValue)) {
        if (inputValue >= 0) {
            this.selectedProduct.map((item, i) => {
                if (i === index) {
                    const value = inputValue;
                    let productQty: number;
                    let remainingTotalQty: number;
                    totalQty = item.AvailableReturnQty;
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
                    item.Discount_Amount = item.Unit_Discount_Amount * productQty;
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
                if(!this.transactionDetails.IsTaxable){
                cgstPer=0;
                sgstPer=0;
                igstPer=0;
                gstPer=0;
                cessPer=0;
                nonGstPer=0;
                }
                if (item.returnQty) {
                   
                    item.InclusiveAmount = item.Unit_Rate * item.returnQty;
                    item.InclusiveAmount = item.InclusiveAmount - item.Discount_Amount;
                    item.Amount = (this.transactionDetails.IsInclusive)?(item.Unit_Rate * item.returnQty):(item.Base_Rate * item.returnQty)
                    item.Amount = FunctionUtils.roundDecimal(item.Amount, 2);
                    if (item.DiscountPer > 0) {
                        item.Discount_Amount = ((item.Amount * item.DiscountPer) / 100)
                    }
                    else {
                        item.Discount_Amount = (item.TotalDiscount / item.AvailableReturnQty) * item.returnQty;
                    }



                    item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount, 2);
                    item.AmountWithDiscount = item.Amount - item.Discount_Amount;
                    item.AmountWithDiscount = FunctionUtils.roundDecimal(item.AmountWithDiscount, 2);
                } else {
                    item.Amount = 0;
                    item.AmountWithDiscount = 0;
                }
                const taxDetails = this.functionUtil.calculateTaxandSubtotal(item.Amount,cgstPer, sgstPer, igstPer,gstPer,cessPer,nonGstPer, item.Discount_Amount, this.transactionDetails.IsInclusive,item.GstTypeId)
                item.Subtotal = taxDetails.subTotal;
                item.GST_Amount = taxDetails.gstValue;
                item.CGST_Amount = taxDetails.cgstValue;
                item.SGST_Amount = taxDetails.sgstValue;
                item.IGST_Amount = taxDetails.igstValue;
                item.CessAmount = taxDetails.cessValue;
                item.NonGst_TaxAmount = taxDetails.nonGstTaxValue;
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
    onLongPressBillingItem(index) {
        if (this.IsCheckout) return false;

        this.selectedProduct[index].IsLongPressed = !this.selectedProduct[index].IsLongPressed;
    }

    onChangeReturnMode() {
        this.ReturnTransactionModel.ReturnMode = this.returnModes[this.ReturnTransactionModel.ReturnModeId].Name;
    }
    onReturnTransaction() {
        if (this.IsCheckout) return false;
        this.isLoading = true;
        this.logService.log('ReturnTransactionComponent', ' onReturnTransaction()', 'model details-', this.ReturnTransactionModel);
        this.allServices.SalesReturnCreditNote(this.ReturnTransactionModel).subscribe(data => {
            this.logService.log('ReturnTransactionComponent', ' onReturnTransaction()', 'onSuccess-', data);
            this.alertUtility.successAlert('Submit');
            
            this.isLoading = false;
            this.closeReturnModal();
            this.resetReturnModal();
            this.IsCheckout = true;
            this.selectedProduct.forEach(data1 => {
                data1.IsReturnQtyEdit = false;
                data1.IsLongPressed = false;
            });
            if(data && data.length){
            const returnData:CreditNoteDetails[] = data[0].lstCreditNoteDeails;
            this.dataService.CreditNoteId = returnData[0].CreditNoteNo;
            this.router.navigate(['../creditNote'], { relativeTo: this.activedRouter });
            }

        },
            error => {
                this.logService.error('ReturnTransactionComponent', ' onReturnTransaction()', 'onError-', error);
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
            this.logService.log('ReturnTransactionComponent', 'getReturnType()', 'onSuccess-', data);
            return true;
        },
            error => {
                this.logService.error('ReturnTransactionComponent', 'getReturnType()', 'onError-', error)
                return throwError(error);
            });
    }

    getReturnMode() {
        this.allServices.getReturnTransactionMode().subscribe(data => {
            this.returnModes = data;
            this.returnModes = this.returnModes.filter(data => data.Id != ReturnMode.DebitNoteReturn);
            this.logService.log('ReturnTransactionComponent', 'getReturnMode()', 'onSuccess-', data)
            return true;
        },
            error => {
                this.logService.log('ReturnTransactionComponent', 'getReturnMode()', 'onError-', error)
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
        this.ReturnTransactionModel.TransactionId = this.transactionDetails.TransactionId;
        this.ReturnTransactionModel.productDetails = [];
        this.ReturnTransactionModel.RoundOff = this.RoundOff;
        this.selectedProduct.forEach(data => {
            data.Rate = data.Base_Rate;
            this.ReturnTransactionModel.productDetails.push(new ReturnProduct(data))
        });
    }

    onCancelCheckout() {

        this.selectedProduct = [];
        this.calculateTotalTaxAndPrice();
        this.isLoading = false;
        this.IsCheckout = false;
    }


    deleteBillingItem(index) {
        if (this.IsCheckout) return false;
        if (index != null) {
            this.selectedProduct.splice(index, 1);
            this.calculateTotalTaxAndPrice();
        }
    }


    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
    }


    onClickDiscount(item, index) {
        if (this.IsCheckout) return false;
        this.SelectedReturnItem = {...item};
        this.dtRadioBtnValue = 1;
        this.dtTotalRadioBtnValue = 1;
        this.SelectedReturnItem.DiscountPer = 0;
        this.SelectedReturnItem.Discount_Amount = 0;
        this.SelectedReturnItemIndex = index;
        this.discountModalBtn.nativeElement.click();
    }
    calculateDiscountAmount(value: number) {
        const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedReturnItem.Amount : this.SelectedReturnItem.Unit_Rate;
        let perValue = ((ItemCost * value) / 100);
        perValue = FunctionUtils.roundDecimal(perValue, 2);
        return perValue;
    }
    resetDiscountDetails() {

        this.SelectedReturnItem.DiscountPer = 0;
        this.SelectedReturnItem.Discount_Amount = 0;
        this.disPer.nativeElement.value = 0;
        this.disAmount.nativeElement.value = 0;
        this.disPerAmount.nativeElement.value = 0;
    }
    onChangeDiscountType() {
        if (this.SelectedReturnItem.Discount_Amount > 0)
            alert(Messsage.Reset_Alert_Msg);
        this.resetDiscountDetails();
    }
    dtDetails(event) {
        if (this.SelectedReturnItem.Discount_Amount > 0)
            alert(Messsage.Reset_Alert_Msg);
        const radioBtnId = event.target.id;
        this.resetDiscountDetails();
        this.dtContents.nativeElement.childNodes.forEach(value => {
            if (radioBtnId === value.id) {
                this.functionUtil.changeClass(value);
            } else {
                value.classList.add('none');
            }
        });


    }

    onChangeInputValue(value, inputId) {
        this.logService.log('ReturnTransactionComponent', 'onChangeInputValue', 'value-', value)
        this.logService.log('PendingPOComponent', 'onChangeInputValue', 'inputId-', inputId)
        let inputValue: number;
        switch (inputId) {

            case 'disPer': {
                this.logService.log('ReturnTransactionComponent', 'onChangeInputValue', 'this.disPer', this.disPer);
                if (!FunctionUtils.IsPositiveNum(value) && value > 100) {
                    alert('please enter correct value');

                    inputValue = 0;
                    this.functionUtil.setDefaultInputValue(this.disPer);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);


                }
                this.SelectedReturnItem.DiscountPer = inputValue;
                this.SelectedReturnItem.Discount_Amount = this.calculateDiscountAmount(inputValue)
                break;
            }
            case 'disAmount': {
                this.logService.log('ReturnTransactionComponent', 'onChangeInputValue', 'this.disAmount', this.disAmount);
                if (!FunctionUtils.IsPositiveNum(value) && value > this.SelectedReturnItem.Amount) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = 0;
                    this.functionUtil.setDefaultInputValue(this.disAmount);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);

                }
                this.SelectedReturnItem.Discount_Amount = inputValue;
                this.SelectedReturnItem.DiscountPer = -1;
                break;
            }
            default: {
                break;
            }
        }

    }
    onSaveDiscount() {
        this.selectedProduct[this.SelectedReturnItemIndex].Discount_Amount = this.SelectedReturnItem.Discount_Amount;
        this.selectedProduct[this.SelectedReturnItemIndex].DiscountPer = this.SelectedReturnItem.DiscountPer;
        this.calculateTotalTaxAndPrice();
        this.disAmount.nativeElement.value = 0;
        this.closeDisModalBtn.nativeElement.click();
        this.dtContents.nativeElement.childNodes.forEach(value => {
            if (value.id === 'dtInPercentage') {
                this.functionUtil.changeClass(value);
            } else {
                value.classList.add('none');
            }
        });
    }
    resetDisModal() {
        this.resetDiscountDetails();
        this.dtContents.nativeElement.childNodes.forEach(value => {
            if (value.id === 'dtInPercentage') {
                this.functionUtil.changeClass(value);
            } else {
                value.classList.add('none');
            }
        });
        // this.SelectedReturnItem = null;
        this.SelectedReturnItemIndex = -1;
    }

    ngOnDestroy() {
        this.functionUtil.closeModal(this.closeDisModalBtn);
        this.closeReturnModal();
    }

}
