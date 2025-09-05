import { Component, OnInit, } from '@angular/core';
import { AllService, LogService, PagerService, DataService } from 'app/_services';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { BankDetails, LoginData, OrganisationDetails, ProformaInvoiceGetDetails, UpiDetails } from 'app/_models';
import { StringUtility, AlertUtility, FunctionUtils, } from 'app/Utils';
import {
  ROW_COUNT, PageNo, Key_Name, currency, ThermalPrinterPageSize,
  PageOrientation, PageSize, UserType, toWords, Messsage
} from 'app/constants/AllConstrants';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';

@Component({
  moduleId: module.id,
  templateUrl: 'proformaInvoice.component.html',
  providers: [DatePipe]
})
export class ProformaInvoiceComponent implements OnInit {
  ProformaInvoiceDetails: ProformaInvoiceGetDetails[];
  message: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  pager: any = {};
  pagedItems: ProformaInvoiceGetDetails[];
  transactionDetails: boolean;
  transactionProductDetails: ProformaInvoiceGetDetails = null;
  mPageNo: number;
  IsSearchTransaction: boolean;
  filterTransactions: ProformaInvoiceGetDetails[];
  currency: currency;
  pageSize: any;
  isLoading: boolean;
  today: Date;
  logdata = new LoginData();
  retailerUserType: string;
  IsUpdate: boolean;
  minToDate: Date;
  fromDate: Date;
  toDate: Date;
  maxFromDate: Date;
  isMrpUI:boolean;
  isSizeUI:boolean;
  isBrandUI:boolean;
  isModelNoUI:boolean;
  isColorUI:boolean;
  isMfgDateUI:boolean;
  isExpDateUI:boolean;
  noOfUIColumnSelected:number;
  IsShippingAddress:boolean;
  IsBankDetails :boolean;
  IsUPIQR :boolean;
  IsDetailsQR :boolean;
  IsAuthorizedSignature :boolean;
  IsMRP : boolean;
  IsProductSize : boolean;
  IsProductModelNumber : boolean;
  IsProductColor : boolean;
  IsProductBrandName : boolean;
  checkForPdfShow : number;
  IsProductExpiryDate : boolean;
	IsProductManufactureDate : boolean;
  noShow : number;
  orgDetails:OrganisationDetails = null;
  IsOrgShortName:boolean;
  orgBankDetailsToShow:BankDetails[]= null;
  UpiDetailsToShow:UpiDetails[]= null;
  IshideSmaketLogo:boolean;
  IsShowOrgLogo: boolean;

  constructor(
    private allServices: AllService,
    private logService: LogService,
    private pagerService: PagerService,
    private datePipe: DatePipe,
    private dataService: DataService,
    private functionUtils: FunctionUtils,
  ) {

  }

