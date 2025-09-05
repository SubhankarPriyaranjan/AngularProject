import { DatePipe } from "@angular/common";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { currency, InvoiceType, Key_Name, Messsage, PageNo, PageOrientation, PageSize, Payment_Method, ROW_COUNT, ThermalPrinterPageSize, toWords } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { AllService,  DataService,  LogService, PagerService } from "app/_services";
import { throwError } from "rxjs";
import pdfMake from 'pdfmake/build/pdfmake';
import { POInvoice, PoInvoiceAllData, POInvoiceAllDetails, POInvoiceDetails} from "app/_models/poInvoice";
import { HttpEventType } from "@angular/common/http";
import { ActivatedRoute, Router } from "@angular/router";
import { map } from "underscore";

@Component({
  moduleId:module.id,
  templateUrl:'purchaseInvoice.component.html',
  providers:[DatePipe]
})
export class PurchaseInvoiceComponent{
  @ViewChild('uploadOrderInvoiceCloseBtn', { static: false }) uploadOrderInvoiceCloseBtn: ElementRef;
  @ViewChild('CloseSlNoModalBtn', { static: false }) CloseSlNoModalBtn: ElementRef;
  @ViewChild('ShowSlNoModalBtn', { static: false }) ShowSlNoModalBtn: ElementRef;
  purchaseInvoiceDetails:PoInvoiceAllData[];
  message: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  pager: any = {};
  pagedItems: PoInvoiceAllData[];
  IsInvoiceDetails: boolean;
  invoiceProductDetails: POInvoice;
  mPageNo: number;
  IsSearchInvoice: boolean;
  currency: currency;
  date = new Date();
  pageSize: any;
  isLoading: boolean;
  today: Date;
  dueDate: Date;
  filterPOInvoice: any[];
  POInvoiceDetails: POInvoiceAllDetails;
  POInvoiceDetailsByInvoice: POInvoiceDetails;
  IsProgress: boolean;
  fileUploadProgress: string;
  paymentMode: any;
  showmoreIndex: number =0;
  taxType: any = InvoiceType;
  IsBalanceSheet : boolean;
  IsDetailsQR :boolean;
  IsPaymentDetails : boolean;
  IsMRP : boolean;
  IsProductSize : boolean;
  IsProductModelNumber : boolean;
  IsProductColor : boolean;
  IsProductBrandName : boolean;
	IsProductExpiryDate : boolean;
	IsProductManufactureDate : boolean;
  checkForPdfShow : number;
  noShow : number;
  isMrpUI:boolean;
  isSizeUI:boolean;
  isBrandUI:boolean;
  isModelNoUI:boolean;
  isColorUI:boolean;
  isMfgDateUI:boolean;
  isExpDateUI:boolean;
  noOfUIColumnSelected:number;
  IsOrgShortName:boolean;
  searchInvoiceTerm: string;
  IsIndTypeJewellery : boolean;
  IsGrossWeight:boolean;
  IsNetWeight:boolean;
  IsMakingCharges:boolean;
  IsPurity:boolean;
  IsQty:boolean;
  IsOrnamentCatagory:boolean;
  IsStone:boolean;
  colSpanNumber:number = 6;
  IsLenthWidthColShow:boolean;
  noOfJewelleryCol:number = 0;
  IsShowOrgLogo: boolean;
  constructor(
    private allServices: AllService,
    private logService: LogService,
    private pagerService: PagerService,
    private datePipe: DatePipe,
    private functionUtils: FunctionUtils,
    private dataService:DataService,
    private router:Router,
    private activatedRoute:ActivatedRoute,

  ) {

  }

