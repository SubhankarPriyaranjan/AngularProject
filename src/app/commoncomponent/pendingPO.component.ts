import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { AllService, LogService, PagerService } from 'app/_services';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { PendingPOInventoryDetails, PendingPOInventory, Pager, PendingPOInventoryDetailsModel, PendingPOItemsDetails } from 'app/_models';
import {  throwError } from 'rxjs';
import { map } from 'underscore';
import { Key_Name, Messsage, ROW_COUNT, PageNo, currency, TaxTypes } from 'app/constants/AllConstrants';
import {SortPipe} from 'app/pipes'

@Component({
    moduleId: module.id,
    templateUrl: 'pendingPO.component.html'
})

export class PendingPOComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @ViewChild('plContents', { static: false }) plContents: ElementRef;
    @ViewChild('dtContents', { static: false }) dtContents: ElementRef;
    @ViewChild('plPer', { static: false }) plPer: ElementRef;
    @ViewChild('plPerValue', { static: false }) plPerValue: ElementRef;
    @ViewChild('plAmount', { static: false }) plAmount: ElementRef;
    @ViewChild('plMinPer', { static: false }) plMinPer: ElementRef;
    @ViewChild('plMinPerValue', { static: false }) plMinPerValue: ElementRef;
    @ViewChild('plMaxPer', { static: false }) plMaxPer: ElementRef;
    @ViewChild('plMaxPerValue', { static: false }) plMaxPerValue: ElementRef;
    @ViewChild('plMinAmount', { static: false }) plMinAmount: ElementRef;
    @ViewChild('plMaxAmount', { static: false }) plMaxAmount: ElementRef;
    @ViewChild('disMinAmount', { static: false }) disMinAmount: ElementRef;
    @ViewChild('disMaxAmount', { static: false }) disMaxAmount: ElementRef;
    @ViewChild('disMinPer', { static: false }) disMinPer: ElementRef;
    @ViewChild('disMaxPer', { static: false }) disMaxPer: ElementRef;
    @ViewChild('disAmount', { static: false }) disAmount: ElementRef;
    @ViewChild('disPer', { static: false }) disPer: ElementRef;
    @ViewChildren('poApproveButton') poApproveButton: QueryList<ElementRef>;
    message: any;
    private stringUtility = new StringUtility();
    private alertUtility = new AlertUtility();
    isLoading: boolean;
    pendingPODetails: PendingPOInventoryDetails[];
    isOpen: boolean;
    IsDiscountOpen: boolean;
    IsInBetweenClose: boolean;
    pagedItems: PendingPOInventoryDetails[];
    filterPendingPODetails: PendingPOInventoryDetails[] = [];
    selectedPendingPOData = new PendingPOInventoryDetailsModel();
    pager: any = {};
    IsOpenModal: boolean;
    model = new PendingPOInventory();
    ItemDetails = new PendingPOItemsDetails();
    IsInBetweenOpen: boolean;
    isPTValueChange: boolean;
    CGST: number;
    SGST: number;
    IGST: number;
    GST: number;
    SalePrice: number;
    MinSalePrice: number;
    MaxSalePrice: number;
    minmaxRadioBtnValue: number;
    SubTotal: number;
    Discount: number;
    ProfitLossValue: number;
    plInBtweenOpen: boolean;
    dtInBtweenOpen: boolean;
    dtRadioBtnValue: number;
    PLRadioBtnValue: number;
    mPageNo: number;
    purchaseCostWithProfit: number;
    minDiscountPerAmount: number = 0;
    IsSearchPendingPO: boolean;
    maxDiscountPerAmount: number = 0;
    currency: currency;
    searchTerm: string;
    Cess: number;
    NonGstTax: number;
    ReverseTax = 0;
    IsInclusive = false;
    IsTaxable = true;
    TotalWithoutRoundOff: number = 0;
    flagRoundOff: boolean = true;
    RoundOff: number = 0;
    flagCheckbox: boolean = true;
    constructor(
        private AllServices: AllService,
        private logService: LogService,
        private pagerService: PagerService,
        private sortPipe:SortPipe,
        private functionUtil: FunctionUtils,
    ) {
    }

    ngOnInit() {
        this.PLRadioBtnValue = 0;
        this.dtRadioBtnValue = 0;
        this.minmaxRadioBtnValue = 0;
        this.ProfitLossValue = 0;
        this.Discount = 0;
        this.isPTValueChange = false;
        this.isOpen = false;
        this.IsSearchPendingPO = false;
        this.isLoading = false;
        this.getPendingPoInventoryDetails();
        this.IsOpenModal = false;
        this.currency = FunctionUtils.getCurrency();
        this.mPageNo = PageNo;
    }

    getPendingPoInventoryDetails(pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1) {
            this.isLoading = true;
            this.pendingPODetails = [] = this.filterPendingPODetails = [];
            this.message = this.stringUtility.loadingMessage;
        }
        this.AllServices.GetPendingInventoryDetails(pageNumber,rowCount).subscribe(
            data => {
                if (data.length > 0) {
                    this.logService.log('PendingPOInventory', 'getPendingPoInventoryDetails()', 'data  from server-', data);
                    const proarry = [];
                    map(data,(item, i)=> {
                        if (item) {
                            proarry.push(new PendingPOInventoryDetails(item));
                        }
                    });
                    this.pendingPODetails = [...this.pendingPODetails,...proarry];
                //    this.pendingPODetails =  this.sortPipe.transform(this.pendingPODetails, "asc", "ProductName");
                    this.logService.log('PendingPOInventory', 'getPendingPoInventoryDetails()', 'data  in local array -', this.pendingPODetails);
                   if(!this.IsSearchPendingPO){
                    this.filterPendingPODetails = [...this.pendingPODetails];
                    const pageNo = this.pager.currentPage || 1;
                    this.setPage(pageNo);
                   }
                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                    this.getPendingPoInventoryDetails(this.mPageNo, ROW_COUNT);
                    } else {
                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }

                } else {
                    this.setPage(1);
                    this.logService.warn('PendingPOInventory', 'getPendingPoInventoryDetails()', ' data is empty');
                    this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.error('PendingPOInventory', 'getPendingPoInventoryDetails()', 'error details -', error);
                if (pageNumber === 1) {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.message= this.stringUtility.errorMessage;
                  }else
                  this.message = '';
                this.isLoading = false;
                return throwError(error);
            });

    }
    SearchPendingPO() {
        if (!this.searchTerm) {
            this.IsSearchPendingPO = false;
            this.filterPendingPODetails = this.pendingPODetails;
        } else {
            this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
            this.IsSearchPendingPO = true;
            this.filterPendingPODetails = [];
            this.filterPendingPODetails = this.pendingPODetails.filter((item) => {
                return new RegExp(this.searchTerm, 'i').test(item.ProductName) || new RegExp(this.searchTerm, 'i').test(item.ProductCode) || new RegExp(this.searchTerm, 'i').test(item.BillNo);
            });
        }
        if(!this.filterPendingPODetails.length){
            this.message = this.stringUtility.unAvailableMessage;
        }else
        this.message = '';
        this.setPage(1);
    }


    setPage(page: number) {
        if(this.filterPendingPODetails.length){
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.filterPendingPODetails.length, page);
        this.pagedItems = this.filterPendingPODetails.slice(this.pager.startIndex, this.pager.endIndex + 1);
        /*
        }else{
            this.pager = this.pagerService.getPager(0);
            this.pagedItems = [];
        }
        */
    }



    calculateDiscountAmount(value: number) {
        let perValue = ((this.purchaseCostWithProfit * value) / 100);
        perValue = FunctionUtils.roundDecimal(perValue, 2);
        return perValue;
    }
    calculateProfitLossAmount(value: number, element: ElementRef){
      const purchaseCost = (this.IsInclusive)?this.selectedPendingPOData.PackedCost:this.selectedPendingPOData.Purchase_BaseCost;
      let perValue = ((purchaseCost * value) / 100);
      perValue = FunctionUtils.roundDecimal(perValue, 2);
      element.nativeElement.innerHTML = perValue.toFixed(2);
  }

    setDefaultValue() {
        this.selectPLRadioButton();
        this.selectDtRadioBtn();
        this.model = new PendingPOInventory();
        this.ItemDetails = new PendingPOItemsDetails()
        this.PLRadioBtnValue = 0;
        this.dtRadioBtnValue = 0;
        this.minmaxRadioBtnValue = 0;
        this.IsDiscountOpen = false;
        this.flagCheckbox = true;
        this.RoundOff = 0;
        this.flagRoundOff = true;
        if (this.plContents != null) {
            this.plContents.nativeElement.childNodes.forEach(value => {
                this.logService.log('PendingPOInventory', 'setDefaultValue()', 'value of selected child node of profit loss content', value)
                value.classList.add('none');
            });
        }

    }
    onOpenApprovModal(data: any, index: number) {
        /*

          console.log('e',event)

        const keyCode = e.keyCode || e.which;
        if (keyCode === 13) {
          e.preventDefault();
          return false;
        }

       if(event.key === 'Enter'){
  return false
       }
         this.poApproveButton.forEach((data1,i) => {
              if(i === index){
              //    data1.nativeElement.disabled = true;
              data1.nativeElement.tabIndex = -1;

              console.log(data1)
              }else{
                  data1.nativeElement.disabled = false;
              }
          });
       */
        this.setDefaultValue();
        this.IsOpenModal = true;
        this.logService.log('PendingPOInventory', 'onOpenApprovModal()', 'clicked index', index);
        this.logService.log('PendingPOInventory', 'onOpenApprovModal()', 'clicked index data', data);
        const poData = {...data};
        this.selectedPendingPOData = poData;
        this.ItemDetails.Id = this.selectedPendingPOData.Id;
        this.maxDiscountPerAmount = 0;
        this.minDiscountPerAmount = 0;        
        this.calculateMinMaxSalePrice();
    }
    selectPLRadioButton() {
        switch (this.PLRadioBtnValue) {
            case 0: {
                this.IsInBetweenOpen = true;

                this.calculateMinMaxSalePrice();
                break;
            }
            case 1: {
                this.IsInBetweenOpen = true;
                break;
            }
            case 2: {
                this.IsInBetweenOpen = true;
                break;
            }
            case 3: {
                this.IsInBetweenOpen = false;
                this.plInBtweenOpen = true;
                this.dtRadioBtnValue = 0;
                if(this.disPer &&  this.disPer.nativeElement)
                this.resetDtDetails();
                break;
            }
            case 4: {
                this.IsInBetweenOpen = false;
                this.plInBtweenOpen = true;
                this.dtRadioBtnValue = 0;
                if(this.disPer.nativeElement)
                this.resetDtDetails();
                break;
            }

            default: {
                //  this.IsInBetweenClose = false;
                break;
            }
        }

    }

