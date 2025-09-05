import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { AllService, PagerService, LogService } from 'app/_services';
import {
    LoginData, PurchaseOrdersDetails, PurchaseOrders, POListDetails, AddToInventory,
    AddToInventoryProductDetails, WarehouseDetails, RackDetails
    , WarehouseRack, PoListWarehouseDetails, ProductWarehouseDetails, DamageQty, DamageQtyReportGroup, PODetails, OrganisationDetails, GstRate
} from 'app/_models';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { map } from 'underscore';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { Status_Array, Key_Name, Messsage, PageNo, ROW_COUNT, File_Size_Limit, currency, BaseServiceAPI, PageOrientation, ServerBaseUrl, ThermalPrinterPageSize, PageSize, Status_Code, TaxTypes } from 'app/constants/AllConstrants'
import { HttpEventType } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';
import { throwError } from 'rxjs';
import { isNumeric } from 'rxjs/internal/util/isNumeric';
@Component({
    moduleId: module.id,
    templateUrl: 'purchaseOrder.component.html',
    providers: [DatePipe],
    styleUrls:['purchaseOrder.component.scss']
})

export class PurchaseOrderComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @ViewChild('damageReportCloseBtn', { static: false }) damageReportCloseBtn: ElementRef;
    @ViewChild('getDamageCloseBtn', { static: false }) getDamageCloseBtn: ElementRef;
    @ViewChild('addToInventoryModel', { static: false }) addToInventoryModel: ElementRef;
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
    @ViewChildren('status') status: QueryList<ElementRef>;
    @ViewChildren('packedQty') ReceivedPackedQty: QueryList<ElementRef>;
    @ViewChildren('looseQty') ReceivedLooseQty: QueryList<ElementRef>;
    @ViewChildren('dmgPackedQty') DamagedPackedQty: QueryList<ElementRef>;
    @ViewChildren('dmgLooseQty') DamagedLooseQty: QueryList<ElementRef>;
    @ViewChildren('actualPrice') actualPrice: QueryList<ElementRef>;
    @ViewChild('modalBox', { static: false }) modalBox: ElementRef;
    @ViewChild('addToleranceMsgModel', { static: false }) addToleranceMsgModel: ElementRef;
    @ViewChild('closeBtn1', { static: false }) closeBtn1: ElementRef;
    @ViewChild('closeBtn2', { static: false }) closeBtn2: ElementRef;
    @ViewChild('toleranceMsg', { static: false }) toleranceMsg: ElementRef;
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    @ViewChild('addExpiryManufactureDateModel', { static: false }) addExpiryManufactureDateModel: ElementRef;
    @ViewChildren('popUpReadMoreDiv') popUpReadMoreDiv: QueryList<ElementRef>;
    @ViewChildren('popUpProdDetailDiv') popUpProdDetailDiv: QueryList<ElementRef>;
    @ViewChild('ZoomImgCloseBtn', { static: false }) ZoomImgCloseBtn: ElementRef;
    @ViewChild('invoiceTypeModalBtn', { static: false }) invoiceTypeModalBtn: ElementRef;
    @ViewChild('closeInvoiceTypeModalBtn', { static: false }) closeInvoiceTypeModalBtn: ElementRef;
    @ViewChild('discountModalBtn', { static: false }) discountModalBtn: ElementRef;
    @ViewChild('dtContents', { static: false }) dtContents: ElementRef;
    @ViewChild('disAmount', { static: false }) disAmount: ElementRef;
    @ViewChild('disPer', { static: false }) disPer: ElementRef;
    @ViewChild('disPerAmount', { static: false }) disPerAmount: ElementRef;
    @ViewChild('closeDisModalBtn', { static: false }) closeDisModalBtn: ElementRef;
    @ViewChildren('taxEle') taxEle: QueryList<ElementRef>;
    startDate: Date;
    minDate: Date;
    maxDate: Date;
    selectUndefinedOptionValue: any;
    model = new PurchaseOrders();
    DamageQtyModel: DamageQty[] = [];
    pager: any = {};
    isLoading: boolean;
    purchaseOrderDetails: PurchaseOrdersDetails[] = [];
    purchaseOrderDetailsList: POListDetails[];
    PurchaseOrderDetailsAllList: POListDetails[];
    pagedItems: PurchaseOrdersDetails[];
    message: any;
    logdata = new LoginData();
    private stringUtility = new StringUtility();
    private alertUtility = new AlertUtility();
    isPurchaseOpen: boolean;
    isPurchaseDetails: boolean;
    isOpenWareHouseDetail = false;
    hideMe: any = {};
    totalReceiveQty = 0;
    CGST: number;
    IGST: number;
    SGST: number;
    GST: number;
    subTotal = 0;
    PromoDiscount = 0;
    Discount = 0;
    GrandTotal = 0;
    totalTextPrice = 0;
    PODetailsModel = new AddToInventory();
    form: FormGroup;
    productArray: AddToInventoryProductDetails[] = [];
    productObj = new AddToInventoryProductDetails();
    masterSelected: boolean;
    WareHouseDetails: WarehouseDetails[];
    RackDetails: RackDetails[];
    isOpenRackDetails: boolean;
    filterPO: PurchaseOrdersDetails[];
    RackRows: any[];
    RackCols: any[];
    open: boolean;
    WarehouseId: any[];
    RackId: any[];
    NoOfRows: any[];
    NoOfCols: any[];
    productWarehouseObj = new ProductWarehouseDetails();
    productWarehouseDetails: ProductWarehouseDetails[] = [];
    warehouseRackObj = new WarehouseRack();
    warehouseRack: WarehouseRack[] = [];
    poListWarehouseObj = new PoListWarehouseDetails();
    poListWarehouseDetails: any[] = [];
    IstoleranceVisible: boolean;
    totalDeliveredQty: number;
    selectedIndex: number;
    DeliveredText: string;
    selectProductCode: string;
    mPageNo: number;
    totalPackedQty = 0;
    totalLooseQty = 0;
    date: Date = new Date();
    today: String;
    IsManufactureAndExpiryDateInValid: boolean;
    IsAddToInventoryLoading: boolean;
    IsReportingDamageQty: boolean;
    DamageQtyReportingProducts: POListDetails[] = [];
    poListmessage: string;
    fileData: File[] = [];
    IsSearchPO: boolean;
    DamageQtyReportResponse: any;
    images: any;
    currency: currency;
    damageQtyReportDetails: DamageQtyReportGroup[];
    damageImgUrl: string;
    orgDetails: OrganisationDetails = null;
    pageSize:any;
    batchId = '';
    Cess: number = 0;
    NonGstTax: number = 0;
    ReverseTax = 0;
    IsTaxable = true;
    IsInclusive = false;
    SelectedPOListDetails: POListDetails;
    SelectedPOListDetailsIndex: number;
    dtRadioBtnValue: number;
    dtTotalRadioBtnValue: number;
    IsIntraState: boolean;
    TotalWithoutRoundOff: number = 0;
    flagRoundOff: boolean = true;
    RoundOff: number = 0;
    IsAllCheckboxNotVisible: boolean;
    IsShowOrgLogo: boolean;
    constructor(
        private AllService: AllService,
        public formBuilder: FormBuilder,
        private pagerService: PagerService,
        private logService: LogService,
        private functionUtil: FunctionUtils,
        private datePipe: DatePipe,
    ) {
    }


    ngOnInit() {
        this.pageSize= PageSize;
        this.damageQtyReportDetails = [];
        this.purchaseOrderDetails = [];
        this.mPageNo = PageNo;
        this.masterSelected = false;
        this.hideMe = {};
        this.isPurchaseDetails = false;
        this.isPurchaseOpen = true;
        this.isLoading = false;
        this.message = '';
        this.IsSearchPO = false;
        this.getPurchaseOrderDetails();
        this.isOpenWareHouseDetail = false;
        this.isOpenRackDetails = false;
        this.CGST = 0;
        this.IGST = 0;
        this.subTotal = 0;
        this.SGST = 0;
        this.totalTextPrice = 0;
        this.GrandTotal = 0;
        this.RoundOff = 0;
        this.flagRoundOff = true;
        this.TotalWithoutRoundOff=0;
        this.Discount = 0;
        this.PromoDiscount = 0;
        this.DeliveredText = Key_Name.Delivered;
        this.selectProductCode = '';
        this.getWareHouseDetails();
        this.today = this.date.toISOString().substr(0, 10);
        this.startDate = new Date();
        this.minDate = new Date(2018, 0, 1);
        this.maxDate = new Date(2021, 0, 1);
        //  this.getDamageQty();
        this.currency = FunctionUtils.getCurrency();
        this.getOrgDetails();
    }

    getPurchaseOrderDetails(pageNumber: number = PageNo, rowCount: number = ROW_COUNT) {
        if (pageNumber === 1) {
            this.isLoading = true;
            this.purchaseOrderDetails = [];
            this.filterPO = [];
            this.message = this.stringUtility.loadingMessage;
        }
        this.AllService.GetPurchaseOrdersDetails(pageNumber, rowCount).subscribe(
            data => {
                this.message = (pageNumber === 1) ? this.stringUtility.waitingMessage : '';
                if (data.length > 0) {
                    this.logService.log('PurchaseOrderComponent', 'getPurchaseOrderDetails(rowcount>10)', 'onSucess data-', data)
                    const proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new PurchaseOrdersDetails(item));
                        }
                    });
                    proarry.map(data1 => {
                        data1.StatusCode = this.functionUtil.getPOStatusCode(data1.Status);
                    });
                    this.purchaseOrderDetails = [...this.purchaseOrderDetails, ...proarry];
                    //  this.purchaseOrderDetails.sort(this.functionUtil.sortPODetailsByStatusAndDate);
                    this.logService.log('PurchaseOrderComponent', 'getPurchaseOrderDetails(rowcount>10)', ' data in local array-', this.purchaseOrderDetails)
                    if (!this.IsSearchPO) {
                        this.filterPO = [...this.purchaseOrderDetails];

                        const pageNo = this.pager.currentPage || 1;
                        this.setPage(pageNo);
                    }
                    //  }

                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.getPurchaseOrderDetails(this.mPageNo, ROW_COUNT);
                    } else {
                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }

                } else {
                    this.logService.log('PurchaseOrderComponent', 'getPurchaseOrderDetails(rowcount>10)', ' onSuccess  data -', data)
                    this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.log('PurchaseOrderComponent', 'getPurchaseOrderDetails(rowcount>10)', ' onError-', 'error details-', error)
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

    SearchPurchaseOrder(value) {
        if (!value) {
            this.IsSearchPO = false;
            this.filterPO = this.purchaseOrderDetails;
        } else {
            this.IsSearchPO = true;
            this.filterPO = [];
            this.filterPO = this.purchaseOrderDetails.filter((item) => {
                return ((new RegExp(value, 'i').test(item.OrderNo)) || (new RegExp(value, 'i').test(item.SupplierName)) ||
                    (new RegExp(value, 'i').test(item.ContactNo)) || (new RegExp(value, 'i').test(item.ContactPerson))
                    || (new RegExp(value, 'i').test(item.SupplierEmailId)));
            });
        }
        if (!this.filterPO.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else {
            this.message = '';
        }
        this.setPage(1);
    }

    getPurchaseOrderDetailsList(data1, printType: string = null,pageNumber: number = PageNo, rowCount: number = ROW_COUNT ) {
        this.isLoading = true;
        this.IsReportingDamageQty = false;
        this.IsAddToInventoryLoading = false;
        this.PODetailsModel = new AddToInventory();
        const poDetail = {...data1};
        this.damageQtyReportDetails = [];
        this.model = poDetail;
        this.model.SupplierAddress = {...poDetail.SupplierAddress};
        this.IsIntraState = this.orgDetails.Address.StateId === this.model.SupplierAddress.StateId;
        this.poListWarehouseObj.index = 0;
        const orderId = poDetail.OrderNo;
        this.getDamageQty(orderId)
        this.poListmessage = this.stringUtility.loadingMessage;
        this.isPurchaseDetails = true;
        this.isPurchaseOpen = false;
        this.AllService.GetPurchaseOrderDetailsList(orderId,pageNumber, rowCount).subscribe(
            data => {
                this.logService.log('PurchaseOrderComponent', 'GetPurchaseOrderDetailsList(' + orderId + ')', 'onSuccess', data);

                if (data.length > 0) {
                    const proarry:POListDetails[] = [];
                    this.purchaseOrderDetailsList = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new POListDetails(item));
                        }
                    });
                    proarry.map(data1 => {
                        data1.StatusCode = this.functionUtil.getPOStatusCode(data1.Status);
                    });
                    this.purchaseOrderDetailsList = proarry;
                    if (printType)
                        this.printPO(printType)
                    //   this.purchaseOrderDetailsList.sort(this.functionUtil.sortProductByStatusAndName);
                    this.logService.log('PurchaseOrderComponent', 'GetPurchaseOrderDetailsList(' + orderId + ')', 'onSuccess', 'data in localarray', this.purchaseOrderDetailsList);
                    //    this.calculateTotalPrice();
                    this.productWarehouseDetails = [];
                    this.poListWarehouseDetails = [];
                    this.IsManufactureAndExpiryDateInValid = true;
                    this.DamageQtyReportingProducts = this.purchaseOrderDetailsList.filter(products => (products.StatusCode > 1));
                    this.setDefaultWarehouseRackList();
                    this.PurchaseOrderDetailsAllList=[...this.purchaseOrderDetailsList];
                    /*
                    this.purchaseOrderDetailsList.map(data11 => {
                        const status: string = data11.Status;
                        data11.StatusArray = Status_Array.filter(value => value !== status);
                       // this.poListDetails.push(data11);
                    });
                    */
                    this.isLoading = false;
                    this.poListmessage = '';
                    this.productArray = [];
                    this.totalReceiveQty = 0;
                    this.totalPackedQty = 0;
                    this.totalLooseQty = 0;
                } else {
                    this.logService.warn('PurchaseOrderComponent', 'GetPurchaseOrderDetailsList(' + orderId + ')', 'onSuccess', 'data is empty');
                    this.poListmessage = this.stringUtility.unAvailableMessage;
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.error('PurchaseOrderComponent', 'GetPurchaseOrderDetailsList(' + orderId + ')', 'onError()', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.poListmessage = this.stringUtility.errorMessage;
                return throwError(error);
            });
    }

    setPage(page: number) {
        if (this.filterPO.length) {
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.filterPO.length, page);
        this.pagedItems = this.filterPO.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }

    onClickIsInclusive(){
    //   this.calculateTotalPrice();
    //   this.updateTaxDetails();
    }

    setDefaultWarehouseRackList() {
        this.purchaseOrderDetailsList.forEach((data2, k) => {
            this.poListWarehouseObj = new PoListWarehouseDetails();
            this.poListWarehouseObj.index = k;
            this.poListWarehouseObj.items = [];
            this.poListWarehouseObj.productId = data2.ProductID;
            this.poListWarehouseObj.productWarehouse = [];
            this.poListWarehouseObj.remainingQty = data2.ReceiveQty;
            this.poListWarehouseObj.IsAddWarehouse = false;
            this.poListWarehouseObj.savedItem = 0;
            this.poListWarehouseObj.addedItem = 0;
            this.poListWarehouseObj.noOfUnitPerPacket = data2.NoOfUnitPerPacket;
            this.poListWarehouseObj.remaningpackedQty = data2.ReceivedPackedQuantity;
            this.poListWarehouseObj.remaninglooseQty = data2.ReceivedLooseQuantity;
            this.poListWarehouseObj.IsPackage = data2.IsPackaged;
            this.poListWarehouseDetails.push(this.poListWarehouseObj);

        });
    }
    onBillDateChange(date) {
        this.PODetailsModel.BillDate = new Date(date + "UTC");
    }

    getOrgDetails() {
        this.AllService.getOrgDetails().subscribe(
            data => {
                if (data != null) {
                    this.logService.log('PurchaseOrderComponent', 'getOrgDetails()', 'onSuccess', data)
                    const orgDetails = Object.assign(new OrganisationDetails(data));
                    this.orgDetails = orgDetails;
                }else{
                    this.logService.warn('PurchaseOrderComponent', 'getOrgDetails()', 'onSuccess', data)
                }
                return true;
            },
            error => {
                this.logService.error('PurchaseOrderComponent', 'getOrgDetails()', 'onError', error)
                return throwError(error);
            });
    }

    getWareHouseDetails() {
        this.AllService.getWareHouses().subscribe(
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
        this.AllService.getWareHousesRacks(id).subscribe(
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


    getDamageQty(orderId?: string) {
        this.AllService.getDamageQty(orderId).subscribe(data => {
            this.logService.log('PurchaseOrderComponent', 'getDamageQty()', 'onSuccess-', data);
            this.damageQtyReportDetails = [];
            const proarry = [];
            map(data, (item, i) => {
                if (item) {
                    proarry.push(new DamageQtyReportGroup(item));
                }
            });
            this.damageQtyReportDetails = proarry;

            this.logService.log('PurchaseOrderComponent', 'getDamageQty()', 'data in local array-', this.damageQtyReportDetails);

            return true;
        },
            error => {
                this.logService.error('PurchaseOrderComponent', 'getDamageQty()', 'onError-', error);
                return throwError(error);
            })
    }

    setDefaultValue() {
        this.warehouseInput.nativeElement.value = '';
        this.rackInput.nativeElement.value = '';
        this.rowsInput.nativeElement.value = '';
        this.colsInput.nativeElement.value = '';

    }
    calculateTotalReceiveQty() {
        const receiveQty = [0];
        const packedQty = [0];
        const looseQty = [0];
        this.productArray.forEach((item) => {
            receiveQty.push(item.TotalReceiveqty);
            packedQty.push(item.TotalPackedQty);
            looseQty.push(item.TotalLooseQty);
        });

        this.totalReceiveQty = receiveQty.reduce((a, b) => a + b);
        this.totalPackedQty = packedQty.reduce((a, b) => a + b);
        this.totalLooseQty = looseQty.reduce((a, b) => a + b);       
        if(!this.productArray.length){
            this.RoundOff=0;
            this.flagRoundOff = true;
        }
    }

updateDiscountAmount(){
    this.purchaseOrderDetailsList.forEach((item, i) => {
    if(item.Discount_Percentage > 0){
        item.Discount_Amount = ((item.Actual_BasePrice * item.Discount_Percentage)/100)
      }else{
        item.Discount_Amount = item.Discount_PerQty *item.ReceiveQty;
      }

     item.Discount_Amount = FunctionUtils.roundDecimal(item.Discount_Amount,2);
    })
}
    calculateTotalPrice() {
        const receiveQty = [0];
        const subTotal = [0];
        const sgst = [0];
        const cgst = [0];
        const igst = [0];
        const gst = [0];
        const cess = [0];
        const nonGstTax = [0];
        const deliveredQty = [0];
        const reverseTax=[0];
        const discount = [0];      
        this.purchaseOrderDetailsList.forEach((item, i) => {
            if (item.IsSelected) {
                let cgstPer=item.CGST_Percentage;
                let sgstPer=item.SGST_Percentage;
                let igstPer=item.IGST_Percentage;
                let gstPer=item.GST_Percentage;
                let cessPer=item.CESS_Percentage;
                let nonGstPer=item.NonGst_Tax;
                if(!this.IsTaxable){
                   cgstPer=0;
                   sgstPer=0;
                   igstPer=0;
                   gstPer=0;
                   cessPer=0;
                   nonGstPer=0;
                }
                // const cost=(this.IsInclusive)?item.ActualPrice:item.Actual_BasePrice;
                const cost= item.Actual_BasePrice;
                const taxDetails = this.functionUtil.calculateTaxandSubtotal(cost, cgstPer, sgstPer, igstPer,gstPer,cessPer,nonGstPer,item.Discount_Amount,this.IsInclusive,item.GstTypeId)
                const receiveQtyValue = item.ReceiveQty;
                // item.Actual_BasePrice = taxDetails.basePrice;
                item.CGST_Amount = taxDetails.cgstValue;
                item.SGST_Amount = taxDetails.sgstValue;
                item.IGST_Amount = taxDetails.igstValue;
                item.GST_Amount = taxDetails.gstValue;
                item.Cess_Amount = taxDetails.cessValue;
                item.Tax_Amount = taxDetails.nonGstTaxValue;
                item.SubTotal = taxDetails.subTotal;
                const totalTax = item.GST_Amount + item.Tax_Amount + item.Cess_Amount;
                // item.ActualPrice = item.SubTotal - item.Discount_Amount + totalTax;
                //  const deliveredQtyValue = item.DeliveredQty;
                receiveQty.push(receiveQtyValue);
                //    deliveredQty.push(deliveredQtyValue);
                sgst.push(taxDetails.sgstValue);
                cgst.push(taxDetails.cgstValue);
                igst.push(taxDetails.igstValue);
                gst.push(taxDetails.gstValue);
                cess.push(taxDetails.cessValue);
                nonGstTax.push(taxDetails.nonGstTaxValue);
                subTotal.push(taxDetails.subTotal);
                reverseTax.push(taxDetails.reverseGstValue);
                discount.push(item.Discount_Amount)
            }
        });
        const totalTaxAndPriceDetails = this.functionUtil.calculateTotalPriceandTax(cgst, sgst, igst,gst,cess,nonGstTax, subTotal, discount,reverseTax);
        // this.totalDeliveredQty = deliveredQty.reduce((a, b) => a + b);
        this.CGST = totalTaxAndPriceDetails.cgstValue;
        this.SGST = totalTaxAndPriceDetails.sgstValue;
        this.IGST = totalTaxAndPriceDetails.igstValue;
        this.Cess = totalTaxAndPriceDetails.cessValue;
        this.Discount = totalTaxAndPriceDetails.discounts;
        this.ReverseTax =  totalTaxAndPriceDetails.reverseTaxValue;
        this.NonGstTax = totalTaxAndPriceDetails.nonGstTaxAmount;
        this.subTotal = totalTaxAndPriceDetails.subTotals;
        this.totalTextPrice = totalTaxAndPriceDetails.gstValue;
        this.GrandTotal = totalTaxAndPriceDetails.grandTotalWithoutRoundOff;
        this.TotalWithoutRoundOff=this.GrandTotal;
        this.calculateRoundOffAndTotal();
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
    private onQtyChange(index) {
        this.selectedIndex = index
        this.purchaseOrderDetailsList.map((item, i) => {
            if (i === index) {
                item.IsTolerangeMsg = false;
                const packedQty = item.ReceivedPackedQuantity;
                const looseQty = item.ReceivedLooseQuantity;
                const noOfUnitPerPacket = item.NoOfUnitPerPacket;
                const newReceiveQty = ((packedQty * noOfUnitPerPacket) + looseQty);
                if (newReceiveQty > 0) {
                    this.poListWarehouseDetails[index].receiveQty = item.ReceiveQty;
                    this.poListWarehouseDetails[index].receivedPackedQty = item.ReceivedPackedQuantity;
                    this.poListWarehouseDetails[index].receivedLooseQty = item.ReceivedLooseQuantity;
                    const eachItemPriceWithTax = item.Rate
                    const orderItem = item.Orderqty;
                    const tolerancePrcent = item.TolerancePercentage;
                    let itemPriceWithTax = eachItemPriceWithTax * newReceiveQty;
                    itemPriceWithTax = FunctionUtils.roundDecimal(itemPriceWithTax, 2);
                    item.ReceiveQty = newReceiveQty;
                    item.ActualPrice = itemPriceWithTax;
                    item.Actual_BasePrice = item.BasicRate * newReceiveQty;
                    item.Actual_BasePrice = FunctionUtils.roundDecimal(item.Actual_BasePrice,2); 
                    const deliveredQty = item.DeliveredQty;
                    const totalDeliveredQty = deliveredQty + newReceiveQty;
                    item.TolerenceMessage = '';
                    if (totalDeliveredQty > orderItem) {
                        let increaseprcent = ((totalDeliveredQty - orderItem) * 100) / orderItem;
                        increaseprcent = FunctionUtils.roundDecimal(increaseprcent, 2);
                        if (increaseprcent > tolerancePrcent) {
                            alert('tolerance level ' + tolerancePrcent + '% ' + '   exceed' + increaseprcent + '%');
                            item.IsTolerangeMsg = true;
                            this.openToleranceMsgModal(index);
                        } else {
                            item.IsTolerangeMsg = false;
                        }
                    }
                } else {
                    item.ReceiveQty = 0;
                    item.ActualPrice = 0;
                    item.Actual_BasePrice = 0;
                }

            }
        });
        this.updateDiscountAmount()
          // this.calculateTotalPrice();

    }

    onChangeDamagePackedQty(index, inputValue) {
        let value = +inputValue
        if (FunctionUtils.IsPositiveInteger(value) || (value > -1)) {
            const totalDeliveredPackedQty = this.DamageQtyReportingProducts[index].TotalOrder_Packed_Quantity;
            if (value > totalDeliveredPackedQty) {
                alert('Damage qty should be less than order qty.');
                value = totalDeliveredPackedQty;
            }
            this.DamageQtyReportingProducts[index].damagePackedQty = value;
        } else {
            value = 0;
            alert(Messsage.Invalid_Integer);
            this.DamageQtyReportingProducts[index].damagePackedQty = value;

        }
        this.DamagedPackedQty.forEach((data1, k) => {
            if (k === index) {
                data1.nativeElement.value = value;
            }
        });
    }

    onChangeDamageLooseQty(index, inputValue) {
        let looseQty = +inputValue
        if (FunctionUtils.IsInteger(looseQty) && looseQty > -1) {
            const noOfUnitPerPkt = this.DamageQtyReportingProducts[index].NoOfUnitPerPacket;
            const deliveredQty = this.DamageQtyReportingProducts[index].Orderqty;
            if (looseQty >= noOfUnitPerPkt) {
               // alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPkt)
                let val1 = Math.floor(looseQty / noOfUnitPerPkt);
                const packedQty = this.DamageQtyReportingProducts[index].damagePackedQty;
                const totalQty = looseQty + (packedQty * noOfUnitPerPkt);
                looseQty = (looseQty % noOfUnitPerPkt);
                if (totalQty > deliveredQty) {
                    alert('damage qty should be less than order qty');
                    val1 = this.DamageQtyReportingProducts[index].TotalDeliver_Packed_Quantity;
                    looseQty = this.DamageQtyReportingProducts[index].TotalOrder_Loose_Quantity;
                }
                this.DamageQtyReportingProducts[index].damagePackedQty += val1;
                this.DamageQtyReportingProducts[index].damageLooseQty = looseQty;
            } else
                this.DamageQtyReportingProducts[index].damageLooseQty = looseQty;
        } else {
            looseQty = 0;
            alert(Messsage.Invalid_Integer);
            this.DamageQtyReportingProducts[index].damageLooseQty = 0;
        }
        this.DamagedLooseQty.forEach((data1, k) => {
            if (k === index) {
                data1.nativeElement.value = looseQty;
            }
        });
    }

    onChangeReceivedPackedQty(index, inputValue) {
        this.selectedIndex = index
        inputValue=FunctionUtils.roundDecimal(inputValue,3);
        let value = +inputValue
        // if (FunctionUtils.IsPositiveInteger(value) || (value > -1)) {
        if (value >= 0) {
            this.purchaseOrderDetailsList[index].ReceivedPackedQuantity = +inputValue;
        } else {
            value = 0;
            alert(Messsage.Invalid_Integer);
            this.purchaseOrderDetailsList[index].ReceivedPackedQuantity = value;

        }
        this.ReceivedPackedQty.forEach((data1, k) => {
            if (k === index) {
                data1.nativeElement.value = value;
            }
        });
        this.onQtyChange(index);
    }
    onChangeReceiveLooseQty(index, inputValue) {

        this.selectedIndex = index
        inputValue=FunctionUtils.roundDecimal(inputValue,3);
        let looseQty = +inputValue;
        // if (FunctionUtils.IsInteger(looseQty) && looseQty > -1) {
        if (looseQty >= 0) {
            const noOfUnitPerPkt = this.purchaseOrderDetailsList[index].NoOfUnitPerPacket;
            if (looseQty >= noOfUnitPerPkt) {
             //   alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPkt)
                const val1 = Math.floor(looseQty / noOfUnitPerPkt);
                this.purchaseOrderDetailsList[index].ReceivedPackedQuantity += val1;
                looseQty = (looseQty % noOfUnitPerPkt);
                this.purchaseOrderDetailsList[index].ReceivedLooseQuantity = looseQty;
            } else
                this.purchaseOrderDetailsList[index].ReceivedLooseQuantity = looseQty;
        } else {
            looseQty = 0;
            alert(Messsage.Invalid_Integer);
            this.purchaseOrderDetailsList[index].ReceivedLooseQuantity = 0;

        }
        this.ReceivedLooseQty.forEach((data1, k) => {
            if (k === index) {
                data1.nativeElement.value = looseQty;
            }
        });
        this.onQtyChange(index)
    }

  onActualPriceChange(index, data) {

    let actualBasicPrice = 0;

    const value = +data;
    if ( FunctionUtils.IsPositiveNum(value)) {//value &&

      this.purchaseOrderDetailsList.map((item, i) => {

        if (i === index) {           
            actualBasicPrice = FunctionUtils.roundDecimal(value, 2);
            const totalTax = item.GST_Percentage+item.CESS_Percentage+item.NonGst_Tax;         
          if (this.IsInclusive) {
            actualBasicPrice = ((actualBasicPrice * 100) / (100 + totalTax));
          }
          const receiveQty = item.ReceiveQty;
          const eachItemPrice = actualBasicPrice / receiveQty;
          item.BasicRate = eachItemPrice;
          item.PackedBaseRate = eachItemPrice * item.NoOfUnitPerPacket;
          item.PackedBaseRate = FunctionUtils.roundDecimal(item.PackedBaseRate,2);
        //   const totalTax = item.GST_Percentage+item.CESS_Percentage+item.NonGst_Tax;
          item.Actual_BasePrice = actualBasicPrice;
          const totalTaxAmount = (actualBasicPrice * totalTax)/100;
          item.ActualPrice = actualBasicPrice + totalTaxAmount;
          item.ActualPrice = FunctionUtils.roundDecimal(item.ActualPrice,2);
          item.Rate = item.ActualPrice/receiveQty;
          item.PackedRate = item.Rate * item.NoOfUnitPerPacket;
          item.Rate = FunctionUtils.roundDecimal(item.Rate,2);
          item.PackedRate = FunctionUtils.roundDecimal(item.PackedRate,2);
        }
      });
      this.updateDiscountAmount()
  //    this.calculateTotalPrice();
    } else {
        actualBasicPrice = this.purchaseOrderDetailsList[index].Actual_BasePrice;
      alert(Messsage.Invalid_Numeric_Msg);
    }
    this.actualPrice.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = actualBasicPrice;
      }
    });
  }

  onClickTax(data,index){
    if ((data.Status === 'Delivered') || (data.Status === 'Short Closed')){
        return false;
    } else if( data.IsSelected || this.purchaseOrderDetailsList[index].GstTypeId == TaxTypes.Exempted || this.purchaseOrderDetailsList[index].GstTypeId == TaxTypes.NillRated || this.purchaseOrderDetailsList[index].GstTypeId == TaxTypes.ZeroRated){
        alert(Messsage.GstType_NilRated_Exempted_ZeroRated); 
        return false;
    } 
    this.purchaseOrderDetailsList.map((data, i) =>
    {
       data.IsTaxEdit = (i === index);
      
    });
  }
  onChangeTax(index,value,gstTypeId){
    let newTax = 0;
    const taxPer = +value;
    if ( FunctionUtils.IsPositiveNum(value) && taxPer > -1) {
    this.purchaseOrderDetailsList.map((item, i) => {
      if (i === index) {
        newTax = taxPer;
      switch(item.GstTypeId){
        case TaxTypes.NonGST:{
          item.NonGst_Tax = newTax;
          break;
        }
        default :{
          item.GST_Percentage = newTax;
          if(this.IsIntraState){
            item.CGST_Percentage =item.SGST_Percentage =FunctionUtils.roundDecimal((newTax/2),2);
            item.IGST_Percentage = 0;
          }else{
            item.CGST_Percentage =item.SGST_Percentage =0;
            item.IGST_Percentage = newTax;
          }
         
        
          break;
        }
      }
      item.IsTaxEdit = false;
  const TotalTax = this.functionUtil.calculateTotalTaxPercentage(item.GstTypeId, item.GST_Percentage, item.CESS_Percentage, item.NonGst_Tax);
      if (this.IsInclusive) {
        item.Actual_BasePrice = ((item.ActualPrice * 100) / (100 + TotalTax));
        // item. = item.BasePricePerUnit * item.noOfUnitPerPacket;
        item.Actual_BasePrice = FunctionUtils.roundDecimal(item.Actual_BasePrice, 2);
      } else {
        item.ActualPrice = (item.Actual_BasePrice + ((item.Actual_BasePrice * TotalTax) / 100));
        // item.ActualPrice = item.PurchaseCostPerUnit * item.noOfUnitPerPacket;
        item.ActualPrice = FunctionUtils.roundDecimal(item.ActualPrice, 2);
      }
    
    }
    });

  }else{
   newTax =(gstTypeId == TaxTypes.NonGST)?this.purchaseOrderDetailsList[index].NonGst_Tax:this.purchaseOrderDetailsList[index].GST_Percentage;;
    alert(Messsage.Invalid_Numeric_Msg);

  }
  this.taxEle.forEach((data1, k) => {
    if (k === index) 
      data1.nativeElement.value = newTax;
    
  });
 

  }
    setProductObj(data) {
        const product: POListDetails ={...data}
        this.productObj = new AddToInventoryProductDetails();
        this.productObj.ActualPrice = product.ActualPrice;
        this.productObj.Actual_BasePrice = product.Actual_BasePrice;
        this.productObj.DeliveryStatus = this.checkStatus(data, product.DeliveredStatus);
        this.productObj.ProductID = product.ProductID;
        this.productObj.TotalReceiveqty = product.ReceiveQty;
        this.productObj.TotalPackedQty = product.ReceivedPackedQuantity;
        this.productObj.TotalLooseQty = product.ReceivedLooseQuantity;
        this.productObj.CGST_Percentage = product.CGST_Percentage;
        this.productObj.SGST_Percentage = product.SGST_Percentage;
        this.productObj.IGST_Percentage = product.IGST_Percentage;
        this.productObj.GST_Percentage = product.GST_Percentage;
        this.productObj.CESS_Percentage = product.CESS_Percentage;
        this.productObj.Discount = product.Discount_Amount;
        this.productObj.NonGst_Tax = product.NonGst_Tax;
        this.productObj.Discount_Percentage = product.Discount_Percentage;
        this.productObj.WarehouseDetails = [];
        this.productObj.Tolerence_Breach_Message = product.TolerenceMessage;
        return this.productObj
    }

    getDelivedButtonText() {
        if (this.productArray.length === this.purchaseOrderDetailsList.length) {
            this.DeliveredText = Key_Name.Delivered_All;
            this.masterSelected = true;
        } else {
            this.masterSelected = false;
            this.DeliveredText = Key_Name.Delivered;
        }
    }
    // Add and Remove items in productArray when checkbox click

    onSelectOneCheckbox(ev, data, index) {
        const item:POListDetails = {...data};
        if(item.ReceiveQty <= 0){
            ev.target.checked = false;
          //  this.purchaseOrderDetailsList[index].
          data.IsSelected = false;
            return alert(Messsage.Qty_GreaterThan_Zero)
        }

        const obj = this.setProductObj(item);
        if (ev.target.checked) {
            this.purchaseOrderDetailsList[index].IsManufactureExpiryVisible = true;
            this.purchaseOrderDetailsList[index].IsManufactureDateInValid = true;
            this.purchaseOrderDetailsList[index].IsExpiryDateInValid = true;
            this.purchaseOrderDetailsList[index].IsBatchNoVisible = true;
            this.purchaseOrderDetailsList[index].IsTaxEdit = false;
            this.openManufactureAndExpiryDateModel();
            this.productArray.push(obj);
            this.poListWarehouseDetails[index].remainingQty = data.ReceiveQty;
            this.poListWarehouseDetails[index].remaningpackedQty = data.ReceivedPackedQuantity;
            this.poListWarehouseDetails[index].remaninglooseQty = data.ReceivedLooseQuantity;

            this.poListWarehouseDetails[index].IsAddWarehouse = true;
        } else {
            this.purchaseOrderDetailsList[index].IsManufactureDateInValid = false;
            this.purchaseOrderDetailsList[index].IsManufactureDateInValid = false;
            this.purchaseOrderDetailsList[index].IsExpiryDateInValid = false;
            this.poListWarehouseDetails[index].IsAddWarehouse = false;
            const removeIndex = this.productArray.findIndex(itm => itm.ProductID === item.ProductID);

            if (removeIndex !== -1) {
                this.productArray.splice(removeIndex, 1);
                this.poListWarehouseDetails[index].items = [];
                this.poListWarehouseDetails[index].productWarehouse = [];
            }
        }
        this.calculateTotalReceiveQty();
        this.calculateTotalPrice();
        this.getDelivedButtonText();
        this.updateTaxDetails();


    }
    filterPOListDetails(status){
        this.productArray=[];
        this.masterSelected=false;
        this.IsAllCheckboxNotVisible=true;
       
        switch(status){
            case Status_Array[0]:{
                this.purchaseOrderDetailsList=this.PurchaseOrderDetailsAllList.filter(data => data.Status===Status_Array[0]);
                break;
            }
            case Status_Array[1]:{
                this.purchaseOrderDetailsList=this.PurchaseOrderDetailsAllList.filter(data => data.Status===Status_Array[1]);
                break;
            }
            case Status_Array[2]:{
                this.purchaseOrderDetailsList=this.PurchaseOrderDetailsAllList.filter(data => data.Status===Status_Array[2]);
                break;
            }
            case Status_Array[3]:{
                this.purchaseOrderDetailsList=this.PurchaseOrderDetailsAllList.filter(data => data.Status===Status_Array[3]);
                break;
            }
            default:{
                this.IsAllCheckboxNotVisible=false;
                this.purchaseOrderDetailsList=[...this.PurchaseOrderDetailsAllList];
                break;
            }

        }
        this.purchaseOrderDetailsList.forEach((item, j) => {
            if (item.Status != Status_Array[2] && item.Status != item.StatusArray[3] && item.ReceiveQty) {
                item.IsSelected = false;
                    item.IsManufactureExpiryVisible = false;
                    item.IsManufactureDateInValid = false;
                    item.IsBatchNoVisible = false;
                    item.IsExpiryDateInValid = false;
                    this.poListWarehouseDetails[j].IsAddWarehouse = false;
                    this.poListWarehouseDetails[j].items = [];
                    this.poListWarehouseDetails[j].productWarehouse = [];
            }
        });
        this.calculateTotalReceiveQty();
        this.calculateTotalPrice();
       
        this.updateTaxDetails();

    }
    checkUncheckAll(ev) {
        this.productArray = [];
        let totalQty = 0
        this.purchaseOrderDetailsList.forEach((item, j) => {
            totalQty += item.ReceiveQty;
            if (item.Status != Status_Array[2] && item.Status != item.StatusArray[3] && item.ReceiveQty) {
                item.IsDbClick = true;
                item.IsSelected = this.masterSelected;

                if (ev.target.checked) {
                    const obj = this.setProductObj(item);
                    this.productArray.push(obj);
                    item.IsManufactureExpiryVisible = true;
                    item.IsBatchNoVisible = true;
                    item.IsManufactureDateInValid = true;
                    item.IsExpiryDateInValid = true;
                    item.IsTaxEdit = false;
                    this.poListWarehouseDetails[j].remainingQty = item.ReceiveQty;
                    this.poListWarehouseDetails[j].remaningpackedQty = item.ReceivedPackedQuantity;
                    this.poListWarehouseDetails[j].remaninglooseQty = item.ReceivedLooseQuantity;
                    this.poListWarehouseDetails[j].IsAddWarehouse = true;
                } else {
                    item.IsManufactureExpiryVisible = false;
                    item.IsManufactureDateInValid = false;
                    item.IsBatchNoVisible = false;
                    item.IsExpiryDateInValid = false;
                    this.poListWarehouseDetails[j].IsAddWarehouse = false;
                    this.productArray.splice(j, 1);
                    this.poListWarehouseDetails[j].items = [];
                    this.poListWarehouseDetails[j].productWarehouse = [];

                }
            }
        });
        if (this.productArray.length)
            this.openManufactureAndExpiryDateModel();
          else{
              if(!totalQty){
                this.masterSelected = ev.target.checked =false;
                alert(Messsage.Qty_GreaterThan_Zero);

              }
          }
               
                 
            
          this.calculateTotalReceiveQty();
        this.calculateTotalPrice();
       
        this.updateTaxDetails();
        this.getDelivedButtonText();

    }

    checkToleranceMsg() {
        let index: number;
        let IsTolerance: boolean;
        if (this.purchaseOrderDetailsList != null && this.purchaseOrderDetailsList.length) {
            for (let i = 0; i < this.purchaseOrderDetailsList.length; i++) {
                if (this.purchaseOrderDetailsList[i].IsTolerangeMsg) {
                    index = i;
                    IsTolerance = true;
                    break;
                } else {
                    index = -1;
                    IsTolerance = false;
                }
            }


        } else {
            index = -1;
            IsTolerance = false;
        }

        return {
            index: index,
            IsTolerance: IsTolerance
        }
    }

    checkManufactureAndExpiryDate() {

        this.IsManufactureAndExpiryDateInValid = false;
        /*
        if (this.purchaseOrderDetailsList != null && this.purchaseOrderDetailsList.length) {
            for (let i = 0; i < this.purchaseOrderDetailsList.length; i++) {
                if (!this.purchaseOrderDetailsList[i].IsManufactureDateInValid && !this.purchaseOrderDetailsList[i].IsExpiryDateInValid ) {//|| this.purchaseOrderDetailsList[i].Batchno
                    IsManufactureAndExpiryDateInvalid = false;
                    break;
                } else {
                    IsManufactureAndExpiryDateInvalid = true;

                }
            }


        }

        this.IsManufactureAndExpiryDateInValid = IsManufactureAndExpiryDateInvalid;
        */
    }

    openDamageQtyModal() {
        this.DamageQtyModel = [];
        this.date = null;
        this.DamageQtyReportingProducts.forEach(data => {
            data.damageImgsData = [];
            data.damageLooseQty = 0;
            data.damagePackedQty = 0;
            data.reportDate = null;
            data.comment = '';
            data.IsDamageReported = false;
            data.IsImageUploaded = false;
            data.damageImgPreviewUrl = [];
        });
        this.IsReportingDamageQty = false;
        this.DamagedPackedQty.forEach(ele => {
            ele.nativeElement.value = 0;
        });

        this.DamagedLooseQty.forEach(ele => {
            ele.nativeElement.value = 0;
        });
    }
    onChangeDamageReportDate(date, index) {
        this.DamageQtyReportingProducts[index].reportDate = new Date(date + "UTC");
    }
    setDamageQtyObj() {
        this.DamageQtyModel = [];
        this.DamageQtyReportingProducts.forEach(data => {
            const damageQtyModel = new DamageQty();
            data.damageQty = ((data.damagePackedQty * data.NoOfUnitPerPacket) + (data.damageLooseQty));

            if (data.damageQty > 0) {
                damageQtyModel.Damagedqty = data.damageQty;
                damageQtyModel.ProductID = data.ProductID;
                damageQtyModel.IsImageUploded = false;
                if (StringUtility.isEmpty(data.comment)) {
                    alert(Messsage.EmptyCommentMsg);
                    this.DamageQtyModel = [];
                    return false;
                } else if (data.reportDate == null) {
                    alert(Messsage.EmptyReportMsg);
                    this.DamageQtyModel = [];
                    return false;
                } else if (data.damageImgsData == null || !data.damageImgsData.length) {
                    alert(Messsage.ImageFileMissing);
                    this.DamageQtyModel = [];
                    return false;
                } else {
                    damageQtyModel.ReportedDate = data.reportDate;
                    damageQtyModel.comments = data.comment;
                    damageQtyModel.DamageImagesData = data.damageImgsData;
                    this.DamageQtyModel.push(damageQtyModel);
                }
            }
        });
    }
    ReportDamageQty() {
        this.IsReportingDamageQty = true;
        this.setDamageQtyObj();

        if (this.DamageQtyModel.length) {
            const orderNo = this.model.OrderNo;
            this.logService.log('PurchaseOrderComponent', 'addDamageQty()', 'damage qty model details-', orderNo);
            this.logService.log('PurchaseOrderComponent', 'addDamageQty()', 'damage qty model details-', this.DamageQtyModel);
            this.AllService.AddDamageQty(orderNo, this.DamageQtyModel).subscribe(
                data => {
                    this.logService.log('PurchaseOrderComponent', 'addDamageQty()', 'onSuccess-', data);

                    //   this.DamageQtyModel = [];
                    //   this.IsReportingDamageQty = false;

                    this.DamageQtyModel.forEach(damageQtyPro => {
                        data.forEach(res => {
                            if (res.ProductId = damageQtyPro.ProductID) {
                                damageQtyPro.damageQtyId = res.DamagedId;
                            }
                        });


                    });
                    //   this.damageReportCloseBtn.nativeElement.click();
                    this.DamageQtyReportingProducts.forEach(pro => pro.IsDamageReported = true)
                    //  this.DamageQtyReportingProducts = this.purchaseOrderDetailsList.filter(pro => pro.StatusCode > 1);
                    this.uploadDamageQtyImages();
                    // this.alertUtility.successAlert(Key_Name.SUBMIT);
                    return true;
                },
                error => {
                    this.DamageQtyReportingProducts.forEach(pro => pro.IsDamageReported = false)
                    this.logService.error('PurchaseOrderComponent', 'addDamageQty()', 'onError-', error);
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.IsReportingDamageQty = false;
                    return throwError(error);
                }
            )
        } else {
            this.IsReportingDamageQty = false;
            return false;
        }
    }

    onClickOpenDirectory(event) {
        return event.click();
    }

    fileProgress(fileInput: any, index: number) {
        this.fileData = [];
        let previewUrls = [];
        let previewUrl: any;
        if (fileInput.target.files && fileInput.target.files[0]) {
            const filesAmount = fileInput.target.files.length;
            if (filesAmount < 6) {
                previewUrls = []
                for (let i = 0; i < filesAmount; i++) {

                    const fileData: File = <File>fileInput.target.files[i];

                    if (fileData.type.match(/image\/*/)) {
                        if (fileData.size > File_Size_Limit.ALL_IMAGE) {
                            alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
                            this.fileData = [];
                            return false;
                        } else {
                            const reader = new FileReader();
                            reader.readAsDataURL(fileData);
                            reader.onload = (_event) => {
                                previewUrl = reader.result;
                                if (previewUrl)
                                    previewUrls.push(previewUrl);
                            }
                            this.fileData.push(fileData);
                        }
                    }


                }
            } else {
                alert(Messsage.MaxImageUpload);
                return false;
            }

            this.DamageQtyReportingProducts.map((data, i) => {
                if (i === index) {
                    data.damageImgsData = this.fileData;
                    data.damageImgPreviewUrl = previewUrls;
                }
            });

            this.logService.log('PurchaseOrderComponent', 'fileProgress()', 'on Select Image-', this.DamageQtyReportingProducts);
            return true;
        } else {
            alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
            return false;
        }

    }



    uploadDamageQtyImages() {
        this.IsReportingDamageQty = true;
        let j = 0;
        this.logService.log('PurchaseOrderComponent', 'fileProgress()', 'damageQtyModal-', this.DamageQtyModel);
        const prodLength = this.DamageQtyModel.length;
        this.DamageQtyModel.forEach((damageQtyPro, i) => {
            if (!damageQtyPro.IsImageUploded) {
                this.AllService.UploadDamageQtyImage(damageQtyPro.DamageImagesData, String(damageQtyPro.damageQtyId), String(damageQtyPro.ProductID))
                    .subscribe(events => {

                        switch (events.type) {
                            //     case HttpEventType.UploadProgress: {
                            //    this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
                            //       break;
                            //    }
                            case HttpEventType.Response: {
                                damageQtyPro.IsImageUploded = true;
                                j = j + 1;
                                //  this.DamageQtyModel = [];
                                //     this.fileUploadProgress = '';
                                // alert('SUCCESS !!');
                                //    this.alertUtility.successAlert(Key_Name.SUBMIT);
                                this.DamageQtyReportingProducts.forEach(pro => {
                                    if (pro.ProductID === damageQtyPro.ProductID)
                                        pro.IsImageUploaded = true;

                                });
                                if (prodLength === j) {
                                    this.IsReportingDamageQty = false;
                                    this.DamageQtyModel = [];
                                    this.alertUtility.successAlert(Key_Name.SUBMIT);
                                    this.damageReportCloseBtn.nativeElement.click();

                                    this.DamageQtyReportingProducts = this.purchaseOrderDetailsList.filter(pro => pro.StatusCode > 1);
                                    this.DamageQtyReportingProducts.forEach(pro => {
                                        pro.damageImgsData = [];
                                        pro.damageImgPreviewUrl = [];
                                        pro.reportDate = null;
                                    })
                                }
                                break;
                            }

                        }
                    },
                        error => {
                            j = j - 1;
                            this.IsReportingDamageQty = true;
                            //  this.fileUploadProgress = '';
                            this.DamageQtyReportingProducts.forEach(pro => {
                                if (pro.ProductID === damageQtyPro.ProductID)
                                    pro.IsImageUploaded = false;

                            });
                            this.logService.error('ProductComponent', 'onUploadImage', 'error inside upload image', error)
                            if ((error.status) || error.status === 0) {
                                this.alertUtility.errorAlert(error.status);
                            }
                            return throwError(error);

                        });
            } else {
                j = j + 1;
            }

        });
    }

    onRefreshUploadDamageQty(Id: number) {
        this.uploadDamageQtyImages();

    }



    onClickTaxable(event){
     const id = event.currentTarget.id;
     switch(id){
       case Key_Name.GST:{
        this.PODetailsModel.IsTaxable =  this.IsTaxable = true;
         break;
       }
       case Key_Name.NON_TAXABLE:{
        this.PODetailsModel.IsTaxable =  this.IsTaxable = false;
        this.PODetailsModel.IsGstType = 0
        this.purchaseOrderDetailsList.forEach((item) => {
            item.ActualPrice = item.Actual_BasePrice;
        })
        break;
      }
      default:{
        this.PODetailsModel.IsTaxable =  this.IsTaxable = true;
        break;
      }
     }
     this.calculateTotalPrice();
     this.updateTaxDetails();
     this.addToInventory();

    }

    updatePO(){
        this.IsAddToInventoryLoading = true;
        this.PODetailsModel.Orderno = this.model.OrderNo;
     //   this.PODetailsModel.RoundUp=this.RoundOff;
        this.PODetailsModel.productDetails = this.productArray;
        if ((!StringUtility.isEmpty(this.PODetailsModel.BillNo)) && ((this.PODetailsModel.BillDate)) && (this.PODetailsModel.productDetails.length)) {
        this.invoiceTypeModalBtn.nativeElement.click();
   //   this.addToInventory();
    } else if (!(this.PODetailsModel.productDetails.length)) {
        alert(Messsage.Empty_Product_Array_Msg);
        this.IsAddToInventoryLoading = false;
        return false;
    } else if (!this.PODetailsModel.BillDate) {
        alert(Messsage.Empty_Bill_Date);
        this.IsAddToInventoryLoading = false;
        return false;
    } else {
        alert(Messsage.Empty_Bill_No_Msg);
        this.IsAddToInventoryLoading = false;
        return false;

    }
    }



    addToInventory() {
        this.PODetailsModel.productDetails = this.productArray;
       this.PODetailsModel.RoundUp=this.RoundOff;
       this.PODetailsModel.IsInclusive = this.IsInclusive;
       this.PODetailsModel.SubTotal=this.subTotal;
       this.PODetailsModel.DiscountOnTotal=this.Discount;
       this.PODetailsModel.TotalAmount=this.GrandTotal;
            this.logService.log('PurchaseOrderComponent', 'addToInventory()', ' data details in model-', this.PODetailsModel);
            this.AllService.AddToInventory(this.PODetailsModel).subscribe(
                data => {
                    this.logService.log('PurchaseOrderComponent', 'addToInventory()', ' on Success()', 'data-', data)
                    this.alertUtility.successAlert(Key_Name.SUBMIT);
                    this.productArray = [];
                    this.PODetailsModel = new AddToInventory();
                    this.closePoList();
                    this.IsAddToInventoryLoading = false;
                    return true;
                },
                error => {
                    this.logService.error('PurchaseOrderComponent', 'addToInventory()', 'onError-', 'error-', error)
                    if ((error.status) || error.status === 0) {
                        if(error.status === Status_Code.BAD_PARAM){
                            this.alertUtility.errorAlert(error.error);
                        }else
                        this.alertUtility.errorAlert(error.status);
                        this.IsAddToInventoryLoading = false;
                    }
                    return throwError(error);
                }
            );


    }



    deliveredAll() {
        this.masterSelected = true;
        this.productArray = [];
        this.purchaseOrderDetailsList.forEach((item, j) => {
            item.IsSelected = this.masterSelected;
            const obj = this.setProductObj(item);
            this.productArray.push(obj);
        })
        this.addToInventory();
    }
    checkStatus(data, selectedStatus) {
        const item: POListDetails = {...data};
        const totalDelivedQty = item.DeliveredQty + item.ReceiveQty;
        let deliveredStatus = selectedStatus;
        if (item.Orderqty <= totalDelivedQty) {
            deliveredStatus = Status_Array[3];

        } else {
            if (item.ReceiveQty) {
                if ((deliveredStatus != Status_Array[1]) && (deliveredStatus != Status_Array[2])) {
                    deliveredStatus = Status_Array[1];
                }
            } else {
                deliveredStatus = Status_Array[0];
            }
        }
        return deliveredStatus

    }
    onCancelToleranceMsg(){
        const receiveQty = this.purchaseOrderDetailsList[this.selectedIndex].Orderqty - this.purchaseOrderDetailsList[this.selectedIndex].DeliveredQty;
      const TotalReceivedQty = (receiveQty > 0) ? receiveQty:0;
      const noOfUnitPerPacket = this.purchaseOrderDetailsList[this.selectedIndex].NoOfUnitPerPacket;
        this.purchaseOrderDetailsList[this.selectedIndex].ReceiveQty =TotalReceivedQty ;
        this.purchaseOrderDetailsList[this.selectedIndex].ReceivedPackedQuantity = (Math.floor(TotalReceivedQty / noOfUnitPerPacket));
        this.purchaseOrderDetailsList[this.selectedIndex].ReceivedLooseQuantity =  (TotalReceivedQty % noOfUnitPerPacket);
        this.purchaseOrderDetailsList[this.selectedIndex].IsTolerangeMsg = false
    }
    openToleranceMsgModal(index) {
        this.selectedIndex = index;
        this.selectProductCode = this.purchaseOrderDetailsList[index].ProductCode
        this.addToleranceMsgModel.nativeElement.click();
    }
    openManufactureAndExpiryDateModel() {
        this.addExpiryManufactureDateModel.nativeElement.click();
    }

    onChangeBatchId(data:any, index: number){
        if(data.target.value){
            let batchId:string = data.target.value;
            batchId = batchId.replace(/\s/g, "");
           // if(batchId.indexOf(' ') > -1)
           this.purchaseOrderDetailsList[index].Batchno = data.target.value;
           this.checkManufactureAndExpiryDate();

        }

    }

    onChangeManufactureDate(date: any, index: number) {
        this.purchaseOrderDetailsList[index].IsManufactureDateInValid = (date) ? false : true;
        this.purchaseOrderDetailsList[index].ManufactureDate = (this.purchaseOrderDetailsList[index].IsManufactureDateInValid) ? null : (new Date(date + "UTC"));
        this.checkManufactureAndExpiryDate();
    }

    onChangeExpiryDate(date: any, index: number) {
        this.purchaseOrderDetailsList[index].IsExpiryDateInValid = (date) ? false : true;
        this.purchaseOrderDetailsList[index].ExpiryDate = (this.purchaseOrderDetailsList[index].IsExpiryDateInValid) ? null : (new Date(date + "UTC"));
        this.checkManufactureAndExpiryDate();
    }

    onChangeStatus(value, data, index) {
        //     this.addToInventoryModel.nativeElement.style.display = 'block';
        this.purchaseOrderDetailsList[index].DeliveredStatus = value;
        const item: POListDetails = {...data};
        const status = this.checkStatus(data, value);

        const productId = item.ProductID;
        this.poListWarehouseObj = new PoListWarehouseDetails();
        this.poListWarehouseObj.index = index;
        this.poListWarehouseObj.remainingQty = item.ReceiveQty;
        this.poListWarehouseObj.remaningpackedQty = item.ReceivedPackedQuantity;
        this.poListWarehouseObj.remaninglooseQty = item.ReceivedLooseQuantity;
        this.poListWarehouseObj.noOfUnitPerPacket = item.NoOfUnitPerPacket;
        this.poListWarehouseObj.IsPackage = item.IsPackaged;
        //  this.poListWarehouseDetails[index].remainingQty = item.ReceiveQty;
        this.poListWarehouseObj.receiveQty = item.ReceiveQty;
        this.poListWarehouseObj.receivedPackedQty = item.ReceivedPackedQuantity;
        this.poListWarehouseObj.receivedLooseQty = item.ReceivedLooseQuantity;
        this.poListWarehouseObj.productId = productId;

        const isSelected = item.IsSelected;
        if (value != status) {
            alert(Messsage.Wrong_Delivery_Status);
            this.purchaseOrderDetailsList[index].DeliveredStatus = status;
            this.status.forEach((data12, k) => {
                if (k === index) {
                    data12.nativeElement.value = status;
                }
            })
        }
        if (isSelected) {

            this.productArray.forEach((data1) => {
                if (data1.ProductID === productId) {
                    data1.DeliveryStatus = status;
                }
            });
            this.openModel();



        } else {
            alert(Messsage.Long_Press_Msg);
        }

    }
    toleranceMsgSave(value) {
        if (!(StringUtility.isEmpty(value))) {
            this.purchaseOrderDetailsList[this.selectedIndex].IsTolerangeMsg = false;
            if (!this.purchaseOrderDetailsList[this.selectedIndex].IsSelected) {
                this.purchaseOrderDetailsList[this.selectedIndex].TolerenceMessage = value;

            } else {
                const productId = this.poListWarehouseDetails[this.selectedIndex].productId;
                this.productArray.map(data => {
                    if (data.ProductID === productId) {
                        data.Tolerence_Breach_Message = value;
                    }
                });
            }
            //   this.
            this.closeBtn1.nativeElement.click();
            this.toleranceMsg.nativeElement.value = '';
        } else {
            alert(Messsage.Empty_Tolerence_Message);
        }
    }

    openInventory() {
        const index = this.poListWarehouseObj.index;
        this.selectProductCode = this.purchaseOrderDetailsList[index].ProductCode;
        const remainingQty = this.poListWarehouseDetails[index].remainingQty;
        this.poListWarehouseObj.remainingQty = remainingQty;
        /*
        const noOfUnitPerPacket = this.poListWarehouseDetails[index].noOfUnitPerPacket;
        const packedQty = Math.floor(remainingQty / noOfUnitPerPacket);
        const looseQty = remainingQty % noOfUnitPerPacket;
        */
        this.poListWarehouseObj.noOfUnitPerPacket = this.poListWarehouseDetails[index].noOfUnitPerPacket;
        this.poListWarehouseObj.remaningpackedQty = this.poListWarehouseDetails[index].remaningpackedQty;
        this.poListWarehouseObj.remaninglooseQty = this.poListWarehouseDetails[index].remaninglooseQty;
        this.poListWarehouseObj.IsPackage = this.poListWarehouseDetails[index].IsPackage;
        this.poListWarehouseObj.addedItem = (this.poListWarehouseObj.receiveQty - remainingQty);
        this.poListWarehouseObj.addedPackedQty = Math.floor(this.poListWarehouseObj.addedItem / this.poListWarehouseObj.noOfUnitPerPacket);
        this.poListWarehouseObj.addedLooseQty = (this.poListWarehouseObj.addedItem % this.poListWarehouseObj.noOfUnitPerPacket);
        this.poListWarehouseObj.savedItem = this.poListWarehouseDetails[index].savedItem;
        this.poListWarehouseObj.savedPackedQty = Math.floor(this.poListWarehouseObj.savedItem / this.poListWarehouseObj.noOfUnitPerPacket);
        this.poListWarehouseObj.savedLooseQty = (this.poListWarehouseObj.savedItem % this.poListWarehouseObj.noOfUnitPerPacket);
        this.singlePackedQty.nativeElement.value = this.poListWarehouseObj.remaningpackedQty;
        this.singleLooseQty.nativeElement.value = this.poListWarehouseObj.remaninglooseQty;
        this.warehouseRack = [];

    }
    onChangeSingePackedQty() {
        const index = this.poListWarehouseObj.index;
        let value = 0;
        value = +this.singlePackedQty.nativeElement.value;
        const remainingQty = this.poListWarehouseDetails[index].remaningpackedQty;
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

    onChangeSingeLooseQty() {
        const index = this.poListWarehouseObj.index;
        let value = 0;
        const noOfUnitPerPacket = this.poListWarehouseDetails[index].noOfUnitPerPacket;
        value = +this.singleLooseQty.nativeElement.value;
        const remainingQty = this.poListWarehouseDetails[index].remaninglooseQty;
        if (FunctionUtils.IsPositiveInteger(value) || (value > -1)) {
            if (value >= noOfUnitPerPacket) {
            //    alert(Messsage.Invalid_Loose_Qty + noOfUnitPerPacket)
                const packedValue = +this.singlePackedQty.nativeElement.value;
                let remainingQty = this.poListWarehouseDetails[index].remainingQty;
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
    /*
      private  onChangeSingeReceiveQty() {
            const index = this.poListWarehouseObj.index;
            let value = 0;
            value = +this.singleReceiveQty.nativeElement.value;
            const remainingQty = this.poListWarehouseDetails[index].remainingQty;
            if (FunctionUtils.IsPositiveInteger(value)) {
                if (value > remainingQty) {
                    value = remainingQty;
                    this.singleReceiveQty.nativeElement.value = value;
                    alert(Messsage.Invalid_Integer);
                } else {
                    value = +this.singleReceiveQty.nativeElement.value;
                }
            } else {
                value = 0;
                this.singleReceiveQty.nativeElement.value = value;
            }
        }
    */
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
        this.productWarehouseObj.WarehouseID = warehouseId;
        this.warehouseInput.nativeElement.value = item.WareHouseName;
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
        this.RackRows = [];
        this.RackCols = [];
        const noOfRows = rackDetails.NoofRows;
        const noOfCols = rackDetails.NoofColumns;
        this.rackInput.nativeElement.value = rackDetails.Rackname;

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

        this.rowsInput.nativeElement.value = item;
        this.rows.nativeElement.className = 'dropdwn-box rows-box none';


    }
    onSelectCols(item) {
        this.productWarehouseObj.ColumnNo = item;
        this.colsInput.nativeElement.value = item
        this.cols.nativeElement.className = 'dropdwn-box none';

    }
    onAddWarehouse() {
        const warehouseName = this.warehouseInput.nativeElement.value;
        const rackName = this.rackInput.nativeElement.value;
        const rows = this.rowsInput.nativeElement.value;
        const cols = this.colsInput.nativeElement.value;
        const packedQty = +this.singlePackedQty.nativeElement.value;
        const looseQty = +this.singleLooseQty.nativeElement.value;
        const remainingQty = this.poListWarehouseObj.receiveQty


        const index = this.poListWarehouseObj.index;
        const noOfUnitPerPacket = this.poListWarehouseDetails[index].noOfUnitPerPacket;
        let receiveQty = ((packedQty * noOfUnitPerPacket) + looseQty);
        if ((!(StringUtility.isEmpty(warehouseName))) && (!(StringUtility.isEmpty(rackName)))
            && (!(StringUtility.isEmpty(rows))) && (!(StringUtility.isEmpty(cols))) && (FunctionUtils.IsPositiveInteger(receiveQty)) && (receiveQty <= remainingQty)) {
            const duplicateItemIndex = this.warehouseRack.findIndex(item =>
                (item.warehouse === warehouseName && item.rack === rackName &&
                    item.row === rows && item.cols === cols))

            if (duplicateItemIndex >= 0) {
                const existReceiveQty = this.warehouseRack[duplicateItemIndex].receiveQty;
                const remainingQty = this.poListWarehouseDetails[index].remainingQty - receiveQty;
                receiveQty += existReceiveQty;
                this.warehouseRack.map((item, itemIndex) => {
                    if (itemIndex === duplicateItemIndex) {
                        item.receiveQty = receiveQty;
                    }
                });

                this.poListWarehouseDetails.map((data, j) => {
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
                const remainingQty = this.poListWarehouseDetails[index].remainingQty - receiveQty;
                this.poListWarehouseDetails.map((data, j) => {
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
            this.poListWarehouseObj.remainingQty = this.poListWarehouseDetails[index].remainingQty;
            this.poListWarehouseObj.remaningpackedQty = this.poListWarehouseDetails[index].remaningpackedQty;
            this.poListWarehouseObj.remaninglooseQty = this.poListWarehouseDetails[index].remaninglooseQty;
            this.poListWarehouseObj.addedItem = (this.poListWarehouseObj.receiveQty - this.poListWarehouseObj.remainingQty);
            this.poListWarehouseObj.addedPackedQty = Math.floor(this.poListWarehouseObj.addedItem / this.poListWarehouseObj.noOfUnitPerPacket);
            this.poListWarehouseObj.addedLooseQty = (this.poListWarehouseObj.addedItem % this.poListWarehouseObj.noOfUnitPerPacket);
            this.setDefaultValue();
            this.productWarehouseObj = new ProductWarehouseDetails();
            this.warehouseRackObj = new WarehouseRack();

            const id = this.warehouseRack.length;
            this.warehouseRackObj.id = id;
        } else {
            alert(Messsage.Empty_WarehouseRack_Details_Warn_Msg);
        }
    }
    removeWarehouseRack(itemIndex, ListIndex) {
        const receiveQty = this.poListWarehouseDetails[ListIndex].productWarehouse[itemIndex].Receiveqty;
        this.poListWarehouseDetails[ListIndex].items.splice(itemIndex, 1);
        this.poListWarehouseDetails[ListIndex].productWarehouse.splice(itemIndex, 1);
        const remainingQty = this.poListWarehouseDetails[ListIndex].remainingQty + receiveQty;
        this.poListWarehouseObj.addedItem = (this.poListWarehouseObj.receiveQty - remainingQty);
        this.poListWarehouseObj.addedPackedQty = Math.floor(this.poListWarehouseObj.addedItem / this.poListWarehouseObj.noOfUnitPerPacket);
        this.poListWarehouseObj.addedLooseQty = (this.poListWarehouseObj.addedItem % this.poListWarehouseObj.noOfUnitPerPacket);
        this.poListWarehouseDetails.map((data, j) => {
            if (j === ListIndex) {
                data.remainingQty = remainingQty;
                const noOfUnitPerPacket = data.noOfUnitPerPacket;
                data.remaningpackedQty = Math.floor(remainingQty / noOfUnitPerPacket);
                data.remaninglooseQty = remainingQty % noOfUnitPerPacket;
            }
        });

        this.poListWarehouseObj.remainingQty = this.poListWarehouseDetails[ListIndex].remainingQty;
        this.poListWarehouseObj.remaningpackedQty = this.poListWarehouseDetails[ListIndex].remaningpackedQty;
        this.poListWarehouseObj.remaninglooseQty = this.poListWarehouseDetails[ListIndex].remaninglooseQty;
        //  this.warehouseRack.splice(index, 1);
    }
    onSave(index) {
        const productId = this.poListWarehouseDetails[index].productId;
        const warehouseDetails = this.poListWarehouseDetails[index].productWarehouse;
        let saveItem = 0;
        warehouseDetails.forEach(data1 => {
            const receiveQty = data1.Receiveqty
            saveItem += receiveQty;
        })
        this.poListWarehouseDetails[index].savedItem = saveItem;
        this.productArray.forEach((data) => {
            if (data.ProductID === productId) {
                data.WarehouseDetails = warehouseDetails;
            }
        });
        this.closeModal();

    }
    onCancekManufactureExpiryDate(){
        this.IsManufactureAndExpiryDateInValid = true;

    }
    updateTaxDetails(){
      this.purchaseOrderDetailsList.forEach((data) => {
        if (data.IsSelected) {
            this.productArray.forEach((data1) => {
                if (data.ProductID === data1.ProductID) {
                    data1.Cess_Amount =data.Cess_Amount;
                    data1.CGST_Amount =data.CGST_Amount;
                    data1.SGST_Amount = data.SGST_Amount;
                    data1.IGST_Amount = data.IGST_Amount;
                  data1.GST_Amount = data.GST_Amount;
                  data1.Tax_Amount = data.Tax_Amount;
                    data1.SubTotal = data.SubTotal;
                    const totalTax = data.GST_Amount + data.Tax_Amount + data.Cess_Amount;
                    data1.ActualPrice = data.SubTotal - data.Discount_Amount + totalTax;
                    data1.Actual_BasePrice = data.Actual_BasePrice ;
                  //  data1.Actual_BasePrice = FunctionUtils.roundDecimal(data1.Actual_BasePrice,2);
                    data1.ActualPrice=FunctionUtils.roundDecimal(data.ActualPrice,2);
                    if(!this.IsTaxable){
                        data1.CESS_Percentage = 0;
                        data1.IGST_Percentage = 0;
                        data1.SGST_Percentage = 0;
                        data1.Tax_Amount = 0;
                        data1.CGST_Percentage = 0;
                        data1.GST_Percentage = 0;
                    }
                }

            })
        }
    });
    }
    onSaveManufactureAndExipryDate() {
        this.purchaseOrderDetailsList.forEach((data) => {
            if (data.IsSelected) {
                this.productArray.forEach((data1) => {
                    if (data.ProductID === data1.ProductID) {
                        data.IsManufactureExpiryVisible = false;
                        data1.Manufacture_Date = data.ManufactureDate;
                        data1.Expiry_Date = data.ExpiryDate;
                        data1.Cess_Amount =data.Cess_Amount;
                        data1.CGST_Amount =data.CGST_Amount;
                        data1.SGST_Amount = data.SGST_Amount;
                        data1.IGST_Amount = data.IGST_Amount;
                        data1.GST_Amount = data.GST_Amount;
                        data1.Tax_Amount = data.Tax_Amount;
                        data1.Actual_BasePrice = data.Actual_BasePrice;
                        const totalTax = data.GST_Amount + data.Tax_Amount + data.Cess_Amount;
                        data1.ActualPrice = data.SubTotal - data.Discount_Amount + totalTax;
                        data1.ActualPrice=FunctionUtils.roundDecimal(data.ActualPrice,2);
                      //  data1.Batchno = data.Batchno;
                   //     data.IsBatchNoVisible = false;
                    }

                })
            }
        });

        this.closeBtn2.nativeElement.click()
    }

    closePoList() {
        this.isPurchaseDetails = false;
        this.isPurchaseOpen = true;
        this.isLoading = false;
        this.message = '';
        this.subTotal = 0;
        this.totalTextPrice = 0;
        this.productArray = [];
        this.masterSelected = false;
        this.poListWarehouseObj = new PoListWarehouseDetails();
        this.poListWarehouseDetails = [];
        this.DeliveredText = Key_Name.Delivered;
        this.selectProductCode = '';
        this.damageQtyReportDetails = [];
        this.model = new PurchaseOrders();
        if (this.IsSearchPO) {
            this.filterPO = [...this.purchaseOrderDetails];
            this.setPage(1);
            this.IsSearchPO = false;
        }
        this.CGST = 0;
        this.SGST = 0;
        this.IGST = 0;
        this.Cess = 0;
        this.ReverseTax =  0;
        this.NonGstTax = 0;
        this.subTotal = 0;
        this.totalTextPrice = 0;
        this.GrandTotal = 0

    }

    closeModal() {
        this.closeBtn.nativeElement.click();
        this.setDefaultValue();
    }

    openModel() {
        if (this.WareHouseDetails.length) {
            this.openInventory();
            this.addToInventoryModel.nativeElement.click();
        } else {
            alert(Messsage.Empty_Warehouse_Details);
        }

    }
    onLongPressPoList(index) {
        if (this.purchaseOrderDetailsList[index].Status !== Status_Array[2] && this.purchaseOrderDetailsList[index].Status !== Status_Array[3])
            if (this.purchaseOrderDetailsList[index].ReceiveQty) {
                this.purchaseOrderDetailsList[index].IsDbClick = !this.purchaseOrderDetailsList[index].IsDbClick;
            } else {
                alert(Messsage.Qty_GreaterThan_Zero);
            }

    }
    getStatusClasses(statusCode: number) {
        return this.functionUtil.getPOStatus(statusCode);

    }


    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);

    }
    popUpReadMore(index) {
        this.functionUtil.readMore(index, this.popUpReadMoreDiv, this.popUpProdDetailDiv);

    }
    openZoomImgModal(data: string) {
        this.damageImgUrl = data;
    }
    closeZoomImgModal() {
        this.damageImgUrl = '';
    }
    onClickDiscount(data:POListDetails,index:number){
        if ((data.Status === 'Delivered') || (data.Status === 'Short Closed') || data.IsSelected) return false;
        this.SelectedPOListDetails = {...data};
        this.dtRadioBtnValue = 1;
        this.dtTotalRadioBtnValue = 1;
        this.SelectedPOListDetails.Discount_Percentage = 0;
        this.SelectedPOListDetails.Discount_Amount = 0;
        this.SelectedPOListDetailsIndex = index;
        this.discountModalBtn.nativeElement.click();
      }
 
      onChangeDiscountType(){
        this.resetDiscountDetails();
        switch(this.dtRadioBtnValue){
          case 1:{
            this.disPer.nativeElement.value = this.SelectedPOListDetails.Discount_Percentage;
            this.SelectedPOListDetails.Discount_Amount = this.calculateDiscountAmount(this.SelectedPOListDetails.Discount_Percentage);
            this.disPerAmount.nativeElement.value = this.SelectedPOListDetails.Discount_Amount;
            this.disAmount.nativeElement.value =  0;
            break;
          }
          case 2:{
            this.SelectedPOListDetails.Discount_Amount = this.calculateDiscountAmount(this.SelectedPOListDetails.Discount_Percentage);
            this.disAmount.nativeElement.value =  this.SelectedPOListDetails.Discount_Amount;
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
  calculateDiscountAmount(value: number) {
//    const ItemCost= (this.dtTotalRadioBtnValue > 1) ? 
//                                                     (this.SelectedPOListDetails.Actual_BasePrice)
//                                                     :(this.IsInclusive)? (this.SelectedPOListDetails.PackedRate)
//                                                     :(this.SelectedPOListDetails.PackedBaseRate);
    const ItemCost = (this.dtTotalRadioBtnValue > 1) ? this.SelectedPOListDetails.Actual_BasePrice : this.SelectedPOListDetails.PackedBaseRate;
    let perValue = ((ItemCost * value) / 100);
    perValue = FunctionUtils.roundDecimal(perValue, 2);
    return perValue;
}

resetDiscountDetails(){
       this.SelectedPOListDetails.Discount_Percentage = 0;
        this.SelectedPOListDetails.Discount_Amount = 0;
        this.disPer.nativeElement.value =0;
        this.disAmount.nativeElement.value =  0;
        this.disPerAmount.nativeElement.value = 0;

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
        this.SelectedPOListDetails.Discount_Percentage = this.calculateDiscountPercentage(this.SelectedPOListDetails.Discount_Amount);
        this.disPer.nativeElement.value = this.SelectedPOListDetails.Discount_Percentage;
        this.disPerAmount.nativeElement.value = this.SelectedPOListDetails.Discount_Amount;
        this.disAmount.nativeElement.value =  0;
        break;
      }
      case 2:{

        this.SelectedPOListDetails.Discount_Amount = this.calculateDiscountAmount(this.SelectedPOListDetails.Discount_Percentage);
        this.disAmount.nativeElement.value =  this.SelectedPOListDetails.Discount_Amount;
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
    const ItemCost= (this.dtTotalRadioBtnValue > 1) ? 
                                            (this.SelectedPOListDetails.Actual_BasePrice)
                                            :(this.IsInclusive)? (this.SelectedPOListDetails.PackedBaseRate)
                                            :(this.SelectedPOListDetails.PackedBaseRate);
percentage = (value *100)/ItemCost;
percentage=FunctionUtils.roundDecimal(percentage,2);
}
return percentage
}
onChangeInputValue(value:number,inputId){
    this.logService.log('PurchaseOrderComponent', 'onChangeInputValue', 'value-', value)
    this.logService.log('PurchaseOrderComponent', 'onChangeInputValue', 'inputId-', inputId)
    let inputValue: number;
    switch (inputId) {
  
      case 'disPer': {
        this.logService.log('PurchaseOrderComponent', 'onChangeInputValue', 'this.disPer', this.disPer);
        if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (value > 100)) {
            alert('please enter correct value');
  
            inputValue = 0;
            this.functionUtil.setDefaultInputValue(this.disPer);
        } else {
            inputValue = +value;
         //   inputValue = FunctionUtils.roundDecimal(inputValue, 2);
  
  
        }
        this.SelectedPOListDetails.Discount_Percentage = inputValue;
        this.SelectedPOListDetails.Discount_Amount = this.calculateDiscountAmount(inputValue)
        break;
    }
    case 'disAmount': {
        this.logService.log('PurchaseOrderComponent', 'onChangeInputValue', 'this.disAmount', this.disAmount);
        let disper =0;
        if ((!isNumeric(value)) || (!((FunctionUtils.number_test(value)) > 0)) || (value > this.SelectedPOListDetails.Actual_BasePrice)) {
            alert(Messsage.Invalid_Numeric_Msg);
            disper=0
            inputValue = 0;
           this.functionUtil.setDefaultInputValue(this.disAmount);
        } else {
          disper=-1;
            inputValue = +value;
            inputValue = FunctionUtils.roundDecimal(inputValue, 2);
  
        }
        this.SelectedPOListDetails.Discount_Amount = inputValue;
        this.SelectedPOListDetails.Discount_Percentage = disper;
        break;
    }
        default:{
          break;
        }
      }
  
  }


onSaveDiscount(){
  
  this.purchaseOrderDetailsList[this.SelectedPOListDetailsIndex].SelectedDiscountAmount = this.SelectedPOListDetails.Discount_Amount;
  this.purchaseOrderDetailsList[this.SelectedPOListDetailsIndex].Discount_Percentage = this.SelectedPOListDetails.Discount_Percentage;
  const discountPerQty = ((this.dtTotalRadioBtnValue > 1)? 
                  (this.SelectedPOListDetails.Discount_Amount/this.purchaseOrderDetailsList[this.SelectedPOListDetailsIndex].ReceiveQty):(this.SelectedPOListDetails.Discount_Amount/this.purchaseOrderDetailsList[this.SelectedPOListDetailsIndex].NoOfUnitPerPacket));
  this.purchaseOrderDetailsList[this.SelectedPOListDetailsIndex].Discount_PerQty=FunctionUtils.roundDecimal(discountPerQty,2);
 // this.calculateTotalPrice();
 this.updateDiscountAmount()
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
 // this.SelectedPOListDetails = null;
  this.SelectedPOListDetailsIndex = -1;
}


 



  getProductDetailsObject(printType: string) {
    const pro = [];
    if (printType !== PageSize.Size58) {
      this.purchaseOrderDetailsList.forEach((data, i) => {
        pro.push(
          [

            {
              text: i + 1 + '.',
              

            },
            {

              columns: [[
                {
                  text: data.ProductName,
             
                },
                {
                  text: (data.HSNCode) ? 'HSN Code: ' + data.HSNCode : '',
           
                },
              ]]


            },

            {
                text: data.TotalOrder_Packed_Quantity + ':' + data.TotalOrder_Loose_Quantity,
            
              },
  
              {
                text: data.TotalDeliver_Packed_Quantity + ':' + data.TotalDeliver_Loose_Quantity,
             
              },

            {
              text: (this.model.Nongsttaxamount)?(data.NonGst_Tax + '%'):data.GST_Percentage + '%',
         
            },

           
            {
              text: this.currency + data.OrderPrice.toFixed(2),
          
            },
            {
              text: data.Status,
           
            }

          ],



        )
      });
      return [

        [
          { text: 'Sr.', style: 'tableHeader',  }, { text: 'Items', style: 'tableHeader' },
          { text: 'Order Qty', style: 'tableHeader' }, { text: 'Delivered Qty', style: 'tableHeader' },
          { text: (this.model.Nongsttaxamount)?'Tax':'Gst', style: 'tableHeader' },
          { text: 'Order Price', style: 'tableHeader' }, { text: 'Delivery Status', style: 'tableHeader' }],
        ...pro

      ]
    } else {
      this.purchaseOrderDetailsList.forEach((data, i) => {
          const taxPer = (this.model.Nongsttaxamount)?data.NonGst_Tax:data.GST_Percentage
        pro.push(
          {
            margin: [0, 5, 0, 0],
            style: 'proName',
            alignment: 'left',
            columns: [
              [

                {
                  text: i + 1 + '.  ' + data.ProductName,

                },
                {
                  text: (data.HSNCode) ? 'HSN Cde: ' + data.HSNCode : '',
                }
              ]
            ],
          },
          {

            columns: [
              {
                text: data.TotalOrder_Packed_Quantity + ':' + data.TotalOrder_Loose_Quantity +
                  '  ' + data.TotalDeliver_Packed_Quantity + ':' + data.TotalDeliver_Loose_Quantity + '  ' +
                 taxPer + '% ' + '  ' + this.currency + data.OrderPrice.toFixed(2) + ' ' + data.Status,
                margin: [0, 0, 2, 0],
                style: 'amountText',
                alignment: 'right',
              },
            ]
          },





        )
      });
      return {
        columns: [[
          ...pro
        ]]
      }
    }
  }
    async getSupplierImage(printType:string) {

        if (this.model.SupplierImage) {
            return {
                image: await this.functionUtil.getBase64FromUrl(ServerBaseUrl.corsAnywhereUrl + this.model.SupplierImageUrl),
              //  width: 60,
              //  height:60,
              fit:[70,70],
                margin: [10, 5, 0, 0],
                alignment: 'center'
            };
        } else
            return null;
    }
    async getOrgLogoImage(printType:string) {
        // const url ='https://picsum.photos/200'
        const obj =(this.orgDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo) ?{
               image: await this.functionUtil.getBase64FromUrl(this.orgDetails.ImageLogoPathUrl),
                fit:[40,40],
                // alignment: (printType != 'printSize58'? 'left':'center'),
        } :'';
        return obj
    }
    async getPOContent(printType:string) {
        const TaxColumn=(this.model.Nongsttaxamount)?'Tax':'Gst'
    //  const subtotal = this.model.TotalOrderPrice;
   //   const totalTax = this.model.TotalGST_Amount + this.model.Cessamount + this.model.Nongsttaxamount;
    //  const grandTotal = this.model.TotalOrderPrice + totalTax;
        if(printType === PageSize.Size58){
            return{
                pageSize: ThermalPrinterPageSize,
                pageOrientation: PageOrientation.portrait,
    
                // [left, top, right, bottom] or [horizontal, vertical] or just a number
                // for equal margins
                pageMargins: [2, 10, 2, 10],
                content: [
                  {
                    text: 'Purchase Order',
                    bold: true,
                    fontSize: 14,
                    alignment: 'center',
                    decoration: 'underline',
                    margin: [0, 0, 0, 10]
                  },
                  this.IsShowOrgLogo?{
                      margin: [0, 0, 0, 10],
                      alignment: 'center',
                      columns: [
                          
                          await this.getOrgLogoImage(printType),
                    ]
                  }:'',
                  {
                    margin: [0, 0, 0, 10],
                    alignment: 'left',
                    columns: [
                      [
                       {
                        text: this.orgDetails.Name,
                        style: 'header',
    
                      },
                      {
                        text: (this.orgDetails.GSTNo)?('GST NO: '+this.orgDetails.GSTNo):'',
                        style: 'smallText',
                      },
                        {
                          text: this.orgDetails.Address.Address1 + ', ' + this.orgDetails.Address.Address2,
                          style: 'smallText',
                        },
                        {
                          text: this.orgDetails.Address.CityName + ', ' + this.orgDetails.Address.DistrictName,
                          style: 'smallText',
                        },
    
                        {
                          text: this.orgDetails.Address.StateName + ', ' + this.orgDetails.Address.Pin,
                          style: 'smallText',
                        },
    
                        {
                          text:  this.orgDetails.Phone,
                          style: 'smallText',
                        },
                        {
                          columns:[
                          {
                          text: this.orgDetails.EmailId,
                          style: 'smallText',
                          margin: [0, 0, 0, 15],
                          width: 130
                          },
                        ]
                        },
    
    
                        {
                          text: 'Purchase Order: ' + this.model.OrderNo,
                          style: 'smallText',
                          bold:true,
                        },
                        {
                          text: 'Order Date: ' + this.datePipe.transform(new Date(this.model.OrderDate), "medium"),
                          style: 'smallText',
                          fontSize:7,
                          bold:true,
                        },
                        {
                          text: 'Manager: ' + this.model.ModifiedBy,
                          style: 'smallText',
                          bold:true,
                        },
    
    
                      ],
    
                    ]
    
                  },
                  {
                    margin: [0, 0, 0, 10],
    
                    columns: [
                      [
                      //  await this.getSupplierImage(printType),
                        {
                          text: this.model.SupplierName,
                          style: 'header',
                          alignment: 'center',
                        },
    
                        {
                          text: this.model.SupplierAddress.StateName + ', ' + this.model.SupplierAddress.CityName +', '+this.model.SupplierAddress.Pin,
                          style: 'smallText',
                        },
    
    
    
                        {
                          text: this.model.ContactNo,
                          style: 'smallText',
                        },
                        {
                          columns:[
                            {
                          text: (this.model.SupplierEmailId)?this.model.SupplierEmailId:'',
                          style: 'smallText',
                          width:130,
                            }
                          ]
    
                        },
                      
    
    
                      ],
    
                    ]
    
                  },
    
                  {
                    margin: [0, 0, 0, 0],
                    bold: true,
    
    
                        text: 'Sr.  '+'Items  '+'HSNCode  '+'OrderQty  '+'DeliveredQty  '+TaxColumn+' '+'OrderPrice    '+'Status',
                        style: 'amountText',
                       decoration:'underline',
                        alignment: 'left',
                        fontSize:7
    
    
    
                  },
    
                  this.getProductDetailsObject(printType),
    
                  {
    
                    text:'==============',
                    alignment:'right',
                    bold:true,
                    fontSize:10,
                    margin:[5,10,5,5]
    
    
               },
    
                  {
    
                      text:'Total Items: '+this.model.Total_Item,
                      alignment:'left',
                      bold:true,
                      fontSize:8,
                      margin:[5,10,5,3]
    
    
                 },
                 {
    
                    text:'Total Order Qty: '+this.model.TotalOrder_Packed_Quantity +':'+this.model.TotalOrder_Loose_Quantity,
                    alignment:'left',
    
                    bold:true,
                    fontSize:8,
                    margin:[5,0,0,3]
    
    
               },
               {
    
                text:'Total Delivered Qty: '+this.model.TotalDeliver_Packed_Quantity+':'+this.model.TotalDeliver_Loose_Quantity,
                alignment:'left',
    
                bold:true,
                fontSize:8,
                margin:[5,0,0,10]
    
    
           },
           /*
                 {
    
                  style:'subTotalText',
                    columns: [
                      {
                        text:'Subtotal:',
                        width:56,
                      },
                      {
                          margin:[2,0,2,0],
                          text:this.currency+' '+this.model.TotalOrderPrice.toFixed(2),
                          width:69,
                      },
                    ]
                },
                {
    
                  style:'subTotalText',
                    columns: [
                      {
                        text:(this.model.Nongsttaxamount)?'Tax':'GST:',
                        width:56,
                      },
                      {
                        margin:[2,0,2,0],
                        text:(this.model.Nongsttaxamount)?(this.currency+' '+this.model.Nongsttaxamount.toFixed(2)):(this.currency+' '+this.model.TotalGST_Amount.toFixed(2)),
                        width:69,
                      },
                    ]
                },
    
                {
    
                    style:'subTotalText',
                      columns: [
                        {
                          text:(this.model.Cessamount)?'Cess:':'',
                          width:56,
                        },
                        {
                          margin:[2,0,2,0],
                          text:(this.model.Cessamount)?(this.currency+' '+this.model.Cessamount.toFixed(2)):'',
                          width:69,
                        },
                      ]
                  },
    
    
                {
                  alignment:'right',
                    margin: [0, 5, 2, 10],
                    columns: [
                      {
                        text:'Total:',
                        style:'smallHeader',
                        width:48,
                        fontSize:8
                      },
                      {
                          text:this.currency+' '+grandTotal.toFixed(2),
                          style:'smallHeader',
                          fontSize:8,
                          width:75,
                      },
                    ]
                },
    
    */
                  {
                    columns: [
                      {
                        qr: this.model.OrderNo,
                        fit: 100,
                        alignment: 'center'
                      },
    
                    ]
                  },
                  {
                    style: 'smallfooter',
                    margin: [0, 10, 0, 0],
                    columns: [[
                      {
    
                        text: 'Thank you for being our partner!!',
    
                      },
    
                      {
                        margin: [0, 0, 0, 15],
    
                        text:   this.datePipe.transform(new Date(), "medium"),
    
    
    
                      },
    
    
                      {
    
                        text: 'Powered by',
    
                      },
                      {
    
                        text: 'Smaket Solutions pvt ltd.',
    
                      },
                      {
    
                        text: 'https://smaketsolutions.com',
    
                      },
    
                    ]]
                  },
                  {
                    image: await this.functionUtil.getBase64FromUrl('assets/images/smaket-logo-png.png'),
                    width: 100,
                    margin: [0, 5, 0, 5],
                    //  fit:100,
                    alignment: 'center',
                  },
                  {
    
                    text: 'eMail: info@smaketsolutions.com',
                    style: 'smallfooter',
                    decoration:'underline'
    
                  },
                ],
                info: {
                  title: 'smaket solutions',
                  author: 'Bikash Mohanty',
                  subject: 'Purchase Order',
    
                },
                styles: {
                  header: {
                    fontSize: 12,
                    bold: true,
                    decoration: 'underline',
                    alignment: 'center',
                    margin:[0,0,0,5],
                  },
                  smallHeader: {
                    fontSize: 8,
                    bold: true,
    
                  },
                  smallText: {
                    fontSize: 8
                  },
                  amountText: {
                    fontSize: 8,
                  },
    
                  tableHeader: {
                    bold: true,
                  },
                  proName: {
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    fontSize: 7,
                  },
                  subTotalText: {
    
                    fontSize: 7,
                    alignment: 'right',
                    bold: true,
                    margin:[0,0,0,0]
                  },
                  smallfooter: {
                    fontSize: 8,
                    bold: true,
                    alignment: 'center',
                  }
    
                }
            }
        
    }else if(printType === PageSize.SizeA4){
        return {
            pageSize: 'A4',
            pageOrientation: PageOrientation.portrait,
            // [left, top, right, bottom] or [horizontal, vertical] or just a number
            // for equal margins
            pageMargins: [15,20,15,20],
            header: function (currentPage, pageCount) {
              return [
                {
                  text: currentPage.toString() + ' of ' + pageCount,
                  alignment: 'right',
                  margin:[10,0],
                  style:'footerStyle'
                }
              ]
            },
            
            footer: {
              style:'footerStyle',
              bold:true,
              columns: [
    
              
                {
                  width:20+'%',
                  image: await this.functionUtil.getBase64FromUrl('assets/images/smaket-logo-png.png'),
                  margin: [15, 0,0,0],
                  fit: [55,55],
    
                },
                {
                  width:30+'%',
                  margin:0,
                  columns:[[
                    {
                      text:'Powered By: Smaket Solutions Pvt. Ltd.',
                    },
                  
                  ]]
                  
                  
                },
                {
                  width:20+'%',
                  margin:0,
                  columns:[[
                    {
                      text:'https://smaketsolutions.com'
                    },
                    
                  ]]
                },
                {
                  alignment:'right',
                  width:30+'%',
                  margin:[0,0,10,0],
                  text:'eMail: info@smaketsolutions.com'
                }
               
              ]   // {
            },
           
            background: function (currentPage, pageSize) {
              return {
                table: {
                  widths: [pageSize.width - 30],
                  heights: [pageSize.height - 45],
                  body: [['']]
                },
                margin: [10, 15, 10, 10]
              };
            },
            


            content: [{
                text: 'Purchase Order',
                bold: true,
                fontSize: 16,
                alignment: 'center',
                decoration: 'underline',
                margin: [0, 0, 0, 5]
            },

            {
                columns: [
                    {
                        alignment: 'left',
                        style:'smallText',
                        margin:[0,0,5,0],
                        columns:[
                            (this.IsShowOrgLogo)?{
                            width: (this.orgDetails.ImageLogoPathUrl)? 20+'%':1+'%',
                            columns:[[
                                await this.getOrgLogoImage(printType),
                            ]]
                        }:'',
                        {
                            width:(this.orgDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':99+'%',
                            columns: [[
                               {
                                text:this.orgDetails.Name,
                                bold: true,
                                fontSize:14,
                                decoration:'underline',
                               },
                               {
                                text: (this.orgDetails.GSTNo) ? ('GST NO: ' + this.orgDetails.GSTNo) : '',
              
                              },
                                {
                                    columns: [{
                                        text: this.orgDetails.Address.Address1 + ', ' + this.orgDetails.Address.Address2 + ', ' + this.orgDetails.Address.CityName + ', ' + this.orgDetails.Address.DistrictName + ', ' + this.orgDetails.Address.StateName + ', ' + this.orgDetails.Address.Pin,
                                        width: 250,
                                    },],
                                },
                                {
                                    text: 'Contact: '+this.orgDetails.Phone,
                                },
                                {
                                    columns: [
                                        {
                                            text: 'eMail: '+this.orgDetails.EmailId,
                                            margin: [0, 0, 0, 5],
                                            width: 250,
                                        },
                                    ]
                                },
    
                                {
    
                                    text: 'Purchase Order: ' + this.model.OrderNo,
                                    bold: true,
    
                                },
                                {
    
                                    text: 'Order Date:' + this.datePipe.transform(new Date(this.model.OrderDate), "medium"),
                                   
                                    bold: true,
    
                                },
                                {
                                    text: 'Account Manager: ' + this.model.ModifiedBy,
                                    bold: true,
                                }
                            ]],
                        }]
                    },
                    {
                        style:'smallText',
                        alignment: 'right',
                        columns: [


                            {
                                columns: [[
                                 //   await this.getSupplierImage(printType),
                                    {
                                        text: this.model.SupplierName,
                                        bold: true,
                                        fontSize: 14,
                                        alignment: 'left',
                                        decoration:'underline',
                                    },
                                    {
                                        text: this.model.SupplierAddress.StateName + ', ' + this.model.SupplierAddress.CityName + ', ' + this.model.SupplierAddress.Pin,
                                        alignment: 'left',
                                    },

                                    {
                                        text: 'Contact: '+this.model.ContactNo,
                                        alignment: 'left'
                                    },
                                    {
                                        text:(this.model.SupplierEmailId)?('eMail: '+ this.model.SupplierEmailId):'',
                                        alignment: 'left',

                                    },
                                 //   this.shipAddressDetails(printType)
                                ]]
                            },


                        ]
                    }

                ]
            },
            {
                style:'smallText',
                margin: [0, 5],
                table: {
                    style: 'table',
                    widths: [13, '*', 30, 40, 50, 70, 50],
                    body: this.getProductDetailsObject(printType),

                },

            },



            {
                style:'smallText',
                margin: [0, 5, 0, 10],
                bold: true,
                columns: [{
                    text: 'Total Items: ' + this.model.Total_Item,
                 //   width: 150,
                },

                {
                    width: 200,
                    columns: [
                        {
                            width: 120,
                            alignment: 'right',
                            columns: [[{
                                text: 'Total Order Qty:  '
                            },
                            {
                                text: 'Total Delivered Qty:  '
                            }]]
                        },
                        {
                            width: '*',
                            margin: [5, 0, 0, 0],
                            alignment: 'left',
                            columns: [[{
                                text: this.model.TotalOrder_Packed_Quantity + ':' + this.model.TotalOrder_Loose_Quantity
                            },
                            {
                                text: this.model.TotalDeliver_Packed_Quantity + ':' + this.model.TotalDeliver_Loose_Quantity
                            }]]

                        },
                    ]

                },
              /*  
                {
                    width: '*',
                    columns: [

                        {
                            width: 80,
                            alignment: 'right',
                            columns: [[{
                                text: 'Subtotal: '
                            }, {
                                text: (this.model.Nongsttaxamount)?'Tax: ':'GST'
                            },
                            
                            {
                                text: (this.model.Cessamount)?'Cess: ':''
                            },
                            {
                                text: 'Total: '
                            }]]

                        },
                        {
                            width: '*',
                            alignment: 'right',
                            columns: [[{
                                text: this.currency + subtotal.toFixed(2)
                            },
                            {
                                text: (this.model.Nongsttaxamount)?(this.currency+' ' +  this.model.Nongsttaxamount.toFixed(2)):(this.currency+' ' + this.model.TotalGST_Amount.toFixed(2)),
                            },
                            {
                                text:(this.model.Cessamount)?(this.currency +' '+ this.model.Cessamount.toFixed(2)):''
                            },
                            {
                                text: this.currency +' '+ grandTotal.toFixed(2)
                            }]]

                        }

                    ]
                },
            */
            ]
            },
            {

                columns:[
                  {
                    width:40+'%',
                    style:'smallText',
        
                    bold: true,
                    columns: [[
                      {
                        image: await this.functionUtil.getBase64FromUrl('assets/images/smaket-logo-png.png'),
        
                        margin: [0, 5, 0, 5],
        
                        fit: [100,100],
        
                      },
        
                      {
        
        
        
                        columns: [[
                          {
        
                            text: 'Powered by',
        
                          },
                          {
        
                            text: 'Smaket Solutions pvt ltd.',
        
                          },
                          {
        
                            text: 'https://smaketsolutions.com',
        
                          },
                          {
        
                            text: 'eMail: info@smaketsolutions.com',
        
                            decoration: 'underline',
        
                            bold: true,
        
                          },
                        ]]
                      }]],
        
                  },
                  {
                    width:30+'%',
                    style:'smallText',
                    alignment: 'center',
                    margin: [0,5],
                    bold: true,
                    columns: [[
                      {
                        qr: this.model.OrderNo,
                        fit: 100,
        
                      },
                      {
                        margin: [0, 5, 0, 0],
                        text: 'Thank You for shopping with us.',
        
                      },
                      {
                        text: 'Please visit again.',
        
                      },
        
                      {
                        margin: [0, 0, 0, 5],
        
                        text: this.datePipe.transform(new Date(), "medium"),
        
        
        
                      },
        
        
        
        
                    ]]
                  },
                  {
                    width:30+'%',
                    style:'smallText',
                    text:''
                  
        
                  },
                ]
               },
        



            ],
            info: {
                title: 'smaket solutions',
                author: 'Bikash Mohanty',
                subject: 'Purchase Order',

            },
            styles: {
                table: {
                    margin: '0'
                },
                tableHeader: {
                    bold: true,
                    fontSize: 9
                },
                header: {
                    bold: true,
                },
                smallText:{
                    fontSize:9,
                  },
                  footerStyle:{
                    fontSize: 8,
                    bold:true,
                  },
            }
        }
    }else{
        return {
            pageSize: 'A5',
            pageOrientation: PageOrientation.landscape,
            // [left, top, right, bottom] or [horizontal, vertical] or just a number
            // for equal margins
            pageMargins: [15,20,15,20],
            header: function (currentPage, pageCount) {
              return [
                {
                  text: currentPage.toString() + ' of ' + pageCount,
                  alignment: 'right',
                  margin:[10,0],
                  style:'footerStyle'
                }
              ]
            },
            
            footer: {
              style:'footerStyle',
              bold:true,
              columns: [
    
              
                {
                  width:20+'%',
                  image: await this.functionUtil.getBase64FromUrl('assets/images/smaket-logo-png.png'),
                  margin: [15, 0,0,0],
                  fit: [55,55],
    
                },
                {
                  width:30+'%',
                  margin:0,
                  columns:[[
                    {
                      text:'Powered By: Smaket Solutions Pvt. Ltd.',
                    },
                  
                  ]]
                  
                  
                },
                {
                  width:20+'%',
                  margin:0,
                  columns:[[
                    {
                      text:'https://smaketsolutions.com'
                    },
                    
                  ]]
                },
                {
                  alignment:'right',
                  width:30+'%',
                  margin:[0,0,10,0],
                  text:'eMail: info@smaketsolutions.com'
                }
               
              ]   // {
            },
           
            background: function (currentPage, pageSize) {
              return {
                table: {
                  widths: [pageSize.width - 30],
                  heights: [pageSize.height - 45],
                  body: [['']]
                },
                margin: [10, 15, 10, 10]
              };
            },
            


            content: [{
                text: 'Purchase Order',
                bold: true,
                fontSize: 16,
                alignment: 'center',
                decoration: 'underline',
                margin: [0, 0, 0, 5]
            },

            {
                columns: [
                    {
                        alignment: 'left',
                        style:'smallText',
                        margin:[0,0,5,0],

                        columns: [
                            this.IsShowOrgLogo?{
                            width: (this.orgDetails.ImageLogoPathUrl)? 20+'%':1+'%',
                            columns:[[
                                await this.getOrgLogoImage(printType),
                            ]]
                        }:'',
                        {
                        width:(this.orgDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':99+'%',
                        columns: [[
                           {
                            text:this.orgDetails.Name,
                            bold: true,
                            fontSize:14,
                            decoration:'underline',
                           },
                           {
                            text: (this.orgDetails.GSTNo) ? ('GST NO: ' + this.orgDetails.GSTNo) : '',
          
                          },
                            {
                                columns: [{
                                    text: this.orgDetails.Address.Address1 + ', ' + this.orgDetails.Address.Address2 + ', ' + this.orgDetails.Address.CityName + ', ' + this.orgDetails.Address.DistrictName + ', ' + this.orgDetails.Address.StateName + ', ' + this.orgDetails.Address.Pin,
                                    width: 250,
                                },],
                            },
                            {
                                text: 'Contact: '+this.orgDetails.Phone,
                            },
                            {
                                columns: [
                                    {
                                        text: 'eMail: '+this.orgDetails.EmailId,
                                        margin: [0, 0, 0, 5],
                                        width: 250,
                                    },
                                ]
                            },

                            {

                                text: 'Purchase Order: ' + this.model.OrderNo,
                                bold: true,

                            },
                            {

                                text: 'Order Date:' + this.datePipe.transform(new Date(this.model.OrderDate), "medium"),
                               
                                bold: true,

                            },
                            {
                                text: 'Account Manager: ' + this.model.ModifiedBy,
                                bold: true,
                            }
                        ]],
                    }
                    ]
                    },
                    {
                        style:'smallText',
                        alignment: 'right',
                        columns: [


                            {
                                columns: [[
                                 //   await this.getSupplierImage(printType),
                                    {
                                        text: this.model.SupplierName,
                                        bold: true,
                                        fontSize: 14,
                                        alignment: 'left',
                                        decoration:'underline',
                                    },
                                    {
                                        text: this.model.SupplierAddress.StateName + ', ' + this.model.SupplierAddress.CityName + ', ' + this.model.SupplierAddress.Pin,
                                        alignment: 'left',
                                    },

                                    {
                                        text: 'Contact: '+this.model.ContactNo,
                                        alignment: 'left'
                                    },
                                    {
                                        text:(this.model.SupplierEmailId)?('eMail: '+ this.model.SupplierEmailId):'',
                                        alignment: 'left',

                                    },
                                 //   this.shipAddressDetails(printType)
                                ]]
                            },


                        ]
                    }

                ]
            },
            {
                style:'smallText',
                margin: [0, 5],
                table: {
                    style: 'table',
                    widths: [13, '*', 30, 40, 50, 70, 50],
                    body: this.getProductDetailsObject(printType),

                },

            },



            {
                style:'smallText',
                margin: [0, 5, 0, 10],
                bold: true,
                columns: [{
                    text: 'Total Items: ' + this.model.Total_Item,
                 //   width: 150,
                },

                {
                    width: 200,
                    columns: [
                        {
                            width: 120,
                            alignment: 'right',
                            columns: [[{
                                text: 'Total Order Qty:  '
                            },
                            {
                                text: 'Total Delivered Qty:  '
                            }]]
                        },
                        {
                            width: '*',
                            margin: [5, 0, 0, 0],
                            alignment: 'left',
                            columns: [[{
                                text: this.model.TotalOrder_Packed_Quantity + ':' + this.model.TotalOrder_Loose_Quantity
                            },
                            {
                                text: this.model.TotalDeliver_Packed_Quantity + ':' + this.model.TotalDeliver_Loose_Quantity
                            }]]

                        },
                    ]

                },
              /*  
                {
                    width: '*',
                    columns: [

                        {
                            width: 80,
                            alignment: 'right',
                            columns: [[{
                                text: 'Subtotal: '
                            }, {
                                text: (this.model.Nongsttaxamount)?'Tax: ':'GST'
                            },
                            
                            {
                                text: (this.model.Cessamount)?'Cess: ':''
                            },
                            {
                                text: 'Total: '
                            }]]

                        },
                        {
                            width: '*',
                            alignment: 'right',
                            columns: [[{
                                text: this.currency + subtotal.toFixed(2)
                            },
                            {
                                text: (this.model.Nongsttaxamount)?(this.currency+' ' +  this.model.Nongsttaxamount.toFixed(2)):(this.currency+' ' + this.model.TotalGST_Amount.toFixed(2)),
                            },
                            {
                                text:(this.model.Cessamount)?(this.currency +' '+ this.model.Cessamount.toFixed(2)):''
                            },
                            {
                                text: this.currency +' '+ grandTotal.toFixed(2)
                            }]]

                        }

                    ]
                },
            */
            ]
            },
            {

                columns:[
                  {
                    width:40+'%',
                    style:'smallText',
        
                    bold: true,
                    columns: [[
                      {
                        image: await this.functionUtil.getBase64FromUrl('assets/images/smaket-logo-png.png'),
        
                        margin: [0, 5, 0, 5],
        
                        fit: [100,100],
        
                      },
        
                      {
        
        
        
                        columns: [[
                          {
        
                            text: 'Powered by',
        
                          },
                          {
        
                            text: 'Smaket Solutions pvt ltd.',
        
                          },
                          {
        
                            text: 'https://smaketsolutions.com',
        
                          },
                          {
        
                            text: 'eMail: info@smaketsolutions.com',
        
                            decoration: 'underline',
        
                            bold: true,
        
                          },
                        ]]
                      }]],
        
                  },
                  {
                    width:30+'%',
                    style:'smallText',
                    alignment: 'center',
                    margin: [0,5],
                    bold: true,
                    columns: [[
                      {
                        qr: this.model.OrderNo,
                        fit: 100,
        
                      },
                      {
                        margin: [0, 5, 0, 0],
                        text: 'Thank You for shopping with us.',
        
                      },
                      {
                        text: 'Please visit again.',
        
                      },
        
                      {
                        margin: [0, 0, 0, 5],
        
                        text: this.datePipe.transform(new Date(), "medium"),
        
        
        
                      },
        
        
        
        
                    ]]
                  },
                  {
                    width:30+'%',
                    style:'smallText',
                    text:''
                  
        
                  },
                ]
               },
        



            ],
            info: {
                title: 'smaket solutions',
                author: 'Bikash Mohanty',
                subject: 'Purchase Order',

            },
            styles: {
                table: {
                    margin: '0'
                },
                tableHeader: {
                    bold: true,
                    fontSize: 9
                },
                header: {
                    bold: true,
                },
                smallText:{
                    fontSize:9,
                  },
                  footerStyle:{
                    fontSize: 8,
                    bold:true,
                  },
            }
        }
    }
    }
    async printPO(printType: string) {
        if (this.orgDetails != null) {
            const documentDefinition = await this.getPOContent(printType);

            switch (printType) {
                case PageSize.Size58 :
                case PageSize.SizeA4:
                     {
                    pdfMake.createPdf(documentDefinition).print();
                    break;
                }
                case Key_Name.Download: {
                    pdfMake.createPdf(documentDefinition).download('PODetails.pdf');
                    break;
                }

                default: {
                    pdfMake.createPdf(documentDefinition).open();
                    break;
                }
            }

        } else {
            alert('Some error occurs, Please try after some time');
        }

    }

    notAcceptSpace(event){
        return this.functionUtil.notAcceptSpace(event);
       }

    ngOnDestroy() {
        this.functionUtil.closeModal(this.closeBtn);
        this.functionUtil.closeModal(this.closeBtn1);;
        this.functionUtil.closeModal(this.closeBtn2);
        this.functionUtil.closeModal(this.damageReportCloseBtn);
        this.functionUtil.closeModal(this.getDamageCloseBtn);
        this.functionUtil.closeModal(this.ZoomImgCloseBtn);

    }

}