  ngOnInit() {
    this.getOrgDetails();
    this.mPageNo = PageNo;
    this.pageSize = PageSize;
    this.currency = FunctionUtils.getCurrency();
    this.today = new Date();
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
    }
    this.retailerUserType = (this.logdata && +this.logdata.UserType === UserType.Retailer) ? this.logdata.Id : ''
    this.IsShowOrgLogo=localStorage.getItem(Key_Name.IsShowOrgLogo)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsShowOrgLogo))):false;
    this.isMrpUI = localStorage.getItem(Key_Name.isMrpUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isMrpUI))):false;
    this.isSizeUI = localStorage.getItem(Key_Name.isSizeUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isSizeUI))):false;
    this.isBrandUI = localStorage.getItem(Key_Name.isBrandUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isBrandUI))):false;
    this.isModelNoUI = localStorage.getItem(Key_Name.isModelNoUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isModelNoUI))):false;
    this.isColorUI = localStorage.getItem(Key_Name.isColorUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isColorUI))):false;
    this.isMfgDateUI = localStorage.getItem(Key_Name.isMfgDateUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isMfgDateUI))):false;
    this.isExpDateUI = localStorage.getItem(Key_Name.isExpDateUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isExpDateUI))):false;
    const data = +localStorage.getItem(Key_Name.noOfUIColumnSelected);
    this.noOfUIColumnSelected = (localStorage.getItem(Key_Name.noOfUIColumnSelected))?(data):0;
    if( this.isMfgDateUI && this.isExpDateUI){
      this.noOfUIColumnSelected -= 2
    }else if(this.isMfgDateUI || this.isExpDateUI){
      this.noOfUIColumnSelected -= 1
    }
    this.IsShippingAddress=localStorage.getItem(Key_Name.IsShippingAddress)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsShippingAddress))):false;
    this.IsBankDetails=localStorage.getItem(Key_Name.IsBankDetails)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsBankDetails))):false;
    this.IsUPIQR=localStorage.getItem(Key_Name.IsUPIQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsUPIQR))):false;
    this.IsDetailsQR=localStorage.getItem(Key_Name.IsDetailsQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsDetailsQR))):false;
    this.IsAuthorizedSignature=localStorage.getItem(Key_Name.IsAuthorizedSignature)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsAuthorizedSignature))):false;
    this.IsMRP=localStorage.getItem(Key_Name.IsMRP)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsMRP))):false;
    this.IsProductSize=localStorage.getItem(Key_Name.IsProductSize)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductSize))):false;
    this.IsProductModelNumber=localStorage.getItem(Key_Name.IsProductModelNumber)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductModelNumber))):false;
    this.IsProductColor=localStorage.getItem(Key_Name.IsProductColor)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductColor))):false;
    this.IsProductBrandName=localStorage.getItem(Key_Name.IsProductBrandName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductBrandName))):false;
    this.IsProductExpiryDate=localStorage.getItem(Key_Name.IsProductExpiryDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductExpiryDate))):false;
    this.IsProductManufactureDate=localStorage.getItem(Key_Name.IsProductManufactureDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductManufactureDate))):false;
    this.noShow = +localStorage.getItem(Key_Name.noOfPdfColumnSelected);
    this.checkForPdfShow = (localStorage.getItem(Key_Name.noOfPdfColumnSelected))?(this.noShow):0;
    this.IsOrgShortName=localStorage.getItem(Key_Name.IsOrgShortName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsOrgShortName))):false;
    this.IshideSmaketLogo=localStorage.getItem(Key_Name.IshideSmaketLogo)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IshideSmaketLogo))):false;
    
  }
  setPage(page: number) {
    this.pager = this.pagerService.getPager(this.filterTransactions.length, page);
    this.pagedItems = this.filterTransactions.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }
  getProformaInvoiceDetails(InvoiceId: string = '', sortOrder = Key_Name.descending, sortColumn = Key_Name.Transaction_Date, pageNumber = PageNo, rowCount = ROW_COUNT,
    retailerUserId = this.retailerUserType, transactionStartDate: Date = null, transactionEndDate: Date = null,) {
    this.isLoading = true;
    if (pageNumber === 1 && !this.IsUpdate) {
      this.ProformaInvoiceDetails = [];
      this.filterTransactions = [];
      if (!this.transactionDetails)
        this.message = this.stringUtility.loadingMessage;
    }
    this.allServices.GetProformaInvoice(InvoiceId, sortOrder, sortColumn, pageNumber, rowCount, retailerUserId, transactionStartDate, transactionEndDate).subscribe(
      data => {
        if (data.length > 0) {
          this.message = (pageNumber === 1 && !this.IsUpdate && !this.transactionDetails) ? this.stringUtility.waitingMessage : '';
          const proarry = [];
          this.logService.log('ProformaInvoiceDetailsComponent', 'getProformaInvoiceDetails()', 'onSuccess-', 'data-', data);
          map(data, (item) => {
            if (item) {
              proarry.push(new ProformaInvoiceGetDetails(item));
            }
          });
          this.ProformaInvoiceDetails = [...this.ProformaInvoiceDetails, ...proarry];
          if (this.IsUpdate) {
            //  this.ProformaInvoiceDetails.sort(this.functionUtils.sortTransactionsByDate);
            this.filterTransactions = [...this.ProformaInvoiceDetails];
            this.IsUpdate = false;
            const pageNo = this.pager.currentPage || 1;
            this.setPage(pageNo);

          } else {
            if (!this.IsSearchTransaction) {
              this.filterTransactions = [...this.ProformaInvoiceDetails];
              const pageNo = this.pager.currentPage || 1;
              this.setPage(pageNo);
            }
            if (this.dataService.proformaInvoiceId && this.ProformaInvoiceDetails.length) {
              this.onClickTransactionDetails(this.ProformaInvoiceDetails[0]);
              this.dataService.proformaInvoiceId = null;
              this.mPageNo = 1;
              this.message = '';
              this.getProformaInvoiceDetails();
              return true;
            }
            const totalRowCount = proarry[0].totalRowCount;
            let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
            if ((totalRowCount % ROW_COUNT) > 0) {
              ++totalPageCount;
            }
            if (++this.mPageNo <= totalPageCount) {
              this.getProformaInvoiceDetails(InvoiceId, sortOrder, sortColumn, this.mPageNo, ROW_COUNT, this.retailerUserType, transactionStartDate, transactionEndDate);
            } else {
              this.isLoading = false;
              //Reset to 1 once fetched
              this.mPageNo = 1;
            }
          }
          this.logService.log('ProformaInvoiceDetailsComponent', 'getProformaInvoiceDetails()', 'onSuccess-', 'data in local array', this.ProformaInvoiceDetails);
          this.message = '';
        } else {
          this.isLoading = false;
          this.message = (pageNumber === 1 && !this.IsUpdate) ? this.stringUtility.unAvailableMessage : '';
          this.logService.warn('ProformaInvoiceDetailsComponent', 'getProformaInvoiceDetails()', 'onSuccess-', 'data is empty')
        }
        return true;
      },
      error => {
        this.isLoading = false;
        this.logService.error('ProformaInvoiceDetailsComponent', 'getProformaInvoiceDetails()', 'onError-', 'error-', error);
        if (pageNumber === 1 && !this.IsUpdate && !this.transactionDetails) {
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.message = this.stringUtility.errorMessage;
        } else
          this.message = '';
        return throwError(error);
      });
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
  onClickTransactionDetails(data: any) {
    this.orgBankDetailsToShow = null;
    this.UpiDetailsToShow = null;
    this.transactionProductDetails = null;
    this.IsUpdate = false;
    this.transactionProductDetails = {...data};
    this.transactionDetails = true;
    this.orgBankDetailsToShow = this.orgDetails.lstBankDetails.map(e => ({ ... e }));
    this.UpiDetailsToShow = this.orgDetails.lstUPIdetails.map(e => ({ ... e }));

    this.logService.log('ProformaInvoiceDetailsComponent', 'onClickTransactionDetails()', 'transaction details', this.transactionProductDetails)
  }
  closeTransactionDetails() {
    this.transactionDetails = false;
    this.transactionProductDetails = null;
    // if (this.IsSearchTransaction) {
    //   this.filterTransactions = [...this.ProformaInvoiceDetails];
    //   this.setPage(1);
    //   this.IsSearchTransaction = false;
    // }
    this.orgBankDetailsToShow = null;
    this.UpiDetailsToShow = null;
  }
  SearchTransaction(value: string) {
    if (!value) {
      this.IsSearchTransaction = false;
      this.filterTransactions = [...this.ProformaInvoiceDetails];
    } else {
      this.IsSearchTransaction = true;
      this.filterTransactions = [];
      this.filterTransactions = this.ProformaInvoiceDetails.filter((item) => {
        return ((new RegExp(value, 'i').test(item.InvoiceId))  || (new RegExp(value, 'i').test(item.CompanyName)) || (new RegExp(value, 'i').test(item.RetailerName)) || (new RegExp(value, 'i').test(item.RetailerUserId))
          || (new RegExp(value, 'i').test(item.RetailerMobileNo)) || (new RegExp(value, 'i').test(item.RetailerEmailId)))
      });
    }
    this.setPage(1);
    if (!this.filterTransactions.length) {
      this.message = this.stringUtility.unAvailableMessage;
    } else
      this.message = '';
  }
  onChooseDate(date, data) {
    switch (data) {
      case 'from': {
        this.fromDate = new Date(date);
        this.minToDate = date;
        break;
      }
      case 'to': {
        this.toDate = new Date(date);
        this.maxFromDate = date;
        break;
      }
    }
  }
  goToChooseDate() {
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    if (this.fromDate != null && this.toDate != null) {
      if (this.fromDate > this.toDate) {
        this.isLoading = false;
        this.message = '';
        return false;
      } else {
        this.ProformaInvoiceDetails = this.pagedItems = [];
        this.setPage(1);
        const startDate = this.toDate;
        const endDate = this.fromDate;
        this.mPageNo = 1;
        this.getProformaInvoiceDetails("", Key_Name.descending, Key_Name.Transaction_Date, PageNo, ROW_COUNT,
          this.retailerUserType, startDate, endDate);
        return true;
      }
    } else {
      this.message = ''
      this.isLoading = false;
      return false;
    }
  }
  shipAddressDetails(pageSize) {
    if (this.transactionProductDetails.ShipAddress && this.transactionProductDetails.ShipAddress.StateId) {
      if (pageSize === PageSize.Size58) {
        return {
          columns: [[
            {
              text: 'Shipping Address',
              style: 'header',
              alignment: 'center',
              margin: [0, 20, 0, 5]
            },
            {
              text: (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName,
              style: 'smallText',
              bold: true,
              fontSize: 9,
            },
            {
              text:  (this.transactionProductDetails.ShipAddress.Address1)?( this.transactionProductDetails.ShipAddress.Address1):'',
              style: 'smallText',
            },
            {
              text: (this.transactionProductDetails.ShipAddress.Address2) ? (this.transactionProductDetails.ShipAddress.Address2) : '',
              style: 'smallText',
            },
            {
              text: ((this.transactionProductDetails.ShipAddress.CityName) ? ('City: '+this.transactionProductDetails.ShipAddress.CityName) : ''),
              style: 'smallText',
            },

            {
              text: ((this.transactionProductDetails.ShipAddress.StateName) ? ('State: '+this.transactionProductDetails.ShipAddress.StateName) : ''),
              style: 'smallText',
            },
           
            {
              text: ((this.transactionProductDetails.ShipAddress.Pin ) ? ('Pin: '+this.transactionProductDetails.ShipAddress.Pin) : ''),
              style: 'smallText',
            },
            {
              text: 'Country : ' + this.transactionProductDetails.ShipAddress.CountryName,
              style: 'smallText',
            },
          ]]
        }
      } else {
        return {
          columns: [
            [
              {
                style: 'rowTopMargin',
                text: (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName,
                bold: true,
                fontSize: 10,
              },
              {
                style: 'rowBottomMargin',
                columns: [
                  {
                    text: (this.transactionProductDetails.ShipAddress.Address1 ? this.transactionProductDetails.ShipAddress.Address1 + ',' : '') +
                    (this.transactionProductDetails.ShipAddress.Address2 ? this.transactionProductDetails.ShipAddress.Address2 + ',' : '') +
                    (this.transactionProductDetails.ShipAddress.CityName ? this.transactionProductDetails.ShipAddress.CityName + ',' : '')+
                    (this.transactionProductDetails.ShipAddress.DistrictName ? this.transactionProductDetails.ShipAddress.DistrictName + ',' : '') +
                    (this.transactionProductDetails.ShipAddress.StateName ? this.transactionProductDetails.ShipAddress.StateName + ',' : '') +
                    (this.transactionProductDetails.ShipAddress.CountryName ? this.transactionProductDetails.ShipAddress.CountryName : '') +
                    (this.transactionProductDetails.ShipAddress.Pin ? ','+ this.transactionProductDetails.ShipAddress.Pin : ''),         
                    width: 250,
                  },
                ]
              },
            ]
          ]
        }
      }
    } else
      return null
  }
  async printInvoice(pageSize: string, method: string) {
    const documentDefinition = await this.getInvoiceContent(pageSize);
    const pdfName:string = 'Proforma_invoice_'+this.transactionProductDetails.InvoiceId+'.pdf';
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
    const obj = (this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 
      {
        image: await this.functionUtils.getBase64FromUrl(this.transactionProductDetails.ImageLogoPathUrl),
        fit:[40,40],
      }:{};
    return obj;
  }
  async getInvoiceContent(pageSize: string) {
    const logowidth = (this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':100+'%';
    const showlogo = (this.IsShowOrgLogo)?{
      width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)?  20+'%':0+'%',
      columns:[[
        await this.getOrgLogoImage(),
      ]]
    }:'';
    const ShowTaxable = (this.transactionProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.TotalTaxableAmt.toFixed(2):this.transactionProductDetails.Sub_Total.toFixed(2);
    const DiscountShow = (this.transactionProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.DiscountOnBill.toFixed(2):this.transactionProductDetails.Total_Discount.toFixed(2);
    const orgName = (this.transactionProductDetails.IsTaxable) ?
      this.transactionProductDetails.OrgName :((this.IsOrgShortName)?
      (
      ((this.transactionProductDetails.OrgShortName) ?this.transactionProductDetails.OrgShortName : this.transactionProductDetails.OrgName))
        :this.transactionProductDetails.OrgName);

    const retailerAddress =(this.transactionProductDetails.RetailerUserId)?
                            ((this.transactionProductDetails.IsTaxable)?
                            (
                              (this.transactionProductDetails.RetailerAddress.Address1 ? this.transactionProductDetails.RetailerAddress.Address1 + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.Address2 ? this.transactionProductDetails.RetailerAddress.Address2 + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ', ' : '')+
                              (this.transactionProductDetails.RetailerAddress.DistrictName ? this.transactionProductDetails.RetailerAddress.DistrictName + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.StateName ? this.transactionProductDetails.RetailerAddress.StateName + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.CountryName ? this.transactionProductDetails.RetailerAddress.CountryName : '') +
                              (this.transactionProductDetails.RetailerAddress.Pin ? ', '+ this.transactionProductDetails.RetailerAddress.Pin : '')
                            ):
                            (
                              (this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ', ' : '')+
                                this.transactionProductDetails.RetailerAddress.StateName
                            )):'';

    if (pageSize === PageSize.Size58) {
      return {
        pageSize: ThermalPrinterPageSize,
        pageOrientation: PageOrientation.portrait,

        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [2, 10, 2, 10],
        content: [
          /*
          {
            text: (this.transactionProductDetails.IsTaxable) ? Messsage.TaxInvoice : '',
            bold: true,
            fontSize: 8,
            alignment: 'left',

            margin: [0, 0, 0, 10]
          },
          */
          {
            text: 'PROFORMA INVOICE',
            bold: true,
            fontSize: 12,
            alignment: 'center',
            decoration: 'underline',
            margin: [0, 0, 0, 10]
          },
          this.IsShowOrgLogo?{
            margin: [0, 0, 0, 3],
            alignment: 'center',
            columns: [
                
                await this.getOrgLogoImage(),
            ]
          }:'',

          {
            margin: [0, 0, 0, 10],
            alignment: 'left',
            columns: [
              [
                //  await this.getOrgLogoImage(pageSize),
                {
                  text: orgName.toUpperCase(),
                  style: 'header',
                  alignment: 'left',
                },
                {
                  text: (this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '',
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ',' : '') +
                  (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ',' : ''),
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName + ',' : '') +
                  (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ',' : ''),
                  style: 'smallText',
                },

                {
                  text: (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ',' : '')+
                  (this.transactionProductDetails.OrgAddress.Pin ? ','+this.transactionProductDetails.OrgAddress.Pin : '')+
                  (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName + ',' : ''),
                  style: 'smallText',
                },
                {
                  text: this.transactionProductDetails.OrgPhone,
                  style: 'smallText',
                },
                {
                  columns: [
                    {
                      text: this.transactionProductDetails.OrgEmail,
                      style: 'smallText',
                      margin: [0, 0, 0, 15],
                      width: 130
                    },
                  ]
                },
                {
                  text: 'Transaction Id: ' + this.transactionProductDetails.InvoiceId,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text: 'Bill Date: ' + this.datePipe.transform(new Date(this.transactionProductDetails.InvoiceDate), "medium"),
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },
                {
                  text: 'Manager: ' + this.transactionProductDetails.DistributerName,
                  style: 'smallText',
                  bold: true,
                },
              ],
            ]
          },
          {
            margin: [0, 0, 0, 10],
            columns: [
              [
                // this.getRetailerPicObject(),
                {
                  text: (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName,
                  style: 'header',
                  alignment: 'center',
                },
                {
                  text: (this.transactionProductDetails.RetailerUserId) ? ('Retailer Code: ' + this.transactionProductDetails.RetailerUserId) : null,
                  style: 'smallText',
                  alignment: 'left',
                  bold: true,
                  fontSize: 10,
                },
                {
                  text: (this.transactionProductDetails.CompanyName) ? (this.transactionProductDetails.RetailerName) : '',
                  style: 'smallText',
                },
                {

                  text: (this.transactionProductDetails.PAN_No && this.transactionProductDetails.IsTaxable) ? ('PAN NO: ' + this.transactionProductDetails.PAN_No) : '',
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.Retailer_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Retailer_GSTNo) : '',
                  style: 'smallText',
                },
                /*
                {
                  text: (this.transactionProductDetails.OpeningBalance)? ('Opening Balance: ' + this.currency + this.transactionProductDetails.OpeningBalance.toFixed(2)):'',
                  style: 'smallText',
                },
                */
                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable)?(
                    (this.transactionProductDetails.RetailerAddress.Address1 ? this.transactionProductDetails.RetailerAddress.Address1 + ',' : '') +
                    (this.transactionProductDetails.RetailerAddress.Address2 ? this.transactionProductDetails.RetailerAddress.Address2 + ',' : '')
                  
                    ):null,
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.RetailerUserId  && this.transactionProductDetails.IsTaxable)?(
                    (this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ',' : '')+
                    (this.transactionProductDetails.RetailerAddress.DistrictName ? this.transactionProductDetails.RetailerAddress.DistrictName :"")
                    ):retailerAddress,
                  style: 'smallText',
                },
                {
                  text:(this.transactionProductDetails.placeOfSupply && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?'Place Of Supply:'+this.transactionProductDetails.placeOfSupply:'',
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable)?(
                    (this.transactionProductDetails.RetailerAddress.StateName ? this.transactionProductDetails.RetailerAddress.StateName +',' : '') +
                    (this.transactionProductDetails.RetailerAddress.CountryName ? this.transactionProductDetails.RetailerAddress.CountryName : '') +
                    (this.transactionProductDetails.RetailerAddress.Pin  ? ','+ this.transactionProductDetails.RetailerAddress.Pin : '')
                    ):null,
                  style: 'smallText',
                },
                {
                  text: this.transactionProductDetails.RetailerMobileNo,
                  style: 'smallText',
                },
                {
                  columns: [
                    {
                      text: (this.transactionProductDetails.RetailerEmailId) ? this.transactionProductDetails.RetailerEmailId : null,
                      style: 'smallText',
                      width: 130,
                    }
                  ]
                },
                this.shipAddressDetails(pageSize),
              ],
            ],
          },
          {
            margin: [0, 0, 0, 0],
            bold: true,
            text: (this.transactionProductDetails.IsTaxable) ? ((this.transactionProductDetails.IsGstType) ? ('Sr. ' + 'Items   ' + 'Qty  ' + 'Rate   ' + 'GST  ' + 'Amount') : ('Sr. ' + 'Items  ' + 'Qty ' + 'Rate  ' + 'Tax  ' + ' Amount')) : ('Sr.  ' + 'Items    ' + 'Qty   ' + 'Rate    ' + '    Amount'),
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
          (!this.transactionProductDetails.IsTaxable)?{
            text: 'Total Item: ' + this.transactionProductDetails.Total_Item,
            alignment: 'left',
            bold: true,
            fontSize: 8,
            margin: [5, 10, 5, 5]
          }:'',
          (this.transactionProductDetails.IsTaxable)?{
            style: 'subTotalText',
            alignment: 'right',
            decoration: 'underline',
            columns: [
              {
                width: 30 + '%',
                text: 'Total Item' ,
              },
              (this.transactionProductDetails.IsTaxable)?{
                width: 35 + '%',
                text: "Subtotal" ,
              }:'',
              (this.transactionProductDetails.IsTaxable)?{
                width: 35 + '%',
                margin: [0, 0, 2, 0],
                text: "Item Disc" ,
              }:'',
            ]
          }:'',
          (this.transactionProductDetails.IsTaxable)?{
            style: 'subTotalText',
            alignment: 'right',
            columns: [
              {
                width: 30 + '%',
                margin: [5, 1, 0, 0],
                text: this.transactionProductDetails.Total_Item,
              },
              (this.transactionProductDetails.IsTaxable)?{
                width: 35 + '%',
                margin: [5, 1, 0, 0],
                text: this.currency + this.transactionProductDetails.Sub_Total.toFixed(2),
              }:'',
              (this.transactionProductDetails.IsTaxable)?{
                width: 35 + '%',
                margin: [5, 1, 2, 0],
                text: "- "+ this.currency + this.transactionProductDetails.TotalDiscountOnProd.toFixed(2),
              }:'',
            ]
          }:'',
          (this.transactionProductDetails.IsTaxable)?{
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
                text: this.currency + ' ' + TAxaleAmt,
                width: 69,
              },
            ]
          },
          
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? 'CGST:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? (this.currency + ' ' + this.transactionProductDetails.Total_CGST.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? 'SGST:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? (this.currency + ' ' + this.transactionProductDetails.Total_SGST.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? 'IGST:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? (this.currency + ' ' + this.transactionProductDetails.Total_IGST.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? 'GST:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? (this.currency + ' ' + this.transactionProductDetails.Total_GST.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'GST:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? (this.currency + ' ' + this.transactionProductDetails.Total_GST.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? 'Tax:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? (this.currency + ' ' + this.transactionProductDetails.Total_NonGST_Tax.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? 'Cess:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? (this.currency + ' ' + this.transactionProductDetails.Total_Cess.toFixed(2)) : null,
                width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (+DiscountAmt > 0)?DiscountShow:'',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (+DiscountAmt > 0)? '- ' + this.currency + ' ' + DiscountAmt:'',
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
                text: this.currency + ' ' + this.transactionProductDetails.Round_OFF.toFixed(2),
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
                text: this.currency + ' ' + this.transactionProductDetails.TotalAmount.toFixed(2),
                style: 'smallHeader',
                fontSize: 8,
                width: 75,
              },

            ]
          },
          {
            alignment: 'right',
            margin: [0, 0, 2, 0],
            columns: [
              {
                text: '(' + toWords.convert(this.transactionProductDetails.TotalAmount) + ')',
                style: 'smallHeader',
                fontSize: 8
              },
            ]
          },
          await this.getSignImage(),
          {
            columns: [
              {
                margin: [0, 10, 0, 0],
                qr: this.transactionProductDetails.InvoiceId,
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
                text: 'Thank You for shopping with us',
              },
              {
                text: 'Please visit again',
              },
              {
                margin: [0, 0, 0, 15],
                text: this.datePipe.transform(new Date(), "medium"),
              },
              // {
              //   text: 'Powered by',
              // },
              // {
              //   text: 'Smaket Solutions pvt ltd.',
              // },
              // {
              //   text: 'https://smaketsolutions.com',
              // },
            ]]
          },
          // {
          //   image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
          //   width: 100,
          //   margin: [0, 5, 0, 5],
          //   //  fit:100,
          //   alignment: 'center',
          // },
          // {
          //   text: 'eMail: info@smaketsolutions.com',
          //   style: 'smallfooter',
          //   decoration: 'underline'
          // },
          {
            text: (this.transactionProductDetails.OrgReturnPolicy) ? ('*Terms & Conditions: ' + this.transactionProductDetails.OrgReturnPolicy) : '',
            fontSize: 8,
            margin: [0, 10]
          },
          {
            text: Messsage.ComputerGeneratedMsg,
            alignment: 'center',
            margin: [0, 10, 0, 0],
            fontSize: 7
          },
          (!(this.IshideSmaketLogo))?{
            style: 'smallfooter',
            margin: [0, 1, 0, 0],
            text: 'Powered By',
            decoration: 'underline',
          
          }:'',
          (!(this.IshideSmaketLogo))?{
            columns: [[
              {
                image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
                width: 70,
                margin: [0, 5, 0, 5],
                alignment: 'center',
              },
              {
          
                text: ['  Smaket Solutions Pvt. Ltd. \n  https://smaket.ai \n eMail: info@smaketsolutions.com'],
                width: '*',
                fontSize: 7,
                alignment: 'center',
              },
            ]]
          }:'',
        ],
        info: {
          title: 'smaket solutions',
          author: this.transactionProductDetails.DistributerName,
          subject: 'PROFORMA INVOICE',
        },
        styles: {
          header: {
            fontSize: 10,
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
          }
        }
      }
    }else if(pageSize === PageSize.SizeA4){
      return {
        pageSize: 'A4',
        pageOrientation: PageOrientation.portrait,
        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [15, 20, 15, 20],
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
        footer: await this.getfoterSmaketLogo(),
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
        content: [
          {
            style: 'smallText',

            columns: [
              {
                width: 50 + '%',
                columns: [
                  {
                    width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)?  20+'%':0+'%',
                    columns:[[
                      await this.getOrgLogoImage(),
                    ]]
                  },
                  { 
                    columns: [[
                      {
                        table: {
                          body: [
                            [
                              {
                                text: orgName.toUpperCase(),
                                bold: true,
                                fontSize: 13,
                                decoration: 'underline',
                                // color: '#ed7c2b'
                                //  margin:[5,5],
                                //  fillColor:'#0f0' ,
                                //  background:'#0f0'
                              },

                            ]
                          ]
                        },
                        layout: 'noBorders'
                      },

                      /*
                      {
                        text: this.transactionProductDetails.OrgName.toUpperCase(),
                        bold: true,
                        fontSize: 14,
                        color:'#0f0',
                        decoration:'underline',
                        margin:[0,0,0,2]
                      },
                      */
                      {
                        margin: [0, 5, 0, 0],
                        columns: [{
                          text:   (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ',' : '') +
                          (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ',' : '') +
                          (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName+ ',' : '')+
                          (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ',' : '') +
                          (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ',\n' : '') +
                          (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName : '') +
                          (this.transactionProductDetails.OrgAddress.Pin ? ','+this.transactionProductDetails.OrgAddress.Pin : ''),
                        },],
                      },
                      {
                        text: (this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '',
                      },
                      {
                        text: 'Mobile: ' + this.transactionProductDetails.OrgPhone,
                      },
                      {
                        style: 'rowBottomMargin',
                        columns: [
                          {
                            text: 'eMail: ' + this.transactionProductDetails.OrgEmail,
                            
                          },
                        ]
                      },
                    ]]
                  }
                ]
              },
              {
                width: 50 + '%',
                columns: [
                  [
                    {
                      columns: [
                        {
                          width: 50 + '%',
                          table: {
                            body: [
                              [
                                {
                                  text:  'PROFORMA INVOICE' ,
                                  bold: true,
                                  fontSize: 13,
                                  decoration: 'underline',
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
                          width: 50 + '%',
                          table: {
                            body: [
                              [
                                {
                                  text: 'ORIGINAL FOR RECIPIENT',
                                  bold: true,
                                  fontSize: 11,
                                  decoration: 'underline',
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
                      columns: [
                        {
                          width: 50 + '%',
                          columns: [[
                            {
                              margin: [0, 5, 0, 0],
                              text: 'Invoice Id:'
                            },
                            {
                              text: 'Invoice Date:'
                            },
                            {
                              text: 'Manager Name:',
                              style: 'rowBottomMargin',
                            }
                          ]]
                        }, {
                          width: 50 + '%',
                          columns: [[
                            {
                              margin: [0, 5, 0, 0],
                              text: this.transactionProductDetails.InvoiceId
                            },
                            {
                              text: this.datePipe.transform(new Date(this.transactionProductDetails.InvoiceDate), "medium")
                            },
                            {
                              style: 'rowBottomMargin',
                              columns: [
                                {
                                  text: this.transactionProductDetails.DistributerName,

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
            style: 'smallText',
            columns: [
              {
                width: 50 + '%',
                columns: [[
                  {

                    table: {

                      widths: [100 + '%'],
                      body: [
                        [
                          {
                            style: "tableA4Header",
                            text: 'BILL TO',
                          },

                        ]
                      ]
                    },
                    layout: 'noBorders'
                  },
                  {
                    style: 'rowTopMargin',
                    text: (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName,
                    bold: true,
                    fontSize: 10,
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.RetailerUserId) ? 'Address:' : ''
                      },
                      {
                        width: 70 + '%',
                        columns: [
                          {
                            text: retailerAddress,
                            width: 160,
                          },
                        ]
                      }
                    ]
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.placeOfSupply && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'Place Of Supply:' : ''
                      },
                      {
                        width: 70 + '%',
                        text: (this.transactionProductDetails.placeOfSupply && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.transactionProductDetails.placeOfSupply : '',
                      }
                    ]
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.PAN_No && this.transactionProductDetails.IsTaxable) ? 'PAN NO:' : ''
                      },
                      {
                        width: 70 + '%',
                        text: (this.transactionProductDetails.PAN_No && this.transactionProductDetails.IsTaxable) ? (this.transactionProductDetails.PAN_No) : '',
                      }
                    ]
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.Retailer_GSTNo && this.transactionProductDetails.IsTaxable) ? 'GST NO:' : ''
                      },
                      {
                        width: 70 + '%',
                        text: (this.transactionProductDetails.Retailer_GSTNo && this.transactionProductDetails.IsTaxable) ? (this.transactionProductDetails.Retailer_GSTNo) : '',
                      }
                    ]
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.CompanyName) ? 'Retailer Name:' : ''
                      },
                      {
                        width: 70 + '%',
                        text: (this.transactionProductDetails.CompanyName) ? (this.transactionProductDetails.RetailerName) : '',
                      }
                    ]
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: 'Mobile:'
                      },
                      {
                        width: 70 + '%',
                        text: this.transactionProductDetails.RetailerMobileNo,
                      }
                    ]
                  },
                  {
                    style: 'rowBottomMargin',
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.RetailerEmailId) ? 'eMail:' : '',
                      },
                      {
                        width: 70 + '%',
                        columns: [
                          {
                            text: (this.transactionProductDetails.RetailerEmailId) ? (this.transactionProductDetails.RetailerEmailId) : null,
                            width: 160,
                          },
                        ]
                      }
                    ]
                  },
                ]]
              },
              {
                width: 50 + '%',
                columns: [[
                  {
                    table: {
                      widths: [100 + '%'],
                      body: [
                        [
                          {
                            style: "tableA4Header",
                            text: (this.transactionProductDetails.ShipAddress && this.transactionProductDetails.ShipAddress.StateId) ? 'SHIP TO' : '',
                          },

                        ]
                      ]
                    },
                    layout: 'noBorders'
                  },
                  this.shipAddressDetails(pageSize),
                ]]
              }
            ]
          },
          {
            table: {
              widths: [100 + '%'],
              body: [
                [
                  {
                    text: 'BILLING DETAILS',
                    style: "tableA4Header",
                  },

                ]
              ]
            },
            layout: 'noBorders'
          },
          {
            style: 'smallText',
            bold: true,
            margin: [0, 10, 0, 0],
            columns:[
              {
                width:40,
                text:'S.NO'
  
              },
              {
                width:'*',
                text:'ITEMS'
              },
              {
                width:(this.transactionProductDetails.IsTaxable)?50:80,
                alignment:'center',
                text:'QUANTITY'
              },
              {
                width:(this.transactionProductDetails.IsTaxable)?70:80,
                alignment:'center',
                text:'RATE'
              },
              {
                width:(this.transactionProductDetails.IsTaxable)?80:1,
                alignment:'center',
                text:(this.transactionProductDetails.IsTaxable)?'TAX':''
              },
              {
              width:(this.transactionProductDetails.IsTaxable)?60:80,
              alignment:'right',
              text:'DISCOUNT'
              },
              {
              width:(this.transactionProductDetails.IsTaxable)?85:95,
              alignment:'right',
              text:'TOTAL'
              }
            ]
          },
          this.getProductDetailsObject(pageSize),
          this.getServicesDetailsObject(pageSize),
          {
            style: 'smallText',
            margin: [0, 15, 0, 2],
            columns: [
              {
                width: 60 + '%',
          
                columns: [
                  {
                    width: 30 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Total Item:  " +this.transactionProductDetails.Total_Item,
                  },
                  (this.transactionProductDetails.IsTaxable)?{
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Subtotal:  " + this.currency + this.transactionProductDetails.Sub_Total.toFixed(2),
                  }:'',
                  (this.transactionProductDetails.IsTaxable)?{
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Item Disc:  -" + this.currency + this.transactionProductDetails.TotalDiscountOnProd.toFixed(2),
                  }:'',
                ]
          
              },
              {
                width: 40 + '%',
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
                        
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? 'CGST: ' : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? 'SGST: ' : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? 'IGST: ' : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? 'GST: ' : ''
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'GST: ' : ''
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? 'TAX: ' : ''
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? 'CESS: ' : ''
                        },
                        {
                          text: (+DiscountAmt > 0)?DiscountShow:'',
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
                        columns: [[
                        {
                          text: this.currency + TAxaleAmt
                        },
                        
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? (this.currency + this.transactionProductDetails.Total_CGST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? (this.currency + this.transactionProductDetails.Total_SGST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? (this.currency + this.transactionProductDetails.Total_IGST.toFixed(2)) : '',
                        },

                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? (this.currency + this.transactionProductDetails.Total_GST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? (this.currency + this.transactionProductDetails.Total_GST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? (this.currency + this.transactionProductDetails.Total_NonGST_Tax.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? (this.currency + this.transactionProductDetails.Total_Cess.toFixed(2)) : '',
                        },
                        {
                          text: (+DiscountAmt > 0)? '- ' + this.currency + ' ' + DiscountAmt: '',
                        },
                        {
                          text: this.currency+' '+ this.transactionProductDetails.Round_OFF.toFixed(2),
                        },
                        {
                          text: this.currency + this.transactionProductDetails.TotalAmount.toFixed(2)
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
            style: 'smallText',
            columns: [
              {
                width: 60 + '%',
                columns: [[
                  {
                    columns: [[
                      {
                        table: {
                          widths: [100 + '%'],
                          body: [
                            [
                              {
                                style: "tableA4Header",
                                text: (this.transactionProductDetails.OrgReturnPolicy) ? ('*Terms & Conditions') : '',
                              },
                            ]
                          ]
                        },
                        layout: 'noBorders'
                      },
                      {
                        style: 'rowTopMargin',
                        text: (this.transactionProductDetails.OrgReturnPolicy) ? (this.transactionProductDetails.OrgReturnPolicy) : '',

                      }
                    ]]
                  }
                ]]
              },
              {
                width: 40 + '%',
                columns: [[
                  {
                    text: '(' + toWords.convert(this.transactionProductDetails.TotalAmount) + ')',
                    alignment: 'right',
                    bold: true,
                    fontSize: 8,
                    margin: [5, 0, 0, 5]
                  },
                  await this.getSignImage(),
                ]]
              }
            ]
          },
          {
            columns: [
              {
                width: 100 + '%',
                style: 'smallText',
                alignment: 'center',
                margin: [0, 0, 0, 5],
                bold: true,
                columns: [[
                  {
                    qr: this.transactionProductDetails.InvoiceId,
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
            ]
          },
        ],
        info: {
          title: 'smaket solutions',
          author: 'Bikash Mohanty',
          subject: 'PROFORMA Invoice',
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
          footerStyle: {
            fontSize: 8,
            bold: true,
          },
        }
      }
    }
    else if (pageSize === PageSize.SizeA4L){
      const transcstionHeaderText = 'PROFORMA INVOICE';
      const OrgAddress = (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ',' : '') +
      (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ',' : '') +
      (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName+ ',' : '')+
      (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ',' : '') +
      (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ',\n' : '') +
      (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName : '') +
      (this.transactionProductDetails.OrgAddress.Pin  ? ','+this.transactionProductDetails.OrgAddress.Pin : '');
      const orgGstNo =(this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '';
      const orgMobileNo ='Mobile: ' + this.transactionProductDetails.OrgPhone;
      const orgEmail = (this.transactionProductDetails.OrgEmail) ? ('eMail: ' + this.transactionProductDetails.OrgEmail):'';
      const retailerName = (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName;
      const retailerPanNo = (this.transactionProductDetails.PAN_No && this.transactionProductDetails.IsTaxable) ? 'GST NO: '+this.transactionProductDetails.PAN_No : '';
      const retailerGSTNo = (this.transactionProductDetails.Retailer_GSTNo && this.transactionProductDetails.IsTaxable) ? 'GST NO: '+this.transactionProductDetails.Retailer_GSTNo : '';
      const  retailerMobile = (this.transactionProductDetails.RetailerMobileNo)? 'Mobile: '+this.transactionProductDetails.RetailerMobileNo:'';
      const retailerMail=(this.transactionProductDetails.RetailerEmailId) ? 'eMail:'+this.transactionProductDetails.RetailerEmailId : '';
      const InvoiceNo = (this.transactionProductDetails.InvoiceId) ?this.transactionProductDetails.InvoiceId : '';
      const InvoiceDate = this.datePipe.transform(new Date(this.transactionProductDetails.InvoiceDate), "medium");
     
      const shippingAddress = (this.IsShippingAddress)? [[
        {
          fontSize: 8,
          decoration: 'underline',
         text: (this.transactionProductDetails.ShipAddress && this.transactionProductDetails.ShipAddress.StateId) ? 'SHIP TO' : '',
        } ,
            {
              style: 'rowTopMargin',
              text: (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName,
              bold: true,
              fontSize: 10,
            },{
              text: (this.transactionProductDetails.ShipAddress.Address1 ? this.transactionProductDetails.ShipAddress.Address1 + ', ' : '') +
              (this.transactionProductDetails.ShipAddress.Address2 ? this.transactionProductDetails.ShipAddress.Address2 + ', ' : '') +
              (this.transactionProductDetails.ShipAddress.CityName ? this.transactionProductDetails.ShipAddress.CityName + ', ' : '')+
              (this.transactionProductDetails.ShipAddress.DistrictName ? this.transactionProductDetails.ShipAddress.DistrictName + ', ' : '') +
              (this.transactionProductDetails.ShipAddress.StateName ? this.transactionProductDetails.ShipAddress.StateName : '') +
              (this.transactionProductDetails.ShipAddress.CountryName ? this.transactionProductDetails.ShipAddress.CountryName : '') +
              (this.transactionProductDetails.ShipAddress.Pin ? ', '+ this.transactionProductDetails.ShipAddress.Pin : ''),
            }  
      ]]:'';
      const Manager = this.transactionProductDetails.DistributerName
      const widthSforA4l:any[] =  (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?( (this.transactionProductDetails.Total_IGST)?
      [3+'%', 6+'%', 63+'%',7+'%',2+'%',4+'%',7+'%',8+'%']:
      [3+'%', 6+'%', 52+'%',7+'%',2+'%',4+'%',7+'%',4+'%',7+'%',8+'%']):((this.transactionProductDetails.IsTaxable)?[3+'%', 6+'%', 63+'%',7+'%',2+'%',4+'%',7+'%',8+'%']:[3+'%', 80+'%',7+'%',2+'%',8+'%'])
     return  {
      pageSize: 'A4',
      pageOrientation: PageOrientation.landscape,
      // [left, top, right, bottom] or [horizontal, vertical] or just a number
      // for equal margins
      pageMargins: [ 50, 138, 40, 25 ],
      header: function (currentPage, pageCount) {
        return [
          {
            margin: [50, 0],
            columns: [
              {
                width: 20 + '%',
                text: '',
                margin: [50, 10, 0, 0],
              
              
              },
              {
                width: 60 + '%',
                margin: [0, 10, 0, 0],
                text: transcstionHeaderText,
                alignment: 'center',
                bold:true,
                fontSize: 10,
              },
              {
                width: 20 + '%',
                text: currentPage.toString() + ' of ' + pageCount,
                alignment: 'right',
                margin: [50, 10, 0, 0],
                style: 'footerStyle',
              },
            ]
          },
          {
            color: '#444',
            margin: [ 50, 0, 40, 0 ],
            style: 'smallText',
            table: {
              widths: [30+'%', 20+'%' ,50+'%'],
              heights: 110,
              body: [
                [
                  {
                    columns: [
                        showlogo,
                        {
                          width:logowidth,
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
                                  text: (orgGstNo) ? '\n' + orgGstNo : '', bold: true,
                              },
                              {
                                  text: (orgMobileNo) ? '\n' + orgMobileNo : '',
                              },
                              {
                                  style: 'rowBottomMargin',
                                  text: '\n' + orgEmail,
                              },
              
                          ],
                        }
                    ]
                },
                  { columns: [[
                    { text: 'Invoice No: '+InvoiceNo },
                    { text: 'Invoice Date : '+InvoiceDate },
                    {
                      text: 'Manager: ' + Manager,
                      bold: true,
                    },]

                    ]
                  },
                  {
                    columns: [  
                      [
                        {
                          fontSize: 8,
                          decoration: 'underline',
                          text: 'BILL TO ',
                        },
                        {
                          margin: [0, 5, 0, 0],
                          text: (retailerName) ? ''+retailerName : '',
                          bold: true,
                          fontSize: 10,
                        },
                        {
                          text: (retailerAddress) ? retailerAddress : '',
                        },
                        {
                          bold:true,
                          text: (retailerPanNo) ? retailerPanNo : '',
                        },
                        {
                          bold:true,
                          text: (retailerGSTNo) ? retailerGSTNo : '',
                        },
                        {
                          text:(retailerMobile)? retailerMobile:'',
                        },
                        {
                          text: (retailerMail) ? retailerMail : '',
                        },
                            
                          
                      ],
                      shippingAddress
                    ]
                  }
                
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
        ];
      },
      footer: await this.getfoterSmaketLogo(),
      content: [
       (this.transactionProductDetails.productDetails.length) ?({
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
        (this.transactionProductDetails.ServiceTypeDetails.length)?({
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
              this.getproductDetailsTotalA4L(pageSize),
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
                      width: 40 + '%',
                      text: (this.transactionProductDetails.OrgReturnPolicy) ? ([{ text: '*Terms & Conditions:', decoration: 'underline', bold: true, fontSize: 8, }, { text: '\n' + this.transactionProductDetails.OrgReturnPolicy }]) : '',
                      fontSize: 7,

                      alignment: 'left',
                  },
                  {
                    width: 20 + '%',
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
                    {
                      margin: [0, 5, 0, 0],
                      width: 50 + '%',
                      alignment: 'right',
                      qr: this.transactionProductDetails.InvoiceId,
                      fit: 70,
    
                    },
                  ]
                    }:''],
                  },
                  {
                    width: 40 + '%',
                    margin: (this.IsAuthorizedSignature && this.transactionProductDetails.SignatureImageUrl)?[0, 20, 0, 0]:[0, 60, 0, 0],
                    columns: [[
                      (this.IsAuthorizedSignature && this.transactionProductDetails.SignatureImageUrl)? {
                        image: await this.functionUtils.getBase64FromUrl(this.transactionProductDetails.SignatureImageUrl),
                        margin:[0,10,0,5], 
                        fit:[70,70],
                        alignment: 'right'
                      }:{},
                      {
                        text: ' AUTHORIZED SIGNATORY',
                        bold: true,
                        fontSize: 10,
                        alignment: 'right',
                      }
                    ]]
                  },
              ], border: [true, true, true, true],
            }
              ]
             
            ],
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
          fillColor: '#f2dfd0',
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
      const retailerName = (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName;
   //   const retailerAddress = (this.transactionProductDetails.RetailerUserId) ? this.transactionProductDetails.RetailerAddress.CityName + ',' + this.transactionProductDetails.RetailerAddress.StateName : null;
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

        footer: await this.getfoterSmaketLogo(),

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
                        width: (this.transactionProductDetails.ImageLogoPathUrl)? 20+'%':0+'%',
                        columns:[[
                        await this.getOrgLogoImage(),
                        ]]
    
                      }:'',
                      {
                        width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':100+'%',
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
                        text: (retailerName) ? 'PARTY NAME:' + retailerName : '',
                        style: 'subHeader'
                      },
                      {
                        text: (retailerAddress) ? ('ADDRESS: ' + retailerAddress) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.placeOfSupply &&  this.transactionProductDetails.IsGstType) ? ('Place Of Supply: ' + this.transactionProductDetails.placeOfSupply) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.transactionProductDetails.PAN_No && this.transactionProductDetails.IsTaxable) ? ('PAN NO: ' + this.transactionProductDetails.PAN_No) : '',
                        style: 'smallText',
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Retailer_GSTNo) ? ('GST NO: ' + this.transactionProductDetails.Retailer_GSTNo) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.RetailerMobileNo) ? ('Mobile: ' + this.transactionProductDetails.RetailerMobileNo) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.RetailerEmailId) ? ('eMail: ' + this.transactionProductDetails.RetailerEmailId) : '',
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
                        text: (this.transactionProductDetails.InvoiceId) ? 'PROFORMA NO: ' + this.transactionProductDetails.InvoiceId : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.transactionProductDetails.InvoiceDate) ? ('DATE: ' + this.datePipe.transform(this.transactionProductDetails.InvoiceDate, "medium")) : '',
                        style: 'subHeader',
                        bold: true,
                      }]]
                  }, '', '', ''],
                this.createA5ProductTable(),
                this.subTotalAndTaxDetailsObj(),
                
              
              ]
            },

          },
        ],

        info: {

          title: 'smaket solutions',
          author: 'Bikash Mohanty',
          subject: 'Proforma Invoice',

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
            bold: true,
            margin: [0, 5, 0, 5],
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
  buildTableBody() {
    const body = [];
    const taxColumns = (this.transactionProductDetails.IsTaxable) ? ((this.transactionProductDetails.IsGstType) ? 'GST(%)' : 'TAX(%)') : '';
    const columns = (this.transactionProductDetails.productDetails.length || this.transactionProductDetails.ServiceTypeDetails.length) ?
      [
        { text: 'S.N', style: 'tableHeader', border: [false, false, true, true] },
        { text: 'GOODS/SERVICES', style: 'tableHeader', border: [true, false, true, true], colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 },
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
    if (this.transactionProductDetails.productDetails.length) {
      const productDetails: any = this.getProductDetailsObject(PageSize.SizeA5);
      productDetails.forEach((row) => {
        body.push(row);
      });
    }
  

    if (this.transactionProductDetails.ServiceTypeDetails.length) {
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
        widths: (this.transactionProductDetails.IsTaxable) ? [20, '*', 40, 30, 40, 50, 44, 50, 70] : [20, '*', 1, 30, 40, 50, 44, 50, 75],
        body: this.buildTableBody()
      },

    },
      '', '', '', '', '', '', ''];
  }
  subTotalAndTaxDetailsObj() {
    const ShowTaxable = (this.transactionProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.TotalTaxableAmt.toFixed(2):this.transactionProductDetails.Sub_Total.toFixed(2);
    const DiscountShow = (this.transactionProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.DiscountOnBill.toFixed(2):this.transactionProductDetails.Total_Discount.toFixed(2);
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
                        text: "Total Item:  " +this.transactionProductDetails.Total_Item,
                        alignment: 'left',
                      },
                      (this.transactionProductDetails.IsTaxable)?{
                        width: 35 + '%',
                        text: "Subtotal:  " + this.currency + this.transactionProductDetails.Sub_Total.toFixed(2),
                        alignment: 'left',
                      }:'',
                      (this.transactionProductDetails.IsTaxable)?{
                        width: 35 + '%',
                        alignment: 'left',
                        text: "Item Disc:  -" + this.currency + this.transactionProductDetails.TotalDiscountOnProd.toFixed(2),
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
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? 'CGST: ' : '',
          },
          {
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? 'SGST: ' : '',
          },
          {
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? 'IGST: ' : '',
          },

          {
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? 'GST: ' : ''
          },
          {
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'GST: ' : ''
          },
          {
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? 'TAX: ' : ''
          },
          {
            alignment: 'right',
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? 'CESS: ' : ''
          },
          { text:  (+DiscountAmt > 0)?DiscountShow:'', alignment: 'right' },
          { text: 'Round Off: ', alignment: 'right' },
          { text: 'Grand Total: ', alignment: 'right' }
        ]]


      },
      '', '', '','',
      {
        alignment: 'right', border: [false, true, false, true],
        style: 'smallText',
        columns: [[
          { text: this.currency, },
         
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? this.currency : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? this.currency : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? this.currency : '',
          },

          {
            text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? this.currency : ''
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency : ''
          },
          {
            text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? this.currency : ''
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? this.currency : ''
          },
          { text: (+DiscountAmt > 0)? this.currency:'' },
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
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? (this.transactionProductDetails.Total_CGST.toFixed(2)) : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? (this.transactionProductDetails.Total_SGST.toFixed(2)) : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? (this.transactionProductDetails.Total_IGST.toFixed(2)) : '',
          },

          {
            text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? (this.transactionProductDetails.Total_GST.toFixed(2)) : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? (this.transactionProductDetails.Total_GST.toFixed(2)) : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? (this.transactionProductDetails.Total_NonGST_Tax.toFixed(2)) : '',
          },
          {
            text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? (this.transactionProductDetails.Total_Cess.toFixed(2)) : '',
          },
          {
            text: (+DiscountAmt > 0)? '- ' + DiscountAmt : '',
          },
          { text: this.transactionProductDetails.Round_OFF.toFixed(2), },
          { text: this.transactionProductDetails.TotalAmount.toFixed(2), },
          {text: '(' + toWords.convert(this.transactionProductDetails.TotalAmount) + ')'},
        ]]

      }, '',
    ]
    return data;
  }
  getProductDetailsObject(pageSize: string) {
    const pro = [];
    if (pageSize === PageSize.Size58) {
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const rate = data.Rate;
        const gst = (this.transactionProductDetails.IsTaxable) ? ((data.GstTypeId != 4) ? data.GSTPercentage + '%' : data.NonGstPercentage + '%') : '';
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
                  text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : '',
                  style: 'proName',
                  alignment: 'left',
                },
              ]
            ],
          },
          {
            columns: [
              {
                text:(data.FreeProdQty > 0) ? data.Quantity+  '+ '+data.FreeProdQty + 'fr' +' '+ data.MetricUnitShortName+ '  ' + this.currency + rate + '  ' + gst + ' ' + this.currency + data.Amount.toFixed(2)
                : data.Quantity+' '+ data.MetricUnitShortName + '  ' + this.currency + rate + '  ' + gst + ' ' + this.currency + data.Amount.toFixed(2),
                margin: [0, 0, 2, 0],
                style: 'amountText',
                alignment: 'right',
              },
            ]
          },
          {
            columns: [
              {
                text:(data.Discount_Amount) ?'(- '+ this.currency + data.Discount_Amount.toFixed(2) +')' : '(- '+  this.currency +'0.00'+')'  ,
                style: 'amountText',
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
    } else if (pageSize === PageSize.SizeA4) {
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const rate = data.Rate;
        pro.push(
          {
            style:'smallText',
          
            margin:[0,5,0,0],
            columns:[
              {
                width:40,
                text: i + 1 + '.' 
              },            
              {
                width:'*',
                columns: [
                  [
                    {
                      text: data.ProductName,                      
                    },
                    {
                      text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : '',                    
                    }
                  ]]
              },
              {
                width:(this.transactionProductDetails.IsTaxable)?50:80,
                alignment:'center',
                text:(data.FreeProdQty > 0) ? data.Quantity+'+'+data.FreeProdQty +'fr'+' '+data.MetricUnitShortName : data.Quantity+' '+ data.MetricUnitShortName,
              },
              {
                width:(this.transactionProductDetails.IsTaxable)?70:80,
                alignment:'center',
                text: this.currency+rate.toFixed(2)
              },
              {
                width:(this.transactionProductDetails.IsTaxable)?80:1,
                columns:[
                  {
                    width:30+'%',
                    alignment: 'left',
                    columns:[[
                      {
                        text:(this.transactionProductDetails.Total_CGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?'CGST:':'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.Total_SGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?'SGST:':'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.Total_IGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?'IGST:':'',
                        fontSize:8
                      },
                      {
                        text:(!this.transactionProductDetails.Total_GST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?'GST:':'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType)?'Tax:':'',
                        fontSize:8
                      }
                    ]],
  
                  },
                  {
                    width:15+'%',
                    columns: [[
                      {
                        text:(this.transactionProductDetails.Total_CGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType )?data.CGSTPercentage+'%':'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.Total_SGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType )?data.SGSTPercentage+'%':'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.Total_IGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?data.IGSTPercentage+'%':'',
                        fontSize:8
                      },
                      {
                        text:(!this.transactionProductDetails.Total_GST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?data.GSTPercentage+'%':'',
                        fontSize:8
                      },
                      {
                        text:( this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType)?data.NonGstPercentage + '%':'',
                        fontSize:8
                      }
                    ]],
  
                    alignment: 'right',
                    fontSize:8
                  },
                  {
                    width:55+'%',
                    columns:[[
                      {
                        text:(this.transactionProductDetails.Total_CGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType )?this.currency+data.CGST_Amount.toFixed(2):'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.Total_SGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?this.currency+data.SGST_Amount.toFixed(2):'',
                        fontSize:8
                      },
                      {
                        text:(this.transactionProductDetails.Total_IGST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?this.currency+data.IGST_Amount.toFixed(2):'',
                        fontSize:8
                      },
                      {
                        text:(!this.transactionProductDetails.Total_GST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?this.currency+data.GST_Amount.toFixed(2):'',
                        fontSize:8
                      },
                      {
                        text:( this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType)?data.Tax_Amount.toFixed(2):'',
                        fontSize:8
                      }
                    ]],
  
                    alignment: 'right',
                    fontSize:8
                  }
                ],
              },
              {
              width:(this.transactionProductDetails.IsTaxable)?60:80,
              alignment:'right',
              text: this.currency +'-'+ data.Discount_Amount.toFixed(2)
              },
              {
              width:(this.transactionProductDetails.IsTaxable)?85:95,
              alignment:'right',
              text:this.currency + data.Amount.toFixed(2)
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
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const taxPer=(this.transactionProductDetails.IsTaxable)?((this.transactionProductDetails.IsGstType)?data.GSTPercentage:data.NonGstPercentage):'';
        const taxAmount=(this.transactionProductDetails.IsTaxable)?((this.transactionProductDetails.IsGstType)?data.GST_Amount:data.Tax_Amount):null;
        const rate = data.Rate;
        let price =(data.Quantity > 0)?(rate - (data.Discount_Amount/data.Quantity)):0;
        price=FunctionUtils.roundDecimal(price,2);
        pro.push(
          [
          {text:i+1 +'.',border:[false,false,true,false],style: 'smallText'},
          {text:data.ProductName,border:[false,false,true,false,],style: 'smallText',colSpan:(this.transactionProductDetails.IsTaxable)?1:2},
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
          {text:(data.FreeProdQty > 0) ? data.Quantity +'+'+ data.FreeProdQty +'fr' : data.Quantity,border:[false,false,true,false],style: 'smallText'},
          {text:data.MetricUnitShortName,border:[false,false,true,false],style: 'smallText'},
          {text:this.currency+' '+rate.toFixed(2),border:[false,false,true,false],style: 'smallText'},
          {
            border:[false,false,true,false],
            style: 'smallText',
            columns:[[
              {
                text:(data.Discount_Per > 0)?data.Discount_Per :null,
              },
              {
                text:(data.Discount_Amount > 0)?'('+this.currency+data.Discount_Amount.toFixed(2)+')':'('+this.currency+'0.00)'
              }
            ]]
           
          },
          {text:this.currency+' '+price.toFixed(2),border:[false,false,true,false],style: 'smallText'},
          {text:this.currency+' '+data.Amount.toFixed(2),border:[false,false,false,false],style: 'smallText'}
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
    if (pageSize === PageSize.Size58) {
      this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {
        pro.push(
          {
            margin: [0, 5, 0, 0],
            columns: [
              {
                width: 60 + '%',
                style: 'proName',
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
                    text: (this.transactionProductDetails.IsTaxable && data.GSTAmount) ? '(' + this.currency + ' ' + data.GSTAmount.toFixed(2) + ')' : ''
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
    } else if(pageSize === PageSize.SizeA4) {
      this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {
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
                        text: (this.transactionProductDetails.IsTaxable && data.SGSTAmount) ? 'SGST:' : '',
                        fontSize: 8
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.CGSTAmount) ? 'CGST:' : '',
                        fontSize: 8
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.IGSTAmount) ? 'IGST:' : '',
                        fontSize: 8
                      },
                    ]],
                  },
                  {
                    width: 15 + '%',
                    columns: [[
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.SGSTAmount && data.SGSTPercentage) ? data.SGSTPercentage + '%' : '',
                        fontSize: 8
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.CGSTAmount && data.CGSTPercentage) ? data.CGSTPercentage + '%' : '',
                        fontSize: 8
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.IGSTAmount && data.IGSTPercentage) ? data.IGSTPercentage + '%' : '',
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
                        text: (this.transactionProductDetails.IsTaxable && data.SGSTAmount) ? this.currency + data.SGSTAmount.toFixed(2) : '',
                        fontSize: 8
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.CGSTAmount) ? this.currency + data.CGSTAmount.toFixed(2) : '',
                        fontSize: 8
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && data.IGSTAmount) ? this.currency + data.IGSTAmount.toFixed(2) : '',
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
    }else {
      this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {
        
        pro.push(
          [
          {text:i+1 +'.',border:[false,false,true,false],style: 'smallText'},
          {text:data.Service_Name,border:[false,false,true,false,],style: 'smallText',colSpan:7},
         '','','','','','',
          {text:this.currency+data.Cost.toFixed(2),border:[false,false,false,false],style: 'smallText'}
          ]
        )
      });
      return [
        ...pro,
      ];
    }
  }
  async getSignImage() {
    //  if (this.transactionProductDetails.SignatureImage) {
    return [
      (this.IsAuthorizedSignature && this.transactionProductDetails.SignatureImageUrl)? 
       {
         image: await this.functionUtils.getBase64FromUrl(this.transactionProductDetails.SignatureImageUrl),//'https://pbs.twimg.com/profile_images/558329813782376448/H2cb-84q_400x400.jpeg'
         margin:[0,10,0,5], // this.transactionProductDetails.SignatureImageUrl
       fit:[70,70],
      // width: 100,
      // height:100,
         alignment: 'right'
     }:{},
     
      {
        margin: [0, 20, 0, 0],
        text: 'AUTHORIZED SIGNATORY',
        bold: true,
        fontSize: 10,
        alignment: 'right',
      },];
  }
  getTransactionHeaderDetailsA4L(){
    let header = [];
    if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
    { 
      if(this.transactionProductDetails.productDetails[0].IGST_Amount){
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'HSN/SAC' },
          { text: 'PRODUCT NAME' , border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,]},
          ...this.getcol3HeaderDetailsforprintA4(),
          { text: 'RATE' },
          { text: 'QTY' },
          { text: 'IGST' },
          { text: 'AMOUNT' },
          { text: 'TOTAL AMOUNT' },
        ]
      }else{
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'HSN/SAC' },
          { text: 'PRODUCT NAME' , border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,]},
          ...this.getcol3HeaderDetailsforprintA4(),
          { text: 'RATE' },
          { text: 'QTY' },
          { text: 'CGST' },
          { text: 'AMOUNT' },
          { text: 'SGST' },
          { text: 'AMOUNT' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
    }
    else
    {
      if(this.transactionProductDetails.IsTaxable){
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'HSN/SAC' },
          { text: 'PRODUCT NAME', border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,] },
          ...this.getcol3HeaderDetailsforprintA4(),
          { text: 'RATE' },
          { text: 'QTY' },
          { text: 'TAX' },
          { text: 'AMOUNT' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
      else{
        header =  [
          { text: 'Sl.No' ,	},
          { text: 'PRODUCT NAME', border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,] },
          ...this.getcol3HeaderDetailsforprintA4(),
          { text: 'RATE' },
          { text: 'QTY' },
          { text: 'TOTAL AMOUNT' },
        ]
      }
    } 
    return header
  }
  getproductDetailsA4L(pageSize) {
    const prodDetails: any[] = [];
    this.transactionProductDetails.productDetails.forEach((data, i) => {
      let newData: any[] = [];
      const rate = data.Rate;
      if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
        if (this.transactionProductDetails.Total_IGST) {
            newData = [
                { text: i + 1, style: 'paymentDetails', alignment: 'left' },
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                { text: data.ProductName, style: 'paymentDetails', alignment: 'left' , border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,]},
                ...this.getcol3productDetailsforprintA4(data),
                { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                { text: (data.IGST_Amount) ? this.currency + data.IGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
        }
        else {
            newData = [
                { text: i + 1, style: 'smallText' },
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                { text: data.ProductName, style: 'paymentDetails', alignment: 'left', border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,] },
                ...this.getcol3productDetailsforprintA4(data),
                { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                { text: (data.CGST_Amount) ?  this.currency + data.CGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                { text: (data.SGST_Amount) ?  this.currency + data.SGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Amount) ?  this.currency +data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
    
    
        }
    }
    else {
        if (this.transactionProductDetails.IsTaxable) {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
              { text: data.ProductName, style: 'paymentDetails', alignment: 'left', border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,] },
                ...this.getcol3productDetailsforprintA4(data),
                { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.NonGstPercentage)?data.NonGstPercentage + '%':'0%' },
                { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
        }
        else {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              { text: data.ProductName, style: 'paymentDetails', alignment: 'left' , border:(this.IsProductManufactureDate || this.IsProductExpiryDate)? [ true, true, false,true,]:[ true, true, true,true,] },
                ...this.getcol3productDetailsforprintA4(data),
                { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            ]
        }
    }

      prodDetails.push(newData)
    })
    return prodDetails
  }
  getServicesDetailsA4L(){
    const prodDetails: any[] = [];
    let header: any[] = [];
   if(this.transactionProductDetails.ServiceTypeDetails.length) {
      header = (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?
       ( (this.transactionProductDetails.Total_IGST) ?
        [{text: 'Additional Charges:',colSpan: 8,fontSize: 10, alignment:'left' },'','','','','','','']
        :[{text: 'Additional Charges:',colSpan: 10,fontSize: 10, alignment:'left' },'','','','','','','','','']):((this.transactionProductDetails.IsTaxable)?([{text: 'Additional Charges:',colSpan: 8,fontSize: 10, alignment:'left' },'','','','','','','']): ([{text: 'Additional Charges:',colSpan: 5,fontSize: 10, alignment:'left' },'','','','']));
    }
    prodDetails.push(header);
    this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {
      let newData: any[] = [];
        if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
          if (this.transactionProductDetails.Total_IGST) {
            newData = [
              { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
              { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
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
                  { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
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
          if (this.transactionProductDetails.IsTaxable) {
              newData =
              [
                { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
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
  getproductDetailsTotalA4L(pageSize){
    const ShowTaxable = (this.transactionProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.TotalTaxableAmt.toFixed(2):this.transactionProductDetails.Sub_Total.toFixed(2);
    const DiscountShow = (this.transactionProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.DiscountOnBill.toFixed(2):this.transactionProductDetails.Total_Discount.toFixed(2);
    let obj = [];
    obj = [
      {
        stack: [
          {
            margin: [0, 15, 0, 0],
            columns: [
              {
                width: 60 + '%',
    
                columns: [
                  {
                    width: 30 + '%',
                    margin: [5, 0, 0, 0],
                    alignment: 'left',
                    text: "Total Item:  " + this.transactionProductDetails.Total_Item,
                  },
                  (this.transactionProductDetails.IsTaxable) ? {
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Subtotal:  " + this.currency + this.transactionProductDetails.Sub_Total.toFixed(2),
                  } : '',
                  (this.transactionProductDetails.IsTaxable) ? {
                    width: 35 + '%',
                    margin: [5, 0, 0, 0],
                    text: "Item Disc:  -" + this.currency + this.transactionProductDetails.TotalDiscountOnProd.toFixed(2),
                  } : '',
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
                        columns: [[
                        {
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
              {
                width: 60 + '%',
                columns: [[this.getAllDetailsA4LObj()]],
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
                        // {
                        //   text: ShowTaxable
                        // },
                        // {
                        //   text: 'Discount on bill: '
                        // },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? 'CGST: ' : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? 'SGST: ' : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? 'IGST: ' : '',
                        },
    
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? 'GST: ' : ''
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'GST: ' : ''
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? 'TAX: ' : ''
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? 'CESS: ' : ''
                        },
                        {
                          text: (+DiscountAmt > 0) ? DiscountShow : '',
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
                        // {
                        //   text: this.currency + TAxaleAmt
                        // },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? (this.currency + this.transactionProductDetails.Total_CGST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? (this.currency + this.transactionProductDetails.Total_SGST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? (this.currency + this.transactionProductDetails.Total_IGST.toFixed(2)) : '',
                        },
    
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? (this.currency + this.transactionProductDetails.Total_GST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? (this.currency + this.transactionProductDetails.Total_GST.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? (this.currency + this.transactionProductDetails.Total_NonGST_Tax.toFixed(2)) : '',
                        },
                        {
                          text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? (this.currency + this.transactionProductDetails.Total_Cess.toFixed(2)) : '',
                        },
                        {
                          text: (+DiscountAmt > 0) ? '- ' + this.currency + ' ' + DiscountAmt : '',
                        },
    
                        {
                          text: this.currency + ' ' + this.transactionProductDetails.Round_OFF.toFixed(2),
                        },
                        {
                          text: this.currency + this.transactionProductDetails.TotalAmount.toFixed(2), fontSize: 8, bold: true,
                        },
    
    
    
                        ]]
    
                      }
    
                    ],
                  },
                  {
                    text: '(' + toWords.convert(this.transactionProductDetails.TotalAmount) + ')',
                    alignment: 'right',
                    bold: true,
                    fontSize: 8,
                    margin: [5, 0, 0, 5]
                  },
    
    
                ]]
    
              }
            ],
          }
        ],
        border: [true, false, true, false],
      }
    ]
    return obj

  }
  getWidthA4L(){
    let width = [];
    switch (this.checkForPdfShow) {
      case 0:
         if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
        { 
          if(this.transactionProductDetails.Total_IGST){
           // width = [20, 40, '*', 20, 50, 50, 20, 30, 50,60];
            width = [3+'%', 6+'%', 62+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else 
          {
           // width = [20, 40, '*', 20, 50, 50, 20, 30, 50, 30, 50,60];
            width = [3+'%', 6+'%', 51+'%',7+'%',3+'%',4+'%',7+'%',4+'%',7+'%',8+'%'];
          }
        }
        else
        {
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 62+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 79+'%',7+'%',3+'%',8+'%'];
          }
        }
        break;
      case 1:
         if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType){ 
          if(this.transactionProductDetails.Total_IGST){
            width = [3+'%', 6+'%', 54+'%',8+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 43+'%',8+'%',7+'%',3+'%',4+'%',7+'%',4+'%',7+'%',8+'%'];
          }
        }
        else{
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 54+'%',8+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 71+'%',8+'%',7+'%',3+'%',8+'%'];
          }
        } 
        break;
      case 2:
          if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
        { 
          if(this.transactionProductDetails.Total_IGST){
            width = [3+'%', 6+'%', 46+'%',8+'%',8+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 35+'%',8+'%',8+'%',7+'%',3+'%',4+'%',7+'%',4+'%',7+'%',8+'%'];
          }
        }
        else
        {
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 46+'%',8+'%',8+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 63+'%',8+'%',8+'%',7+'%',3+'%',8+'%'];
          }
        } 
        break;
      case 3:
         if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
        { 
          if(this.transactionProductDetails.Total_IGST){
             width = [3+'%', 6+'%', 38+'%',8+'%',8+'%',8+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
           }
           else 
           {
             width = [3+'%', 6+'%', 27+'%',8+'%',8+'%',8+'%',7+'%',3+'%',4+'%',7+'%',4+'%',7+'%',8+'%'];
           }
        }
        else
        {
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 38+'%',8+'%',8+'%',8+'%',7+'%',3+'%',4+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%',  55+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%'];
          }
        }   
      
    }
    return width
  }
  getcol3productDetailsforprintA4(data){
            let x:any[] =[];
            if(this.IsProductManufactureDate) {
              x.push({ text: '' , border: [ false, true, false,true,] })
            }
            if(this.IsProductExpiryDate) {
              x.push({ text: '',  border: [ false, true, false,true,]   },)
            }
            if(this.IsProductBrandName) {
                x.push({ text: (data.BrandName)?data.BrandName :'' })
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
            
            if(this.IsMRP) {
              x.push({ text: (data.MRP) ?  this.currency + data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' })
            }
             return x
  };
  getcol3HeaderDetailsforprintA4(){
    let x:any[] =[];
    if(this.IsProductManufactureDate) {
      x.push({ text: '' , border: [ false, true, false,true,] })
    }
    if(this.IsProductExpiryDate) {
      x.push({ text: '',  border: [ false, true, false,true,]   },)
    }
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
    
    if(this.IsMRP) {
      x.push({ text: 'MRP' })
    }
   
      return x
  };
  getOrgDetails() {
    this.allServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log( 'GetDeliveryChallanComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
          if (this.dataService.proformaInvoiceId) {
            this.getProformaInvoiceDetails(this.dataService.proformaInvoiceId);
          } else {
            this.getProformaInvoiceDetails();
            this.transactionDetails = false;
          }
        }else{
          this.logService.warn( 'GetDeliveryChallanComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error( 'GetDeliveryChallanComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }
  getAllDetailsA4LObj() {
    let structureToView =[];
      const bankDetails = [];
        const upiDetails = [];
   
      
      
        this.orgBankDetailsToShow.forEach((data, i) => {
          if (data.IsActive) {
            bankDetails.push({
              fontSize: 8,


              columns: [[
                {

                  columns: [
                    {

                      width: 30 + '%',
                      alignment: 'left',
                      text: 'Account Holder:'
                    },
                    {
                      width: '*',
                      alignment: 'right',
                      text: data.Account_HolderName
                    }
                  ]
                },
                {
                  columns: [
                    {
                      width: 30 + '%',
                      alignment: 'left',
                      text: 'Account No:'
                    },
                    {
                      width: '*',
                      alignment: 'right',
                      text: data.Account_Number

                    }
                  ]
                },
                {
                  columns: [
                    {
                      width: 30 + '%',
                      alignment: 'left',
                      text: 'IFSC Code:'
                    },
                    {
                      width: '*',
                      alignment: 'right',
                      text: data.IFSC_Code

                    }
                  ]
                },
                {

                  columns: [
                    {
                      width: 30 + '%',
                      alignment: 'left',
                      text: 'Bank Name:'
                    },
                    {
                      width: '*',
                      alignment: 'right',
                      text: data.Bank_Name

                    }
                  ]
                },






              ]]

            })
          }

        });


        this.UpiDetailsToShow.forEach((data, i) => {
          if (data.IsActive) {
            upiDetails.push({
              fontSize: 7,

              alignment: 'left',

              columns: [
                {
                  margin: [0, 5, 0, 0],
                  width: 40 + '%',
                  alignment: 'left',
                  columns: [[
                    {

                      qr: data.upiIdUrl,
                      fit: 70,

                    },
                  ]]
                },
                {
                  width: 60 + '%',

                  columns: [[
                    {

                      text: 'Scan with UPI app to pay',
                      fontSize: 9,
                      margin: [0, 5, 0, 0],
                    },
                    {
                      fontSize: 9,
                      text: 'UPI ID'
                    },
                    {

                      fontSize: 9,
                      text: data.filerUpiId
                    }
                  ]]


                },
               

              ],

            })
          }

        });

        const bankDetailsStr =(this.IsBankDetails)?
        ((bankDetails.length) ?{
          //  pageBreak: 'before',
          unbreakable: true,
          colSpan: 3,
          margin: [0, 5, 0, 0],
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
                      text: (bankDetails.length) ? 'BANK DETAILS' : '',

                    },

                  ]
                ]
              },
              layout: 'noBorders'
            },

            ...bankDetails
          ]]


        }:{text:''}):{text:''};

        const upiDetailsStr = (this.IsUPIQR)?(
         (upiDetails.length) ?{
          //   pageBreak: 'before',
          unbreakable: true,
          colSpan: 5,
          border: (upiDetails.length) ? [false, true, true, true] : (bankDetails.length) ? [false, true, false, false] : [false, false, false, false],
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
                      // fillColor:(this.transactionProductDetails.paymentDetails.length)?'#f2dfd0':'#ffffff',
                      text: (upiDetails.length) ? 'UPI DETAILS' : '',

                    },

                  ]
                ]
              },
              layout: 'noBorders'
            },

            ...upiDetails
          ]]


        }:{text:''}):{text:''};
       
        structureToView = [
          {
              columns: [
                  [upiDetailsStr],
                  [bankDetailsStr],
                  
              ],border: [true, false, true, false]}]
    return structureToView
  }
  ChangebankDetails(bank){
    this.orgBankDetailsToShow.forEach((data, i) => {
      if(data.Account_Number === bank.Account_Number  && data.Bank_Name === bank.Bank_Name){
        data.IsActive = true;
      }

      else{
        data.IsActive = false;
      }
    });
    
  }
  ChangeUpiDetails(upi){
    this.UpiDetailsToShow.forEach((data, i) => {
      if(data.UPI_id === upi.UPI_id ){
        data.IsActive = true;
      }
      else{
        data.IsActive = false;
      }
    });
    
  }
  getclone(data){
    let upiarray:any[] =[];
    data.forEach((data, i) => {
     upiarray.push({...data})
    });
    return upiarray
  }
  async getfoterSmaketLogo(){
    let FotterData
    if (!(this.IshideSmaketLogo)) {
      FotterData = {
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
                text: 'https://smaket.ai'
              },
  
            ]]
          },
          {
            alignment: 'right',
            width: 30 + '%',
            margin: [10, 0, 40, 0],
            text: 'eMail: info@smaketsolutions.com'
          }
        ]
      }
    } else {
      FotterData =''
    }
    return FotterData
  }
}