resetDtDetails(){
    this.ItemDetails.total_disc_min_amount = 0;
        this.ItemDetails.total_disc_max_amount = 0;
        this.ItemDetails.total_disc_min_percent = 0;
        this.ItemDetails.total_disc_max_percent = 0;
        this.disPer.nativeElement.value = 0;
        this.disAmount.nativeElement.value = 0;
        this.disMinPer.nativeElement.value = 0;
        this.disMaxPer.nativeElement.value = 0;
        this.disMinAmount.nativeElement.value = 0;
        this.disMaxAmount.nativeElement.value = 0;
}

    selectDtRadioBtn() {

        switch (this.dtRadioBtnValue) {
            case 0: {

                this.calculateMinMaxSalePrice();
                break;
            }
            case 1: {
                break;
            }
            case 2: {
                break;
            }
            case 3: {
                this.dtInBtweenOpen = true;
                break;
            }
            case 4: {
                this.dtInBtweenOpen = true;
                break;
            }

            default: {
                break;
            }
        }

    }

    onSelectProfitLoss(event: any) {
        this.plInBtweenOpen = false;
        this.isPTValueChange = false;
        this.IsDiscountOpen = true;
        if(this.ItemDetails.total_pnl_min_Amount || this.ItemDetails.total_pnl_max_Amount || this.ItemDetails.total_pnl_min_percent || this.ItemDetails.total_pnl_Max_percent){
            alert(Messsage.Reset_Alert_Msg);
            }
        this.ItemDetails.total_pnl_min_Amount = 0;
        this.ItemDetails.total_pnl_max_Amount = 0;
        this.ItemDetails.total_pnl_min_percent = 0;
        this.ItemDetails.total_pnl_Max_percent = 0;
        this.plPer.nativeElement.value = 0;
        this.plPerValue.nativeElement.innerHTML = 0;
        this.plAmount.nativeElement.value = 0;
        this.plMinPer.nativeElement.value = 0;
        this.plMinPerValue.nativeElement.innerHTML = 0;
        this.plMaxPer.nativeElement.value = 0;
        this.plMaxPerValue.nativeElement.innerHTML = 0;
        this.plMinAmount.nativeElement.value = 0;
        this.plMaxAmount.nativeElement.value = 0;
        this.minDiscountPerAmount = 0;
        this.maxDiscountPerAmount = 0;
        this.selectPLRadioButton();

        this.logService.log('PendingPOInventory', 'onSelectProfitLoss', 'event details on select profit Loss checkbox-', event)
        const radioBtnId = event.target.id;

        this.selectDtRadioBtn();
        this.plContents.nativeElement.childNodes.forEach(value => {

            this.logService.log('PendingPOInventory', 'onSelectProfitLoss', 'value of selected child node of prifit loss content', typeof value)
            if (radioBtnId === value.id) {
                this.functionUtil.changeClass(value);
            } else {
                value.classList.add('none');
            }
        });
        if ((this.dtContents != null) && (!this.IsInBetweenOpen)) {

            this.dtContents.nativeElement.childNodes[2].classList.add('none');
            this.dtContents.nativeElement.childNodes[3].classList.add('none');

        }
        this.calculateMinMaxSalePrice();

    }


    dtDetails(event) {
        this.dtInBtweenOpen = false;
        if(this.ItemDetails.total_disc_min_amount || this.ItemDetails.total_disc_max_amount || this.ItemDetails.total_disc_min_percent || this.ItemDetails.total_disc_max_percent){
            alert(Messsage.Reset_Alert_Msg);
            }
            this.resetDtDetails();
        const radioBtnId = event.target.id;
        this.selectDtRadioBtn()
        this.dtContents.nativeElement.childNodes.forEach(value => {
            if (radioBtnId === value.id) {
                this.functionUtil.changeClass(value);
            } else {
                value.classList.add('none');
            }
        });
        this.calculateMinMaxSalePrice();

    }

    onChangeInputValue(value: any, inputId: string) {
        this.logService.log('PendingPOComponent', 'onChangeInputValue', 'value-', value)
        this.logService.log('PendingPOComponent', 'onChangeInputValue', 'inputId-', inputId)
        let inputValue: number;
        switch (inputId) {

            case 'plPer': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.plPer', this.plPer);
                if (!FunctionUtils.IsInteger(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = 1;
                    this.functionUtil.setDefaultInputValue(this.plPer);
                } else {
                    inputValue = +value;
                 //   inputValue = FunctionUtils.roundDecimal(inputValue, 2);

                }
                this.ItemDetails.total_pnl_min_percent = this.ItemDetails.total_pnl_Max_percent = inputValue;
                this.ItemDetails.total_pnl_min_Amount = this.ItemDetails.total_pnl_max_Amount = 0;
                this.calculateProfitLossAmount(inputValue, this.plPerValue);
                break;

            }
            case 'plAmount': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.plAmount', this.plAmount);
                if (!FunctionUtils.IsInteger(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = 1;
                    this.functionUtil.setDefaultInputValue(this.plAmount);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);

                }
                this.ItemDetails.total_pnl_min_Amount = this.ItemDetails.total_pnl_max_Amount = inputValue;
                this.ItemDetails.total_pnl_min_percent = this.ItemDetails.total_pnl_Max_percent = 0;
                break;

            }
            case 'plMinPer': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.plMinPer', this.plMinPer);
                if (!FunctionUtils.IsInteger(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = this.ItemDetails.total_pnl_Max_percent - 1;
                    this.functionUtil.setDefaultInputValue(this.plMinPer, inputValue);
                } else {
                    inputValue = +value;
                  //  inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_pnl_Max_percent !== 0) && (inputValue > this.ItemDetails.total_pnl_Max_percent)) {
                        inputValue = this.ItemDetails.total_pnl_Max_percent - 1;
                        this.functionUtil.setDefaultInputValue(this.plMinPer, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }
                }
                this.ItemDetails.total_pnl_min_percent = inputValue;
                this.ItemDetails.total_pnl_min_Amount = 0;
                this.calculateProfitLossAmount(inputValue, this.plMinPerValue)

                break;
            }
            case 'plMaxPer': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.plMaxPer', this.plMaxPer);
                if (!FunctionUtils.IsInteger(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = this.ItemDetails.total_pnl_min_percent + 1;
                    this.functionUtil.setDefaultInputValue(this.plMaxPer, inputValue);
                } else {
                    inputValue = +value;
                 //   inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_pnl_min_percent !== 0) && (inputValue < this.ItemDetails.total_pnl_min_percent)) {
                        inputValue = this.ItemDetails.total_pnl_min_percent + 1;
                        this.functionUtil.setDefaultInputValue(this.plMaxPer, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }

                }
                this.ItemDetails.total_pnl_Max_percent = inputValue;
                this.ItemDetails.total_pnl_max_Amount = 0;
                this.calculateProfitLossAmount(inputValue, this.plMaxPerValue)

                break;
            }
            case 'plMinAmount': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.plMinAmount', this.plMinAmount);
                if (!FunctionUtils.IsInteger(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = this.ItemDetails.total_pnl_max_Amount - 1;
                    this.functionUtil.setDefaultInputValue(this.plMinAmount, inputValue);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_pnl_max_Amount !== 0) && (inputValue > this.ItemDetails.total_pnl_max_Amount)) {
                        inputValue = this.ItemDetails.total_pnl_max_Amount - 1;
                        this.functionUtil.setDefaultInputValue(this.plMinAmount, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }

                }
                this.ItemDetails.total_pnl_min_Amount = inputValue;
                this.ItemDetails.total_pnl_min_percent = 0;
                break;
            }
            case 'plMaxAmount': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.plMaxAmount', this.plMaxAmount);
                if (!FunctionUtils.IsInteger(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = this.ItemDetails.total_pnl_min_Amount + 1;
                    this.functionUtil.setDefaultInputValue(this.plMaxAmount, inputValue);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_pnl_min_Amount !== 0) && (inputValue < this.ItemDetails.total_pnl_min_Amount)) {
                        inputValue = this.ItemDetails.total_pnl_min_Amount + 1;
                        this.functionUtil.setDefaultInputValue(this.plMaxAmount, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg);
                    }

                }
                this.ItemDetails.total_pnl_max_Amount = inputValue;
                this.ItemDetails.total_pnl_Max_percent = 0;
                break;
            }

            case 'disPer': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.disPer', this.disPer);
                if (!FunctionUtils.IsPositiveNum(value)) {
                    alert('please enter correct value');

                    inputValue = 1;
                    this.functionUtil.setDefaultInputValue(this.disPer);
                } else {
                    inputValue = +value;
                   // inputValue = FunctionUtils.roundDecimal(inputValue, 2);

                }
                this.ItemDetails.total_disc_min_percent = this.ItemDetails.total_disc_max_percent = inputValue;
                this.ItemDetails.total_disc_min_amount = this.ItemDetails.total_disc_max_amount = 0;
              this.maxDiscountPerAmount = this.minDiscountPerAmount=  this.calculateDiscountAmount(inputValue)
                break;
            }
            case 'disAmount': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.disAmount', this.disAmount);
                if (!FunctionUtils.IsPositiveNum(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);

                    inputValue = 1;
                    this.functionUtil.setDefaultInputValue(this.disAmount);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);

                }
                this.ItemDetails.total_disc_min_amount = this.ItemDetails.total_disc_max_amount = inputValue;
                this.ItemDetails.total_disc_min_percent = this.ItemDetails.total_disc_max_percent = 0;
                break;
            }
            case 'disMinPer': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.disMinPer', this.disMinPer);
                if (!FunctionUtils.IsPositiveNum(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);
                    inputValue = this.ItemDetails.total_disc_max_percent - 1;
                    if (inputValue < 0) {
                        inputValue = 0;
                    }
                    this.functionUtil.setDefaultInputValue(this.disMinPer, inputValue);
                } else {
                    inputValue = +value;
                //    inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_disc_max_percent !== 0) && (inputValue > this.ItemDetails.total_disc_max_percent)) {
                        inputValue = this.ItemDetails.total_disc_max_percent - 1;
                        if (inputValue < 0) {
                            inputValue = 0;
                        }
                        this.functionUtil.setDefaultInputValue(this.disMinPer, inputValue);

                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }
                }
                this.ItemDetails.total_disc_min_percent = inputValue;
                this.ItemDetails.total_disc_min_amount = 0;
                this.minDiscountPerAmount=this.calculateDiscountAmount(inputValue)
                break;
            }
            case 'disMaxPer': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.disMaxPer', this.disMaxPer);
                if (!FunctionUtils.IsPositiveNum(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);
                    inputValue = this.ItemDetails.total_disc_min_percent + 1;
                    if (inputValue < 0) {
                        inputValue = 0;
                    }
                    this.functionUtil.setDefaultInputValue(this.disMaxPer, inputValue);
                } else {
                    inputValue = +value;
                  //  inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_disc_min_percent !== 0) && (inputValue < this.ItemDetails.total_disc_min_percent)) {
                        inputValue = this.ItemDetails.total_disc_min_percent + 1;
                        if (inputValue < 0) {
                            inputValue = 0;
                        }
                        this.functionUtil.setDefaultInputValue(this.disMaxPer, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }

                }
                this.ItemDetails.total_disc_max_percent = inputValue;
                this.ItemDetails.total_disc_max_amount = 0;
               this.maxDiscountPerAmount= this.calculateDiscountAmount(inputValue)
                break;
            }
            case 'disMinAmount': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.disMinAmount', this.disMinAmount);
                if (!FunctionUtils.IsPositiveNum(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);
                    inputValue = this.ItemDetails.total_disc_max_amount - 1;
                    if (inputValue < 0) {
                        inputValue = 0;
                    }
                    this.functionUtil.setDefaultInputValue(this.disMinAmount, inputValue);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_disc_max_amount !== 0) && (inputValue > this.ItemDetails.total_disc_max_amount)) {
                        inputValue = this.ItemDetails.total_disc_max_amount - 1;
                        if (inputValue < 0) {
                            inputValue = 0;
                        }
                        this.functionUtil.setDefaultInputValue(this.disMinAmount, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }

                }
                this.ItemDetails.total_disc_min_amount = inputValue;
                this.ItemDetails.total_disc_min_percent = 0;
                break;
            }
            case 'disMaxAmount': {
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'this.disMaxAmount-', this.disMaxAmount);
                if (!FunctionUtils.IsPositiveNum(value)) {
                    alert(Messsage.Invalid_Numeric_Msg);
                    inputValue = this.ItemDetails.total_disc_min_amount + 1;
                    if (inputValue < 0) {
                        inputValue = 0;
                    }
                    this.functionUtil.setDefaultInputValue(this.disMaxAmount, inputValue);
                } else {
                    inputValue = +value;
                    inputValue = FunctionUtils.roundDecimal(inputValue, 2);
                    if ((this.ItemDetails.total_disc_min_amount !== 0) && (inputValue < this.ItemDetails.total_disc_min_amount)) {
                        inputValue = this.ItemDetails.total_disc_min_amount + 1;
                        if (inputValue < 0) {
                            inputValue = 0;
                        }
                        this.functionUtil.setDefaultInputValue(this.disMaxAmount, inputValue);
                        alert(Messsage.Invalid_Profit_Loss_Value_Msg)
                    }

                }
                this.ItemDetails.total_disc_max_amount = inputValue;
                this.ItemDetails.total_disc_max_percent = 0;
                break;
            }

            default:
                this.logService.log('PendingPOComponent', 'onChangeInputValue', 'default case');
                break;

        }
        this.calculateMinMaxSalePrice();

    }
    setPendingPOModel(){
        this.logService.log('PendingPOComponent', 'setPendingPOModel()', 'Item Details', this.ItemDetails);
        this.logService.log('PendingPOComponent', 'setPendingPOModel()', 'selecteted Pending Approval data', this.selectedPendingPOData);
        this.model = new PendingPOInventory();
        this.model.Id = this.ItemDetails.Id;
        this.model.disc_max_amount = this.ItemDetails.total_disc_max_amount / this.selectedPendingPOData.NoOfUnitPerPacket;
        this.model.disc_max_amount = FunctionUtils.roundDecimal(this.model.disc_max_amount,2);
        this.model.disc_max_percent = this.ItemDetails.total_disc_max_percent;
        this.model.disc_min_amount = this.ItemDetails.total_disc_min_amount / this.selectedPendingPOData.NoOfUnitPerPacket;
        this.model.disc_min_amount = FunctionUtils.roundDecimal(this.model.disc_min_amount,2);
        this.model.disc_min_percent = this.ItemDetails.total_disc_min_percent;
        this.model.pnl_Max_percent = this.ItemDetails.total_pnl_Max_percent;
        this.model.pnl_max_Amount = this.ItemDetails.total_pnl_max_Amount / this.selectedPendingPOData.NoOfUnitPerPacket;
        this.model.pnl_max_Amount = FunctionUtils.roundDecimal(this.model.pnl_max_Amount,2);
        this.model.pnl_min_Amount = this.ItemDetails.total_pnl_min_Amount / this.selectedPendingPOData.NoOfUnitPerPacket;
        this.model.pnl_min_Amount = FunctionUtils.roundDecimal(this.model.pnl_min_Amount,2);
        this.model.pnl_min_percent = this.ItemDetails.total_pnl_min_percent;
         this.model.Sale_Price = this.ItemDetails.total_Sale_Price / this.selectedPendingPOData.NoOfUnitPerPacket;
         this.model.Sale_Price = FunctionUtils.roundDecimal(this.model.Sale_Price,2);
         this.model.Sale_BasePrice = this.ItemDetails.total_Sale_BasePrice / this.selectedPendingPOData.NoOfUnitPerPacket;
         this.model.Sale_BasePrice = FunctionUtils.roundDecimal(this.model.Sale_BasePrice,2)
         this.model.RoundUp=this.RoundOff;
    }
    calculateMinMaxSalePrice() {
      let cgstPer = this.selectedPendingPOData.CGSTPercentage;
      let igstPer = this.selectedPendingPOData.IGSTPercentage;
      let sgstPer = this.selectedPendingPOData.SGSTPercentage;
      const cessPer = this.selectedPendingPOData.Cess;
      let nonGstTax = this.selectedPendingPOData.NonGst_Tax;
      let revGst = 0
      let gstPer = this.selectedPendingPOData.GSTPercentage;
      let totalTax =0;
      let reverseTotalTax = 0;


      switch(this.selectedPendingPOData.GstTypeId){
        case TaxTypes.NonGST:{
          totalTax =  cessPer + nonGstTax;
          sgstPer =cgstPer =igstPer= gstPer =0;
          break;
        }
        case TaxTypes.ReverseCharge:{
          totalTax = cessPer;
          revGst=  gstPer;
          reverseTotalTax =revGst +cessPer;
          sgstPer =cgstPer =igstPer= gstPer =0;
          nonGstTax = 0;
          break;
        }
        default :{
          nonGstTax = 0;
          totalTax = gstPer + cessPer;
        }
      }
      this.selectedPendingPOData.totalTax = totalTax;
      if(this.selectedPendingPOData.IsTaxable){
        if(this.IsInclusive){
          const purchaseCost = this.selectedPendingPOData.PackedCost;
          const minPLAmount = this.ItemDetails.total_pnl_min_Amount;
          const  maxPLAmount = this.ItemDetails.total_pnl_max_Amount;
          const minPLPer = this.ItemDetails.total_pnl_min_percent;
          const minPLPerAmount = ((purchaseCost * minPLPer) / 100);
          const maxPLPer = this.ItemDetails.total_pnl_Max_percent;
          const maxPLPerAmount = ((purchaseCost * maxPLPer) / 100);
          const minDiscountAmount = this.ItemDetails.total_disc_min_amount;
          const maxDiscountAmount = this.ItemDetails.total_disc_max_amount;
          const minDiscountPer = this.ItemDetails.total_disc_min_percent;
          this.ProfitLossValue = (this.minmaxRadioBtnValue) ? (maxPLPerAmount + maxPLAmount): (minPLPerAmount + minPLAmount);
          this.purchaseCostWithProfit = purchaseCost + this.ProfitLossValue;
          this.purchaseCostWithProfit = FunctionUtils.roundDecimal(this.purchaseCostWithProfit,2)
          this.minDiscountPerAmount = ((this.purchaseCostWithProfit * minDiscountPer) / 100);
          this.minDiscountPerAmount = FunctionUtils.roundDecimal(this.minDiscountPerAmount,2);
          const maxDiscountPer = this.ItemDetails.total_disc_max_percent;
          this.maxDiscountPerAmount = ((this.purchaseCostWithProfit * maxDiscountPer) / 100);
          this.maxDiscountPerAmount = FunctionUtils.roundDecimal(this.maxDiscountPerAmount,2);
          this.Discount = (this.minmaxRadioBtnValue) ? (this.maxDiscountPerAmount + maxDiscountAmount): ( this.minDiscountPerAmount + minDiscountAmount);
         this.Discount = FunctionUtils.roundDecimal(this.Discount,2);
          this.SubTotal = (((purchaseCost + this.ProfitLossValue - this.Discount) * 100)/(100 + totalTax));
          this.SubTotal = FunctionUtils.roundDecimal(this.SubTotal,2);
          const revSubTotal = (((purchaseCost + this.ProfitLossValue -this.Discount) * 100)/(100 + reverseTotalTax));
          this.ReverseTax = ((revSubTotal * revGst)/100);
          this.ReverseTax = FunctionUtils.roundDecimal(this.ReverseTax,2);

        }else{
          const purchaseBaseCost = this.selectedPendingPOData.Purchase_BaseCost;
          const minPLAmount = this.ItemDetails.total_pnl_min_Amount;
          const  maxPLAmount = this.ItemDetails.total_pnl_max_Amount;
          const minPLPer = this.ItemDetails.total_pnl_min_percent;
          const minPLPerAmount = ((purchaseBaseCost * minPLPer) / 100);
          const maxPLPer = this.ItemDetails.total_pnl_Max_percent;
          const maxPLPerAmount = ((purchaseBaseCost * maxPLPer) / 100);
          const minDiscountAmount = this.ItemDetails.total_disc_min_amount;
          const maxDiscountAmount = this.ItemDetails.total_disc_max_amount;
          const minDiscountPer = this.ItemDetails.total_disc_min_percent;
          this.ProfitLossValue = (this.minmaxRadioBtnValue) ? (maxPLPerAmount + maxPLAmount): (minPLPerAmount + minPLAmount);
          this.purchaseCostWithProfit = purchaseBaseCost + this.ProfitLossValue;
          this.purchaseCostWithProfit = FunctionUtils.roundDecimal(this.purchaseCostWithProfit,2)
          this.minDiscountPerAmount = ((this.purchaseCostWithProfit * minDiscountPer) / 100);
          this.minDiscountPerAmount = FunctionUtils.roundDecimal(this.minDiscountPerAmount,2);
          const maxDiscountPer = this.ItemDetails.total_disc_max_percent;
          this.maxDiscountPerAmount = ((this.purchaseCostWithProfit * maxDiscountPer) / 100);
          this.maxDiscountPerAmount = FunctionUtils.roundDecimal(this.maxDiscountPerAmount,2);
          this.Discount = (this.minmaxRadioBtnValue) ? (this.maxDiscountPerAmount + maxDiscountAmount): ( this.minDiscountPerAmount + minDiscountAmount);
         this.Discount = FunctionUtils.roundDecimal(this.Discount,2);
          this.SubTotal = purchaseBaseCost + this.ProfitLossValue - this.Discount;
          this.SubTotal = FunctionUtils.roundDecimal(this.SubTotal,2);
          const revSubTotal = purchaseBaseCost + this.ProfitLossValue -this.Discount;
          this.ReverseTax = ((revSubTotal * revGst)/100);
          this.ReverseTax = FunctionUtils.roundDecimal(this.ReverseTax,2);
        }
        this.CGST = ((this.SubTotal * cgstPer)/100);
        this.CGST = FunctionUtils.roundDecimal(this.CGST,2)
        this.SGST = ((this.SubTotal * sgstPer)/100);
        this.SGST = FunctionUtils.roundDecimal(this.SGST,2)
        this.IGST = ((this.SubTotal * igstPer)/100);
        this.IGST = FunctionUtils.roundDecimal(this.IGST,2)
        this.GST = ((this.SubTotal * gstPer)/100);
        this.GST = FunctionUtils.roundDecimal(this.GST,2);
        this.Cess = ((this.SubTotal * cessPer)/100);
        this.Cess = FunctionUtils.roundDecimal(this.Cess,2);
        this.NonGstTax = ((this.SubTotal * nonGstTax)/100);
        this.NonGstTax = FunctionUtils.roundDecimal(this.NonGstTax,2);
      }else{
        const purchaseCost = (this.IsInclusive)?this.selectedPendingPOData.PackedCost:this.selectedPendingPOData.Purchase_BaseCost;
        const minPLAmount = this.ItemDetails.total_pnl_min_Amount;
        const  maxPLAmount = this.ItemDetails.total_pnl_max_Amount;
        const minPLPer = this.ItemDetails.total_pnl_min_percent;
        const minPLPerAmount = ((purchaseCost * minPLPer) / 100);
        const maxPLPer = this.ItemDetails.total_pnl_Max_percent;
        const maxPLPerAmount = ((purchaseCost * maxPLPer) / 100);
        const minDiscountAmount = this.ItemDetails.total_disc_min_amount;
        const maxDiscountAmount = this.ItemDetails.total_disc_max_amount;
        const minDiscountPer = this.ItemDetails.total_disc_min_percent;
        this.ProfitLossValue = (this.minmaxRadioBtnValue) ? (maxPLPerAmount + maxPLAmount): (minPLPerAmount + minPLAmount);
        this.purchaseCostWithProfit = purchaseCost + this.ProfitLossValue;
        this.purchaseCostWithProfit = FunctionUtils.roundDecimal(this.purchaseCostWithProfit,2)
        this.minDiscountPerAmount = ((this.purchaseCostWithProfit * minDiscountPer) / 100);
        this.minDiscountPerAmount = FunctionUtils.roundDecimal(this.minDiscountPerAmount,2);
        const maxDiscountPer = this.ItemDetails.total_disc_max_percent;
        this.maxDiscountPerAmount = ((this.purchaseCostWithProfit * maxDiscountPer) / 100);
        this.maxDiscountPerAmount = FunctionUtils.roundDecimal(this.maxDiscountPerAmount,2);
        this.Discount = (this.minmaxRadioBtnValue) ? (this.maxDiscountPerAmount + maxDiscountAmount): ( this.minDiscountPerAmount + minDiscountAmount);
       this.Discount = FunctionUtils.roundDecimal(this.Discount,2);
        this.SubTotal = purchaseCost + this.ProfitLossValue - this.Discount;
        this.SubTotal = FunctionUtils.roundDecimal(this.SubTotal,2);
        this.CGST =0;
        this.SGST = 0;
        this.IGST =0;
        this.GST = 0;
        this.Cess = 0;
        this.ReverseTax = 0;
        this.NonGstTax =0;
      }
      this.SalePrice = this.SubTotal + (this.GST + this.Cess + this.NonGstTax);
      this.SalePrice = FunctionUtils.roundDecimal(this.SalePrice,2);
      this.TotalWithoutRoundOff=this.SalePrice;
      this.calculateRoundOffAndTotal();
    //  this.ItemDetails.total_Sale_BasePrice= this.SubTotal;
    //  this.ItemDetails.total_Sale_Price = this.SalePrice;
  }
  calculateRoundOffAndTotal(){
    if(this.flagRoundOff){
      const totalAndRoundOffDetails=this.functionUtil.calculateRoundOff(this.TotalWithoutRoundOff);
      this.SalePrice = totalAndRoundOffDetails.roundOffTotal;
      this.ItemDetails.total_Sale_Price = this.SalePrice;
      this.ItemDetails.total_Sale_BasePrice= ((this.SalePrice*100)/(100+this.selectedPendingPOData.totalTax));
      this.ItemDetails.total_Sale_BasePrice=FunctionUtils.roundDecimal(this.ItemDetails.total_Sale_BasePrice,0);
      this.RoundOff = totalAndRoundOffDetails.roundOffValue;
     }else{
      const totalAndRoundOffDetails=this.functionUtil.calculateRoundOff(this.TotalWithoutRoundOff, this.RoundOff);
       this.SalePrice = totalAndRoundOffDetails.roundOffTotal;
       this.ItemDetails.total_Sale_Price = this.SalePrice;
       this.ItemDetails.total_Sale_BasePrice= ((this.SalePrice*100)/(100+this.selectedPendingPOData.totalTax));
       this.ItemDetails.total_Sale_BasePrice=FunctionUtils.roundDecimal(this.ItemDetails.total_Sale_BasePrice,2);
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
    onSavePendingPOApproval() {
    /*
     else if ((this.ItemDetails.total_disc_min_percent > this.ItemDetails.total_disc_max_percent) || (this.ItemDetails.total_disc_min_amount > this.ItemDetails.total_disc_max_amount)) {
            alert(Messsage.Invalid_Discount_Value_Msg);
            this.isLoading = false;
            return false;
        }
        && (this.Discount > 0)
    */
        this.isLoading = true;
        if ((this.ItemDetails.total_pnl_min_percent > this.ItemDetails.total_pnl_Max_percent) || (this.ItemDetails.total_pnl_min_Amount > this.ItemDetails.total_pnl_max_Amount)) {
            alert(Messsage.Invalid_Profit_Loss_Value_Msg);
            this.isLoading = false;
            return false;
        // }else if(this.ItemDetails.total_Sale_Price <= 0){
        //     alert(Messsage.Sale_Price_Grater);
        //     this.isLoading = false;
        //     return false;

        }else if((this.ProfitLossValue > 0) ) {
            this.postPendingPOApproval();
            return true;
         }else{
            if(confirm('profitLoss and discount value should be grater than 0')){
                this.postPendingPOApproval();
                return true;
            }
            this.isLoading = false;
            return false;
         }      
    }
    postPendingPOApproval(){
        this.setPendingPOModel();
        this.logService.log('PendingPOComponent', 'postPendingPOApproval()', 'model data details', this.model);
        this.isLoading = true;
        this.AllServices.pendingPOApproval(this.model).subscribe(
            data => {
                this.logService.log('PendingPOComponent', 'postPendingPOApproval()', 'onSuccess', 'data-', data);
                this.alertUtility.successAlert(Key_Name.SUBMIT);
                this.setDefaultValue();
                this.closeModal();
                this.IsSearchPendingPO = false;
                this.getPendingPoInventoryDetails();
                this.isLoading = false;

                return true
            },
            error => {
                this.isLoading = false;
                this.logService.error('PendingPOComponent', 'postPendingPOApproval()', 'onError', 'error-', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                return throwError(error)

            }
        )
    }

    closeModal() {
        this.IsOpenModal = false;
        this.closeBtn.nativeElement.click();
        /*
        this.poApproveButton.forEach((data1,i) => {
                data1.nativeElement.hidden = false;
        });
        */
    }
    ngOnDestroy(){
        this.functionUtil.closeModal(this.closeBtn);
      }

}