  ngOnInit() {
    this.mPageNo = PageNo;
    this.paymentMode = Payment_Method;
    this.pageSize = PageSize;
    this.currency = FunctionUtils.getCurrency();
    if (this.dataService.TransactionId) {
      this.onClickPOInvoiceDetails(this.dataService.TransactionId);
      this.getPurchaseInvoiceDetails();
    } else {
      this.getPurchaseInvoiceDetails();
      this.IsInvoiceDetails = false;
    }
    // this.getPurchaseInvoiceDetails();
    this.today = new Date();
    this.IsShowOrgLogo=localStorage.getItem(Key_Name.IsShowOrgLogo)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsShowOrgLogo))):false;
    this.IsLenthWidthColShow=localStorage.getItem(Key_Name.IsLenthWidthColShow)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsLenthWidthColShow))):false;
    this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
    this.IsGrossWeight=localStorage.getItem(Key_Name.IsGrossWeight)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsGrossWeight))):false;
    this.IsNetWeight=localStorage.getItem(Key_Name.IsNetWeight)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsNetWeight))):false;
    this.IsMakingCharges=localStorage.getItem(Key_Name.IsMakingCharges)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsMakingCharges))):false;
    this.IsPurity=localStorage.getItem(Key_Name.IsPurity)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsPurity))):false;
    this.IsQty=localStorage.getItem(Key_Name.IsQty)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsQty))):true;
    this.IsOrnamentCatagory=localStorage.getItem(Key_Name.IsOrnamentCatagory)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsOrnamentCatagory))):false;
    this.IsStone=localStorage.getItem(Key_Name.IsStone)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsStone))):false;
    this.IsBalanceSheet=localStorage.getItem(Key_Name.IsBalanceSheet)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsBalanceSheet))):false;
    this.IsPaymentDetails=localStorage.getItem(Key_Name.IsPaymentDetails)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsPaymentDetails))):false;
    this.IsDetailsQR=localStorage.getItem(Key_Name.IsDetailsQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsDetailsQR))):false;
    this.IsMRP=localStorage.getItem(Key_Name.IsMRP)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsMRP))):false;
    this.IsProductSize=localStorage.getItem(Key_Name.IsProductSize)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductSize))):false;
    this.IsProductModelNumber=localStorage.getItem(Key_Name.IsProductModelNumber)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductModelNumber))):false;
    this.IsProductColor=localStorage.getItem(Key_Name.IsProductColor)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductColor))):false;
    this.IsProductBrandName=localStorage.getItem(Key_Name.IsProductBrandName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductBrandName))):false;
    this.IsProductExpiryDate=localStorage.getItem(Key_Name.IsProductExpiryDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductExpiryDate))):false;
    this.IsProductManufactureDate=localStorage.getItem(Key_Name.IsProductManufactureDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductManufactureDate))):false;
    this.noShow = +localStorage.getItem(Key_Name.noOfPdfColumnSelected);
    this.checkForPdfShow = (localStorage.getItem(Key_Name.noOfPdfColumnSelected))?(this.noShow):0;
    this.checkForPdfShow = (this.IsProductManufactureDate)? this.checkForPdfShow - 1 :  this.checkForPdfShow;
    this.checkForPdfShow = (this.IsProductExpiryDate)? this.checkForPdfShow - 1 :  this.checkForPdfShow;
    this.isMrpUI = localStorage.getItem(Key_Name.isMrpUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isMrpUI))):false;
    this.isSizeUI = localStorage.getItem(Key_Name.isSizeUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isSizeUI))):false;
    this.isBrandUI = localStorage.getItem(Key_Name.isBrandUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isBrandUI))):false;
    this.isModelNoUI = localStorage.getItem(Key_Name.isModelNoUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isModelNoUI))):false;
    this.isColorUI = localStorage.getItem(Key_Name.isColorUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isColorUI))):false;
    this.isMfgDateUI = localStorage.getItem(Key_Name.isMfgDateUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isMfgDateUI))):false;
    this.isExpDateUI = localStorage.getItem(Key_Name.isExpDateUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isExpDateUI))):false;
    const data = +localStorage.getItem(Key_Name.noOfUIColumnSelected);
    this.noOfUIColumnSelected = (localStorage.getItem(Key_Name.noOfUIColumnSelected))?(data):0;
    this.IsOrgShortName=localStorage.getItem(Key_Name.IsOrgShortName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsOrgShortName))):false;

    this.IsSearchInvoice = false;
    this.colSpanNumber =(this.IsIndTypeJewellery)?11:6;
    this.colSpanNumber += this.noOfUIColumnSelected;
    this.noOfJewelleryCol = 0;
    // if(this.IsIndTypeJewellery)
    // this.calcNoOfJewelleryCol();
  }





  setPage(page: number) {
    if (this.filterPOInvoice.length) {
      this.message = '';
  }
    this.pager = this.pagerService.getPager(this.filterPOInvoice.length, page);
    this.pagedItems = this.filterPOInvoice.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }

  // getPurchaseInvoiceDetails() {
  //   this.message = this.stringUtility.loadingMessage;
  //   this.IsInvoiceDetails = false;
  //   this.isLoading = true;
  //   this.purchaseInvoiceDetails = this.filterPOInvoice= [];
  //   this.allServices.GetPurchaseInvoiceDetails().subscribe(
  //     data => {
  //       this.message = this.stringUtility.waitingMessage;
  //       this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', 'onSuccess', data)
  //       if (data && data.lstPurchaseInvoiceData && data.lstPurchaseInvoiceData.length) {
  //         this.POInvoiceDetails = new POInvoiceDetails(data)

  //             this.purchaseInvoiceDetails =  this.POInvoiceDetails.lstPurchaseInvoiceData;
  //             this.filterPOInvoice = [...this.purchaseInvoiceDetails];
  //             this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', 'onSuccess', this.filterPOInvoice)
  //             this.message = '';

  //       } else {
  //         this.message = this.stringUtility.unAvailableMessage;
  //         this.logService.warn('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', 'onSuccess', data)
  //       }
  //       this.setPage(1);
  //       this.isLoading = false;
  //       return true;
  //     },
  //     error => {
  //       this.message = this.stringUtility.errorMessage;
  //       this.logService.error('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', 'onError', error);
  //       this.isLoading = false;
  //       return throwError(error);
  //     });

  // }
  getPurchaseInvoiceDetails(pageNumber: number = PageNo, rowCount: number = ROW_COUNT) {
    if (pageNumber === 1) {
      // this.IsInvoiceDetails = false;
      this.isLoading = true;
      this.purchaseInvoiceDetails = [];
      this.filterPOInvoice = [];
      this.message = this.stringUtility.loadingMessage;
  }
  this.allServices.GetPurchaseInvoiceAllDetails(pageNumber, rowCount).subscribe(
      data => {
          this.message = (pageNumber === 1) ? this.stringUtility.waitingMessage : '';
          if (data.length > 0) {
            this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', 'onSuccess', data)
              const proarry = [];
              map(data, (item, i) => {
                  if (item) {
                      proarry.push(new PoInvoiceAllData(item));
                  }
              });
              
              this.purchaseInvoiceDetails = [...this.purchaseInvoiceDetails, ...proarry];
              this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', ' data in local array-', this.purchaseInvoiceDetails)
              if (!this.IsSearchInvoice) {
                  this.filterPOInvoice = [...this.purchaseInvoiceDetails];

                  const pageNo = this.pager.currentPage || 1;
                  this.setPage(pageNo);
              }
              //  }

              const totalRowCount = proarry[0].totalRowCount;
              let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
              if ((totalRowCount % ROW_COUNT) > 0) {
                  ++totalPageCount;
              }
              console.log("generate po data 002 mPageNo", this.mPageNo)
              if (++this.mPageNo <= totalPageCount) {
                  this.getPurchaseInvoiceDetails(this.mPageNo, ROW_COUNT);
              } else {
                  //Reset to 1 once fetched
                  this.mPageNo = 1;
              }

          } else {
              this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', ' onSuccess  data -', data)
              this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
          }
          this.isLoading = false;
          return true;
      },
      error => {
          this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceDetails()', ' onError-', 'error details-', error)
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
  showmore(index){
    this.showmoreIndex = index;
  }
  clickBarcode(){
    this.dataService.purchaseInvoiceDetailsObj = this.invoiceProductDetails;
    this.router.navigate(['../saGenerateBarCode'], { relativeTo: this.activatedRoute });
  }

  onClickPOInvoiceDetails(invoiceNo: number) {
    this.logService.log('PurchaseInvoiceComponent', 'onClickPOInvoiceDetails()', 'get method parameter', invoiceNo)
    this.message = this.stringUtility.loadingMessage;
    this.IsInvoiceDetails = false;
    this.isLoading = true;
    this.allServices.GetPurchaseInvoiceByInvoice(invoiceNo).subscribe(
      data => {
        this.message = this.stringUtility.waitingMessage;
        this.logService.log('PurchaseInvoiceComponent', 'onClickPOInvoiceDetails()', 'onSuccess', data)
        if (data && data.lstPurchaseInvoiceDataByInvoice && data.lstPurchaseInvoiceDataByInvoice.length) {
          this.POInvoiceDetailsByInvoice = new POInvoiceDetails(data)
              this.invoiceProductDetails = {...this.POInvoiceDetailsByInvoice.lstPurchaseInvoiceDataByInvoice[0]};
              this.message = '';
        } else {
          this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('PurchaseInvoiceComponent', 'onClickPOInvoiceDetails()', 'onSuccess', data)
        }
        this.isLoading = false;
        return true;
      },
      error => {
        this.message = this.stringUtility.errorMessage;
        this.logService.error('PurchaseInvoiceComponent', 'onClickPOInvoiceDetails()', 'onError', error);
        this.isLoading = false;
        return throwError(error);
      });

    // this.invoiceProductDetails = {...data};
    this.IsInvoiceDetails = true;

    this.logService.log('PurchaseInvoiceComponent', 'onClickPOInvoiceDetails()', 'transaction details', this.invoiceProductDetails)

  }
  checkEwayDetails(EwayDetails) {
    if (
      EwayDetails == null ||
      (EwayDetails.EwayBillNo == null &&
        EwayDetails.EwayBillDate == null &&
        EwayDetails.DeliveryNote == null &&
        EwayDetails.DeliveryNoteDate == null &&
        EwayDetails.BuyerOrderNo == null &&
        EwayDetails.BuyerOrderDate == null &&
        EwayDetails.DispatchDocNo == null &&
        EwayDetails.Description == null)
    )
      return false;
    else
      return true;
  }
 CloseSlNoModal(){
    this.ShowSlNoModalBtn.nativeElement.click();
  }
  closeInvoiceDetails() {
    this.IsInvoiceDetails = false;
    this.invoiceProductDetails = null;
    // if (this.IsSearchInvoice) {
    //   this.filterPOInvoice = [...this.purchaseInvoiceDetails];
    //   this.setPage(1);
    //   this.IsSearchInvoice = false;
    // }
  }





  SearchPoInvoice() {
    if (!this.searchInvoiceTerm) {
      this.IsSearchInvoice = false;
      this.filterPOInvoice = [...this.purchaseInvoiceDetails];
    } else {
      this.IsSearchInvoice = true;
      this.filterPOInvoice = this.purchaseInvoiceDetails.filter((item) => {
        return ((new RegExp(this.searchInvoiceTerm, 'i').test(item.Orderid)) || (new RegExp(this.searchInvoiceTerm, 'i').test(item.SupplierName)) ||
        (new RegExp(this.searchInvoiceTerm, 'i').test(String(item.InvoiceNo))) || (new RegExp(this.searchInvoiceTerm, 'i').test(item.Billno))
        || (new RegExp(this.searchInvoiceTerm, 'i').test(item.SupplierContactNo)));

      });
    }
    this.setPage(1);
    if (!this.filterPOInvoice.length) {
      this.message = this.stringUtility.unAvailableMessage;
    } else
      this.message = '';


  }

 

onUploadOrderInvoiceImage(fileData){
  if(this.invoiceProductDetails && this.invoiceProductDetails.InvoiceNo){
  this.IsProgress= true;
  this.allServices.UploadOrderInvoiceImage(String(this.invoiceProductDetails.InvoiceNo),fileData)
      .subscribe(events => {
          switch (events.type) {
              case HttpEventType.UploadProgress: {
                  this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
                  break;
              }
              case HttpEventType.Response: {
                  this.IsProgress = false;
                  this.fileUploadProgress = '';
                  this.logService.log('PurchaseInvoiceComponent', 'onUploadOrderInvoiceImage(fileData)', 'onSuccess', events.body);
                  this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
                  this.closeUploadOrderInvoiceModal();
                  break;
              }
          }

      },
          error => {
              this.IsProgress = false;
              this.fileUploadProgress = this.stringUtility.errorMessage;
              this.logService.error('PurchaseInvoiceComponent', 'onUploadOrderInvoiceImage(fileData)', 'onError', error)
              if ((error.status) || error.status === 0) {
                  this.alertUtility.errorAlert(error.status);
              }
  return throwError(error);

          });
      }else{
         return false;
      }
}

closeUploadOrderInvoiceModal(){
  this.functionUtils.closeModal(this.uploadOrderInvoiceCloseBtn);

}


returnPoInvoice(){
  this.dataService.POInvoiceDetails = this.invoiceProductDetails;
  this.router.navigate(['../returnPurchaseInvoice'], { relativeTo: this.activatedRoute });
}


  async  printInvoice(pageSize: string, method: string) {
    const documentDefinition = await this.getInvoiceContent(pageSize);
    const pdfName:string = 'Purchase_invoice_'+String(this.invoiceProductDetails.InvoiceNo)+'.pdf';

    switch (method) {
      case Key_Name.Print: {
        pdfMake.createPdf(documentDefinition).print();
        break;
      }
      case Key_Name.Download: {
        pdfMake.createPdf(documentDefinition).download(pdfName);
        break;
      }
      default: {
        pdfMake.createPdf(documentDefinition).open();
        break;
      }
    }

  }
  async getOrgLogoImage() {
    const obj = (this.invoiceProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 
      {
        image: await this.functionUtils.getBase64FromUrl(this.invoiceProductDetails.ImageLogoPathUrl),
        // margin:[0,5,0,5],
        fit:[40,40],
        // alignment: 'right'
      }:{};
    return obj;
  }
    getSupplierDetailsObj(pageSize:string){
      if(!this.invoiceProductDetails.SupplierName) return null;
      const supplierAddress =(this.invoiceProductDetails.SupplierAddress)?
                              ((this.invoiceProductDetails.IsTaxable)?
                                  (
                              (this.invoiceProductDetails.SupplierAddress.Address1 ? this.invoiceProductDetails.SupplierAddress.Address1 + ',' : '') +
                              (this.invoiceProductDetails.SupplierAddress.Address2 ? this.invoiceProductDetails.SupplierAddress.Address2 + ',' : '') +
                              (this.invoiceProductDetails.SupplierAddress.CityName ? this.invoiceProductDetails.SupplierAddress.CityName + ',' : '')+
                              (this.invoiceProductDetails.SupplierAddress.DistrictName ? this.invoiceProductDetails.SupplierAddress.DistrictName + ',' : '') +
                              (this.invoiceProductDetails.SupplierAddress.StateName ? this.invoiceProductDetails.SupplierAddress.StateName + ',\n' : '') +
                              (this.invoiceProductDetails.SupplierAddress.CountryName ? this.invoiceProductDetails.SupplierAddress.CountryName : '') +
                              (this.invoiceProductDetails.SupplierAddress.Pin != 0 ? ','+this.invoiceProductDetails.SupplierAddress.Pin : '')
                            ):
                            (
                              (this.invoiceProductDetails.SupplierAddress.CityName ? this.invoiceProductDetails.SupplierAddress.CityName + ',' : '') +
                              (this.invoiceProductDetails.SupplierAddress.StateName ? this.invoiceProductDetails.SupplierAddress.StateName : '')
                              )):'';
      if(pageSize === PageSize.SizeA4){
        return{
          columns: [[
            //   await this.getSupplierImage(printType),
            {
              text:  this.invoiceProductDetails.SupplierName,
              bold: true,
              fontSize: 14,
              alignment: 'left',
              decoration: 'underline',
            },
            {
              text:'Contact Person: ' + this.invoiceProductDetails.SupplierContactPerson,

              alignment: 'left',
            },

            {
              text: (this.invoiceProductDetails.SupplierGSTNo && this.invoiceProductDetails.IsTaxable)?'GST NO: ' + this.invoiceProductDetails.SupplierGSTNo:'',
              alignment: 'left',
            
            },
            {
              text: (this.invoiceProductDetails.SupplierTinNo)?'PAN NO: ' + this.invoiceProductDetails.SupplierTinNo:'',
              alignment: 'left',
            
            },

            {
              text:supplierAddress,
              alignment: 'left',
            },

            {
              text: 'Contact: ' + this.invoiceProductDetails.SupplierContactNo,
              alignment: 'left'
            },
            {
              text:(this.invoiceProductDetails.SupplierEmailId)?('eMail: ' + this.invoiceProductDetails.SupplierEmailId):'',
              alignment: 'left',

            },
          ]]
        }
      }else{
      return[
      
        {
          text:this.invoiceProductDetails.SupplierName,
          style: 'header',
          alignment: 'center',
        },
        {
          text: (this.invoiceProductDetails.SupplierContactPerson) ? ('Contact Person: ' + this.invoiceProductDetails.SupplierContactPerson) : '',
          // text:'Contact Person: ' + this.invoiceProductDetails.SupplierContactPerson, 
          style: 'smallText',
        },
  
        {
          text: (this.invoiceProductDetails.SupplierGSTNo && this.invoiceProductDetails.IsTaxable) ? ('GST NO: ' + this.invoiceProductDetails.SupplierGSTNo) : '',
          style: 'smallText',
        },
        {
          text: (this.invoiceProductDetails.SupplierTinNo) ? ('PAN NO: ' + this.invoiceProductDetails.SupplierTinNo) : '',
          style: 'smallText',
        },
        {
          text:(this.invoiceProductDetails.SupplierAddress && this.invoiceProductDetails.IsTaxable)?
          (this.invoiceProductDetails.SupplierAddress.Address1 ? this.invoiceProductDetails.SupplierAddress.Address1 + ',' : '') +
          (this.invoiceProductDetails.SupplierAddress.Address2 ? this.invoiceProductDetails.SupplierAddress.Address2 : '') : '',

          style: 'smallText',
        },
        {
          text:(this.invoiceProductDetails.SupplierAddress && this.invoiceProductDetails.IsTaxable)?
          ((this.invoiceProductDetails.SupplierAddress.DistrictName ? this.invoiceProductDetails.SupplierAddress.DistrictName + ',' : '') +
          (this.invoiceProductDetails.SupplierAddress.CityName ? this.invoiceProductDetails.SupplierAddress.CityName : '')) 
          : supplierAddress,
          style: 'smallText',
        },
  
        {
          text:(this.invoiceProductDetails.SupplierAddress && this.invoiceProductDetails.IsTaxable)?
           (
            (this.invoiceProductDetails.SupplierAddress.StateName ? this.invoiceProductDetails.SupplierAddress.StateName + ',' : '') +
            (this.invoiceProductDetails.SupplierAddress.CountryName ? this.invoiceProductDetails.SupplierAddress.CountryName + ',' : '') +
          (this.invoiceProductDetails.SupplierAddress.Pin != 0 ? this.invoiceProductDetails.SupplierAddress.Pin : '')
            ):'',
          style: 'smallText',
        },
  
        {
          text: this.invoiceProductDetails.SupplierContactNo,
          style: 'smallText',
        },
        {
          columns: [
            {
              text:(this.invoiceProductDetails.SupplierEmailId)?(this.invoiceProductDetails.SupplierEmailId):'',
              style: 'smallText',
              // width: 130,
            }
          ]
        },
      ]
    }
    }

    shipAddressDetails(pageSize){

      if(this.invoiceProductDetails.ShipToAddress && this.invoiceProductDetails.ShipToAddress.Address1){
        if(pageSize === PageSize.Size58){
        return {
          columns:[[
            {
              text:'Shipping Address',
              style: 'header',
              alignment: 'center',
              margin:[0,20,0,5]
            },
            {
              text: (this.invoiceProductDetails.SupplierName)?this.invoiceProductDetails.SupplierName:'',
              style: 'smallText',
              bold:true,
              fontSize:9,
            },
            {
              text: ((this.invoiceProductDetails.ShipToAddress.Address1) ? (this.invoiceProductDetails.ShipToAddress.Address1) : ''),
              style: 'smallText',
            },
            {
              text: (this.invoiceProductDetails.ShipToAddress.Address2)?( this.invoiceProductDetails.ShipToAddress.Address2):'',
              style: 'smallText',
            },
            {
              text: ((this.invoiceProductDetails.ShipToAddress.CityName) ? ('City: '+this.invoiceProductDetails.ShipToAddress.CityName) : ''),
              style: 'smallText',
            },

            {
              text: ((this.invoiceProductDetails.ShipToAddress.StateName) ? ('State: '+this.invoiceProductDetails.ShipToAddress.StateName) : ''),
              style: 'smallText',
            },
            {
              text: ((this.invoiceProductDetails.ShipToAddress.CountryName) ? ('Country: '+this.invoiceProductDetails.ShipToAddress.CountryName) : ''),
              style: 'smallText',
            },
            {
              text: ((this.invoiceProductDetails.ShipToAddress.Pin != 0) ? ('Pin: '+this.invoiceProductDetails.ShipToAddress.Pin) : ''),
              style: 'smallText',
            },

          ]]

        }}else{
          return{
            columns:[
              [
  
                {
                  style:'rowTopMargin',
                  text: (this.invoiceProductDetails.SupplierName)?this.invoiceProductDetails.SupplierName:'' ,
                 bold:true,
                 fontSize:10,
                },
                {
                  style:'rowBottomMargin',
                  columns: [
                    {
                      text: (this.invoiceProductDetails.ShipToAddress.Address1 ? this.invoiceProductDetails.ShipToAddress.Address1 + ',' : '') +
                      (this.invoiceProductDetails.ShipToAddress.Address2 ? this.invoiceProductDetails.ShipToAddress.Address2 + ',' : '') +
                      (this.invoiceProductDetails.ShipToAddress.CityName ? this.invoiceProductDetails.ShipToAddress.CityName + ',' : '')+
                      (this.invoiceProductDetails.ShipToAddress.DistrictName ? this.invoiceProductDetails.ShipToAddress.DistrictName + ',' : '') +
                      (this.invoiceProductDetails.ShipToAddress.StateName ? this.invoiceProductDetails.ShipToAddress.StateName : '') +
                      (this.invoiceProductDetails.ShipToAddress.CountryName ? this.invoiceProductDetails.ShipToAddress.CountryName : '') +
                      (this.invoiceProductDetails.ShipToAddress.Pin != 0 ? ','+ this.invoiceProductDetails.ShipToAddress.Pin : ''),
                      // width: 250,
                    },
                  ]
                 
               
                },
  
  
              ]
            ]
          }

        }
      }else
      return null
    }

  async getInvoiceContent(pageSize: string) {
    const ShowTaxable = (this.invoiceProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.invoiceProductDetails.IsTaxable)?this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalTaxableAmt.toFixed(2):this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2)
    const DiscountShow = (this.invoiceProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountDetails = (this.invoiceProductDetails.IsTaxable)?this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnBill.toFixed(2):this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal.toFixed(2)
    const orgName=(this.invoiceProductDetails.IsTaxable)?
                  this.invoiceProductDetails.OrganisationName:((this.IsOrgShortName)?
                  ((this.invoiceProductDetails.OrgShortName)?
                  this.invoiceProductDetails.OrgShortName:this.invoiceProductDetails.OrganisationName):this.invoiceProductDetails.OrganisationName);
    const TaxColumName = (this.invoiceProductDetails.IsTaxable)?((this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax)?'Tax':'Gst'):'';
    const supplierAddress =(this.invoiceProductDetails.SupplierAddress)?
    ((this.invoiceProductDetails.IsTaxable)?
        (
          (this.invoiceProductDetails.SupplierAddress.Address1 ? this.invoiceProductDetails.SupplierAddress.Address1 + ',' : '') +
          (this.invoiceProductDetails.SupplierAddress.Address2 ? this.invoiceProductDetails.SupplierAddress.Address2 + ',' : '') +
          (this.invoiceProductDetails.SupplierAddress.CityName ? this.invoiceProductDetails.SupplierAddress.CityName+ ',' : '')+
          (this.invoiceProductDetails.SupplierAddress.DistrictName ? this.invoiceProductDetails.SupplierAddress.DistrictName + ',\n' : '') +
          (this.invoiceProductDetails.SupplierAddress.StateName ? this.invoiceProductDetails.SupplierAddress.StateName+ ',' : '') +
          (this.invoiceProductDetails.SupplierAddress.CountryName ? this.invoiceProductDetails.SupplierAddress.CountryName : '') +
          (this.invoiceProductDetails.SupplierAddress.Pin != 0 ? ','+this.invoiceProductDetails.SupplierAddress.Pin : '')
  )  :
  (
    (this.invoiceProductDetails.SupplierAddress.CityName ? this.invoiceProductDetails.SupplierAddress.CityName + ',' : '') +
    (this.invoiceProductDetails.SupplierAddress.StateName ? this.invoiceProductDetails.SupplierAddress.StateName : '')
  ))   :'';
    if (pageSize === PageSize.Size58) {
      return {
        pageSize: ThermalPrinterPageSize,
        pageOrientation: PageOrientation.portrait,

        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [2, 10, 2, 10],
        content: [
          {
            text: 'Invoice',
            bold: true,
            fontSize: 14,
            alignment: 'center',
            decoration: 'underline',
            margin: [0, 0, 0, 10]
          },
          {
            margin: [0, 0, 0, 10],
            alignment: 'center',
            columns: [

              [
                this.IsShowOrgLogo?await this.getOrgLogoImage():'',
                {
                  text: orgName.toUpperCase(),
                  style: 'header',
                  alignment:'center',

                },
                {
                  text: (this.invoiceProductDetails.OrganisationGSTNo && this.invoiceProductDetails.IsTaxable)?('GST NO: '+this.invoiceProductDetails.OrganisationGSTNo):'',
                  style: 'smallText',
                },
                {
                  text: 
                  (this.invoiceProductDetails.OrganisationAddress.Address1 ? this.invoiceProductDetails.OrganisationAddress.Address1 + ',' : '') +
                  (this.invoiceProductDetails.OrganisationAddress.Address2 ? this.invoiceProductDetails.OrganisationAddress.Address2 + ',' : ''),
                  style: 'smallText',
                },
                {
                  text: 
                  (this.invoiceProductDetails.OrganisationAddress.CityName ? this.invoiceProductDetails.OrganisationAddress.CityName + ',' : '') +
                  (this.invoiceProductDetails.OrganisationAddress.DistrictName ? this.invoiceProductDetails.OrganisationAddress.DistrictName + ',' : ''),
                  style: 'smallText',
                },

                {
                  text: 
                  (this.invoiceProductDetails.OrganisationAddress.StateName ? this.invoiceProductDetails.OrganisationAddress.StateName : '') +
                  (this.invoiceProductDetails.OrganisationAddress.Pin ? ','+this.invoiceProductDetails.OrganisationAddress.Pin : ''),

                  style: 'smallText',
                },

                {
                  text: this.invoiceProductDetails.Phone,
                  style: 'smallText',
                },
                {
                  columns: [
                    {
                      text: this.invoiceProductDetails.Email,
                      style: 'smallText',
                      margin: [0, 0, 0, 10],
                      width: 130
                    },
                  ]
                },


                {
                  text: 'Invoice No: ' + this.invoiceProductDetails.InvoiceNo,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text:(this.invoiceProductDetails.BatchBarcode) ? 'Batch No: ' + this.invoiceProductDetails.BatchBarcode  : '' ,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text: 'Bill No: ' + this.invoiceProductDetails.Billno,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text: 'Bill Date: ' + this.datePipe.transform(new Date(this.invoiceProductDetails.Billdate), "mediumDate"),
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },
                {
                  text:(this.invoiceProductDetails.OrderNo) ? 'Order No: ' + this.invoiceProductDetails.OrderNo  : '' ,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text:(this.invoiceProductDetails.OrderDate) ? 'Order Date: ' + this.datePipe.transform(new Date(this.invoiceProductDetails.OrderDate), "mediumDate") : '',
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },
                {
                  text:(this.invoiceProductDetails.ReceivedDate) ? 'Received Date: ' + this.datePipe.transform(new Date(this.invoiceProductDetails.ReceivedDate), "mediumDate") : '',
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },


              ],

            ]

          },
          {
            margin: [0, 0, 0, 10],

            columns: [
                this.getSupplierDetailsObj(pageSize)
         //       this.shipAddressDetails(pageSize),
            ],


          },

          {
            margin: [0, 0, 0, 0],
            bold: true,


            text: 'Sr. ' + 'Items   ' + 'Qty  '  + 'Rate   '+ TaxColumName+'   ' + 'Amount',
            style: 'amountText',
            decoration: 'underline',
            alignment: 'left',



          },

          this.getProductDetailsObject(pageSize), 
          this.getServicesDetailsObject(pageSize),

          {
            text: '================================',
            alignment: 'right',
            bold: true,
            fontSize: 7,
          },
          (!this.invoiceProductDetails.IsTaxable)?{
            text: 'Total Receive: ' + this.invoiceProductDetails.TotalReceiveQTY,
            alignment: 'left',
            bold: true,
            fontSize: 8,
            margin: [5, 10, 5, 5]
          }:'',
          (this.invoiceProductDetails.IsTaxable)?{
            style: 'subTotalText',
            alignment: 'right',
            decoration: 'underline',
            columns: [
              {
                width: 30 + '%',
                text: 'Total Item' ,
              },
              (this.invoiceProductDetails.IsTaxable)?{
                width: 35 + '%',
                text: "Subtotal" ,
              }:'',
              (this.invoiceProductDetails.IsTaxable)?{
                width: 35 + '%',
                margin: [0, 0, 2, 0],
                text: "Item Disc" ,
              }:'',
            ]
          }:'',
          (this.invoiceProductDetails.IsTaxable)?{
            style: 'subTotalText',
            alignment: 'right',
            columns: [
              {
                width: 30 + '%',
                margin: [5, 1, 0, 0],
                text: this.invoiceProductDetails.TotalItem,
              },
              (this.invoiceProductDetails.IsTaxable)?{
                width: 35 + '%',
                margin: [5, 1, 0, 0],
                text: this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2),
              }:'',
              (this.invoiceProductDetails.IsTaxable)?{
                width: 35 + '%',
                margin: [5, 1, 2, 0],
                text: "- "+ this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
              }:'',
            ]
          }:'',
          (this.invoiceProductDetails.IsTaxable)?{
            text: '================================',
            alignment: 'right',
            bold: true,
            fontSize: 7,
          }:'',          
          {

            style: 'subTotalText',
            columns: [
              {
                text: ShowTaxable,
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text:this.currency + ' ' + TAxaleAmt,
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: 'TDS:',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text:'- '+ this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.TDS.toFixed(2),
                width: 69,
              },
            ]
          },
          // {

          //   style: 'subTotalText',
          //   columns: [
          //     {
          //       text: 'Discount:',
          //       width: 56,
          //     },
          //     {
          //       margin: [2, 0, 2, 0],
          //       text: '- ' +this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
          //       width: 69,
          //     },
          //   ]
          // },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST)?'CGST:':'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST)?(this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST.toFixed(2)):null,
                width: 69,
              },
            ]
          },
         
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST)?'SGST:':'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text:(this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST)?(this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST.toFixed(2)):null,
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST)?'IGST:':'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text:(this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST)?(this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST.toFixed(2)):null,
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0)?'GST:':'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0)?(this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST.toFixed(2)):null,
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST)?'Tax:':'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST)?(this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax.toFixed(2)):null,
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess)?'Cess:':'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess)?(this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess.toFixed(2)):null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )?DiscountShow:'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text:   ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )? '- '+ this.currency + ' ' + DiscountDetails :'' ,
                width: 69,
              },
            ]
          },    
          {
            style: 'subTotalText',
            columns: [
              {
                text: 'TCS:',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.TCS.toFixed(2),
                width: 69,
              },
            ]
          },       
          {
            style: 'subTotalText',
            columns: [
              {
                text: 'Round Off:',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Round_OFF.toFixed(2),
                width: 69,
              },
            ]
          },



          {
            alignment: 'right',
            margin: [0, 10, 2, 0],
            columns: [
              {
                text: 'Total:',
                style: 'smallHeader',
                width: 48,
                fontSize: 8
              },
              {
                text: this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount.toFixed(2),
                style: 'smallHeader',
                fontSize: 8,
                width: 75,
              },

            ]
          },
          {
            alignment: 'right',
            margin: [0, 0, 2, 20],
            columns: [
              {
                text: '(' + toWords.convert(this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount) + ')',
                style: 'smallHeader',
                fontSize: 8
              },
            ]
          },
          this.getPaymentLabel(pageSize),
          {
            alignment: 'right',
            margin: [0, 0, 2, 10],
            columns: [
              {
                text: 'Balance:',
                style: 'smallHeader',
                width: 48,
                fontSize: 8
              },
              {
                text: this.currency + ' ' + this.invoiceProductDetails.Balance.toFixed(2),
                style: 'smallHeader',
                fontSize: 8,
                width: 75,
              },

            ]
          },
          this.getBalanceSheetObj(pageSize),
          this.getAdditionalDetails(pageSize),
          {
            columns: [
              (this.IsDetailsQR)?
              ({
                qr: String(this.invoiceProductDetails.InvoiceNo),
                fit: 100,
                alignment: 'center'
              }):'',

            ]
          },
          {
            style: 'smallfooter',
            margin: [0, 10, 0, 0],
            columns: [[
              {

                text: 'Thank You for shopping with us',

              },
              {


                text: 'Please visit again',

              },
              {
                margin: [0, 0, 0, 15],

                text: this.datePipe.transform(new Date(), "medium"),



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
            image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
            width: 100,
            margin: [0, 5, 0, 5],
            //  fit:100,
            alignment: 'center',
          },
          {

            text: 'eMail:  support@smaket.ai',
            style: 'smallfooter',
            decoration: 'underline'

          },
          {
            text:Messsage.ComputerGeneratedMsg,
            alignment:'center',
            margin:[0,10,0,0],
            fontSize:10
          }

        ],

        info: {
          title: 'smaket solutions',
          author: orgName,
          subject: 'INVOICE',

        },
        styles: {
          header: {
            fontSize: 12,
            bold: true,
            decoration: 'underline',
            alignment: 'center',
            margin: [0, 0, 0, 5],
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
            margin: [0, 0, 0, 0]
          },
          smallfooter: {
            fontSize: 8,
            bold: true,
            alignment: 'center',
          },
          paymentDetails: {
            fontSize: 8,
            bold: true,
            margin: [0, 5, 0, 10],
          }

        }
      }
    }else if(pageSize === PageSize.SizeA4){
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
              style:'footerStyle',
            }
          ]
        },
        
        footer: {
          style:'footerStyle',
          bold:true,
          columns: [

          
            {
              width:20+'%',
              image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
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
              text:'eMail:  support@smaket.ai'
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
        
    content:[
          {
            style:'smallText',
           
            columns:[
              {
                width:50+'%',
                columns:[
                  this.IsShowOrgLogo?{
                    width: (this.invoiceProductDetails.ImageLogoPathUrl)? 20+'%':1+'%',
                    columns:[[
                    await this.getOrgLogoImage(),
                    ]]

                  }:'',
                  {
                    width:(this.invoiceProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':99+'%',
                    columns:[[
                      {
                      
                        table: {
                        
                         
                          body: [
                              [
                                  {
                                    text: orgName.toUpperCase(),
                                    bold: true,
                                    fontSize: 13,
                                    decoration:'underline',
                                    // color:'#ed7c2b'
                                  //  margin:[5,5],
                                  //  fillColor:'#0f0' ,
                                  //  background:'#0f0'
                                  },
          
                              ]
                          ]
                      },
                      layout: 'noBorders'
                      },
                    
                     
                      {
                        margin:[0,5,0,0],
                        columns: [{
                          text: (this.invoiceProductDetails.OrganisationAddress.Address1 ? this.invoiceProductDetails.OrganisationAddress.Address1 + ',' : '') +
                          (this.invoiceProductDetails.OrganisationAddress.Address2 ? this.invoiceProductDetails.OrganisationAddress.Address2 + ',' : '') +
                          (this.invoiceProductDetails.OrganisationAddress.CityName ? this.invoiceProductDetails.OrganisationAddress.CityName+ ',' : '')+
                          (this.invoiceProductDetails.OrganisationAddress.DistrictName ? this.invoiceProductDetails.OrganisationAddress.DistrictName + ',' : '') +
                          (this.invoiceProductDetails.OrganisationAddress.StateName ? this.invoiceProductDetails.OrganisationAddress.StateName + ',\n' : '') +
                          (this.invoiceProductDetails.OrganisationAddress.CountryName ? this.invoiceProductDetails.OrganisationAddress.CountryName : '') +
                          (this.invoiceProductDetails.OrganisationAddress.Pin ? ',' + this.invoiceProductDetails.OrganisationAddress.Pin : ''),
                          // width: 250,
                        },],
                      },
                      {
                        text: (this.invoiceProductDetails.OrganisationGSTNo && this.invoiceProductDetails.IsTaxable) ? ('GST NO: ' + this.invoiceProductDetails.OrganisationGSTNo) : '',
      
                      },
                      {
    
                        text: 'Mobile: ' + this.invoiceProductDetails.Phone,
                      },
                      {
                        style:'rowBottomMargin',
                        columns: [
                          {
                            text: 'eMail: ' +this.invoiceProductDetails.Email,
                           
                            // width: 250,
                          },
                        ]
                      },
      
                    ]]
                  }
                ]
                
              },
              {
                width:50+'%',
                columns:[
                  [
                    {

                      columns:[
                        {
                        width:50+'%',
                          table: {
                          
                           
                            body: [
                                [
                                    {
                                      text: 'PURCHASE INVOICE',
                                      bold: true,
                                      fontSize: 13,
                                      decoration:'underline',
                                  //    margin:[5,5],
                                 //     fillColor:'#d3d3d3' ,
                                    //  background:'#0f0'
                                    },
            
                                ]
                            ]
                        },
                        layout: 'noBorders'
                        },
                        {
                        width:50+'%',
                          table: {
                          
                           
                            body: [
                                [
                                    {
                                      text:'ORIGINAL FOR RECIPIENT',
                                      bold: true,
                                      fontSize: 11,
                                      decoration:'underline',
                                  //    margin:[0,5],
                                  //    fillColor:'#0f0' ,
                                    //  background:'#0f0'
                                    },
            
                                ]
                            ]
                        },
                        layout: 'noBorders'
                        },
                      ]
                    },
                    {
                      columns:[
                        {
                          width:50+'%',
                          columns:[[
                            
                          
                          
                            {
                              margin:[0,5,0,0],
                              text:'Invoice No:'
                            },
                            {
                           
                              text: (this.invoiceProductDetails.BatchBarcode) ? 'Batch No:' : '',
                            },
                            {
                              text:'Bill No:'
                            },
                            {
                              text:'Bill Date:'
                            },
                            {
                              text: (this.invoiceProductDetails.OrderNo) ?'Order No:' : '',
                            },
                            {
                              text: (this.invoiceProductDetails.OrderDate) ?'Order Date:' : '',
                            },
                            {
                              text: (this.invoiceProductDetails.ReceivedDate) ?'Received Date:' : '',
                            },
                            {
                              text:'',
                              style:'rowBottomMargin',
                            }
        
                          ]]
                        },{
                          width:50+'%',
                          columns:[[
                           
                           
                            {
                              margin:[0,5,0,0],
                              text:this.invoiceProductDetails.InvoiceNo
                            },
                            {
                          
                              text: (this.invoiceProductDetails.BatchBarcode) ? this.invoiceProductDetails.BatchBarcode : ''
                            },
                            {
                              text:this.invoiceProductDetails.Billno
                            },
                            {
                              text: this.datePipe.transform(new Date(this.invoiceProductDetails.Billdate), "mediumDate")
                            },
                            {
                          
                              text: (this.invoiceProductDetails.OrderNo) ? this.invoiceProductDetails.OrderNo : ''
                            },
                            {
                              text: (this.invoiceProductDetails.OrderDate) ? this.datePipe.transform(new Date(this.invoiceProductDetails.OrderDate), "mediumDate") : '',
                            },
                            {
                              text: (this.invoiceProductDetails.ReceivedDate) ? this.datePipe.transform(new Date(this.invoiceProductDetails.ReceivedDate), "mediumDate") : '',
                            },
                            {
                              style:'rowBottomMargin',
                              columns: [
                                {
                                  text:'',
                                 
                                  width: 140,
                                },
                              ]
                             
                              
                            }
                          ]]
                        },
                      ]
                    }
                
                ]
                 
                ]
              }
            ],
            
          },
          {
            style:'smallText',
            columns:[
              {
                width:100+'%',
                columns:[[
                  {
                  
                    table: {
                    
                      widths:[100+'%'],
                      body: [
                          [
                              {
                                style:(this.invoiceProductDetails.SupplierName)?"tableA4Header":'',
                                text:(this.invoiceProductDetails.SupplierName)?'PURCHASE FROM':'',
                               
                              },
      
                          ]
                      ]
                  },
                  layout: 'noBorders'
                  },
                 
                  {
                    style:'rowTopMargin',
                    text: (this.invoiceProductDetails.SupplierName) ? this.invoiceProductDetails.SupplierName : '',
                    bold:true,
                    fontSize:10,
                  },
                  {
                    columns:[
                      {
                        width:30+'%',
                        text:(this.invoiceProductDetails.SupplierName)?'Address:':''
                      },
                      {
                        width:70+'%',
                        columns: [
                          {
                            text: supplierAddress,
                           
                            width: 160,
                          },
                        ]
                        
                      }
                    ]
                  },
                 
                  {
                    columns:[
                      {
                        width:30+'%',
                        text:(this.invoiceProductDetails.SupplierGSTNo && this.invoiceProductDetails.IsTaxable) ?'GST NO:':''
                      },
                      {
                        width:70+'%',
                        text: (this.invoiceProductDetails.SupplierGSTNo && this.invoiceProductDetails.IsTaxable) ? (this.invoiceProductDetails.SupplierGSTNo) : '',
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:30+'%',
                        text:(this.invoiceProductDetails.SupplierTinNo)?'PAN:':''
                      },
                      {
                        width:70+'%',
                        text: (this.invoiceProductDetails.SupplierTinNo)? this.invoiceProductDetails.SupplierTinNo:'',
                      }
                    ]
                  },
                 
                  {
                    columns:[
                      {
                        width:30+'%',
                        text:(this.invoiceProductDetails.SupplierContactNo)?'Mobile:':''
                      },
                      {
                        width:70+'%',
                        text:  (this.invoiceProductDetails.SupplierContactNo)?this.invoiceProductDetails.SupplierContactNo:'',
                      }
                    ]
                  },
                  {
                    style:'rowBottomMargin',
                    columns:[
                      {
                        width:30+'%',
                        text: (this.invoiceProductDetails.SupplierEmailId)?'eMail:':'',
                      },
                      {
                        width:70+'%',
                        columns: [
                          {
                            text: (this.invoiceProductDetails.SupplierEmailId)?( this.invoiceProductDetails.SupplierEmailId):null,
                           
                            width: 160,
                          },
                        ]
                      }
                    ]
                  },
  
                ]]
              },
              {
                width:0+'%',
                columns:[[
                  {
                  
                    table: {
                      widths:[100+'%'],
                     
                      body: [
                          [
                              {
                                style:"tableA4Header",
                                text:''//(this.invoiceProductDetails.ShipToAddress && this.invoiceProductDetails.ShipToAddress.StateId)?'SHIP TO':'',
                                
                              },
      
                          ]
                      ]
                  },
                  layout: 'noBorders'
                  },
                  
                //  this.shipAddressDetails(pageSize),
                  
                ]]
              }
            ]
  
          },
          {
                  
            table: {
            widths:[100+'%'],
              body: [
                  [
                      {
                        text:'PURCHASE INVOICE DETAILS',
                        style:"tableA4Header",
                      },

                  ]
              ]
          },
          layout: 'noBorders'
          },
     
  
          {
            style:'smallText',
            bold:true,
            margin:[0,10,0,0],
            columns:[
              {
                width:40,
                text:'S.NO'
  
              },
              {
                width:'*',
                text:'ITEMS'
              },
              (this.IsLenthWidthColShow) ?{
                width: (this.invoiceProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: 'L & W'
              }:{width: 0, text: ''},
              (this.IsLenthWidthColShow) ?{
                width: (this.invoiceProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: 'SQFT'
              }:{width: 0, text: ''},
              {
                width:(this.invoiceProductDetails.IsTaxable) ? 50 : 80,
                alignment:'center',
                text:'QUANTITY'
              },
              {
                width:(this.invoiceProductDetails.IsTaxable)?70:80,
                alignment:'center',
                text:'RATE'
              },
              {
                width: (this.invoiceProductDetails.IsTaxable) ? 60 : 1,
                alignment: 'center',
                text: (this.invoiceProductDetails.IsTaxable) ? 'Taxable Amount' : ''
              },
              {
                width:(this.invoiceProductDetails.IsTaxable)?50:1,
                alignment:'center',
                text:(this.invoiceProductDetails.IsTaxable)?'TAX':''
              },
              {
              width:(this.invoiceProductDetails.IsTaxable)?80:90,
              alignment:'right',
              text:'TOTAL'
              }
            ]
          },
          this.getProductDetailsObject(pageSize),
          this.getServicesDetailsObject(pageSize),
          {
            style:'smallText',
            margin:[0,15,0,0],
            columns:[
              {
                width:60+'%',
                columns: [
                  {
                    width: 30 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Total Item:  " +this.invoiceProductDetails.TotalItem,
                  },
                  (this.invoiceProductDetails.IsTaxable)?{
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Subtotal:  " + this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2),
                  }:'',
                  (this.invoiceProductDetails.IsTaxable)?{
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Item Disc:  -" + this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
                  }:'',
                ]
              },
              {
                width:40+'%',
                columns:[[
                  {
                    columns: [
  
                      {
                        width: 110,
                        alignment: 'right',
                        columns: [[{
                          text: ShowTaxable,
                        },
                        {
                          text: 'TDS: '
                        },
                        // {
                        //   text: 'Discount: '
                        // },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax &&  this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST)?'CGST: ':'',
                        },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax &&  this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST)?'SGST: ':'',
                        },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax &&   this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST)?'IGST: ':'',
                        },
        
                        {
                          text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0)?'GST: ':''
                        },
                        {
                          text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST)?'TAX: ':''
                        },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess)?'CESS: ':''
                        },
                        {
                          text:( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )?DiscountShow:'',
                        },
                        {
                          text: 'TCS: '
                        },
                        {
                          text: 'Round Off: '
                        },
        
                        {
                          //  margin:[0,10,0,0,0],
                          text: 'Total: '
                        },
                      
                        ]]
        
                      },
                      {
                        width: '*',
                        alignment: 'right',
                        columns: [[{
                          text: this.currency + TAxaleAmt
                        },
                        {
                          text: '- '+ this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.TDS.toFixed(2)
                        },
                        // {
                        //   text: '- ' +this.currency+' '+ this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
                        // },
                       
                        {
                          text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax &&  this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST)?(this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST.toFixed(2)):'',
                        },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax &&  this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST)?(this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST.toFixed(2)):'',
                        },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax &&  this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST)?(this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST.toFixed(2)):'',
                        },
        
                        {
                          text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0)?(this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST.toFixed(2)):'',
                        },
                        {
                          text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST)?(this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax.toFixed(2)):'',
                        },
                        {
                          text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess)?(this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess.toFixed(2)):'',
                        },
                        {
                          text:  ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )? '- '+ this.currency+' '+ DiscountDetails :'',
                        },
                        {
                          text: this.currency+' '+ this.invoiceProductDetails.purchaseInvoiceSubTotal.TCS.toFixed(2),
                        },
                        {
                          text: this.currency+' '+ this.invoiceProductDetails.purchaseInvoiceSubTotal.Round_OFF.toFixed(2),
                        },
                        {
                          text: this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount.toFixed(2)
                        },
                        
                       
                      
                      ]]
        
                      }
        
                    ],
                  },
                  {
                    text: '(' + toWords.convert(this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount) + ')',
                    alignment: 'right',
                    bold: true,
                    fontSize: 8,
                    margin: [5, 0, 0, 5]
                  },
                ]]
              }
            ]
          },
          {
            style:'smallText',
            // margin:[0,15],
            columns:[
              {
                width:60+'%',
                columns:[[
               
                  this.getBalanceSheetObj(pageSize),
                ]]
              },
              {
                width:40+'%',
                columns:[[
                  {
                    columns:[
                      {
                        width: 110,
                        alignment: 'right',
                        columns: [[
                          this.getPaymentLabel('label'),
                          {
                            //  margin:[0,10,0,0,0],
                            text: 'Total Balance: '
                          }
                        ]]
                      },
                      {
                        width: '*',
                        alignment: 'right',
                        columns: [[
                          this.getPaymentLabel('amount'),
        
                          {
                            text: this.currency + this.invoiceProductDetails.Balance.toFixed(2)
                          }
                        ]]
                      }
                    ]
                  },
                ]]
              
              }
            ]
          },
          {
            columns:[
              {
                width:50+'%',
                text:''

              },
              {
                width:50+'%',
                columns: [[
                this.getAdditionalDetails(pageSize),
                ]]
              }
            ] 
          },
         
          {
  
            columns:[
            
              {
                width:100+'%',
                style:'smallText',
                alignment: 'center',
                margin: [0,0,0,5],
                bold: true,
                columns: [[
                  (this.IsDetailsQR)?
                  ({
                    qr: String(this.invoiceProductDetails.InvoiceNo),
                    fit: 100,
    
                  }):'',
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
            
            ]
           },
           {
            text:Messsage.ComputerGeneratedMsg,
            alignment:'center',
            margin:[0,10,0,0]
          }
          ],
      
        info: {

          title: 'smaket solutions',
          author: 'Bikash Mohanty',
          subject: 'Billing Invoice',

        },
        styles: {
          table: {
            margin: '0'
          },
          tableHeader: {
            bold: true,
            fontSize: 12
          },
          header: {
            bold: true,
          },
          paymentDetails: {
            fontSize: 8,
            bold: true,
            margin: [0, 5, 0, 5],
            alignment: 'right',


          },
          smallText:{
            fontSize:9,
          },
          tableA4Header:{
            bold: true,
            fontSize: 11,
            decoration:'underline',
           // color:'#e0a848'
            margin:[3,3],
            fillColor:'#f2dfd0' ,
          //  background:'#0f0'
          },
          rowTopMargin:{
            margin:[0,5,0,0]
          },
          rowBottomMargin:{
            margin:[0,0,0,5]
          },
          footerStyle:{
            fontSize: 8,
            bold:true,
          },
        }
      }
    }else if (pageSize === PageSize.SizeA4L){
      const OrgAddress = 
      (this.invoiceProductDetails.OrganisationAddress.Address1 ? this.invoiceProductDetails.OrganisationAddress.Address1 + ',' : '') +
      (this.invoiceProductDetails.OrganisationAddress.Address2 ? this.invoiceProductDetails.OrganisationAddress.Address2 + ',' : '') +
      (this.invoiceProductDetails.OrganisationAddress.CityName ? this.invoiceProductDetails.OrganisationAddress.CityName+ ',' : '')+
      (this.invoiceProductDetails.OrganisationAddress.DistrictName ? this.invoiceProductDetails.OrganisationAddress.DistrictName + ',' : '') +
      (this.invoiceProductDetails.OrganisationAddress.StateName ? this.invoiceProductDetails.OrganisationAddress.StateName + ',\n' : '') +
      (this.invoiceProductDetails.OrganisationAddress.CountryName ? this.invoiceProductDetails.OrganisationAddress.CountryName : '') +
      (this.invoiceProductDetails.OrganisationAddress.Pin ? ','+this.invoiceProductDetails.OrganisationAddress.Pin : '');
      const orgGstNo =(this.invoiceProductDetails.OrganisationGSTNo && this.invoiceProductDetails.IsTaxable) ? ('GST NO: ' + this.invoiceProductDetails.OrganisationGSTNo) : '';
      const orgMobileNo ='Mobile: ' + this.invoiceProductDetails.Phone;
      const orgEmail = (this.invoiceProductDetails.Email) ? ('eMail: ' + this.invoiceProductDetails.Email):'';
     // const  retailerMobile = (this.invoiceProductDetails.Phone)? 'Mobile: '+this.invoiceProductDetails.RetailerMobileNo:'';
      const SupplierEmailId=(this.invoiceProductDetails.SupplierEmailId) ? 'eMail:'+this.invoiceProductDetails.SupplierEmailId : '';
      const InvoiceNo = (this.invoiceProductDetails.InvoiceNo) ?this.invoiceProductDetails.InvoiceNo : '';
      const BillNo = (this.invoiceProductDetails.Billno) ?this.invoiceProductDetails.Billno : '';
      const OrderNo = (this.invoiceProductDetails.OrderNo) ?this.invoiceProductDetails.OrderNo : '';
      const OrderDate = (this.invoiceProductDetails.OrderDate) ? this.datePipe.transform(new Date(this.invoiceProductDetails.OrderDate), "mediumDate") : '';
      const InvoiceDate = this.datePipe.transform(new Date(this.invoiceProductDetails.Billdate), "mediumDate");
      const ReciveDate =  this.datePipe.transform(new Date(this.invoiceProductDetails.ReceivedDate), "mediumDate");
      const widthSforA4l:any[] =  (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType)?( (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST)?
      [3+'%', 6+'%', 63+'%',7+'%',2+'%',4+'%',7+'%',8+'%']:
      [3+'%', 6+'%', 52+'%',7+'%',2+'%',4+'%',7+'%',4+'%',7+'%',8+'%']):((this.invoiceProductDetails.IsTaxable)?[3+'%', 6+'%', 63+'%',7+'%',2+'%',4+'%',7+'%',8+'%']:[3+'%', 80+'%',7+'%',2+'%',8+'%'])
     return  {
      pageSize: 'A4',
      pageOrientation: PageOrientation.landscape,
      // [left, top, right, bottom] or [horizontal, vertical] or just a number
      // for equal margins
     
      pageMargins: [ 50, 25, 40, 25 ],
      header: function (currentPage, pageCount) {
        return [
          {
            text: currentPage.toString() + ' of ' + pageCount,
            alignment: 'right',
            margin:  [ 50, 10, 40, 0 ],
            style: 'footerStyle',
          },
         
          
        ];
      },

      footer: {
        style: 'footerStyle',
        bold: true,
        columns: [


          {
            width: 20 + '%',
            image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
            margin: [50, 0, 0, 0],
            fit: [55, 55],

          },
          {
            width: 30 + '%',
            margin: 0,
            columns: [[
              {
                text: 'Powered By: Smaket Solutions Pvt. Ltd.',
              },

            ]]


          },
          {
            width: 20 + '%',
            margin: 0,
            columns: [[
              {
                text: 'https://smaketsolutions.com'
              },

            ]]
          },
          {
            alignment: 'right',
            width: 30 + '%',
            margin: [0, 0, 40, 0],
            text: 'eMail:  support@smaket.ai'
          }

        ]   
      },
      content: [
        [
          {
            color: '#444',
           // margin: [15, 0],
            style: 'smallText',
            table: {
              widths: [30+'%', 20+'%' ,50+'%'],
              body: [
                [
                 {
                  columns:[
                    this.IsShowOrgLogo?{
                      width: (this.invoiceProductDetails.ImageLogoPathUrl)? 20+'%':1+'%',
                      columns:[[
                      await this.getOrgLogoImage(),
                      ]]
  
                    }:'',
                    {
                      width:(this.invoiceProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':99+'%',
                      text: [
                        {
                          text: orgName.toUpperCase(),
                          alignment: 'center',
                          bold: true,
                          fontSize: 15,
                          // color: '#ed7c2b',
                          margin: [5, 5],
                        },
                        {
                          margin: [0, 3, 0, 0],
                          alignment: 'left',
                          text: '\n' + OrgAddress,
                        },
                        {
                          text: (orgGstNo) ? '\n'+orgGstNo : '',bold:true,
                        },
                        {
                          text: (orgMobileNo) ? '\n'+orgMobileNo : '',
                        },
                        {
                          style: 'rowBottomMargin',
                          text: '\n'+orgEmail,
                        },
  
                      ],
                      
                    },
                  ]
                 },
                  { columns: [[
                    { text: 'Invoice No: '+InvoiceNo },
                    { text: 'Bill No: '+BillNo },
                    { text: 'Bill Date : '+InvoiceDate },
                    {text:(this.invoiceProductDetails.OrderNo)?'Order No : '+OrderNo :''},
                    {text:(this.invoiceProductDetails.OrderDate)?'Order Date : '+OrderDate :''},
                    {text:(this.invoiceProductDetails.ReceivedDate)?'Received Date : '+ReciveDate :''},
                    ]

                    ]
                  },
                  {
                    
                    columns:[[
                      {
                      
                        table: {
                        
                          widths:[100+'%'],
                          body: [
                              [
                                  {
                                    style:(this.invoiceProductDetails.SupplierName)?"tableA4Header":'',
                                    text:(this.invoiceProductDetails.SupplierName)?'PURCHASE FROM':'',
                                   
                                  },
          
                              ]
                          ]
                      },
                      layout: 'noBorders'
                      },
                     
                      {
                        style:'rowTopMargin',
                        text: (this.invoiceProductDetails.SupplierName) ? this.invoiceProductDetails.SupplierName : '',
                        bold:true,
                        fontSize:10,
                      },
                      {
                        columns:[
                          {
                            width:30+'%',
                            text:(this.invoiceProductDetails.SupplierName)?'Address:':''
                          },
                          {
                            width:70+'%',
                            columns: [
                              {
                                text: supplierAddress,
                              },
                            ]
                            
                          }
                        ]
                      },
                     
                      {
                        columns:[
                          {
                            width:30+'%',
                            text:(this.invoiceProductDetails.SupplierGSTNo && this.invoiceProductDetails.IsTaxable) ?'GST NO:':''
                          },
                          {
                            width:70+'%',
                            text: (this.invoiceProductDetails.SupplierGSTNo && this.invoiceProductDetails.IsTaxable) ? (this.invoiceProductDetails.SupplierGSTNo) : '',
                          }
                        ]
                      },
                      {
                        columns:[
                          {
                            width:30+'%',
                            text:(this.invoiceProductDetails.SupplierTinNo)?'PAN:':''
                          },
                          {
                            width:70+'%',
                            text: (this.invoiceProductDetails.SupplierTinNo)? this.invoiceProductDetails.SupplierTinNo:'',
                          }
                        ]
                      },
                     
                      {
                        columns:[
                          {
                            width:30+'%',
                            text:(this.invoiceProductDetails.SupplierContactNo)?'Mobile:':''
                          },
                          {
                            width:70+'%',
                            text:  (this.invoiceProductDetails.SupplierContactNo)?this.invoiceProductDetails.SupplierContactNo:'',
                          }
                        ]
                      },
                      {
                        style:'rowBottomMargin',
                        columns:[
                          {
                            width:30+'%',
                            text: (this.invoiceProductDetails.SupplierEmailId)?'eMail:':'',
                          },
                          {
                            width:70+'%',
                            columns: [
                              {
                                text: (this.invoiceProductDetails.SupplierEmailId)?( this.invoiceProductDetails.SupplierEmailId):null,
                               
                                width: 160,
                              },
                            ]
                          }
                        ]
                      },
      
                    ]]
                  },
                
                ],
                
              ],
            },
            layout: {
              hLineWidth: function (i, node) {
                return (i === 0 || i === node.table.widths.length) ? 1 : 1;
              },
              vLineWidth: function (i, node) {
                return (i === 0 || i === node.table.widths.length) ? 1 : 1;
              },
            },
          },
        ],
       (this.invoiceProductDetails.lstPurchaseInvoiceDetails.length) ?({
          color: '#444',
          margin: 0,
          style: 'tableHeader',

          table: {
              widths: this.getWidthA4L(),
              headerRows: 1,
             body: [
              this.getTransactionHeaderDetailsA4L(),
              ...this.getproductDetailsA4L(pageSize),

             
            ],
          },
          layout: {
            hLineWidth: function (i, node) {
              return (i === 0) ? 0 : 1;
            },
            vLineWidth: function (i, node) {
              return (i === 0 || i === node.table.widths.length) ? 1 : 1;
            },
          },

        }):'',
        (this.invoiceProductDetails.ServiceTypeDetails.length)?({
          color: '#444',
          margin: 0,
          style: 'tableHeader',

          table: {
             widths: widthSforA4l,
              
             body: [
              
              ...this.getServicesDetailsA4L(),
            ],
          },
          layout: {
            hLineWidth: function (i, node) {
              return (i === 0) ? 0 : 1;
            },
            vLineWidth: function (i, node) {
              return (i === 0 || i === node.table.widths.length) ? 1 : 1;
            },
          },

        }):'',
        {
          color: '#444',
          margin: 0,
          style: 'tableHeader',

          table: {
             widths: [100 + '%'],
              
             body: [
              this.getproductDetailsTotalA4L(),
            ],
          },
          layout: {
            hLineWidth: function (i, node) {
              return (i === 0) ? 0 : 1;
            },
            vLineWidth: function (i, node) {
              return (i === 0 || i === node.table.widths.length) ? 1 : 1;
            },
          },

        },
        {
          color: '#444',
          unbreakable: true,
          margin: 0,
          style: 'tableHeader',
          table: {
            widths: [100 + '%'],
              
             body: [
              
              [
                {  columns: [
                  
                 
                  {
                    width: 30 + '%',
                    text:''
                  },
                  {
                    width: 30 + '%',
                      stack: [ (this.IsDetailsQR)? {
                        columns: [
                          {
                            margin: [0, 5, 0, 0],
                            width: 50 + '%',
                          columns: [
                
                            {
                              width: 100 + '%',
                              style: 'smallText',
                              alignment: 'center',
                              margin: [0, 2, 0, 1],
                              bold: true,
                              columns: [[
                              
                                {
                                  margin: [0, 5, 0, 0],
                                  text: 'Thank You for shopping with us.', fontSize:7
                
                                },
                                {
                                  text: 'Please visit again.',fontSize:7
                
                                },
                
                                {
                                  margin: [0, 0, 0, 5],
                
                                  text: this.datePipe.transform(new Date(), "medium"),fontSize:7
                
                
                
                                },
                
                
                
                
                              ]]
                            },
                
                          ]
                        },
                    (this.IsDetailsQR)?
                    ({
                      margin: [0, 5, 0, 0],
                      width: 50 + '%',
                      alignment: 'right',
                      qr:  String(this.invoiceProductDetails.InvoiceNo),
                      fit: 70,
    
                    }):'',
                  ]
                    }:''],
                  },
                  {
                      width: 40 + '%',
                      
                      stack:[this.getAllDetailsA4LObj()],
                      
                      alignment: 'right',

                  },
              ],
                }
              ]
             
            
            ],
          },
          layout: {
            hLineWidth: function (i, node) {
              return (i === 0) ? 0 : 1;
            },
            vLineWidth: function (i, node) {
              return (i === 0 || i === node.table.widths.length) ? 1 : 1;
            },
          },
        },
       
        {
          text: Messsage.ComputerGeneratedMsg,
          fontSize:7,
          alignment: 'center',
          margin: [0, 3, 0, 0]
        }
      
      ],
      info: {
        title: 'smaket solutions',
        author: 'Bikash Mohanty',
        subject: 'Billing Invoice',
      },
      styles: {
        table: {
          margin: '0'
        },
        tableHeader: {
          bold: true,
          fontSize: 8,
          margin: [0, 0, 0, 0],
          alignment: 'center',
        },
        header: {
          bold: true,
        },
        paymentDetails: {
          fontSize: 8,
          bold: true,
          //margin: [0, 5, 0, 5],
          alignment: 'right',
        },
        paymentText: {
          fontSize: 9,
          bold: true,
        },
        smallText: {
          fontSize: 9,
        },
        tableA4Header: {
          bold: true,
          fontSize: 11,
          decoration: 'underline',
          // color:'#e0a848'
          margin: [3, 3],
          //fillColor: '#f2dfd0',
          //  background:'#0f0'
        },
        rowTopMargin: {
          margin: [0, 5, 0, 0]
        },
        rowBottomMargin: {
          margin: [0, 0, 0, 3]
        },
        subHeader: {
          fontSize: 11,
        },
        footerStyle: {
          fontSize: 8,
          bold: true,
        },
      },
    };

    }
    else {
      const supplierName = (this.invoiceProductDetails.SupplierName)?this.invoiceProductDetails.SupplierName:null;
   //   const retailerAddress = (this.invoiceProductDetails.RetailerUserId) ? this.invoiceProductDetails.RetailerAddress.CityName + ',' + this.invoiceProductDetails.RetailerAddress.StateName : null;
      return {
        pageSize: 'A5',
        pageOrientation: PageOrientation.landscape,
        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [15, 20],
        header: function (currentPage, pageCount) {
          return [
            {
              text: currentPage.toString() + ' of ' + pageCount,
              alignment: 'right',
              margin: [10, 0],
              style: 'footerStyle',
            }
          ]
        },

        footer: {
          style: 'footerStyle',
          bold: true,
          columns: [


            {
              width: 20 + '%',
              image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
              margin: [15, 0, 0, 0],
              fit: [55, 55],

            },
            {
              width: 30 + '%',
              margin: 0,
              columns: [[
                {
                  text: 'Powered By: Smaket Solutions Pvt. Ltd.',
                },

              ]]


            },
            {
              width: 20 + '%',
              margin: 0,
              columns: [[
                {
                  text: 'https://smaketsolutions.com'
                },

              ]]
            },
            {
              alignment: 'right',
              width: 30 + '%',
              margin: [0, 0, 10, 0],
              text: 'eMail:  support@smaket.ai'
            }

          ]   // {
        },


        content: [
          {

            color: '#444',
            margin: 0,
            table: {
              widths: [25, '*', 35, 40, 20, 44, 50, 60],

              // keepWithHeaderRows: 1,
              body: [
                [
                  {

                    columns:[

                      this.IsShowOrgLogo?{
                        width: (this.invoiceProductDetails.ImageLogoPathUrl)? 20+'%':0+'%',
                        columns:[[
                        await this.getOrgLogoImage(),
                        ]]
    
                      }:'',
                      {
                        width:(this.invoiceProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':100+'%',
                        text: orgName.toUpperCase(),
                        style: 'tableHeader',
                        margin:this.IsShowOrgLogo ? [115,0,0,0]:[0,0,0,0],
                        alignment: this.IsShowOrgLogo ? 'left':'center',
                        fontSize: 13,
                      }
                    ],
                    colSpan: 8,
                  }
                  , '', '', '', '', '', '', ''],
                [
                  {
                    colSpan: 4,
                    alignment: 'left',
                    // border:[true,true,true,false],
                    columns: [[
                      {
                        text: (supplierName) ? 'PARTY NAME:' + supplierName : '',
                        style: 'subHeader'
                      },
                      {
                        text: (supplierAddress) ? ('ADDRESS: ' + supplierAddress) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                    
                      {
                        text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.SupplierGSTNo) ? ('GST NO: ' + this.invoiceProductDetails.SupplierGSTNo) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.SupplierContactNo) ? ('MOBILE: ' + this.invoiceProductDetails.SupplierContactNo) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.SupplierEmailId) ? ('EMAIL: ' + this.invoiceProductDetails.SupplierEmailId) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },

                    ]]

                  }, '', '', '',
                  {
                    colSpan: 4,
                    alignment: 'left',
                    // border:[true,true,true,false],
                    columns: [[
                      {
                        text: (this.invoiceProductDetails.InvoiceNo) ? 'Invoice No: ' + this.invoiceProductDetails.InvoiceNo : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.invoiceProductDetails.BatchBarcode) ? 'Batch No: ' + this.invoiceProductDetails.BatchBarcode : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.invoiceProductDetails.Billno) ? 'Bill No: ' + this.invoiceProductDetails.Billno : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.invoiceProductDetails.Billdate) ? ('Bill Date: ' + this.datePipe.transform(this.invoiceProductDetails.Billdate, "mediumDate")) : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.invoiceProductDetails.OrderNo) ? 'Order No: ' + this.invoiceProductDetails.OrderNo : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.invoiceProductDetails.OrderDate) ? ('Order Date: ' + this.datePipe.transform(this.invoiceProductDetails.OrderDate, "mediumDate")) : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.invoiceProductDetails.ReceivedDate) ? ('Received Date: ' + this.datePipe.transform(this.invoiceProductDetails.ReceivedDate, "mediumDate")) : '',
                        style: 'subHeader',
                        bold: true,
                      }
                    ]]
                  }, '', '', ''],
                                 
              ]
            },

          },
          this.getA5ProductDetails(pageSize),
          (this.invoiceProductDetails.ServiceTypeDetails.length)?  this.getA5ServicesDetails():'',

          {
            color: '#444',
            margin: 0,
            table: {
              widths: [25, '*', 35, 40, 60, 44, 50, 60],

              // keepWithHeaderRows: 1,
              body: [
                // this.createA5ProductTable(),
                this.subTotalAndTaxDetailsObj(),
                this.getBalanceSheetObj(pageSize).row1,
                this.getBalanceSheetObj(pageSize).row2,
                this.getBalanceSheetObj(pageSize).row3,
                this.getAdditionalDetails(pageSize),
          
        ]
      },

    },
        ],

        info: {

          title: 'Smaket Solutions',
          author: 'Bikash Mohanty',
          subject: 'Purchase Invoice',

        },
        styles: {
          table: {
            margin: '0'
          },
          tableHeader: {
            bold: true,
            fontSize: 10,
            margin:[0,0,0,0]

          },

          header: {
            bold: true,
          },
          paymentDetails: {
            fontSize: 8,
            // bold: true,
            // margin: [0, 5, 0, 5],
            alignment: 'right',


          },
          paymentText: {
            fontSize: 9,
            bold: true,
          },
          smallText: {
            fontSize: 9,
          },
          tableA4Header: {
            bold: true,
            fontSize: 11,
            decoration: 'underline',
            // color:'#e0a848'
            margin: [3, 3],
            fillColor: '#f2dfd0',
            //  background:'#0f0'
          },
          rowTopMargin: {
            margin: [0, 5, 0, 0]
          },
          rowBottomMargin: {
            margin: [0, 0, 0, 5]
          },
          subHeader: {
            fontSize: 11,
          },
          footerStyle: {
            fontSize: 8,
            bold: true,
          },
        }
      }
    }   

  }
  getAdditionalDetails(pageSize: string) {

    const pro = [];
    if (pageSize === PageSize.SizeA4) {
      if (!(this.checkEwayDetails(this.invoiceProductDetails.EwayDetails))) return null;

      pro.push({
        style: 'paymentDetails',
        columns: [

          {
            width: 50 + '%',
            alignment: 'left',
            //    margin: [0, 0, 10, 0],
            columns: [[
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.Description) ? 'Description: ' : ''

              },


            ]]

          },
          {
            width: '*',
            columns: [[
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? this.invoiceProductDetails.EwayDetails.EwayBillNo : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? this.invoiceProductDetails.EwayDetails.DeliveryNote : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? this.invoiceProductDetails.EwayDetails.BuyerOrderNo : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? this.invoiceProductDetails.EwayDetails.DispatchDocNo : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.Description) ? this.invoiceProductDetails.EwayDetails.Description : ''

              },


            ]]

          },]



      })
    } else if (pageSize === PageSize.Size58 || pageSize === PageSize.Size80) {
      if (!(this.checkEwayDetails(this.invoiceProductDetails.EwayDetails))) return null;
      pro.push({
        style: 'paymentDetails',
        columns: [[
          {
            text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' + this.invoiceProductDetails.EwayDetails.EwayBillNo : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' + this.datePipe.transform(this.invoiceProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' + this.invoiceProductDetails.EwayDetails.DeliveryNote : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' + this.datePipe.transform(this.invoiceProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " + this.invoiceProductDetails.EwayDetails.BuyerOrderNo : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " + this.datePipe.transform(this.invoiceProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' + this.invoiceProductDetails.EwayDetails.DispatchDocNo : '',

          },
          {
            text: (this.invoiceProductDetails.EwayDetails.Description) ? 'Description: ' + this.invoiceProductDetails.EwayDetails.Description : ''

          },



        ]]
      })
    } else {
      if ((this.checkEwayDetails(this.invoiceProductDetails.EwayDetails))) {
        pro.push({
          style: 'paymentDetails',
          columns: [

            {
              width: 50 + '%',
              alignment: 'left',
              //    margin: [0, 0, 10, 0],
              columns: [[
                {
                  text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.Description) ? 'Description: ' : ''

                },


              ]]

            },
            {
              width: '*',
              columns: [[
                {
                  text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? this.invoiceProductDetails.EwayDetails.EwayBillNo : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? this.invoiceProductDetails.EwayDetails.DeliveryNote : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? this.invoiceProductDetails.EwayDetails.BuyerOrderNo : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? this.invoiceProductDetails.EwayDetails.DispatchDocNo : '',

                },
                {
                  text: (this.invoiceProductDetails.EwayDetails.Description) ? this.invoiceProductDetails.EwayDetails.Description : ''

                },


              ]]

            },]



        });

        const structure = [
          { text: ' ', border: [true, true, false, true], style: 'smallText' },
          { text: ' ', border: [false, true, false, true], style: 'smallText' },
          { text: ' ', border: [false, true, false, true], style: 'smallText' },
          { text: ' ', border: [false, true, false, true], style: 'smallText' },
          {
            //  pageBreak: 'before',
            unbreakable: true,
            colSpan: 4,
            border: [false, true, true, true],
            //  margin: [0, 10, 0, 0],
            columns: [[
              {

                table: {
                  widths: [100 + '%'],

                  body: [
                    [
                      {
                        style: "tableHeader",
                        alignment: 'center',
                        decoration: 'underline',
                        // fillColor:(this.invoiceProductDetails.purchaseInvoiceSubTotal.paymentDetails.length)?'#f2dfd0':'#ffffff',
                        text: 'ADDITIONAL DETAILS',

                      },

                    ]
                  ]
                },
                layout: 'noBorders'
              },

              ...pro
            ]]


          },
          '', '', '',
        ]

        return structure;
      } else {
        return [{ text: ' ', border: [false, false, false, false], style: 'smallText' },
        { text: ' ', border: [false, false, false, false,], style: 'smallText' },
        { text: ' ', border: [false, false, false, false], style: 'smallText' },
        { text: ' ', border: [false, false, false, false], style: 'smallText' },
        { text: ' ', border: [false, false, false, false], style: 'smallText' },
        { text: ' ', border: [false, false, false, false], style: 'smallText' },
        { text: ' ', border: [false, false, false, false], style: 'smallText' },
        { text: ' ', border: [false, false, false, false], style: 'smallText' }]
      }
    }

    return {
      margin: [0, 10, 0, 0],
      columns: [[
        {

          table: {
            widths: [100 + '%'],

            body: [
              [
                {
                  style: "tableA4Header",
                  fillColor: '#f2dfd0',
                  text: 'ADDITIONAL DETAILS',

                },

              ]
            ]
          },
          layout: 'noBorders'
        },

        ...pro
      ]]

    }

  }
  getPaymentLabel(type: string) {
    const pro1 = [];
    const pro2 = [];

    if (type === 'label') {
      this.invoiceProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro1.push(
            {
              text: 'Cash Amount: '
            }
          );

        } else if (data.Method_Id === Payment_Method.Cheque) {
          pro1.push(
            {
              text: 'Cheque Amount: '
            }
          );
        } else {
          pro1.push(
            {
              text: 'Payment Amount: '
            }
          )
        }

      });
      return [...pro1]
    } else if (type === PageSize.Size58) {
      this.invoiceProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 0, 0],
              columns: [
                {
                  text: 'Cash Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  fontSize: 7
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  fontSize: 7,
                  width: 50 + '%',
                },

              ]
            },
          );
        } else if (data.Method_Id === Payment_Method.Cheque) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 0, 0],
              columns: [
                {
                  text: 'Cheque Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  fontSize: 7
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  fontSize: 7,
                  width: 50 + '%',
                },

              ]
            },
          )
        } else {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 0, 0],
              columns: [
                {
                  text: 'Payment Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  fontSize: 7
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  fontSize: 7,
                  width: 50 + '%',
                },

              ]
            },
          )
        }


      })
      return [...pro1]
    } else {
      this.invoiceProductDetails.paymentDetails.forEach((data, i) => {
        pro2.push({
          text: this.currency + data.Amount.toFixed(2)
        })
      });
      return [...pro2]
    }
  }
  getBalanceSheetObj(pageSize:string):any{
    const currentTotal = this.invoiceProductDetails.BalanceMaintain.length > 0 ? this.invoiceProductDetails.BalanceMaintain[0].CurrentTotalAmount : 0;
    const currentTotalBalance = (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount != null) ?
                                (currentTotal - this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount) : currentTotal;

                                if(pageSize === PageSize.SizeA4){
                                  if( this.invoiceProductDetails.BalanceMaintain == null) return null;
                                
                                  const balanceDetailsObj= {
                                    margin:[0,5,10,0],
                                    columns: [
                            
                                      {
                                        width: 150,
                                        alignment: 'left',
                                        columns: [[{
                                         text: 'BAL Before Last PMT: ',
                                        },
                                        {
                                          text: 'Last Payment: ' ,
                                        },
                                        {
                                          text: 'Last Payment Date: '
                                        },
                                        {
                                          text: 'Current Total: ' ,
                                        },
                                        {
                                          text:'Previous Balance: ' ,
                                        },
                                        {
                                         text:'Last Bill Amount: ',
                                        },
                                        {
                                         text:'Current Payment: ' ,
                                        },
                                        {
                                          text: 'Current Total Balance: ' ,
                                        },
                                       
                                      
                                        ]]
                            
                                      },
                                      {
                                        width: '*',
                                        alignment: 'left',
                                        columns: [[
                                          {
                                          text:  (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore != null) ?
                                                                    ( this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore.toFixed(2) + ' Dr') :' '
                                        },
                                       {
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount != null) ? (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount.toFixed(2) + ' Cr') : ' ',
                                        },
                                        {
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].CreatedOn != null) ? ( this.datePipe.transform(this.invoiceProductDetails.BalanceMaintain[0].CreatedOn, "medium")) : ' '
                                        },
                                        {
                                          text:  (this.invoiceProductDetails.BalanceMaintain.length > 0) && currentTotal != null ? this.currency + currentTotal.toFixed(2) : ' ',
                                        },
                                        {
                                        text:(this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance != null) ? (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance.toFixed(2) + ' Dr') : ' ',
                                        },
                            
                                        {
                                         text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount != null) ? this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount.toFixed(2) : ' ',
                                        },
                                        {
                                         text:(this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment != null) ?
                                                      (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment.toFixed(2) + ' Cr') : ' ',
                                        },
                                        {
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0) && currentTotalBalance != null ?  this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr': ' ',
                                        },
                                       
                                      
                                      ]]
                            
                                      }
                            
                                    ],
                                  }
                                  return{
                                    margin: [0, 2, 0, 5],
                                    columns: [[
                                      {
                                                
                                        table: {
                                         
                                          widths:[100+'%'],
                                          body: [
                                              [
                                                  {
                                                    // style:"tableA4Header",
                                                    text:  '' ,
                                                  
                                                  },
                              
                                              ]
                                          ]
                                      },
                                      layout: 'noBorders'
                                      },
                                  
                                      balanceDetailsObj
                                    ]]
                                  
                                  }
                               
                                }else  if(pageSize === PageSize.SizeA5){
                                  const emptyRow = [{ text: ' ', border: [true, false, true, false], style: 'smallText', colSpan: 8 },
                                  '', '', '', '', '', '', ''
                                ];
                                let row1: any;
                                let row2: any;
                                let row3: any;
                                row1 = emptyRow;
                                row2 = emptyRow;
                                row3 = emptyRow;
                               
                                  if (this.invoiceProductDetails.BalanceMaintain) {
                                    row1 = [
                                      {
                                        border: [true, true, false, true],
                                        text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore != null) ? ('BAL BEFORE LAST PMT: ' + this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore.toFixed(2) + ' Dr') : 'BAL BEFORE LAST PMT: ',
                                        colSpan: 2, alignment: 'center',
                                        style: 'paymentText'
                                      }, '',
                                      {
                                        colSpan: 3,
                                        style: 'paymentText',
                                        columns: [[{
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount != null) ? ('* LAST PMT: ' + this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount.toFixed(2) + ' Cr') : '*LAST PMT: ',
                            
                                        },
                                        {
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].CreatedOn != null) ? ('* DT. ' + this.datePipe.transform(this.invoiceProductDetails.BalanceMaintain[0].CreatedOn, "medium")) : '* DT.'
                                        }
                            
                                        ]]
                                        ,
                                      }, '', '',
                                      {
                                        text: (this.invoiceProductDetails.BalanceMaintain.length>0 && currentTotal != null) ? 'CURRENT TOTAL: ' + this.currency + currentTotal.toFixed(2) : 'CURRENT TOTAL: ' + '',
                                        border: [false, true, true, true],
                                        colSpan: 3,
                            
                                        style: 'paymentText'
                                      }, '', ''
                                    ];
                                    row2 = [
                                      {
                                        border: [true, true, false, true],
                                        text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance != null) ? ('PREV. BAL: ' + this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance.toFixed(2) + ' Dr') : 'PREV. BAL: ',
                                        colSpan: 2,
                                        alignment: 'center',
                                        style: 'paymentText'
                                      }, '',
                                      {
                                        text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount != null) ? 'LAST BILLED AMT: ' + this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount.toFixed(2) : 'LAST BILLED AMT: ',
                                        colSpan: 3,
                                        alignment: 'center',
                                        style: 'paymentText'
                                      }, '', '',
                                      {
                                        text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment != null) ?
                                          ('CURRENT PMT: ' + this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment.toFixed(2) + ' Cr') : 'CURRENT PMT: ',
                            
                            
                                        border: [false, true, true, true],
                                        colSpan: 3,
                                        style: 'paymentText'
                                      }, '', ''
                                    ];
                                    row3 = [
                                      {
                                        border: [true, true, true, true],
                                        text: '',
                                        colSpan: 5,
                                        alignment: 'center',
                                        style: 'paymentText'
                                      },
                                      '', '', '', '',
                                      {
                                        text: (this.invoiceProductDetails.BalanceMaintain.length>0 && currentTotalBalance != null) ? 'CURRENT TOTAL BAL: ' + this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr' : 'CURRENT TOTAL BAL: ' + ' ',
                            
                                        border: [false, true, true, true],
                                        colSpan: 3,
                                        style: 'paymentText'
                                      }, '', ''
                                    ];
                                    //   retailerBalanceDetails.row1=row1
                                  }
                            
                         
                                return {
                                  row1: row1,
                                  row2: row2,
                                  row3: row3,
                                }
                            
                                }else{

                                // if(this.invoiceProductDetails.BalanceMaintain == null) return null;
    
                                const balanceDetailsObj= {
                                  margin:[0,5,0,0],
                                  columns: [
                                    [
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'BAL Before Last PMT: ',
                                        
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 5, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore != null) ? this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore.toFixed(2):null,
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'Last PMT: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 0, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount != null) ? ( this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount.toFixed(2) + ' Cr') : null,
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'Last PMT DT: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 0, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].CreatedOn != null) ? (this.datePipe.transform(this.invoiceProductDetails.BalanceMaintain[0].CreatedOn, "medium")) : null,
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'Current Total: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 0, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length>0) && currentTotal != null ? this.currency + currentTotal.toFixed(2) : '',
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'PREV. BAL: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 0, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance != null) ? (  this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance.toFixed(2) + ' Dr') : null,
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'Last Billed AMT: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 0, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount != null) ?  this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount.toFixed(2) : null,
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'Current PMT: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 0, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length > 0 && this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment != null) ?
                                                  (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment.toFixed(2) + ' Cr') : null,
                                          width: 69,
                                        },
                                      ]
                                    },
                                    {
                          
                                      style: 'subTotalText',
                                      columns: [
                                        {
                                          text: 'Current Total BAL: ',
                                          width: 56,
                                        },
                                        {
                                          margin: [2, 5, 2, 0],
                                          text: (this.invoiceProductDetails.BalanceMaintain.length>0) && currentTotalBalance != null ? this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr' : ' ',
                                          width: 69,
                                        },
                                      ]
                                    },
                                  ]
                                  ],
                                }
                             
                                return{
                                  margin: [0, 2, 0, 5],
                                  columns: [[
                                    {
                                              
                                      table: {
                                       
                                        widths:[100+'%'],
                                        body: [
                                            [
                                                {
                                                  // style:"tableA4Header",
                                                  text:  '' ,
                                                
                                                },
                            
                                            ]
                                        ]
                                    },
                                    layout: 'noBorders'
                                    },
                                
                                    balanceDetailsObj
                                  ]]
                                
                                }    
                              }                  
  }
  buildTableBody() {
    const body = [];
    const taxColumns = (this.invoiceProductDetails.IsTaxable) ? ((this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType) ? 'GST(%)' : 'TAX(%)') : '';
    const columns = (this.invoiceProductDetails.lstPurchaseInvoiceDetails.length) ?
      [
        { text: 'S.N', style: 'tableHeader', border: [false, false, true, true] },
        { text: 'GOODS/SERVICES', style: 'tableHeader', border: [true, false, true, true], colSpan: (this.invoiceProductDetails.IsTaxable) ? 1 : 2 },
        { text: taxColumns, style: 'tableHeader', border: [true, false, true, true] },
        { text: 'QTY', style: 'tableHeader', border: [true, false, true, true] },
        { text: 'UNIT', style: 'tableHeader', border: [true, false, true, true] },
        { text: 'LIST PRICE', style: 'tableHeader', border: [true, false, true, true], fontSize: 9 },
        { text: 'DISC(%)', style: 'tableHeader', border: [true, false, true, true] },
        { text: 'PRICE', style: 'tableHeader', border: [true, false, true, true] },
        { text: 'AMOUNT', style: 'tableHeader', border: [true, false, false, true] }
      ] : [

      ];

    body.push(columns);
    if (this.invoiceProductDetails.lstPurchaseInvoiceDetails.length) {
      const productDetails: any = this.getProductDetailsObject(PageSize.SizeA5);
      productDetails.forEach((row) => {
        body.push(row);
      });
    }
    if (this.invoiceProductDetails.ServiceTypeDetails.length) {
      const servicesDetails: any = this.getServicesDetailsObject(PageSize.SizeA5);
      body.push([
        { text: 'Additional Details', colSpan: 9, style: 'tableHeader', bold: true, border: [false, true, false, true] },
        '', '', '', '', '', '', '', ''
      ])
      servicesDetails.forEach((row) => {
        body.push(row);
      });
    }

    return body;
  }
  createA5ProductTable() {
    return [{
      colSpan: 8,
      table: {
        widths: (this.invoiceProductDetails.IsTaxable) ? [20, '*', 40, 30, 40, 50, 44, 50, 70] : [20, '*', 1, 30, 40, 50, 44, 50, 75],
        body: this.buildTableBody()
      },

    },
      '', '', '', '', '', '', ''];
  }
  subTotalAndTaxDetailsObj() {
    const ShowTaxable = (this.invoiceProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.invoiceProductDetails.IsTaxable)?this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalTaxableAmt.toFixed(2):this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2);
    const DiscountShow = (this.invoiceProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountDetails = (this.invoiceProductDetails.IsTaxable)?this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnBill.toFixed(2):this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal.toFixed(2)
    const data = [
      {
        border: [true, true, false, true],
        colSpan: 5,
        style: 'smallText',
        bold: true,
        columns: [[
          {
            stack:[
              {
                style: 'smallText',
                columns: [
                  {
                    width: 80 + '%',
                    columns: [
                      {
                        width: 30 + '%',
                        text: "Total Item:  " +this.invoiceProductDetails.TotalItem,
                        alignment: 'left',
                      },
                      (this.invoiceProductDetails.IsTaxable)?{
                        width: 35 + '%',
                        text: "Subtotal:  " + this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2),
                        alignment: 'left',
                      }:'',
                      (this.invoiceProductDetails.IsTaxable)?{
                        width: 35 + '%',
                        alignment: 'left',
                        text: "Item Disc:  -" + this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
                      }:'',
                    ]
              
                  },
                  {
                    width: 20 + '%',
                    text: ShowTaxable, alignment: 'right'
                  }
                ]
              },
            ],
            
          },
          {
            text: 'TDS: ', alignment: 'right'
          },
          // { text: 'Discount: ', alignment: 'right' },
          {
            alignment: 'right',
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST) ? 'CGST: ' : '',
          },
          {
            alignment: 'right',
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST) ? 'SGST: ' : '',
          },
          {
            alignment: 'right',
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) ? 'IGST: ' : '',
          },

          // {
          //   alignment: 'right',
          //   text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST) ? 'GST: ' : ''
          // },
          {
            alignment: 'right',
            text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0) ? 'GST: ' : ''
          },
          {
            alignment: 'right',
            text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) ? 'TAX: ' : ''
          },
          {
            alignment: 'right',
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess) ? 'CESS: ' : ''
          },

          { text: ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )?DiscountShow:'', alignment: 'right' },
          { text: 'TCS: ', alignment: 'right' },
          { text: 'Round Off: ', alignment: 'right' },
          { text: 'Grand Total: ', alignment: 'right' }
        ]]


      },
      '', '', '', '', 
      {
        alignment: 'right', border: [false, true, false, true],
        style: 'smallText',
        columns: [[
          { text: this.currency, },
          { text: '- '+ this.currency, },
          // { text: this.currency },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST) ? this.currency : '',
          },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST) ? this.currency : '',
          },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) ? this.currency : '',
          },

          // {
          //   text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST) ? this.currency : ''
          // },
          {
            text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0) ? this.currency : ''
          },
          {
            text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) ? this.currency : ''
          },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess) ? this.currency : ''
          },
          { text:  ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )? '- '+ this.currency : '', },
          { text:  this.currency, },
          { text: this.currency, },
          { text: this.currency, }
        ]]

      },
      {
        border: [true, true, true, true],
        style: 'smallText',
        colSpan: 2,
        columns: [[
          {
            text: TAxaleAmt
          },
          {
            text:this.invoiceProductDetails.purchaseInvoiceSubTotal.TDS.toFixed(2)
          },
          // {
          //   text: '- ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
          // },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST.toFixed(2)) : '',
          },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST.toFixed(2)) : '',
          },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST.toFixed(2)) : '',
          },

          // {
          //   text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST.toFixed(2)) : '',
          // },
          {
            text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST.toFixed(2)) : '',
          },
          {
            text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax.toFixed(2)) : '',
          },
          {
            text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess.toFixed(2)) : '',
          },
          { text:  ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )? DiscountDetails : '', },
          { text: this.invoiceProductDetails.purchaseInvoiceSubTotal.TCS.toFixed(2), },
          // { text: '- '+DiscountDetails, },
          { text: this.invoiceProductDetails.purchaseInvoiceSubTotal.Round_OFF.toFixed(2), },
          { text: this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount.toFixed(2), },
          {text: '(' + toWords.convert(this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount) + ')'},
        ]]

      }, '', 
    ]
    return data;
  } 
  serialNo(arr,pageSize) {
    return arr.map(item => {    
      if(!(pageSize === PageSize.SizeA5))    {
        return {text:item.serialNo,style: 'proName',
        alignment: 'left',}}
        else{
          return {text:item.serialNo,
          alignment: 'left',style: 'smallText',}
        }
    });   
  }
  BatchNo(isbatchid ,arr,pageSize) {
    return arr.map(item => {   
      if((isbatchid || item.Mfg_Date || item.Exp_Date)){
      const batchdata =(isbatchid)? (item.BatchnoLotNo) ? 'Batch/Lot No : ' + item.BatchnoLotNo + ' , Qty : ' + item.PurchaseDetail_Quantity: '':'';
      const mfg_date = (item.Mfg_Date  && this.IsProductManufactureDate)?' , Mfg Date - '  + this.datePipe.transform(item.Mfg_Date, "shortDate"):'' ;
      const exp_date = (item.Exp_Date && this.IsProductExpiryDate)?' , Exp Date - '  + this.datePipe.transform(item.Exp_Date, "shortDate"):'' ;
      if(!(pageSize === PageSize.SizeA5))    {
        return {text:batchdata  + mfg_date  + exp_date  ,style: 'proName',
          alignment: 'left',}}
      else{
        return {text:batchdata  + mfg_date   + exp_date   ,
        alignment: 'left',style: 'smallText'}
      }
      }
      else{
        return {}
      }
    });
  }
  getProductDetailsObject(pageSize: string) {
    const pro = [];
    if (pageSize === PageSize.Size58) {
      this.invoiceProductDetails.lstPurchaseInvoiceDetails.forEach((data, i) => {
        const taxPercentage = (this.invoiceProductDetails.IsTaxable)?((data.NonGst_Tax)?(data.NonGst_Tax+'% '):data.GSTPercentage+'% '):''
       const unitprice = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
        pro.push(
          {
            margin: [0, 5, 0, 0],
            columns: [
              [
                {
                  text: i + 1 + '.  ' + data.ProductName,
                  style: 'proName',

                  alignment: 'left',
                },
                {
                  text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : '',
                  style: 'proName',
                  alignment: 'left',
                },
                {
                  text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number:' : '' , 
                  style: 'proName',
                  alignment: 'left',
                },
                this.serialNo(data.serialNoDetails,pageSize),
                // {
                //   text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' , 
                //   style: 'proName',
                //   alignment: 'left',
                // },
                this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
              ]
            ],
          },
          {

            columns: [

              {
                text: (data.FreeProdQty > 0) ? data.ReceiveQTY +  '+ '+data.FreeProdQty + 'fr'+' '+ data.MetricUnitShortName +'  '+this.currency + data.BaseRate +  '  ' + taxPercentage+ '  '  + this.currency + data.ReceivedPrice.toFixed(2)
                : data.ReceiveQTY + data.MetricUnitShortName +'  '+this.currency + unitprice +  '  ' + taxPercentage+ '  '  + this.currency + data.ReceivedPrice.toFixed(2),
                margin: [0, 0, 2, 0],
                style: 'amountText',
                alignment: 'right',
              },
            ]
          },
          {
            columns: [
              {
                text:(data.Discount) ?'- '+ this.currency + data.Discount.toFixed(2) : '- '+  this.currency +'0.00' ,
                style: 'amountText',
                // margin:data.Discount > 0 ? [0,0,5,5]:[0,0,0,0],
                alignment: 'right'
              }
            ]
          },





        )
      });
      return {
        columns: [[
          ...pro
        ]]
      }
    } else if(pageSize === PageSize.SizeA4) {
      this.invoiceProductDetails.lstPurchaseInvoiceDetails.forEach((data, i) => {
        const rate = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
        pro.push(
          {
            style:'smallText',
          
            margin:[0,5,0,0],
            columns:[
              {
                width:40,
                text:i + 1 + '.'
  
              },
              
              {
                width:'*',
                columns: [               
                  [
                    {
                      text: data.ProductName,
                      
                    },
                    {
                      text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : '',
                      
                    },
                    // {
                    //   text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' ,
                    // },
                    this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                    // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : ''},
                   
                    {
                      text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number:' : '' ,
                      
                    },
                    this.serialNo(data.serialNoDetails,pageSize),
                  
                  ]]
              },
              (this.IsLenthWidthColShow) ?{
                width: (this.invoiceProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                columns: [[
                  { text: (data.Length_ft || data.Length_inch) ? 'L -' + data.Length_ft+ " \' " + data.Length_inch+' \" ' : 'L - 0\' 0\"'},
			            { text: (data.Width_ft || data.Width_inch) ? 'W -' + data.Width_ft+ " \' " + data.Width_inch+' \" ' : 'W - 0\' 0\"'}
                ]]
              }:{width: 0, text: ''},
              (this.IsLenthWidthColShow) ?{
                width: (this.invoiceProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: (data.Unit_Sqft) ?   data.Unit_Sqft.toFixed(3) : '0'
              }:{width: 0, text: ''},
              {
                width:(this.invoiceProductDetails.IsTaxable)?50:80,
                alignment:'center',
                text: (data.FreeProdQty > 0) ? data.ReceiveQTY+'+'+data.FreeProdQty +'fr'+' '+data.MetricUnitShortName : 
                data.ReceiveQTY+' '+data.MetricUnitShortName,
              },
              {
                width:(this.invoiceProductDetails.IsTaxable)?70:80,
                alignment:'center',
                text: this.currency+rate.toFixed(2)
              },
              {
                width: (this.invoiceProductDetails.IsTaxable) ? 60 : 1,
                alignment: 'center',
                text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' 
              },
              {
                width:(this.invoiceProductDetails.IsTaxable)?50:1,
                alignment: 'center',
                columns: [[
                  {
                    text: ( this.invoiceProductDetails.IsTaxable && data.GSTAmount)? this.currency + data.GSTAmount.toFixed(2) : '',
                     fontSize: 8
                  },
                  {
                    text: (this.invoiceProductDetails.IsTaxable && data.GSTAmount)? '( GST: ' + data.GSTPercentage + '% )' : '',
                    fontSize: 8
                  },
                  {
                    text: (this.invoiceProductDetails.IsTaxable && data.Tax_Amount) ? data.Tax_Amount.toFixed(2) : '',
                    fontSize: 8
                  },
                  {
                    text: (this.invoiceProductDetails.IsTaxable && data.NonGst_Tax) ? '( Tax: ' +data.NonGst_Tax + '% )'  : '',
                    fontSize: 8
                  }
                  
                ]],
                
              },
              {
                width: (this.invoiceProductDetails.IsTaxable) ? 80 : 90,
                alignment: 'right',
                text:[
                  { text:(data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00' },
                  { text:  (data.Discount) ?'\n( -' + this.currency + data.Discount.toFixed(2)+')' :'\n( -' + this.currency + '0.00)' },
                ]
              }
            ]
          },

        )
      });
      return [[
        ...pro

      ]
      ]
    }else {
      this.invoiceProductDetails.lstPurchaseInvoiceDetails.forEach((data, i) => {
        const taxPer=(this.invoiceProductDetails.IsTaxable)?((this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType)?data.GSTPercentage:data.NonGst_Tax):'';
        const taxAmount=(this.invoiceProductDetails.IsTaxable)?((this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType)?data.GSTAmount:data.Tax_Amount):null;
        const rate = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
        let price =(data.ReceiveQTY > 0)?(rate - (data.Discount/data.ReceiveQTY)):0;
        price=FunctionUtils.roundDecimal(price,2);
        pro.push(
          [
          {text:i+1 +'.',border:[false,false,true,false],style: 'smallText'},
         {
          columns:[[
          {text:data.ProductName,border:[false,false,true,false,],style: 'smallText',colSpan:(this.invoiceProductDetails.IsTaxable)?1:2},
          // { text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' ,style: 'smallText'},
          this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
          // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'smallText'},
         
           {text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number:' : '' ,style: 'smallText',},
         this.serialNo(data.serialNoDetails,pageSize),
      ]]},
          {
            border:[false,false,true,false],
            style: 'smallText',
            columns:[[
              {
                text:taxPer,
              },
              {
                text:(taxAmount != null)?'('+this.currency+taxAmount.toFixed(2)+')':''
              }
            ]]
           
          },
         // {text:taxPer,border:[false,false,true,false],style: 'smallText'},
          {text:(data.FreeProdQty > 0) ? data.ReceiveQTY +'+'+ data.FreeProdQty +'fr' : data.ReceiveQTY,border:[false,false,true,false],style: 'smallText'},
          {text:data.MetricUnitShortName,border:[false,false,true,false],style: 'smallText'},
          {text:this.currency+' '+rate.toFixed(2),border:[false,false,true,false],style: 'smallText'},
          {
            border:[false,false,true,false],
            style: 'smallText',
            columns:[[
              {
                text:(data.Discount_Percentage > 0)?data.Discount_Percentage :null,
              },
              {
                text:(data.Discount > 0)?'(- '+this.currency+data.Discount.toFixed(2)+')':'('+this.currency+'0.00)'
              }
            ]]
           
          },
          {text:this.currency+' '+price.toFixed(2),border:[false,false,true,false],style: 'smallText'},
          {text:this.currency+' '+data.ReceivedPrice.toFixed(2),border:[false,false,false,false],style: 'smallText'}
          ]
        )
      });
      return [
        ...pro,
      ]
    }

  }
  getServicesDetailsObject(pageSize: string) {
    const pro = [];
    if (pageSize === PageSize.Size58 || pageSize === PageSize.Size80) {
      this.invoiceProductDetails.ServiceTypeDetails.forEach((data, i) => {
        pro.push(
          {
            margin: [0, 3, 0, 0],
            columns: [

              {
                width: 60 + '%',
                style: 'proName',
                alignment: 'left',
                columns: [[
                  {
                    text: i + 1 + '. ' + data.Service_Name
                  },
                  {
                    text: (data.Note) ? 'Note: ' + data.Note : ''
                  }
                ]]
              },
              {
                width: 40 + '%',
                style: 'amountText',
                alignment: 'right',
                columns: [[
                  {
                    text: (data.Cost) ? this.currency + ' ' + data.Cost.toFixed(2) : this.currency + ' 0.00'
                  },
                  {
                    text: (this.invoiceProductDetails.IsTaxable && data.GSTAmount) ? '(' + this.currency + ' ' + data.GSTAmount.toFixed(2) + ')' : ''
                  }

                ]]
              },


            ],
          },




        )
      });
      return {
        columns: [[
          {
            text: (pro.length) ? 'Addition Charges: ' : '',
            fontSize: 9,
            bold: true,
          },
          ...pro
        ]]
      }
    } else if (pageSize === PageSize.SizeA4) {
      this.invoiceProductDetails.ServiceTypeDetails.forEach((data, i) => {

        pro.push(
          {
            style: 'smallText',

            margin: [0, 5, 0, 0],
            columns: [
              {
                width: 30,
                text: i + 1 + '.'

              },

              {
                width: '*',
                columns: [
                  [
                    {
                      text: data.Service_Name,

                    },
                    {
                      text: (data.Note) ? 'Note: ' + data.Note : '',

                    }
                  ]]
              },

              {
                width: 100,
                columns: [
                  {
                    width: 30 + '%',
                    alignment: 'left',
                    columns: [[
                      {
                        text: (!this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && data.SGSTAmount) ? 'SGST:' : '',
                        fontSize: 8
                      },
                      {
                        text: (!this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && data.CGSTAmount) ? 'CGST:' : '',
                        fontSize: 8
                      },
                      {
                        text: (!this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax && data.IGSTAmount) ? 'IGST:' : '',
                        fontSize: 8
                      },

                    ]],

                  },
                  {
                    width: 15 + '%',
                    columns: [[
                      {
                        text: (this.invoiceProductDetails.IsTaxable && data.SGSTAmount && data.SGSTPercentage) ? data.SGSTPercentage + '%' : '',
                        fontSize: 8
                      },
                      {
                        text: (this.invoiceProductDetails.IsTaxable && data.CGSTAmount && data.CGSTPercentage) ? data.CGSTPercentage + '%' : '',
                        fontSize: 8
                      },
                      {
                        text: (this.invoiceProductDetails.IsTaxable && data.IGSTAmount && data.IGSTPercentage) ? data.IGSTPercentage + '%' : '',
                        fontSize: 8
                      },

                    ]],

                    alignment: 'right',
                    fontSize: 8
                  },
                  {
                    width: 55 + '%',
                    columns: [[
                      {
                        text: (this.invoiceProductDetails.IsTaxable && data.SGSTAmount) ? this.currency + data.SGSTAmount.toFixed(2) : '',
                        fontSize: 8
                      },
                      {
                        text: (this.invoiceProductDetails.IsTaxable && data.CGSTAmount) ? this.currency + data.CGSTAmount.toFixed(2) : '',
                        fontSize: 8
                      },
                      {
                        text: (this.invoiceProductDetails.IsTaxable && data.IGSTAmount) ? this.currency + data.IGSTAmount.toFixed(2) : '',
                        fontSize: 8
                      },
                    ]],

                    alignment: 'right',
                    fontSize: 8
                  }
                ],
              },

              {
                width: 145,
                alignment: 'right',
                text: this.currency + data.Cost.toFixed(2)
              }
            ]
          },





        )
      });
      return [[
        {
          margin: [0, 5, 0, 0],
          text: (pro.length) ? 'Additional Charges:' : '',
          bold: true,
          fontSize: 10
        },
        ...pro

      ]
      ]
    } else {
      this.invoiceProductDetails.ServiceTypeDetails.forEach((data, i) => {

        pro.push(
          [
            { text: i + 1 + '.', border: [false, false, true, false], style: 'smallText' },
            { text: data.Service_Name, border: [false, false, true, false,], style: 'smallText', colSpan: 7 },
            '', '', '', '', '', '',
            { text: this.currency + data.Cost.toFixed(2), border: [false, false, false, false], style: 'smallText' }
          ]
        )
      });
      return [
        ...pro,
      ];
    }

  }
  // calcNoOfJewelleryCol(){
  //   this.noOfJewelleryCol = this.IsGrossWeight ? ++this.noOfJewelleryCol : this.noOfJewelleryCol;
  //   this.noOfJewelleryCol = this.IsNetWeight ? ++this.noOfJewelleryCol : this.noOfJewelleryCol;
  //   this.noOfJewelleryCol = this.IsMakingCharges ? ++this.noOfJewelleryCol : this.noOfJewelleryCol;
  //   this.noOfJewelleryCol = this.IsPurity ? ++this.noOfJewelleryCol : this.noOfJewelleryCol;
  //   this.noOfJewelleryCol = this.IsQty ? ++this.noOfJewelleryCol : this.noOfJewelleryCol; 
  //   console.log("data jwell column 001",this.noOfJewelleryCol)
  //   }

  getWidthA4L(){
    let width = [];
    if(this.IsIndTypeJewellery){
      if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST)
      { 
        if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
          width = [ 6+'%', 35+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%',7+'%',8+'%'];
        }
        else 
        {
          width = [ 6+'%', 28+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%',7+'%',7+'%',8+'%'];
        }
      }
      else
      {
        if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
          width = [ 6+'%', 35+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%',7+'%',8+'%'];
        }
        else{
          width = [ 6+'%', 50+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%'];
        }
      } 
    }else{
    switch (this.checkForPdfShow) {
      case 0:
        if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST)
        { 
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
          // width = [20, 40, '*', 20, 50, 50, 20, 30, 50,60];
            width = [3+'%', 6+'%', 58+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else 
          {
          // width = [20, 40, '*', 20, 50, 50, 20, 30, 50, 30, 50,60];
            width = [3+'%', 6+'%', 51+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
          }
        }
        else
        {
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
            width = [3+'%', 6+'%', 58+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 79+'%',7+'%',3+'%',8+'%'];
          }
        }
        break;
      case 1:
        if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST){ 
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
            width = [3+'%', 6+'%', 50+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 43+'%',8+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
          }
        }
        else{
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
            width = [3+'%', 6+'%', 50+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 71+'%',8+'%',7+'%',3+'%',8+'%'];
          }
        } 
        break;
      case 2:
          if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST)
        { 
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
            width = [3+'%', 6+'%', 42+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 35+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
          }
        }
        else
        {
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
            width = [3+'%', 6+'%', 42+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 63+'%',8+'%',8+'%',7+'%',3+'%',8+'%'];
          }
        } 
        break;
      case 3:
        if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST)
        { 
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
            width = [3+'%', 6+'%', 34+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 27+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
          }
        }
        else
        {
          if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
            width = [3+'%', 6+'%', 34+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%',  55+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%'];
          }
        }   
      
    }
  }
    return width
  }
  getTransactionHeaderDetailsA4L(){
    let header = [];
    if(this.IsIndTypeJewellery){    
      if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST)
      { 
        if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
          header =  [
            { text: 'Ornament Type'},
            { text: 'Name' },
            { text: 'Purity' },
            { text: 'Rate' },
            { text: 'Gross Wt' },
            { text: 'Net Wt' },
            { text: 'Making Chg.' },
            { text: 'Additional Chg.' },
            { text: 'Taxable Amount' },
            { text: ' IGST' },
            { text: 'TOTAL AMOUNT' },
          ]
        }else{
          header =  [
            { text: 'Ornament Type'},
            { text: 'Name' },
            { text: 'Purity' },
            { text: 'Rate' },
            { text: 'Gross Wt' },
            { text: 'Net Wt' },
            { text: 'Making Chg.' },
            { text: 'Additional Chg.' },
            { text: 'Taxable Amount' },
            { text: 'CGST' },
            { text: 'SGST' },
            { text: 'TOTAL AMOUNT' },
          ]
        }
      }
      else
      {
        if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
          header =  [
            { text: 'Ornament Type'},
            { text: 'Name' },
            { text: 'Purity' },
            { text: 'Rate' },
            { text: 'Gross Wt' },
            { text: 'Net Wt' },
            { text: 'Making Chg.' },
            { text: 'Additional Chg.' },
            { text: 'Taxable Amount' },
            { text: 'TAX' },
            { text: 'TOTAL AMOUNT' },
          ]
        }
        else{
          header =  [
            
            { text: 'Ornament Type'},
            { text: 'Name' },
            { text: 'Purity' },
            { text: 'Rate' },
            { text: 'Gross Wt' },
            { text: 'Net Wt' },
            { text: 'Making Chg.' },
            { text: 'Additional Chg.' },
            { text: 'TOTAL AMOUNT' },
          ]
        }
      } 
    
    }else{
    if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST)
    { 
      if(this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST){
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'HSN/SAC' },
          { text: 'PRODUCT NAME' },
          ...this.getcol3HeaderDetailsforprintA4(),
          // { text: 'RATE' },
          // { text: 'QTY' },
          { text: 'Taxable Amount' },
          { text: ' IGST' },
          { text: 'TOTAL AMOUNT' },
        ]
      }else{
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'HSN/SAC' },
          { text: 'PRODUCT NAME' },
          ...this.getcol3HeaderDetailsforprintA4(),
          // { text: 'RATE' },
          // { text: 'QTY' },
          { text: 'Taxable Amount' },
          { text: 'CGST' },
          { text: 'SGST' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
    }
    else
    {
      if(this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST){
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'HSN/SAC' },
          { text: 'PRODUCT NAME' },
          ...this.getcol3HeaderDetailsforprintA4(),
          // { text: 'RATE' },
          // { text: 'QTY' },
          { text: 'Taxable Amount' },
          { text: 'TAX' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
      else{
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'PRODUCT NAME' },
          ...this.getcol3HeaderDetailsforprintA4(),
          // { text: 'RATE' },
          // { text: 'QTY' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
    } 
  }
    return header
  }
  private getproductDetailsA4L(pageSize) {
    const prodDetails: any[] = [];
    if(this.IsIndTypeJewellery){
      
      this.invoiceProductDetails.lstPurchaseInvoiceDetails.forEach((data, i) => {
        let newData: any[] = [];
        const rate = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
        if (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST) {
          if (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) {
              newData = [
                {
                  columns: [[
                    { text: (data.ProductSubCategoryName) ? data.ProductSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneSubCategoryName) ? data.ProductStoneSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                    columns: [[
                        { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                        { text: (data.ProductStoneSubCategory ) ? 'Stone Details :' : '', style: 'paymentDetails', alignment: 'left' },
                        { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                        this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                {
                  columns: [[
                    { text: (data.ProductClassName) ? data.ProductClassName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneClassName) ? data.ProductStoneClassName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                  columns: [[
                    { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.StoneRate) ? this.currency + data.StoneRate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  ]]
                },
                
              
                { text: (data.Gross_weight) ? data.Gross_weight.toFixed(3) : this.currency +'0.00', style: 'paymentDetails' },
                {
                  columns: [[
                    { text: (data.Net_weight) ? data.Net_weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.Stone_Weight) ? data.Stone_Weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                { text: (data.Making_charges) ? this.currency + data.Making_charges.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Additionalcharge) ? this.currency + data.Additionalcharge.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                  { text: (data.IGSTAmount) ? this.currency + data.IGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                  ]]
                },
                  { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
             
                ]
          }
          else {
              newData = [
                {
                  columns: [[
                    { text: (data.ProductSubCategoryName) ? data.ProductSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneSubCategoryName) ? data.ProductStoneSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                    columns: [[
                        { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                        { text: (data.ProductStoneSubCategory ) ? 'Stone Details :' : '', style: 'paymentDetails', alignment: 'left' },
                        { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                        this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                {
                  columns: [[
                    { text: (data.ProductClassName) ? data.ProductClassName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneClassName) ? data.ProductStoneClassName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                  columns: [[
                    { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.StoneRate) ? this.currency + data.StoneRate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  ]]
                },
                
              
                { text: (data.Gross_weight) ? data.Gross_weight.toFixed(3) : this.currency +'0.00', style: 'paymentDetails' },
                {
                  columns: [[
                    { text: (data.Net_weight) ? data.Net_weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.Stone_Weight) ? data.Stone_Weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                { text: (data.Making_charges) ? this.currency + data.Making_charges.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Additionalcharge) ? this.currency + data.Additionalcharge.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                    { text: (data.CGSTAmount) ?  this.currency + data.CGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                  ]]
                },
                {
                  columns:[[
                { text: (data.SGSTAmount) ?  this.currency + data.SGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                  ]]
                },
                  { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              ]
      
      
          }
      }
      else {
          if (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) {
              newData = [
                {
                  columns: [[
                    { text: (data.ProductSubCategoryName) ? data.ProductSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneSubCategoryName) ? data.ProductStoneSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                    columns: [[
                        { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                        { text: (data.ProductStoneSubCategory ) ? 'Stone Details :' : '', style: 'paymentDetails', alignment: 'left' },
                        { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                        this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                {
                  columns: [[
                    { text: (data.ProductClassName) ? data.ProductClassName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneClassName) ? data.ProductStoneClassName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                  columns: [[
                    { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.StoneRate) ? this.currency + data.StoneRate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  ]]
                },
                
              
                { text: (data.Gross_weight) ? data.Gross_weight.toFixed(3) : this.currency +'0.00', style: 'paymentDetails' },
                {
                  columns: [[
                    { text: (data.Net_weight) ? data.Net_weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.Stone_Weight) ? data.Stone_Weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                { text: (data.Making_charges) ? this.currency + data.Making_charges.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Additionalcharge) ? this.currency + data.Additionalcharge.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                    { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.NonGst_Tax)?data.NonGst_Tax + '%':'0%' },
                  ]]
                },
                  { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              ]
          }
          else {
              newData = [
                {
                  columns: [[
                    { text: (data.ProductSubCategoryName) ? data.ProductSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneSubCategoryName) ? data.ProductStoneSubCategoryName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                    columns: [[
                        { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                        { text: (data.ProductStoneSubCategory ) ? 'Stone Details :' : '', style: 'paymentDetails', alignment: 'left' },
                        { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                        this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                {
                  columns: [[
                    { text: (data.ProductClassName) ? data.ProductClassName : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.ProductStoneClassName) ? data.ProductStoneClassName : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                {
                  columns: [[
                    { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.StoneRate) ? this.currency + data.StoneRate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  ]]
                },
                
              
                { text: (data.Gross_weight) ? data.Gross_weight.toFixed(3) : this.currency +'0.00', style: 'paymentDetails' },
                {
                  columns: [[
                    { text: (data.Net_weight) ? data.Net_weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                    { text: (data.Stone_Weight) ? data.Stone_Weight.toFixed(3) : '', style: 'paymentDetails', alignment: 'left' },
                  ]]
                },
                { text: (data.Making_charges) ? this.currency + data.Making_charges.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Additionalcharge) ? this.currency + data.Additionalcharge.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              
                  { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              ]
          }
      }
  
        prodDetails.push(newData)
      })
     
    }else{
    this.invoiceProductDetails.lstPurchaseInvoiceDetails.forEach((data, i) => {
      let newData: any[] = [];
      const rate = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
      if (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST) {
        if (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) {
            newData = [
                { text: i + 1, style: 'paymentDetails', alignment: 'left' },
                { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                {
                    columns: [[
                        { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                        // { text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' , style: 'paymentDetails', alignment: 'left'},
                        // (data.IsBatchwiseProduct)? this.BatchNoA4l(data.IsBatchwiseProduct,data.batchLotNos,pageSize)  : '',
                        this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                        // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                        // this.customField(data.customFieldDetails, pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (data.ProductSize)?data.ProductSize:''},
                // { text: (data.MRP) ? this.currency +data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.ReceiveQTY) ? ((data.FreeProdQty > 0) ? (data.ReceiveQTY +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.ReceiveQTY+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                  { text: (data.IGSTAmount) ? this.currency + data.IGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                  ]]
                },
                { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
        }
        else {
            newData = [
                { text: i + 1, style: 'smallText' },
                { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                {
                    columns: [[
                        { text: data.ProductName, style: 'smallText', alignment: 'left' },
                        // { text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' , style: 'paymentDetails', alignment: 'left'},
                         this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                        // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                        // this.customField(data.customFieldDetails, pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'smallText', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (data.ProductSize)?data.ProductSize :'' },
                // { text: (data.MRP) ?  this.currency + data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.ReceiveQTY) ? ((data.FreeProdQty > 0) ? (data.ReceiveQTY +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.ReceiveQTY+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                    { text: (data.CGSTAmount) ?  this.currency + data.CGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                  ]]
                },
                {
                  columns:[[
                { text: (data.SGSTAmount) ?  this.currency + data.SGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                  ]]
                },
                { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
    
    
        }
    }
    else {
        if (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
              {
                  columns: [[
                      { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                      // { text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' , style: 'paymentDetails', alignment: 'left'},
                         this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                      // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                      // this.customField(data.customFieldDetails, pageSize),
                      { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                      this.serialNo(data.serialNoDetails, pageSize),
                  ]]
              },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.ReceiveQTY) ? ((data.FreeProdQty > 0) ? (data.ReceiveQTY +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.ReceiveQTY+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                    { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.NonGst_Tax)?data.NonGst_Tax + '%':'0%' },
                  ]]
                },
                { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
        }
        else {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              {
                  columns: [[
                      { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                      // this.customField(data.customFieldDetails, pageSize),
                      // { text: (data.batchLotNos.length > 0) ? 'Batch/Lot number:' : '' , style: 'paymentDetails', alignment: 'left'},
                       this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                      // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                      { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                      this.serialNo(data.serialNoDetails, pageSize),
                  ]]
              },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.ReceiveQTY) ? ((data.FreeProdQty > 0) ? (data.ReceiveQTY +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.ReceiveQTY+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
        }
    }

      prodDetails.push(newData)
    })
  }
    return prodDetails
  }
  getcol3productDetailsforprintA4(data){
    const rate = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
        let x:any[] =[];
        if(this.IsProductBrandName) {
            x.push({ text: (data.ManufecturName)?data.ManufecturName :'' })
        }
        if(this.IsProductModelNumber) {
          x.push({ text: (data.ModelNo)?data.ModelNo :'' })
        }
        if(this.IsProductColor) {
        x.push({ text: (data.ProductColour)?data.ProductColour :'' })
        }
        if(this.IsProductSize) {
          x.push({ text: (data.ProductSize)?data.ProductSize :'' })
        }
        // if(this.IsProductManufactureDate) {
        //   x.push({ text: (data.Manufacturedate)?this.datePipe.transform(data.Manufacturedate, "shortDate") :'' })
        // }
        // if(this.IsProductExpiryDate) {
        //   x.push({ text: (data.Expdate)?this.datePipe.transform(data.Expdate, "shortDate") :'' })
        // }
        if(this.IsMRP) {
          x.push({ text: (data.MRP) ?  this.currency + data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' })
        }
        
        x.push( { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },)

        if(this.IsLenthWidthColShow) {
          x.push({ text: (data.Length_ft || data.Length_inch) ?   data.Length_ft+ " \' " + data.Length_inch+' \" ' :'0\' 0\"', style: 'paymentDetails' })
        }
        if(this.IsLenthWidthColShow) {
          x.push({ text: (data.Width_ft || data.Width_inch) ?  data.Width_ft+ " \' " + data.Width_inch+' \" ' : '0\' 0\"', style: 'paymentDetails' })
        
        }
        if(this.IsLenthWidthColShow) {
          x.push({ text: (data.Unit_Sqft) ?   data.Unit_Sqft.toFixed(3) : '0', style: 'paymentDetails' })
        }

        x.push({ text: (data.ReceiveQTY) ? ((data.FreeProdQty > 0) ? (data.ReceiveQTY +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.ReceiveQTY+data.MetricUnitShortName)) : '', style: 'smallText' },)
        
          return x
  };
  getcol3HeaderDetailsforprintA4(){
    let x:any[] =[];
    if(this.IsProductBrandName) {
        x.push({ text: 'BrandName' })
    }
    if(this.IsProductModelNumber) {
      x.push( { text: 'Mod/Cat No' })
    }
    if(this.IsProductColor) {
    x.push({ text: 'Colour' })
    }
    if(this.IsProductSize) {
      x.push({ text: 'SIZE' })
    }
    // if(this.IsProductManufactureDate) {
    //   x.push({ text: 'mfgdate' })
    // }
    // if(this.IsProductExpiryDate) {
    //   x.push({ text: 'exp date' },)
    // }
    if(this.IsMRP) {
      x.push({ text: 'MRP' })
    }
  
    x.push({ text: 'RATE' })

    if(this.IsLenthWidthColShow) {
      x.push({ text: 'Length' })
    }
    if(this.IsLenthWidthColShow) {
      x.push({ text: 'Width' })
    }
    if(this.IsLenthWidthColShow) {
      x.push({ text: 'Sqft' })
    }
    x.push({ text: 'QTY' })

      return x
  };
  getAllDetailsA4LObj() {
    let structureToView =[];
  
      const paymentDetails = [];
    
    if (this.invoiceProductDetails.paymentDetails && this.invoiceProductDetails.paymentDetails.length) {

      this.invoiceProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 20 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 30 + '%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: ',

                    },
                    {
                      text: 'Cash Amount: ',

                    },
                    {
                      text: 'Payment Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'MR No.: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.PaymentType,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.PaymentDate, "medium"),fontSize:7,

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        } else if (data.Method_Id === Payment_Method.Cheque) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 20 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 30 + '%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: '
                    },
                    {
                      text: 'Cheque Amount: '
                    },
                    {
                      text: 'Payment Date: ',

                    },

                    {
                      text: 'Bank Name: ',

                    },
                    {
                      text: 'Cheque No: ',

                    },
                    {
                      text: 'Cheque Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'MR No.: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.PaymentType
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.PaymentDate, "medium"),

                    },

                    {
                      text: data.Bank,

                    },
                    {
                      text: data.Cheque_No,

                    },
                    {
                      text: this.datePipe.transform(data.Cheque_Date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },

                  ]]

                },]
            }
          )
        }
      });
    }
        const paymentDetailsStr = (this.IsPaymentDetails)?(
        (paymentDetails.length) ?{
          //  pageBreak: 'before',
          unbreakable: true,
          
            margin: [10, 5, 0, 0],
          columns: [[
            {

              table: {
                widths: [100 + '%'],

                body: [
                  [
                    {
                      style: "tableHeader",
                      alignment: 'center',
                      decoration: 'underline',
                      // fillColor:(this.invoiceProductDetails.purchaseInvoiceSubTotal.paymentDetails.length)?'#f2dfd0':'#ffffff',
                      text: (paymentDetails.length) ? 'PAYMENT DETAILS' : '',

                    },

                  ]
                ]
              },
              layout: 'noBorders'
            },

            ...paymentDetails
          ]]

        }:{text:''}):{text:''};
        structureToView = [
          {
              columns: [
                  [paymentDetailsStr],
              ],border: [true, false, true, false]}]
    return structureToView

  }
  getproductDetailsTotalA4L(){
    const ShowTaxable = (this.invoiceProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.invoiceProductDetails.IsTaxable)?this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalTaxableAmt.toFixed(2):this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2)
    const DiscountShow = (this.invoiceProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountDetails = (this.invoiceProductDetails.IsTaxable)?this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnBill.toFixed(2):this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal.toFixed(2)
    let obj = [];
    const currentTotal = this.invoiceProductDetails.BalanceMaintain.length ? this.invoiceProductDetails.BalanceMaintain[0].CurrentTotalAmount : 0;
    const currentTotalBalance = (this.invoiceProductDetails.BalanceMaintain.length && this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount != null) ?(currentTotal - this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount) : currentTotal;
    obj = [
      { 
        stack:[
          {
            // style: 'smallText',
            margin: [0, 2, 0 , 0],
            columns: [
              {
                width: 60 + '%',
          
                columns: [
                  {
                    width: 30 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Total Item:  " +this.invoiceProductDetails.TotalItem,
                    alignment: 'left',
                  },
                  (this.invoiceProductDetails.IsTaxable)?{
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Subtotal:  " + this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Sub_Total.toFixed(2),
                  }:'',
                  (this.invoiceProductDetails.IsTaxable)?{
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Item Disc:  -" + this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Discount_Amount.toFixed(2),
                  }:'',
                ]
          
              },
              {
                width: 40 + '%',
                margin: [5, 0, 0, 0],
                columns: [[
                  {
                    columns: [
          
                      {
                        width: 110,
                        alignment: 'right',
                        columns: [[
                          {
                          text: ShowTaxable
                          },
                          ]]
          
                      },
                      {
                        width: '*',
                        alignment: 'right',
                        columns: [[{
                          text: this.currency + TAxaleAmt
                        },
                        ]]
          
                      }
          
                    ],
                  },
                ]]
          
              }
            ]
          },
        {
        columns: [
        { width: 30 + '%',
          stack:[
            (this.IsBalanceSheet)?((this.invoiceProductDetails.BalanceMaintain.length)?
            ( 
              {
            
              columns: [[

              
                {
                  margin:[0,5,10,0],
                  columns: [
          
                    {
                      width: 150,
                      alignment: 'left',
                      columns: [[{
                      text: 'BAL Before Last PMT: ',
                      },
                      {
                        text: 'Last Payment: ' ,
                      },
                      {
                        text: 'Last Payment Date: '
                      },
                      {
                        text: 'Current Total: ' ,
                      },
                      {
                        text:'Previous Balance: ' ,
                      },
                      {
                      text:'Last Bill Amount: ',
                      },
                      {
                      text:'Current Payment: ' ,
                      },
                      {
                        text: 'Current Total Balance: ' ,
                      },
                    
                    
                      ]]
          
                    },
                    {
                      width: '*',
                      alignment: 'left',
                      columns: [[{
                        text:  (this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore != null) ?
                                                  ( this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchaseBalanceBefore.toFixed(2) + ' Dr') :' '
                      },
                    {
                        text: (this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount != null) ? (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastPaymentAmount.toFixed(2) + ' Cr') : '',
                      },
                      {
                        text: (this.invoiceProductDetails.BalanceMaintain[0].CreatedOn != null) ? ( this.datePipe.transform(this.invoiceProductDetails.BalanceMaintain[0].CreatedOn, "medium")) : ' '
                      },
                      {
                        text: (this.invoiceProductDetails.BalanceMaintain.length>0 && currentTotal)? this.currency + currentTotal.toFixed(2):'',
                      },
                      {
                      text:(this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance != null) ? (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].PurchasePreviousBalance.toFixed(2) + ' Dr') : '',
                      },
          
                      {
                      text: (this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount != null) ? this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].LastInvoiceAmount.toFixed(2) : '',
                      },
                      {
                      text:(this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment != null) ?
                                    (this.currency + ' ' + this.invoiceProductDetails.BalanceMaintain[0].CurrentPayment.toFixed(2) + ' Cr') : '',
                      },
                      {
                        text: (this.invoiceProductDetails.BalanceMaintain.length>0 && currentTotalBalance)?this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr':'',
                      },
                    
                    
                    ]]
          
                    }
          
                  ],
                }

               
          
              ]],
            

              alignment: 'right',
          }):''):''
        ],
        },
        {
          columns: [

          {
            width: 40 + '%',
            alignment: 'left',
            //    margin: [0, 0, 10, 0],
            columns: [[
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.Description) ? 'Description: ' : ''

              },


            ]]

          },
          {
            width: 40 + '%',
            alignment: 'justify',
            columns: [[
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillNo) ? this.invoiceProductDetails.EwayDetails.EwayBillNo : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.EwayBillDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNote) ? this.invoiceProductDetails.EwayDetails.DeliveryNote : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DeliveryNoteDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderNo) ? this.invoiceProductDetails.EwayDetails.BuyerOrderNo : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.BuyerOrderDate) ? this.datePipe.transform(this.invoiceProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.DispatchDocNo) ? this.invoiceProductDetails.EwayDetails.DispatchDocNo : '',

              },
              {
                text: (this.invoiceProductDetails.EwayDetails.Description) ? this.invoiceProductDetails.EwayDetails.Description : ''

              },


            ]]

          },],alignment: 'justify',margin: [10,10,10,10],width: 30 + '%',},
        
        {
          width: 40 + '%',
          margin: [5, 0, 0, 0],
          columns: [[
            {
            columns: [
      
              {
              width: 110,
              alignment: 'right',
              columns: [[
              //   {
              //   text: ShowTaxable,
              // },
              {
                text: 'TDS: '
              },
            
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST) ? 'CGST: ' : '',
              },
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST) ? 'SGST: ' : '',
              },
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) ? 'IGST: ' : '',
              },
      
              // {
              //   text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST) ? 'GST: ' : ''
              // },
              {
                
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0) ? 'GST: ' : ''
              },
              {
                
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) ? 'TAX: ' : ''
              },
              {
                
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess) ? 'CESS: ' : ''
              },
              {
                text: ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )?DiscountShow:'',
              },
              {
                text: 'TCS: '
              },
              {
                text: 'Round Off: '
              },
      
              {
                
                text: 'Total: '
              },
      
              ]]
      
              },
              {
              width: '*',
              alignment: 'right',
              columns: [[
              //   {
              //   text: this.currency + TAxaleAmt
              // },          
              {
                text:'- '+ this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.TDS.toFixed(2)
              },          
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST) ? (this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_CGST.toFixed(2)) : '',
              },
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST) ? (this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_SGST.toFixed(2)) : '',
              },
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) ? (this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST.toFixed(2)) : '',
              },
      
              // {
              //   text: (this.invoiceProductDetails.IsTaxable && !this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST) ? (this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST.toFixed(2)) : '',
              // },
              {
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.GST || this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST != 0) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_GST.toFixed(2)) : '',
              },
              {
                text: (this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType == this.taxType.NON_GST) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalNonGstTax.toFixed(2)) : '',
              },
              {
                text: (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess) ? (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_Cess.toFixed(2)) : '',
              },
              {
                text:  ( this.invoiceProductDetails.purchaseInvoiceSubTotal.DiscountOnTotal  != 0 )? '- ' + this.currency + ' ' + DiscountDetails : '',
              },
              {
                text:  this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.TCS.toFixed(2),
              },
              {
                text: this.currency + ' ' + this.invoiceProductDetails.purchaseInvoiceSubTotal.Round_OFF.toFixed(2),
              },
              {
                text: this.currency + this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount.toFixed(2)
              },
      
      
      
              ]]
      
              }
      
            ],
            },
            {
            text: '(' + toWords.convert(this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount) + ')',
            alignment: 'right',
            bold: true,
            fontSize: 8,
            margin: [5, 0, 0, 5]
            },
            {
            columns: [
              {
              width: 110,
              alignment: 'right',
              columns: [[
                this.getPaymentLabel('label'),
                {
               
                text: 'Total Balance: '
                }
              ]]
              },
              {
              width: '*',
              alignment: 'right',
              columns: [[
                this.getPaymentLabel('amount'),
      
                {
                text: this.currency + this.invoiceProductDetails.Balance.toFixed(2)
                }
              ]]
              }
            ]
            },
                  
          ]]
      
        }
          ],
        }],
          border:[true, false, true, true], 
      }
      ]
    return obj

  }
  productNameClass(){
    
    switch(this.noOfUIColumnSelected){
      case 0:{
        return "col-sm-6 no-space" 
       
      }
      case 1:{
        return "col-sm-5 no-space" 
      
      }
      case 2:{
        return "col-sm-4 no-space" 
        
     }
      case 3:{
        return "col-sm-3 no-space" 
      
      }
     
  }
  }
  getServicesDetailsA4L(){
    const prodDetails: any[] = [];
    let header: any[] = [];
   if(this.invoiceProductDetails.ServiceTypeDetails.length) {
      header = (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType)?
       ( (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) ?
        [{text: 'Additional Charges:',colSpan: 8,fontSize: 10, alignment:'left' },'','','','','','','']
        :[{text: 'Additional Charges:',colSpan: 10,fontSize: 10, alignment:'left' },'','','','','','','','','']):((this.invoiceProductDetails.IsTaxable)?([{text: 'Additional Charges:',colSpan: 8,fontSize: 10, alignment:'left' },'','','','','','','']): ([{text: 'Additional Charges:',colSpan: 5,fontSize: 10, alignment:'left' },'','','','']));
    }
    prodDetails.push(header);
    this.invoiceProductDetails.ServiceTypeDetails.forEach((data, i) => {
      let newData: any[] = [];
        if (this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType) {
          if (this.invoiceProductDetails.purchaseInvoiceSubTotal.Total_IGST) {
            newData = [
              { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
              { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
              { text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
              { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
              { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
              { text: (data.IGSTAmount) ? this.currency + data.IGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
            ]
          }
          else {
              newData = [
                  { text: i + 1, style: 'smallText' },
                  { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                  { text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                  { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails'},
                  { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
                  { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                  { text: (data.CGSTAmount) ?  this.currency + data.CGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                  { text: (data.SGSTAmount) ?  this.currency + data.SGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
              ]
      
      
          }
      }
      else {
          if (this.invoiceProductDetails.IsTaxable) {
              newData =
              [
                { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
                { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                { text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
                { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                { text: (data.IGSTAmount) ? this.currency + data.IGSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
              ]
          }
          else {
              newData =  [
                { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
                { text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
                { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
              ]
          }
      }
      prodDetails.push(newData)
    });
    return prodDetails;
  }
  getWidthA5(){
    let width = [];
    switch (this.checkForPdfShow) {
      case 0:
        width = (this.invoiceProductDetails.IsTaxable)?[3+'%',  55+'%',8+'%',8+'%',8+'%', 8+'%',10+'%']:[3+'%',  71+'%',8+'%',8+'%',10+'%'];
        break;
      case 1:
        width = (this.invoiceProductDetails.IsTaxable)? [3+'%',  47+'%',8+'%',8+'%',8+'%',8+'%', 8+'%',10+'%']:[3+'%',  63+'%',8+'%',8+'%',8+'%',10+'%'] ;
        break;
      case 2:
        width = (this.invoiceProductDetails.IsTaxable)? [3+'%', 39+'%',8+'%',8+'%',8+'%',8+'%',8+'%', 8+'%', 10+'%'] : [3+'%',  55+'%',8+'%',8+'%',8+'%',8+'%',10+'%'] ;
        break;
      case 3:
        width = (this.invoiceProductDetails.IsTaxable)?  [3+'%', 31+'%',8+'%',8+'%',8+'%',8+'%',8+'%',8+'%', 8+'%',10+'%'] : [3+'%',  47+'%',8+'%',8+'%',8+'%',8+'%',8+'%',10+'%'] ;
        
    }
  
    return width
  }
  getA5ProductDetails(pageSize){
    const obj =
    (this.invoiceProductDetails.lstPurchaseInvoiceDetails.length) ?({
      colSpan: 8,
      style: 'smallText',
      table: {
          widths: this.getWidthA5(),
          headerRows: 1,
         body: [
          this.getTransactionHeaderDetailsA5(),
          ...this.getproductDetailsA5(pageSize),

        ],
      },
      layout: {
        hLineWidth: function (i, node) {
          return (i === 0 || i === node.table.widths.length) ?  0.3 : 0.3;
        },
        vLineWidth: function (i, node) {
          return (i === 0 || i === node.table.widths.length) ? 0.3 : 0.3;
        },
      },

    }):''
    
    return obj
  }
  getTransactionHeaderDetailsA5(){
    let header = [];
   
    if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType)
    { 
      header =  [
        { text: 'Sl.No' ,	},
        { text: 'PRODUCT NAME' },
        ...this.getcol3HeaderDetailsforprintA4(),
        { text: 'Taxable Amount' },
        { text: 'GST' },
        { text: 'TOTAL AMOUNT' },
      ]
    }
    else
    {
      if(this.invoiceProductDetails.IsTaxable){
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'PRODUCT NAME' },
          ...this.getcol3HeaderDetailsforprintA4(),
          { text: 'Taxable Amount' },
          { text: 'TAX' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
      else{
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'PRODUCT NAME' },
          ...this.getcol3HeaderDetailsforprintA4(),
          { text: 'TOTAL AMOUNT' },
        ]
      }
    }
    return header
  }
  getproductDetailsA5(pageSize) {
    const prodDetails: any[] = [];
    this.invoiceProductDetails.lstPurchaseInvoiceDetails.forEach((data, i) => {
      const AmtWdDisc={ text: [
        { text:(data.ReceivedPrice) ? this.currency + data.ReceivedPrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
        { text:(data.Discount) ?'\n- '+ this.currency + data.Discount.toFixed(2) : '\n- '+  this.currency +'0.00' , style: 'paymentDetails' },
      ] };
      let newData: any[] = [];
      const rate = (this.invoiceProductDetails.IsInclusive)?data.Rate:data.BaseRate;
      if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType) {
        newData = [
          { text: i + 1, style: 'paymentDetails', alignment: 'left' },
          {
            
            columns: [[
              { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
              this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
              { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
              { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
              this.serialNo(data.serialNoDetails, pageSize),
          ]]
          },
          ...this.getcol3productDetailsforprintA4(data),
          { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
          {
            columns: [[
              { text: (data.GSTAmount) ? this.currency + data.GSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              { text: (data.GSTPercentage)? '( '+data.GSTPercentage + '% )':'( 0% )', alignment: 'center' },
              ]]
          },
          AmtWdDisc
        ]
      }
    else {
        if (this.invoiceProductDetails.IsTaxable) {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              {
                columns: [[
                  { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                  { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                  this.BatchNo(data.IsBatchwiseProduct,data.batchLotNos,pageSize),
                  { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                  this.serialNo(data.serialNoDetails, pageSize),
              ]]
              },
                ...this.getcol3productDetailsforprintA4(data),
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                    { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                    { text: (data.NonGst_Tax)?  '( ' +  data.NonGst_Tax + '% )':'( 0% )', alignment: 'center' },
                  ]]
                },
                AmtWdDisc
            ]
        }
        else {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              {
                  columns: [[
                      { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                      { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                      this.serialNo(data.serialNoDetails, pageSize),
                  ]]
              },
                ...this.getcol3productDetailsforprintA4(data),
                AmtWdDisc
            ]
        }
    }

      prodDetails.push(newData)
    })
  
    return prodDetails
  }
  getA5ServicesDetails (){
    const widthSforA4l:any[] =  (this.invoiceProductDetails.IsTaxable)?[3+'%',  63+'%',8+'%',8+'%',8+'%',10+'%']:[3+'%',  71+'%',8+'%',8+'%',10+'%'];
    const obj =
    (this.invoiceProductDetails.ServiceTypeDetails.length) ?({
      colSpan: 8,
      style: 'smallText',
      table: {
        widths: widthSforA4l,
         
        body: [
         
         ...this.getServicesDetailsA5(),
       ],
     },
     layout: {
      hLineWidth: function (i, node) {
        return (i === 0 || i === node.table.widths.length) ?  0.3 : 0.3;
      },
      vLineWidth: function (i, node) {
        return (i === 0 || i === node.table.widths.length) ? 0.3 : 0.3;
      },
    },

    }):''
    
     return obj
  }
  getServicesDetailsA5(){
    const prodDetails: any[] = [];
    let header: any[] = [];
   if(this.invoiceProductDetails.ServiceTypeDetails.length) {
      header = (this.invoiceProductDetails.IsTaxable)?      
        [{text: 'Additional Charges:',colSpan: 6,fontSize: 10, alignment:'left' },'','','','','']
        : ([{text: 'Additional Charges:',colSpan: 5,fontSize: 10, alignment:'left' },'','','','']);
    }
    prodDetails.push(header);
    this.invoiceProductDetails.ServiceTypeDetails.forEach((data, i) => {
      let newData: any[] = [];
      if(this.invoiceProductDetails.IsTaxable && this.invoiceProductDetails.purchaseInvoiceSubTotal.IsGstType) {
          newData = [
            { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
            {
              columns: [[
                {text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : ''},
              ]]
            },
            { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
            {
              columns: [
               [ { text: (data.GSTAmount) ? this.currency + data.GSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.GSTPercentage)? '( '+data.GSTPercentage + '% )':'( 0% )', alignment: 'center' },]
              ]
            },
            
            { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
          ]
      }
      else {
          if (this.invoiceProductDetails.IsTaxable) {
            newData = [
              { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
              {
                columns: [[
                  {text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                  { text: (data.HSNCode && this.invoiceProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : ''},
                ]]
              },
              { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
              {
                columns: [
                  { text: (data.GSTAmount) ? this.currency + data.GSTAmount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.GSTPercentage)? '( '+data.GSTPercentage + '% )':'( 0% )', alignment: 'center' },
                ]
              },
              
              { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
            ]
          }
          else {
              newData =  [
                { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
                { text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                { text: (data.ServiceBasePrice) ? this.currency + data.ServiceBasePrice.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
                { text: (data.Cost)?data.Cost.toFixed(2):'',style: 'paymentDetails' },
              ]
          }
      }
      prodDetails.push(newData)
    });
    return prodDetails;
  }
  ngOnDestroy() {
    this.functionUtils.closeModal(this.uploadOrderInvoiceCloseBtn);
    this.dataService.TransactionId = null;
  }


}
