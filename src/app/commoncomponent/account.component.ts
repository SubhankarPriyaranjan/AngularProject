import { Component, ElementRef, OnInit, ViewChild, } from '@angular/core';
import { AllService, LogService, PagerService, DataService } from 'app/_services';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { AccountTransactionDetails, AccountTransactionDetailsFirstpage, Bank, BankDetails,  EmiDetails, EmiPaymentDetails, LoginData, Upi, UpiDetails, } from 'app/_models';
import { StringUtility, AlertUtility, FunctionUtils, } from 'app/Utils';
import {
  ROW_COUNT, PageNo, Key_Name, currency, ThermalPrinterPageSize,
  PageOrientation, Payment_Method, PageSize, Messsage, UserType, toWords, BillingUserType, ThermalPrinter80PageSize
} from 'app/constants/AllConstrants';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';
import { Router, ActivatedRoute } from '@angular/router';
import { MakeEMIPaymentComponent } from './makeEMIPayment.component';
import { HttpCancelService } from 'app/share';

@Component({
  moduleId: module.id,
  templateUrl: 'account.component.html',
  providers: [DatePipe]
})
export class AccountComponent implements OnInit {
  @ViewChild('emiPaymentEleRef', { static: false }) emiPaymentEleRef: MakeEMIPaymentComponent;
  @ViewChild('CloseSlNoModalBtn', { static: false }) CloseSlNoModalBtn: ElementRef;
  @ViewChild('ShowSlNoModalBtn', { static: false }) ShowSlNoModalBtn: ElementRef;
  accountTransactionDetails: AccountTransactionDetailsFirstpage[];
  message: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  pager: any = {};
  pagedItems: AccountTransactionDetailsFirstpage[];
  transactionDetails: boolean;
  transactionProductDetails: AccountTransactionDetails = null;
  mPageNo: number;
  IsSearchTransaction: boolean;
  filterTransactions: AccountTransactionDetailsFirstpage[];
  currency: currency;
  paymentMode: any;
  pageSize: any;
  isLoading: boolean;
  today: Date;
  IsUpdate: boolean;
  logdata = new LoginData();
  retailerUserType: string;
  minToDate: Date;
  fromDate: Date;
  toDate: Date;
  maxFromDate: Date;
  IsEmiPayment: boolean;
  emiPaymentDetails = new EmiPaymentDetails();
  selectedIndex: number;
  IsEmiUpdate: boolean;
  searchTransactionTerm: string;
  IsOpenEmiModal: boolean;
  IsCreateBillingVisible: boolean;
  showmoreIndex: number = 0;
  IsShippingAddress:boolean;
  IsBankDetails :boolean;
  IsUPIQR :boolean;
  IsDetailsQR :boolean;
  IsAuthorizedSignature :boolean;
  IsBalanceSheet : boolean;
  IsPaymentDetails : boolean;
  IsHsnGrouping : boolean;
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
  IsClickChequeImage:boolean;
  ChequeImage:any;
  ShowFullOrgDetails:boolean;
  ShowFullUserDetails:boolean;
  ShowFullShippingDetails:boolean;
  colSpanNumber:number = 6;
  orgBankDetailsToShow:BankDetails[]= null;
  UpiDetailsToShow:UpiDetails[]= null;
  IsIndTypeJewellery : boolean;
  IsGrossWeight:boolean;
  IsNetWeight:boolean;
  IsMakingCharges:boolean;
  IsPurity:boolean;
  IsQty:boolean;
  IsOrnamentCatagory:boolean;
  IsStone:boolean;
  IsLenthWidthColShow:boolean;
  IshideSmaketLogo: boolean;
  IsvalidToEdit:boolean;
  IsShowOrgLogo: boolean;
  groupedDiscounts: { percent: number, amount: number }[] = [];

  constructor(
    private allServices: AllService,
    private logService: LogService,
    private pagerService: PagerService,
    private datePipe: DatePipe,
    private dataService: DataService,
    private functionUtils: FunctionUtils,
    private router: Router,
    private httpCancelService: HttpCancelService,
    private activedRouter: ActivatedRoute,
  ) {

  }

  ngOnInit() {
    this.dataService.IsSaleEdit = false;
    this.ShowFullOrgDetails=false;
    this.ShowFullUserDetails=false;
    this.ShowFullShippingDetails=false;
    this.mPageNo = PageNo;
    this.paymentMode = Payment_Method;
    this.pageSize = PageSize;
    this.currency = FunctionUtils.getCurrency();
    this.today = new Date();
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
      const logUserType = +this.logdata.UserType;
      this.IsCreateBillingVisible = (logUserType && (logUserType <= UserType.Employee)) ? true : false;
      this.IsvalidToEdit  = (logUserType && (logUserType < UserType.Employee)) ? true : false;
    }

    this.retailerUserType = (this.logdata && +this.logdata.UserType === UserType.Retailer) ? this.logdata.Id : ''

    //this.dataService.TransactionId = 4119003426
    if (this.dataService.TransactionId) {
      this.getproductDetailsbyTranctionId(this.dataService.TransactionId);
      this.getAccountTransactions();
    } else {
      this.getAccountTransactions();
      this.transactionDetails = false;
    }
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
    this.IshideSmaketLogo=localStorage.getItem(Key_Name.IshideSmaketLogo)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IshideSmaketLogo))):false;
    this.IsShippingAddress=localStorage.getItem(Key_Name.IsShippingAddress)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsShippingAddress))):false;
    this.IsBankDetails=localStorage.getItem(Key_Name.IsBankDetails)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsBankDetails))):false;
    this.IsUPIQR=localStorage.getItem(Key_Name.IsUPIQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsUPIQR))):false;
    this.IsDetailsQR=localStorage.getItem(Key_Name.IsDetailsQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsDetailsQR))):false;
    this.IsAuthorizedSignature=localStorage.getItem(Key_Name.IsAuthorizedSignature)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsAuthorizedSignature))):false;
    this.IsBalanceSheet=localStorage.getItem(Key_Name.IsBalanceSheet)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsBalanceSheet))):true;
    this.IsPaymentDetails=localStorage.getItem(Key_Name.IsPaymentDetails)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsPaymentDetails))):false;
    this.IsHsnGrouping=localStorage.getItem(Key_Name.IsHsnGrouping)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsHsnGrouping))):false;
    this.IsMRP=localStorage.getItem(Key_Name.IsMRP)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsMRP))):false;
    this.IsProductSize=localStorage.getItem(Key_Name.IsProductSize)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductSize))):false;
    this.IsProductModelNumber=localStorage.getItem(Key_Name.IsProductModelNumber)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductModelNumber))):false;
    this.IsProductColor=localStorage.getItem(Key_Name.IsProductColor)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductColor))):false;
    this.IsProductBrandName=localStorage.getItem(Key_Name.IsProductBrandName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductBrandName))):false;
    this.IsProductExpiryDate=localStorage.getItem(Key_Name.IsProductExpiryDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductExpiryDate))):false;
    this.IsProductManufactureDate=localStorage.getItem(Key_Name.IsProductManufactureDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductManufactureDate))):false;
    this.noShow = +localStorage.getItem(Key_Name.noOfPdfColumnSelected);
    this.checkForPdfShow = (localStorage.getItem(Key_Name.noOfPdfColumnSelected))?(this.noShow):0;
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
    this.colSpanNumber =(this.IsIndTypeJewellery)?11:6;
    this.colSpanNumber += this.noOfUIColumnSelected;
    //this.checkForPdfShow = this.getcheckforpdf();
    this.IsClickChequeImage = false;
  }
calculateGroupedDiscounts() {
  const discountSums: { percent: number, amount: number }[] = [];

  for (const product of this.transactionProductDetails?.productDetails || []) {
    const discounts = product.MultiDiscountOnSale || [];
    discounts.forEach((discount, index) => {
      if (!discountSums[index]) {
        discountSums[index] = { percent: discount.Discount, amount: 0 };
      }
      discountSums[index].amount += discount.Amount;
    });
  }

  this.groupedDiscounts = discountSums.map(d => ({
    percent: d.percent,
    amount: FunctionUtils.roundDecimal(d.amount, 2)
  }));
}


  setPage(page: number) {
    this.pager = this.pagerService.getPager(this.filterTransactions.length, page);
    this.pagedItems = this.filterTransactions.slice(this.pager.startIndex, this.pager.endIndex + 1);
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
  getAccountTransactions( sortOrder = Key_Name.descending, sortColumn = Key_Name.Transaction_Date, pageNumber = PageNo, rowCount = ROW_COUNT,
    transactionStartDate: Date = null, transactionEndDate: Date = null,) {
      const decryptedData = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
  const loggedInUserId: string = decryptedData.Id;
  const loggedInUserType: UserType = +decryptedData.UserType as UserType;

    if (pageNumber === 1 && !this.IsUpdate) {
      this.accountTransactionDetails = [];
      this.filterTransactions = [];
      if (!this.transactionDetails)
        this.message = this.stringUtility.loadingMessage;
      this.isLoading = true;
    }
    // this.allServices.GetBilling(transactionId, sortOrder, sortColumn, pageNumber, rowCount, retailerUserId, transactionStartDate, transactionEndDate).subscribe(
      this.allServices.GetBillingFirstView( sortOrder, sortColumn, pageNumber, rowCount, transactionStartDate, transactionEndDate).subscribe(
      data => {
        if (data.length > 0) {
          this.message = (pageNumber === 1 && !this.IsUpdate && !this.transactionDetails) ? this.stringUtility.waitingMessage : '';
          const proarry = [];
          this.logService.log('AccountComponent', 'getAccountTransactions()', 'onSuccess-', 'data-', data);
          map(data, (item) => {
            if (item) {
              proarry.push(new AccountTransactionDetailsFirstpage(item));
            }
          });
          this.isLoading = false;
           let filteredArray = proarry;
        if (loggedInUserType !== UserType.SuperAdmin) {
          filteredArray = proarry.filter(t => t.CreatedBy === loggedInUserId);
        }
        this.accountTransactionDetails = [...this.accountTransactionDetails, ...filteredArray];
          // this.accountTransactionDetails = [...this.accountTransactionDetails, ...proarry];
          this.message = '';
          // this.accountTransactionDetails.sort(this.functionUtils.sortTransactionsByDate);
          if (this.IsUpdate) {
            this.accountTransactionDetails.sort(this.functionUtils.sortTransactionsByDate);
            this.filterTransactions = [...this.accountTransactionDetails];
            this.IsUpdate = false;
            const pageNo = this.pager.currentPage || 1;
            this.setPage(pageNo);

          } else {
            if (!this.IsSearchTransaction) {
              this.filterTransactions = [...this.accountTransactionDetails];
              const pageNo = this.pager.currentPage || 1;
              this.setPage(pageNo);
            } else
              this.SearchTransaction();

            if (this.dataService.TransactionId && this.accountTransactionDetails.length) {
              this.onClickTransactionDetails(this.dataService.TransactionId);
              this.dataService.TransactionId = null;
              this.mPageNo = 1;

              this.getAccountTransactions();
              return true;
            }
            const totalRowCount = proarry[0].totalRowCount;
            let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
            if ((totalRowCount % ROW_COUNT) > 0) {
              ++totalPageCount;
            }
            if (++this.mPageNo <= totalPageCount) {
              this.getAccountTransactions( sortOrder, sortColumn, this.mPageNo, ROW_COUNT,  transactionStartDate, transactionEndDate);
            } else {
              this.accountTransactionDetails.sort(this.functionUtils.sortTransactionsByDate);
              this.filterTransactions = [...this.accountTransactionDetails];
              const pageNo = this.pager.currentPage || 1;
              this.setPage(pageNo);
              //Reset to 1 once fetched
              this.mPageNo = 1;
            }
          }
          this.logService.log('AccountComponent', 'getAccountTransactions()', 'onSuccess-', 'data in local array', this.accountTransactionDetails);
        } else {
          this.isLoading = false;
          this.message = (pageNumber === 1 && !this.IsUpdate) ? this.stringUtility.unAvailableMessage : '';
          this.logService.warn('AccountComponent', 'getAccountTransactions()', 'onSuccess-', 'data is empty')
        }


        return true;
      },
      error => {
        this.isLoading = false;
        this.logService.error('AccountComponent', 'getAccountTransactions()', 'onError-', 'error-', error);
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
  CloseSlNoModal() {
    this.ShowSlNoModalBtn.nativeElement.click();
  }
  showmore(index) {
    this.showmoreIndex = index;
  }
  onClickTransactionDetails(data, index = 0) {
    this.selectedIndex = index;
    this.getproductDetailsbyTranctionId(data,this.retailerUserType);

  }
  getAccountTransactionsById(transactionId = "0", sortOrder = Key_Name.descending, sortColumn = Key_Name.Transaction_Date, pageNumber = PageNo, rowCount = ROW_COUNT,
    retailerUserId = this.retailerUserType, transactionStartDate: Date = null, transactionEndDate: Date = null,) {
    this.IsEmiUpdate = true;
    this.allServices.GetBilling(transactionId, sortOrder, sortColumn, pageNumber, rowCount, retailerUserId, transactionStartDate, transactionEndDate).subscribe(
      data => {
        this.IsEmiUpdate = false;
        if (data.length > 0) {

          const proarry = [];
          this.logService.log('AccountComponent', 'getAccountTransactions()', 'onSuccess-', 'data-', data);
          map(data, (item) => {
            if (item) {
              proarry.push(new AccountTransactionDetails(item));
            }
          });
          this.transactionProductDetails = proarry[0];

          this.accountTransactionDetails[this.selectedIndex] = proarry[0];
          this.filterTransactions = this.accountTransactionDetails;
          this.setPage(1);


        }



        return true;
      },
      error => {
        this.IsEmiUpdate = false;
        this.logService.error('AccountComponent', 'getAccountTransactions()', 'onError-', 'error-', error);

        return throwError(error);
      });
  }


  getEmiDetails(transactionId: number = 0) {
    this.IsEmiUpdate = true;
    this.logService.log('AccountComponent', 'getEmiDetails()', 'transaction Id', transactionId)
    this.allServices.GetEMI(transactionId).subscribe(data => {
      if (data.length) {
        this.logService.log('AccountComponent', 'getEmiDetails()', 'response', data)
        const response = [];
        map(data, (item) => {
          response.push(new EmiDetails(item));
        });
        let IsPay = false;
        let proarry = [];
        response.forEach(emi => {
          let status = false;
          if (!IsPay)
            status = IsPay == (this.transactionProductDetails.Status !== 'Cancel' && (emi.PaymentSchedule === 'Due' || emi.PaymentSchedule === 'Over Due'))
          emi.IsPay = status;
          proarry.push(new EmiDetails(emi));
        });
        this.transactionProductDetails.EmiDetails = response;
        this.transactionProductDetails[this.selectedIndex].EmiDetails = response;
        this.filterTransactions = this.accountTransactionDetails;
        this.setPage(1);
        this.IsEmiUpdate = false;

      } else {

        this.logService.warn('AccountComponent', 'getEmiDetails()', 'empty response', data)
      }

    },
      error => {

        this.logService.error('AccountComponent', 'getEmiDetails()', 'error details', error)
      }
    )
  }


  openEmiPaymentModal(emiDetail) {

    this.IsEmiPayment = true;
    this.emiPaymentDetails = new EmiPaymentDetails();
    this.emiPaymentDetails.EmiDetails = { ...emiDetail };
    this.emiPaymentDetails.transactionId = this.transactionProductDetails.TransactionId;
    this.emiPaymentDetails.RetailerUserId = this.transactionProductDetails.RetailerUserId;
    this.emiPaymentDetails.transactionDate = this.transactionProductDetails.TransactionDate;
    this.emiPaymentDetails.UserId = (this.transactionProductDetails.RetailerUserId) ? this.transactionProductDetails.RetailerUserId : this.transactionProductDetails.CustmerId + '';
    this.emiPaymentDetails.previousBalance = null;
    setTimeout(() => {
      this.emiPaymentEleRef.openBillPaymentModal();
      this.IsOpenEmiModal = true;
    }, 100)

  }
  updateEmiPayment() {
    this.IsOpenEmiModal = false;
    this.IsUpdate = true;
    this.IsEmiPayment = false;
    this.IsEmiUpdate = true;
    this.getAccountTransactionsById(this.transactionProductDetails.TransactionId)
    //this.getEmiDetails(+this.transactionProductDetails.TransactionId)

  }
  onCancelEmiPayment() {
    this.IsOpenEmiModal = false;
  }
  closeTransactionDetails() {
    this.transactionDetails = false;
    this.IsEmiUpdate = false;
    this.transactionProductDetails = null;
    this.orgBankDetailsToShow = null;
    this.UpiDetailsToShow = null;
    this.selectedIndex = -1;
    // if (this.IsSearchTransaction) {
    //   this.filterTransactions = [...this.accountTransactionDetails];
    //   this.setPage(1);
    //   this.IsSearchTransaction = false;
    // }
  }
  onCancelTransaction() {
    this.isLoading = true;
    if (confirm('Do you want to cancel Transaction?')) {
      this.allServices.CancelTransaction(this.transactionProductDetails.TransactionId).subscribe(data => {
        this.logService.log('AccountComponent', ' onCancelTransaction()', 'onSuccess', data);
        this.alertUtility.successAlert('Transaction cancel successfully');
        this.IsUpdate = true;
        this.accountTransactionDetails = this.accountTransactionDetails.filter(data1 => data1.TransactionId !== this.transactionProductDetails.TransactionId);
        this.getproductDetailsbyTranctionId(this.transactionProductDetails.TransactionId);
        this.closeTransactionDetails();
        this.isLoading = false;
        return true;
      },
        error => {
          this.isLoading = false;
          this.logService.error('AccountComponent', ' onCancelTransaction()', 'onError', error)
          return throwError(error)
        });
    } else {

      this.isLoading = false;
      return false;
    }


  }




  SearchTransaction() {
    if (!this.searchTransactionTerm) {
      this.IsSearchTransaction = false;
      this.filterTransactions = [...this.accountTransactionDetails];
    } else {
      this.IsSearchTransaction = true;
      this.filterTransactions = [];
      this.filterTransactions = this.accountTransactionDetails.filter((item) => {
        return ((new RegExp(this.searchTransactionTerm, 'i').test(''+item.TransactionId)) || (new RegExp(this.searchTransactionTerm, 'i').test(item.CompanyName)) || (new RegExp(this.searchTransactionTerm, 'i').test(item.RetailerName)) || (new RegExp(this.searchTransactionTerm, 'i').test(item.RetailerUserId))
          // || (new RegExp(this.searchTransactionTerm, 'i').test(item.RetailerMobileNo)) || (new RegExp(this.searchTransactionTerm, 'i').test(item.RetailerEmailId))
          )

      });
    }
    this.setPage(1);
    if (!this.filterTransactions.length) {
      this.message = this.stringUtility.unAvailableMessage;
    } else
      this.message = '';


  }

  returnTransaction() {
    this.dataService.TransactionDetails = this.transactionProductDetails;
    this.router.navigate(['../returnTransaction'], { relativeTo: this.activedRouter });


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
        this.accountTransactionDetails = this.pagedItems = this.filterTransactions = [];
        this.httpCancelService.cancelPendingRequests();
        this.setPage(1);
        const startDate = this.toDate;
        const endDate = this.fromDate;
        this.mPageNo = 1;
        this.getAccountTransactions( Key_Name.descending, Key_Name.Transaction_Date, PageNo, ROW_COUNT,
         startDate, endDate);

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
      }
      else if (pageSize === PageSize.Size80) {
        return {
          columns: [[
            {
              text: 'Shipping Address',
              style: 'header',
              alignment: 'center',
              margin: [0, 2, 0, 3]
            },
            {
              text: (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName,
              style: 'smallHeader',
              
             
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

      }
      else {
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
                    text: (this.transactionProductDetails.ShipAddress.Address1 ? this.transactionProductDetails.ShipAddress.Address1 + ', ' : '') +
                    (this.transactionProductDetails.ShipAddress.Address2 ? this.transactionProductDetails.ShipAddress.Address2 + ', ' : '') +
                    (this.transactionProductDetails.ShipAddress.CityName ? this.transactionProductDetails.ShipAddress.CityName + ', ' : '')+
                    (this.transactionProductDetails.ShipAddress.DistrictName ? this.transactionProductDetails.ShipAddress.DistrictName + ', ' : '') +
                    (this.transactionProductDetails.ShipAddress.StateName ? this.transactionProductDetails.ShipAddress.StateName + ', ' : '') +
                    (this.transactionProductDetails.ShipAddress.CountryName ? this.transactionProductDetails.ShipAddress.CountryName : '') +
                    (this.transactionProductDetails.ShipAddress.Pin ? ', '+ this.transactionProductDetails.ShipAddress.Pin : ''),     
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
    const pdfName:string = 'Sale_invoice_'+this.transactionProductDetails.TransactionId+'.pdf';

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
        fit:[75,75],
        alignment: 'center',
      }:{};
    return obj;
  }
  getBalanceSheetObj(pageSize: string): any {
    // const currentTotal = (this.transactionProductDetails.BalanceMaintain && this.transactionProductDetails.BalanceMaintain.Previous_Balance != null) ?
    //                       (this.transactionProductDetails.BalanceMaintain.Previous_Balance + this.transactionProductDetails.TotalAmount) : this.transactionProductDetails.TotalAmount;
    const currentTotal = (this.transactionProductDetails.BalanceMaintain.CURRENTTOTAL)?this.transactionProductDetails.BalanceMaintain.CURRENTTOTAL:0;
    const currentTotalBalance = (this.transactionProductDetails.BalanceMaintain && this.transactionProductDetails.BalanceMaintain.Latest_payment != null) ?
      (currentTotal - this.transactionProductDetails.BalanceMaintain.Latest_payment) : currentTotal;

    if (pageSize === PageSize.SizeA4) {
      if (this.transactionProductDetails.BillingUserType != BillingUserType.Retailer || this.transactionProductDetails.BalanceMaintain == null) return null;

      const balanceDetailsObj = {
        margin: [0, 5, 10, 0],
        columns: [

          {
            width: 150,
            alignment: 'left',
            columns: [[{
              text: 'BAL Before Last PMT: ',
            },
            {
              text: 'Last Payment: ',
            },
            {
              text: 'Last Payment Date: '
            },
            {
              text: 'Current Total: ',
            },
            {
              text: 'Previous Balance: ',
            },
            {
              text: 'Last Bill Amount: ',
            },
            {
              text: 'Current Payment: ',
            },
            {
              text: 'Current Total Balance: ',
            },


            ]]

          },
          {
            width: '*',
            alignment: 'left',
            columns: [[{
              text: (this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt != null) ?
                (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt.toFixed(2) + ' Dr') : ' '
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.LastPayment != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastPayment.toFixed(2) + ' Cr') : '',
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.LastPaymentDate != null) ? (this.datePipe.transform(this.transactionProductDetails.BalanceMaintain.LastPaymentDate, "medium")) : ''
            },
            {
              text: this.currency + currentTotal.toFixed(2),
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.Previous_Balance != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Previous_Balance.toFixed(2) + ' Dr') : '',
            },

            {
              text: (this.transactionProductDetails.BalanceMaintain.LastBillAmount != null) ? this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastBillAmount.toFixed(2) : '',
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.Latest_payment != null) ?
                (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Latest_payment.toFixed(2) + ' Cr') : '',
            },
            {
              text: this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr',
            },


            ]]

          }

        ],
      }
      return {
        margin: [0, 2, 0, 5],
        columns: [[
          {

            table: {

              widths: [100 + '%'],
              body: [
                [
                  {
                    // style:"tableA4Header",
                    text: '',

                  },

                ]
              ]
            },
            layout: 'noBorders'
          },

          balanceDetailsObj
        ]]

      }

    } else if (pageSize === PageSize.SizeA5) {
      const emptyRow = [{ text: ' ', border: [true, false, true, false], style: 'smallText', colSpan: 8 },
        '', '', '', '', '', '', ''
      ];
      let row1: any;
      let row2: any;
      let row3: any;
      row1 = emptyRow;
      row2 = emptyRow;
      row3 = emptyRow;
      if (this.transactionProductDetails.BillingUserType === BillingUserType.Retailer) {
        if (this.transactionProductDetails.BalanceMaintain) {
          row1 = [
            {
              border: [true, true, false, true],
              text: (this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt != null) ? ('BAL BEFORE LAST PMT: ' + this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt.toFixed(2) + ' Dr') : 'BAL BEFORE LAST PMT: ',
              colSpan: 2, alignment: 'center',
              style: 'paymentText'
            }, '',
            {
              colSpan: 3,
              style: 'paymentText',
              columns: [[{
                text: (this.transactionProductDetails.BalanceMaintain.LastPayment != null) ? ('* LAST PMT: ' + this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastPayment.toFixed(2) + ' Cr') : '*LAST PMT: ',

              },
              {
                text: (this.transactionProductDetails.BalanceMaintain.LastPaymentDate != null) ? ('* DT. ' + this.datePipe.transform(this.transactionProductDetails.BalanceMaintain.LastPaymentDate, "medium")) : '* DT.'
              }

              ]]
              ,
            }, '', '',
            {
              text: 'CURRENT TOTAL: ' + this.currency + currentTotal.toFixed(2),
              border: [false, true, true, true],
              colSpan: 3,

              style: 'paymentText'
            }, '', ''
          ];
          row2 = [
            {
              border: [true, true, false, true],
              text: (this.transactionProductDetails.BalanceMaintain.Previous_Balance != null) ? ('PREV. BAL: ' + this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Previous_Balance.toFixed(2) + ' Dr') : 'PREV. BAL: ',
              colSpan: 2,
              alignment: 'center',
              style: 'paymentText'
            }, '',
            {
              text: (this.transactionProductDetails.BalanceMaintain.LastBillAmount != null) ? 'LAST BILLED AMT: ' + this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastBillAmount.toFixed(2) : 'LAST BILLED AMT: ',
              colSpan: 3,
              alignment: 'center',
              style: 'paymentText'
            }, '', '',
            {
              text: (this.transactionProductDetails.BalanceMaintain.Latest_payment != null) ?
                ('CURRENT PMT: ' + this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Latest_payment.toFixed(2) + ' Cr') : 'CURRENT PMT: ',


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
              text: 'CURRENT TOTAL BAL: ' + this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr',

              border: [false, true, true, true],
              colSpan: 3,
              style: 'paymentText'
            }, '', ''
          ];
          //   retailerBalanceDetails.row1=row1
        }

      }
      return {
        row1: row1,
        row2: row2,
        row3: row3,
      }

    }else if (pageSize === PageSize.Size80){
      if (this.transactionProductDetails.BillingUserType != BillingUserType.Retailer || this.transactionProductDetails.BalanceMaintain == null) return null;

      const balanceDetailsObj = {
        margin: [0, 5, 2, 0],
        columns: [
          [
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'BAL Before Last PMT: ',

                },
                {
                  text: (this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt != null) ? this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt.toFixed(2) : null,
                 
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'Last PMT: ',
                },
                {
                  text: (this.transactionProductDetails.BalanceMaintain.LastPayment != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastPayment.toFixed(2) + ' Cr') : null,
                 
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'Last PMT DT: ',
                  
                },
                {
                  margin: [2, 0, 2, 0],
                  text: (this.transactionProductDetails.BalanceMaintain.LastPaymentDate != null) ? (this.datePipe.transform(this.transactionProductDetails.BalanceMaintain.LastPaymentDate, "medium")) : null,
                  
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'Current Total: ',
                 
                },
                {
                  margin: [2, 0, 2, 0],
                  text: this.currency + currentTotal.toFixed(2),
                 
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'PREV. BAL: ',
                 
                },
                {
                  margin: [2, 0, 2, 0],
                  text: (this.transactionProductDetails.BalanceMaintain.Previous_Balance != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Previous_Balance.toFixed(2) + ' Dr') : null,
                 
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'Last Billed AMT: ',
                 
                },
                {
                  margin: [2, 0, 2, 0],
                  text: (this.transactionProductDetails.BalanceMaintain.LastBillAmount != null) ? this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastBillAmount.toFixed(2) : null,
                 
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'Current PMT: ',
                 
                },
                {
                  margin: [2, 0, 2, 0],
                  text: (this.transactionProductDetails.BalanceMaintain.Latest_payment != null) ?
                    (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Latest_payment.toFixed(2) + ' Cr') : null,
                 
                },
              ]
            },
            {

              style: 'subTotalText',
              columns: [
                {
                  text: 'Current Total BAL: ', 
                },
                {
                  text: this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr',
                  
                },
              ]
            },
          ]
        ],
      }

      return {
        margin: [0, 2, 0, 5],
        columns: [[
          {

            table: {

              widths: [100 + '%'],
              body: [
                [
                  {
                    // style:"tableA4Header",
                    text: '',

                  },

                ]
              ]
            },
            layout: 'noBorders'
          },

          balanceDetailsObj
        ]]

      }
    }else if (pageSize === PageSize.SizeA4L) {
      if (this.transactionProductDetails.BillingUserType != BillingUserType.Retailer || this.transactionProductDetails.BalanceMaintain == null) return null;

      const balanceDetailsObj = {
        margin: [0, 5, 10, 0],
        columns: [

          {
            width: 150,
            alignment: 'left',
            columns: [[{
              text: 'BAL Before Last PMT: ',
            },
            {
              text: 'Last Payment: ',
            },
            {
              text: 'Last Payment Date: '
            },
            {
              text: 'Current Total: ',
            },
            {
              text: 'Previous Balance: ',
            },
            {
              text: 'Last Bill Amount: ',
            },
            {
              text: 'Current Payment: ',
            },
            {
              text: 'Current Total Balance: ',
            },


            ]]

          },
          {
            width: '*',
            alignment: 'left',
            columns: [[{
              text: (this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt != null) ?
                (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt.toFixed(2) + ' Dr') : ' '
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.LastPayment != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastPayment.toFixed(2) + ' Cr') : '',
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.LastPaymentDate != null) ? (this.datePipe.transform(this.transactionProductDetails.BalanceMaintain.LastPaymentDate, "medium")) : ''
            },
            {
              text: this.currency + currentTotal.toFixed(2),
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.Previous_Balance != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Previous_Balance.toFixed(2) + ' Dr') : '',
            },

            {
              text: (this.transactionProductDetails.BalanceMaintain.LastBillAmount != null) ? this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastBillAmount.toFixed(2) : '',
            },
            {
              text: (this.transactionProductDetails.BalanceMaintain.Latest_payment != null) ?
                (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Latest_payment.toFixed(2) + ' Cr') : '',
            },
            {
              text: this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr',
            },


            ]]

          }

        ],
      }
      return {
        margin: [0, 2, 0, 5],
        columns: [[
          {

            table: {

              widths: [100 + '%'],
              body: [
                [
                  {
                    // style:"tableA4Header",
                    text: '',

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
     else {
      if (this.transactionProductDetails.BillingUserType != BillingUserType.Retailer || this.transactionProductDetails.BalanceMaintain == null) return null;

      const balanceDetailsObj = {
        margin: [0, 5, 0, 0],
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
                  text: (this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt != null) ? this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.BalBeforeLastPmt.toFixed(2) : null,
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
                  text: (this.transactionProductDetails.BalanceMaintain.LastPayment != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastPayment.toFixed(2) + ' Cr') : null,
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
                  text: (this.transactionProductDetails.BalanceMaintain.LastPaymentDate != null) ? (this.datePipe.transform(this.transactionProductDetails.BalanceMaintain.LastPaymentDate, "medium")) : null,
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
                  text: this.currency + currentTotal.toFixed(2),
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
                  text: (this.transactionProductDetails.BalanceMaintain.Previous_Balance != null) ? (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Previous_Balance.toFixed(2) + ' Dr') : null,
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
                  text: (this.transactionProductDetails.BalanceMaintain.LastBillAmount != null) ? this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.LastBillAmount.toFixed(2) : null,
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
                  text: (this.transactionProductDetails.BalanceMaintain.Latest_payment != null) ?
                    (this.currency + ' ' + this.transactionProductDetails.BalanceMaintain.Latest_payment.toFixed(2) + ' Cr') : null,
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
                  text: this.currency + ' ' + currentTotalBalance.toFixed(2) + ' Dr',
                  width: 69,
                },
              ]
            },
          ]
        ],
      }

      return {
        margin: [0, 2, 0, 5],
        columns: [[
          {

            table: {

              widths: [100 + '%'],
              body: [
                [
                  {
                    // style:"tableA4Header",
                    text: '',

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

  getReverseAmountDetails(pageSize: string) {
    if (pageSize === PageSize.SizeA5) {
      if (this.transactionProductDetails.ReverseTax <= 0)
        return [{ border: [true, false, true, false], text: '', colSpan: 8 }, '', '', '', '', '', '', ''];

      const reverseDetails = {
        style: 'smallText',
        colSpan: 8,
        alignment: 'right',
        margin: [5, 5],
        columns: [[
          {
            text: 'NOTE :This bill contains reverse GST charge of ' + this.currency + ' ' + this.transactionProductDetails.ReverseTax.toFixed(2) +
              ' Its the customers responsibility to pay the reverse charge to the Govt.'
          }
        ]]
      }
      return [
        reverseDetails, '', '', '', '', '', '', ''
      ]
    } else {
      if (this.transactionProductDetails.ReverseTax <= 0) return null;
      const reverseDetails = {
        style: 'subTotalText',
        alignment: 'right',
        margin: [5, 5],
        columns: [[
          {
            text: 'NOTE :This bill contains reverse GST charge of ' + this.currency + ' ' + this.transactionProductDetails.ReverseTax.toFixed(2) +
              ' Its the customers responsibility to pay the reverse charge to the Govt.'
          }
        ]]
      }
      return reverseDetails;
    }

  }
  getTotalDiscountAmountDetails(pageSize: string) {
    if (pageSize === PageSize.SizeA5) {
      if (this.transactionProductDetails.DiscountOnTotal <= 0)
        return [{ border: [true, false, true, false], text: '', colSpan: 8 }, '', '', '', '', '', '', ''];

      const TotalDiscountAmountDetails = {
        style: 'smallText',
        colSpan: 8,
        alignment: 'right',
        margin: [5, 5],
        columns: [[
          {
            text: 'You saved ' + this.currency + ' ' + this.transactionProductDetails.DiscountOnTotal.toFixed(2) +
              ' ! Thanks for shopping with us!'
          }
        ]]
      }
      return [
        TotalDiscountAmountDetails, '', '', '', '', '', '', ''
      ]
    } else {
      if (this.transactionProductDetails.DiscountOnTotal <= 0) return null;
      const TotalDiscountAmountDetails = {
        style: 'subTotalText',
        alignment: 'right',
        margin: [5, 5],
        columns: [[
          {
             text: 'You saved ' + this.currency + ' ' + this.transactionProductDetails.DiscountOnTotal.toFixed(2) +
              ' ! Thanks for shopping with us!'
          }
        ]]
      }
      return TotalDiscountAmountDetails;
    }

  }

  async getInvoiceContent(pageSize: string) {
    const OrgAddress = this.transactionProductDetails.OrgAddress.Address1 + ', ' + this.transactionProductDetails.OrgAddress.Address2 + ', ' + this.transactionProductDetails.OrgAddress.CityName + ', ' + this.transactionProductDetails.OrgAddress.DistrictName + ', ' + this.transactionProductDetails.OrgAddress.StateName + ', ' + this.transactionProductDetails.OrgAddress.Pin + ', \n' + this.transactionProductDetails.OrgAddress.CountryName;
    const orgGstNo =(this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '';
    const orgMobileNo ='Mobile: ' + this.transactionProductDetails.OrgPhone;
    const orgEmail = (this.transactionProductDetails.OrgEmail) ? ('eMail: ' + this.transactionProductDetails.OrgEmail):'';
    const logowidth = (this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 60+'%':100+'%';
    const showlogo = (this.IsShowOrgLogo)?{
      width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)?  40+'%':0+'%',
      columns:[[
        await this.getOrgLogoImage(),
      ]],
      alignment: 'center',
      margin: [0, 15, 5, 0],
    }:'';
    const ShowTaxable = (this.transactionProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const TAxaleAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.TotalTaxableAmt.toFixed(2):this.transactionProductDetails.Sub_Total.toFixed(2);
    const DiscountShow = (this.transactionProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.DiscountOnBill.toFixed(2):this.transactionProductDetails.DiscountOnTotal.toFixed(2);
    const orgName = (this.transactionProductDetails.IsTaxable) ?
      this.transactionProductDetails.OrgName :((this.IsOrgShortName)?
      (
      ((this.transactionProductDetails.OrgShortName) ?this.transactionProductDetails.OrgShortName : this.transactionProductDetails.OrgName))
        :this.transactionProductDetails.OrgName);
    const retailerAddress = (this.transactionProductDetails.RetailerUserId) ?
      ((this.transactionProductDetails.IsTaxable) ?
        (
          (this.transactionProductDetails.RetailerAddress.Address1 ? this.transactionProductDetails.RetailerAddress.Address1 + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.Address2 ? this.transactionProductDetails.RetailerAddress.Address2 + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ', ' : '')+
                              (this.transactionProductDetails.RetailerAddress.DistrictName ? this.transactionProductDetails.RetailerAddress.DistrictName + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.StateName ? this.transactionProductDetails.RetailerAddress.StateName + ', ' : '') +
                              (this.transactionProductDetails.RetailerAddress.CountryName ? this.transactionProductDetails.RetailerAddress.CountryName : '') +
                              (this.transactionProductDetails.RetailerAddress.Pin ? ', '+ this.transactionProductDetails.RetailerAddress.Pin : '')
        ) :
        (
          (this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ', ' : '')+
          this.transactionProductDetails.RetailerAddress.StateName
        )) : '';
    //   (!this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.PlaceofSupplyName:'';
    if (pageSize === PageSize.Size58) {
      return {
        pageSize: ThermalPrinterPageSize,
        pageOrientation: PageOrientation.portrait,

        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [2, 10, 2, 10],
        content: [
          {
            text: (this.transactionProductDetails.IsTaxable) ? Messsage.TaxInvoice : '',
            bold: true,
            fontSize: 8,
            alignment: 'left',

            margin: [0, 0, 0, 10]
          },
          {
            text: 'Invoice',
            bold: true,
            fontSize: 14,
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
                {
                  text: orgName.toUpperCase(),
                  style: 'header',
                  alignment: 'center',

                },
                {
                  text: (this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '',
                  style: 'smallText',

                },
                {
                  text: (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ', ' : '') +
                  (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ', ' : ''),
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName + ', ' : '') +
                  (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ', ' : ''),
                  style: 'smallText',
                },

                {
                  text: (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ', ' : '')+
                  (this.transactionProductDetails.OrgAddress.Pin ? ', '+this.transactionProductDetails.OrgAddress.Pin : '')+
                  (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName + ', ' : ''),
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
                  text: 'Transaction Id: ' + this.transactionProductDetails.TransactionId,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text: 'Bill Date: ' + this.datePipe.transform(new Date(this.transactionProductDetails.TransactionDate), "medium"),
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },
                {
                  text: (this.transactionProductDetails.OrderNo) ? 'Order No: ' + this.transactionProductDetails.OrderNo : '',
                  style: 'smallText',
                  bold: true,
                },
                {
                  text: (this.transactionProductDetails.OrderDate) ? ('Order Date: ' + this.datePipe.transform(this.transactionProductDetails.OrderDate, "mediumDate")) : '',
                  style: 'smallText',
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
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable) ? (
                    (this.transactionProductDetails.RetailerAddress.Address1 ? this.transactionProductDetails.RetailerAddress.Address1 + ', ' : '') +
                    (this.transactionProductDetails.RetailerAddress.Address2 ? this.transactionProductDetails.RetailerAddress.Address2 + ', ' : '')
                  ) : null,
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable) ?
                    ((this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ', ' : '')+
                    (this.transactionProductDetails.RetailerAddress.DistrictName ? this.transactionProductDetails.RetailerAddress.DistrictName :""))
                     : retailerAddress,
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.PlaceofSupplyName && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'Place Of Supply:' + this.transactionProductDetails.PlaceofSupplyName : '',
                  style: 'smallText',
                },

                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable) ? (
                    (this.transactionProductDetails.RetailerAddress.StateName ? this.transactionProductDetails.RetailerAddress.StateName +', ' : '') +
                    (this.transactionProductDetails.RetailerAddress.CountryName ? this.transactionProductDetails.RetailerAddress.CountryName : '') +
                    (this.transactionProductDetails.RetailerAddress.Pin  ? ', '+ this.transactionProductDetails.RetailerAddress.Pin : '')
                    ) : null,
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
                (this.IsShippingAddress)?this.shipAddressDetails(pageSize):'',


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
          this.getExchangeProdObject(pageSize),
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
            margin: [5, 5, 5, 5]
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
                text: "- "+ this.currency + this.transactionProductDetails.Total_Discount.toFixed(2),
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
                text:  this.transactionProductDetails.TDS != 0 ? 'TDS:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: this.transactionProductDetails.TDS != 0 ? '-' + this.currency + ' ' + this.transactionProductDetails.TDS.toFixed(2) : '',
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
          //       text: '- '+this.currency + ' ' + this.transactionProductDetails.Total_Discount.toFixed(2),
          //       width: 69,
          //     },
          //   ]
          // },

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
                text: (+DiscountAmt > 0)? '- ' + this.currency + ' ' + DiscountAmt : '',
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text:  this.transactionProductDetails.TCS != 0 ? 'TCS:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: this.transactionProductDetails.TCS != 0 ?  this.currency + ' ' + this.transactionProductDetails.TCS.toFixed(2) : '',
                width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.TotalExchangeAmount) ? 'Exchange Cost:' : '',
                width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.TotalExchangeAmount) ? '- ' + this.currency + ' ' + this.transactionProductDetails.TotalExchangeAmount.toFixed(2) : '',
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
                text: this.currency + ' ' + this.transactionProductDetails.Balance.toFixed(2),
                style: 'smallHeader',
                fontSize: 8,
                width: 75,
              },

            ]
          },
          //...this.getHsnByTaxDetails(pageSize),
          this.getTotalDiscountAmountDetails(pageSize),
          this.getReverseAmountDetails(pageSize),
          /*
          {

            text: '==============',
            alignment: 'right',
            bold: true,
            fontSize: 10,
            margin: [5, 10, 5, 5]


          },
          */
          (this.IsBalanceSheet)?this.getBalanceSheetObj(pageSize):'' ,

          this.getPaymentdetailsObj(pageSize),
          this.getEmiDetailsObj(pageSize),
          (this.IsBankDetails)? this.getOrgBankDetails(pageSize):'',
          (this.IsUPIQR)? this.getUpiDetails(pageSize):'',
          this.getAdditionalDetails(pageSize),

          (this.IsAuthorizedSignature)? await this.getSignImage():'',
          {
            columns: [
              (this.IsDetailsQR)?
                ({
                margin: [0, 10, 0, 0],
                qr: this.transactionProductDetails.TransactionId,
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

            ]]
          },

          // ---------------------------------------
          {
            text: (this.transactionProductDetails.OrgReturnPolicy) ? ('*Terms & Conditions:' + this.transactionProductDetails.OrgReturnPolicy) : '',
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
                //  fit:100,
                alignment: 'center',
              },
              {
          
                text: ['  Smaket Solutions Pvt. Ltd. \n  https://smaket.ai \n eMail: info@smaketsolutions.com'],
                // style: 'smallfooter',
                width: '*',
                fontSize: 7,
                // decoration: 'underline',
                alignment: 'center',
                // margin: [0, 7, 0, 0],
          
          
              },
            ]]
          }:'',
        ],

        info: {
          title: 'smaket solutions',
          author: this.transactionProductDetails.DistributerName,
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
    } else if (pageSize === PageSize.SizeA4) {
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
                columns:[
                  {
                    width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)?  40+'%':0+'%',
                    columns:[[
                        await this.getOrgLogoImage(),
                    ]],
                    alignment: 'center',
                    margin: [0, 14, 0, 10],
                  },
               { 
                columns: [[
                  {

                    width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 60+'%':100+'%',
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
                      text: (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ', ' : '') +
                      (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ', ' : '') +
                      (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName+ ', ' : '')+
                      (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ', ' : '') +
                      (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ',\n' : '') +
                      (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName : '') +
                      (this.transactionProductDetails.OrgAddress.Pin  ? ', '+this.transactionProductDetails.OrgAddress.Pin : ''),             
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

                ]]}]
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
                                  text: (this.transactionProductDetails.IsTaxable) ? 'TAX INVOICE' : 'INVOICE',
                                  bold: true,
                                  fontSize: 14,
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
                              text: 'Invoice No:'
                            },
                            {
                              text: 'Invoice Date:'
                            },
                            {
                              text: (this.transactionProductDetails.OrderNo) ?'Order No:' : '',
                            },
                            {
                              text: (this.transactionProductDetails.OrderDate) ?'Order Date:' : '',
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
                              text: this.transactionProductDetails.TransactionId
                            },
                            {
                              text: this.datePipe.transform(new Date(this.transactionProductDetails.TransactionDate), "medium")
                            },
                            {
                              text: (this.transactionProductDetails.OrderNo) ? this.transactionProductDetails.OrderNo : ''
                            },
                            {
                              text: (this.transactionProductDetails.OrderDate) ? this.datePipe.transform(new Date(this.transactionProductDetails.OrderDate), "mediumDate") : '',
                            },
                            {
                              style: 'rowBottomMargin',
                              columns: [
                                {
                                  text: this.transactionProductDetails.DistributerName,

                                  // width: 140,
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

                            // width: 160,
                          },
                        ]

                      }
                    ]
                  },
                  {
                    columns: [
                      {
                        width: 30 + '%',
                        text: (this.transactionProductDetails.PlaceofSupplyName && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'Place Of Supply:' : ''
                      },
                      {
                        width: 70 + '%',
                        text: (this.transactionProductDetails.PlaceofSupplyName && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.transactionProductDetails.PlaceofSupplyName : '',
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

                            // width: 160,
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
                            text: (this.transactionProductDetails.ShipAddress && this.transactionProductDetails.ShipAddress.StateId && this.IsShippingAddress) ? 'SHIP TO' : ' ',

                          },

                        ]
                      ]
                    },
                    layout: 'noBorders'
                  },

                  (this.IsShippingAddress)?this.shipAddressDetails(pageSize):'',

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
            columns: [
              {
                width: 40,
                text: 'S.NO'

              },
              {
                width: '*',
                text: 'ITEMS'
              },
              (this.IsLenthWidthColShow) ?{
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: 'L & W'
              }:{width: 0, text: ''},
              (this.IsLenthWidthColShow) ?{
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: 'SQFT'
              }:{width: 0, text: ''},
              {
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 80,
                alignment: 'center',
                text: 'QUANTITY'
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 70 : 80,
                alignment: 'center',
                text: 'RATE'
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 60 : 1,
                alignment: 'center',
                text: (this.transactionProductDetails.IsTaxable) ? 'Taxable Amount' : ''
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 1,
                alignment: 'center',
                text: (this.transactionProductDetails.IsTaxable) ? 'TAX' : ''
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 80 : 90,
                alignment: 'right',
                text: 'TOTAL'
              }
            ]
          },
          this.getProductDetailsObject(pageSize),
          this.getExchangeProdObject(pageSize),
          this.getServicesDetailsObject(pageSize),

          {
            style: 'smallText',
            margin: [0, 15, 0 , 0],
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
                    text: "Item Disc:  -" + this.currency + this.transactionProductDetails.Total_Discount.toFixed(2),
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
            style: 'smallText',
            // margin: [0, 15],
            columns: [
              {
                width: 60 + '%',

                columns: [[

                  (this.IsBalanceSheet)?this.getBalanceSheetObj(pageSize):'' ,

                ]]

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
                            text: this.transactionProductDetails.TDS != 0 ? 'TDS: ' : '',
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
                          text: (+DiscountAmt > 0)? DiscountShow:'',
                        },
                        {
                          text: this.transactionProductDetails.TCS != 0 ? 'TCS: ' : '',
                        },
                        {
                          text: (this.transactionProductDetails.TotalExchangeAmount) ? 'Exchange Cost: ' : ''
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
                          // {
                          // text: this.currency + TAxaleAmt
                          // },
                          {
                            text: this.transactionProductDetails.TDS !=0 ?  '- ' +this.currency+' '+ this.transactionProductDetails.TDS.toFixed(2) : '',
                          },
                        // {
                        //   text: '- ' +this.currency+' '+ this.transactionProductDetails.Total_Discount.toFixed(2),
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
                          text: (+DiscountAmt > 0)? '- ' + this.currency + ' ' + DiscountAmt : '',
                        },
                        {
                          text: this.transactionProductDetails.TCS != 0 ?  '- ' +this.currency+' '+ this.transactionProductDetails.TCS.toFixed(2) : '',
                        },
                        {
                          text: (this.transactionProductDetails.TotalExchangeAmount) ? '- ' + this.currency + ' ' + this.transactionProductDetails.TotalExchangeAmount.toFixed(2) : '',
                        },
                        {
                          text: this.currency + ' ' + this.transactionProductDetails.Round_OFF.toFixed(2),
                        },
                        {
                          text: this.currency + this.transactionProductDetails.TotalAmount.toFixed(2)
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
                  {
                    columns: [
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
                            text: this.currency + this.transactionProductDetails.Balance.toFixed(2)
                          }
                        ]]
                      }
                    ]
                  },
                  this.getTotalDiscountAmountDetails(pageSize),
                  this.getReverseAmountDetails(pageSize),

                ]]

              }
            ]
          },
          (this.IsHsnGrouping)?([...this.getHsnByTaxDetails(pageSize)]):'',
          {
            style: 'smallText',
            margin: [0, 15],
            columns: [
              {
                width: 60 + '%',

                columns: [[



                  {
                    columns: [
                      {
                        width: 60 + '%',
                        columns: [[
                          (this.IsBankDetails)? this.getOrgBankDetails(pageSize):''
                        ]]

                      },
                      {
                        width: 40 + '%',
                        columns: [[
                          (this.IsUPIQR)? this.getUpiDetails(pageSize):''
                        ]]
                      }
                    ]
                  },
                  {
                    columns: [[
                      {

                        table: {
                          widths: [100 + '%'],
                          body: [
                            [
                              {
                                style: (this.transactionProductDetails.OrgReturnPolicy) ? "tableA4Header" : '',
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
                margin: [5, 0, 0, 0],
                columns: [[



                  this.getPaymentdetailsObj(pageSize),
                  this.getEmiDetailsObj(pageSize),
                  this.getAdditionalDetails(pageSize),
                  (this.IsAuthorizedSignature)? await this.getSignImage():'',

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
                (this.IsDetailsQR)?
                ({
                    qr: this.transactionProductDetails.TransactionId,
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
            text: Messsage.ComputerGeneratedMsg,
            alignment: 'center',
            margin: [0, 10, 0, 0]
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
    }else if (pageSize === PageSize.Size80) {
      return {
        pageSize: ThermalPrinter80PageSize,
        pageOrientation: PageOrientation.portrait,

        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [2, 3, 2, 3],
        content:
         [
          {
            text: (this.transactionProductDetails.IsTaxable) ? Messsage.TaxInvoice : '',
            bold: true,
            fontSize: 7,
            alignment: 'left',

            margin: [0, 0, 0, 0]
          },
          {
            text: 'Invoice',
            bold: true,
            fontSize: 14,
            alignment: 'center',
            decoration: 'underline',
            margin: [0, 0, 0, 3]
          },
          this.IsShowOrgLogo?{
            margin: [0, 0, 0, 3],
            alignment: 'center',
            columns: [
                
                await this.getOrgLogoImage(),
            ]
          }:'',
          {

            alignment: 'left',
            margin: [0, 0, 0, 3],
            columns: [

              [
                  {
                  text: orgName.toUpperCase(),
                  style: 'header',
                  alignment: 'center',
                  bold: true,

                },
                {
                  text: (this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '',
                  style: 'smallText',
                  alignment: 'center',

                },
                {
                  text: (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ', ' : '') +
                  (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ', ' : ''),
                  style: 'smallText',
                  alignment: 'center',
                },
                {
                  text: (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName + ', ' : '') +
                  (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ', ' : ''),
                  style: 'smallText',
                  alignment: 'center',
                },

                {
                  text: (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ', ' : '')+
                  (this.transactionProductDetails.OrgAddress.Pin ? ', '+this.transactionProductDetails.OrgAddress.Pin : '')+
                  (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName + ', ' : ''),
                  style: 'smallText',
                  alignment: 'center',
                },

                {
                  text:'Mob No : '+ this.transactionProductDetails.OrgPhone,
                  style: 'smallText',
                  alignment: 'center',
                },
                {
                  columns: [
                    {
                      text:'Email : '+ this.transactionProductDetails.OrgEmail,
                      style: 'smallText',
                      alignment: 'center',
                      margin: [0, 0, 0, 2],
                      width: 195
                    },
                  ]
                },
                { text: '---------------------------------------------------------'},
               
                {
                  text: 'Transaction Id: ' + this.transactionProductDetails.TransactionId,
                  style: 'smallText',
                  bold: true,
                },
                {
                  text: 'Bill Date: ' + this.datePipe.transform(new Date(this.transactionProductDetails.TransactionDate), "medium"),
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },
                {
                  text: (this.transactionProductDetails.OrderNo) ? 'Order No: ' + this.transactionProductDetails.OrderNo : '',
                  style: 'smallText',
                  fontSize: 7,
                  bold: true,
                },
                {
                  text: (this.transactionProductDetails.OrderDate) ? ('Order Date: ' + this.datePipe.transform(this.transactionProductDetails.OrderDate, "mediumDate")) : '',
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
            margin: [0, 0, 0, 3],
            columns: [
             {
            columns: [
              [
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
                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable) ? (
                    (this.transactionProductDetails.RetailerAddress.Address1 ? this.transactionProductDetails.RetailerAddress.Address1 + ', ' : '') +
                    (this.transactionProductDetails.RetailerAddress.Address2 ? this.transactionProductDetails.RetailerAddress.Address2 + ', ' : '')
                    ) : null,
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable) ?
                    (
                      (this.transactionProductDetails.RetailerAddress.CityName ? this.transactionProductDetails.RetailerAddress.CityName + ', ' : '')+
                    (this.transactionProductDetails.RetailerAddress.DistrictName ? this.transactionProductDetails.RetailerAddress.DistrictName :"")
                      ) : retailerAddress,
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.PlaceofSupplyName && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'Place Of Supply:' + this.transactionProductDetails.PlaceofSupplyName : '',
                  style: 'smallText',
                },
                {
                  text: (this.transactionProductDetails.RetailerUserId && this.transactionProductDetails.IsTaxable) ? (
                    (this.transactionProductDetails.RetailerAddress.StateName ? this.transactionProductDetails.RetailerAddress.StateName +', ' : '') +
                    (this.transactionProductDetails.RetailerAddress.CountryName ? this.transactionProductDetails.RetailerAddress.CountryName : '') +
                    (this.transactionProductDetails.RetailerAddress.Pin  ? ', '+ this.transactionProductDetails.RetailerAddress.Pin : '')
                    ) : null,
                  style: 'smallText',
                },

                {
                  text:'Mob No : '+  this.transactionProductDetails.RetailerMobileNo,
                  style: 'smallText',
                },
                {
                  columns: [
                    {
                      text: (this.transactionProductDetails.RetailerEmailId) ? 'Email : '+ this.transactionProductDetails.RetailerEmailId : null,
                      style: 'smallText',
                      width: 195,
                    }
                  ]

                },
                [
               (this.IsShippingAddress)?this.shipAddressDetails(pageSize):'',
                ],
              ],
            ],
          }
          ]
          },
         { text: '---------------------------------------------------------',},
          this.getTransactionDetailsHeader(),
          { text: '---------------------------------------------------------',},
          this.getProductDetailsObject(pageSize),
          this.getExchangeProdObject(pageSize),
          this.getServicesDetailsObject(pageSize),
          {
            text: '================================================',
            alignment: 'right',
            bold: true,
            fontSize: 7,
          },
          (!this.transactionProductDetails.IsTaxable)?{
            text: 'Total Item: ' + this.transactionProductDetails.Total_Item,
            alignment: 'left',
            bold: true,
            fontSize: 8,
            margin: [5, 5, 5, 5]


          }:'',
          (this.transactionProductDetails.IsTaxable)?{
            style: 'subTotalText',
            stack: [,
              {
            columns: [
              {
                width: '25%', 
                text: 'Total Item: ' + this.transactionProductDetails.Total_Item.toString() 
                },
                { width: '25%', text: 'Subtotal:' },
                {
                  width: '50%',
            alignment: 'right',
                  text: this.currency + this.transactionProductDetails.Sub_Total.toFixed(2)
                }
              ]
            },
          ...([] as { index: number,percent: number, amount: number}[])
            .concat(
              ...(this.transactionProductDetails.productDetails || [])
                .filter(p => p.MultiDiscountOnSale) // Only products with discounts
                 .map(p => p.MultiDiscountOnSale.map((d, i) => ({
            index: i,
            percent: d.Discount,
            amount: d.Amount,
            label: `Discount${i + 1} (${d.Discount}%)`
                    })))
              )
            .reduce((acc, curr) => {
             const existing = acc.find((d: any) => d.index === curr.index);
              if (existing) {
                existing.amount += curr.amount;
              } else {
                acc.push({...curr});
              }
              return acc;
            }, [] as { index: number, percent: number, amount: number }[])
            .map((disc,i) => ({
            columns: [
              {
                  width: '50%',
                  margin: [15, 0, 0, 0],
                  text: `Discount ${i + 1} (${disc.percent}%)`,

                },
                {
                  width: '50%',
                  alignment: 'right',
                  text: "- " + this.currency + FunctionUtils.roundDecimal(disc.amount, 2).toFixed(2),
                },

              ]
            })),
            ]
          } : 
           (this.transactionProductDetails.IsTaxable)?{
            text: '================================================',
           }: '', 

          (this.transactionProductDetails.IsTaxable)?{
            text: '================================================',
            alignment: 'right',
            bold: true,
            fontSize: 7,
          }:'',
          {
            style: 'subTotalText',
            columns: [
             
              {
                text: ShowTaxable,
                //width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: this.currency + ' ' + TAxaleAmt,
                //width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
             
              {
                text: this.transactionProductDetails.TDS !=0 ? 'TDS: ' : '',
              },
              {
                margin: [2, 0, 2, 0],
                text: this.transactionProductDetails.TDS != 0 ? '-' + this.currency + ' ' + this.transactionProductDetails.TDS.toFixed(2) : '',
                //width: 69,
              },
            ]
          },
           {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? 'CGST:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_CGST) ? (this.currency + ' ' + this.transactionProductDetails.Total_CGST.toFixed(2)) : null,
               // width: 69,
              },
            ]
          },
           {

            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? 'SGST:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_SGST) ? (this.currency + ' ' + this.transactionProductDetails.Total_SGST.toFixed(2)) : null,
               // width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? 'IGST:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_IGST) ? (this.currency + ' ' + this.transactionProductDetails.Total_IGST.toFixed(2)) : null,
               // width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? 'GST:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType && this.transactionProductDetails.Total_GST) ? (this.currency + ' ' + this.transactionProductDetails.Total_GST.toFixed(2)) : null,
               // width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'GST:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? (this.currency + ' ' + this.transactionProductDetails.Total_GST.toFixed(2)) : null,
              //  width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? 'Tax:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? (this.currency + ' ' + this.transactionProductDetails.Total_NonGST_Tax.toFixed(2)) : null,
               // width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? 'Cess:' : '',
                //width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.Total_Cess) ? (this.currency + ' ' + this.transactionProductDetails.Total_Cess.toFixed(2)) : null,
                //width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (+DiscountAmt > 0)? DiscountShow:'',
                //width: 56,
              },
              {
                margin: [2, 0, 1, 0],
                text: (+DiscountAmt > 0)? '- ' + this.currency + ' ' + DiscountAmt : '',
                //width: 69,
              },
            ]
          },
          {
            style: 'subTotalText',
            columns: [
             
              {
                text: this.transactionProductDetails.TCS != 0 ? 'TCS: ' : '',
              },
              {
                margin: [2, 0, 2, 0],
                text: this.transactionProductDetails.TCS != 0 ? '-' + this.currency + ' ' + this.transactionProductDetails.TCS.toFixed(2) : '',
                //width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: (this.transactionProductDetails.TotalExchangeAmount) ? 'Exchange Cost:' : '',
               // width: 56,
              },
              {
                margin: [2, 0, 1, 0],
                text: (this.transactionProductDetails.TotalExchangeAmount) ? '- ' + this.currency + ' ' + this.transactionProductDetails.TotalExchangeAmount.toFixed(2) : '',
                //width: 69,
              },
            ]
          },
          {

            style: 'subTotalText',
            columns: [
              {
                text: 'Round Off:',
               // width: 56,
              },
              {
                margin: [2, 0, 2, 0],
                text: this.currency + ' ' + this.transactionProductDetails.Round_OFF.toFixed(2),
               // width: 69,
              },
            ]
          },


          {
            alignment: 'right',
            margin: [0, 3, 2, 0],
            columns: [
              {
                text: 'Total:',
                style: 'smallHeader',
               // width: 48,
                
              },
              {
                text: this.currency + ' ' + this.transactionProductDetails.TotalAmount.toFixed(2),
                style: 'smallHeader',
               
               // width: 75,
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
                // width: 48,
                alignment: 'right',
              },
              {
                text: this.currency + ' ' + this.transactionProductDetails.Balance.toFixed(2),
                style: 'smallHeader', 
                alignment: 'right',
                // width: 75,
              },
           
            ]
          },
          this.getTotalDiscountAmountDetails(pageSize),
          this.getReverseAmountDetails(pageSize),
          /*
          {

            text: '==============',
            alignment: 'right',
            bold: true,
            fontSize: 10,
            margin: [5, 10, 5, 5]


          },
          */
            [ (this.IsBalanceSheet)?this.getBalanceSheetObj(pageSize):'' ],
            this.getPaymentdetailsObj(pageSize),
            this.getEmiDetailsObj(pageSize),
            [ (this.IsBankDetails)? this.getOrgBankDetails(pageSize):'' ],
            [ (this.IsUPIQR)? this.getUpiDetails(pageSize):'' ],
            this.getAdditionalDetails(pageSize),
        [
          [ (this.IsAuthorizedSignature)? await this.getSignImage():'' ],
          [ (this.IsDetailsQR)?
         ( {
            columns: [
              {
                margin: [0, 5, 0, 0],
                qr: this.transactionProductDetails.TransactionId,
                fit: 100,
                alignment: 'center'
              } 

            ]
          }):'',
        ],
          {
            style: 'smallfooter',
            margin: [0, 1, 0, 0],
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


            ]]
          },
        ],
       
          {
            text: (this.transactionProductDetails.OrgReturnPolicy) ? ({text:[{text:'*Terms & Conditions: ' }, this.transactionProductDetails.OrgReturnPolicy]}) : '',
            fontSize: 8,
           // margin: [0, 10]

          },
          {
            text: Messsage.ComputerGeneratedMsg,
            alignment: 'center',
            margin: [0, 5, 0, 0],
            fontSize: 7
          },
          (!(this.IshideSmaketLogo))?{
            style: 'smallfooter',
            margin: [0, 1, 0, 0],
            text: 'Powered By',
            decoration: 'underline',
          
          }:'',
          (!(this.IshideSmaketLogo))?{
            columns: [
              {
                image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
                width: 70,
                margin: [0, 5, 0, 5],
                //  fit:100,
                alignment: 'center',
              },
              {
          
                text: ['  Smaket Solutions Pvt. Ltd. \n  https://smaket.ai \n eMail: info@smaketsolutions.com'],
                // style: 'smallfooter',
                width: '*',
                fontSize: 7,
                // decoration: 'underline',
                alignment: 'center',
                margin: [0, 7, 0, 0],
          
          
              },
            ]
          }:'',
        ],
 
        info: {
          title: 'smaket solutions',
          author: this.transactionProductDetails.DistributerName,
          subject: 'INVOICE',

        },
        styles: {
          header: {
            fontSize: 12,
            bold: true,
            decoration: 'underline',
            alignment: 'center',
            margin: [1, 0, 0, 5],
          },
          smallHeader: {
            fontSize: 9,
            bold: true,
            margin: [1, 0, 0, 3],

          },
          smallText: {
            fontSize: 7,
          },
          amountText: {
            fontSize: 6,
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

            fontSize: 8,
            alignment: 'right',
            bold: true,
            margin: [0, 0, 1, 0]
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
           // decoration: 'underline',
            // color:'#e0a848'
            margin: [2, 2],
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
    }
    else if (pageSize === PageSize.SizeA4L){
      const transcstionHeaderText = (this.transactionProductDetails.IsTaxable) ? 'TAX INVOICE' : 'INVOICE'    
      const OrgAddress = (this.transactionProductDetails.OrgAddress.Address1 ? this.transactionProductDetails.OrgAddress.Address1 + ', ' : '') +
      (this.transactionProductDetails.OrgAddress.Address2 ? this.transactionProductDetails.OrgAddress.Address2 + ', ' : '') +
      (this.transactionProductDetails.OrgAddress.CityName ? this.transactionProductDetails.OrgAddress.CityName+ ', ' : '')+
      (this.transactionProductDetails.OrgAddress.DistrictName ? this.transactionProductDetails.OrgAddress.DistrictName + ', ' : '') +
      (this.transactionProductDetails.OrgAddress.StateName ? this.transactionProductDetails.OrgAddress.StateName + ',\n' : '') +
      (this.transactionProductDetails.OrgAddress.CountryName ? this.transactionProductDetails.OrgAddress.CountryName : '') +
      (this.transactionProductDetails.OrgAddress.Pin  ? ', '+this.transactionProductDetails.OrgAddress.Pin : '');
      const orgGstNo =(this.transactionProductDetails.Org_GSTNo && this.transactionProductDetails.IsTaxable) ? ('GST NO: ' + this.transactionProductDetails.Org_GSTNo) : '';
      const orgMobileNo ='Mobile: ' + this.transactionProductDetails.OrgPhone;
      const orgEmail = (this.transactionProductDetails.OrgEmail) ? ('eMail: ' + this.transactionProductDetails.OrgEmail):'';
      const retailerName = (this.transactionProductDetails.CompanyName) ? this.transactionProductDetails.CompanyName : this.transactionProductDetails.RetailerName;
      const retailerPanNo = (this.transactionProductDetails.PAN_No && this.transactionProductDetails.IsTaxable) ? 'PAN NO: '+this.transactionProductDetails.PAN_No : '';
      const retailerGSTNo = (this.transactionProductDetails.Retailer_GSTNo && this.transactionProductDetails.IsTaxable) ? 'GST NO: '+this.transactionProductDetails.Retailer_GSTNo : '';
      const  retailerMobile = (this.transactionProductDetails.RetailerMobileNo)? 'Mobile: '+this.transactionProductDetails.RetailerMobileNo:'';
      const retailerMail=(this.transactionProductDetails.RetailerEmailId) ? 'eMail:'+this.transactionProductDetails.RetailerEmailId : '';
      const InvoiceNo = (this.transactionProductDetails.TransactionId) ?this.transactionProductDetails.TransactionId : '';
      const InvoiceDate = this.datePipe.transform(new Date(this.transactionProductDetails.TransactionDate), "medium");
      const OrderNo = (this.transactionProductDetails.OrderNo) ?this.transactionProductDetails.OrderNo : '';
      const OrderDate = (this.transactionProductDetails.OrderDate) ? this.datePipe.transform(new Date(this.transactionProductDetails.OrderDate), "mediumDate") : '';


      const shippingAddress = (this.transactionProductDetails.ShipAddress && this.transactionProductDetails.ShipAddress.StateId)? [[ 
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
              (this.transactionProductDetails.ShipAddress.StateName ? this.transactionProductDetails.ShipAddress.StateName + ', ' : '') +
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
      pageMargins: [ 50, 138, 40, 25 ],
      // [left, top, right, bottom] or [horizontal, vertical] or just a number
      // for equal margins
     // pageMargins: [15, 138, 15, 20],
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
                  {columns:[[
                    {
                      text: orgName.toUpperCase(),
                      alignment: 'center',
                      bold: true,
                      fontSize: 14,
                      // color: '#ed7c2b',
                      margin: [1, 4],
                    },
                    {
                      margin: 0,
                      columns:[
                        showlogo,
                        { 
                          width:logowidth,
                          text: [
                            {
                              // margin: [0, 3, 0, 0],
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
                        }
                      ]
                    },
                  ]]
                  },
                  { columns: [[
                    { text: 'Invoice No: '+InvoiceNo },
                    { text: 'Invoice Date : '+InvoiceDate },
                    {text: (OrderNo) ? 'Order No: ' +OrderNo : ''},
                    { text: (OrderDate) ? ('Order Date: ' +OrderDate) : '', },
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
        (this.transactionProductDetails.GetExchageproductDetails.length)?(
        {
          color: '#444',
          margin: 0,
          style: 'tableHeader',

          table: {
            widths: [100 + '%'],
              
             body: [
             [ {text: 'Exchange Details:',fontSize: 10, alignment:'left', },]
            ],
          },
        }
        ):'',
        (this.transactionProductDetails.GetExchageproductDetails.length)?({
          color: '#444',
          margin: 0,
          style: 'tableHeader',

          table: {
              widths: this.getWidthA4L(),
             body: [
              
              ...this.getExchangeProductDetailsforA4L()
             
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
        (this.IsHsnGrouping)?[this.getHsnByTaxDetails(pageSize)]:'' ,
        {
          color: '#444',
          unbreakable: true,
          margin: 0,
          style: 'tableHeader',
          table: {
            widths: [100 + '%'],
              
             body: [
            //  (this.IsBankDetails && this.IsUPIQR && this.IsPaymentDetails) ?this.getAllDetailsA4LObj():'',
              this.getAllDetailsA4LObj(),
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
                      qr: this.transactionProductDetails.TransactionId,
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
              ],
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
                        margin: [0,4,0,0],
                        width: (this.transactionProductDetails.ImageLogoPathUrl)? 20+'%':0+'%',
                        columns:[[
                        await this.getOrgLogoImage(),
                        ]]
    
                      }:'',
                      {
                        width:(this.transactionProductDetails.ImageLogoPathUrl &&  this.IsShowOrgLogo)? 80+'%':100+'%',
                        text: [
                          {
                            text: orgName.toUpperCase(),
                            bold: true,
                            fontSize: 15,
                            margin: [5, 5],
                          },
                          {
                            margin: [0, 3, 0, 0],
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
                        margin:[0,0,0,0],
                        alignment: this.IsShowOrgLogo ? 'left':'center',
                        fontSize: 8,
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
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.PlaceofSupplyName && this.transactionProductDetails.IsGstType) ? ('Place Of Supply: ' + this.transactionProductDetails.PlaceofSupplyName) : '',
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
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.RetailerMobileNo) ? ('MOBILE: ' + this.transactionProductDetails.RetailerMobileNo) : '',
                        // text:'ADDRESS: '+'Bhubaneswar,Odisha',  
                        style: 'smallText'
                      },
                      {
                        text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.RetailerEmailId) ? ('Email: ' + this.transactionProductDetails.RetailerEmailId) : '',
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
                        text: (this.transactionProductDetails.TransactionId) ? 'Invoice No: ' + this.transactionProductDetails.TransactionId : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.transactionProductDetails.TransactionDate) ? ('DATE: ' + this.datePipe.transform(this.transactionProductDetails.TransactionDate, "medium")) : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.transactionProductDetails.OrderNo) ? 'Order No: ' + this.transactionProductDetails.OrderNo : '',
                        style: 'subHeader',
                        bold: true,
                      },
                      {
                        text: (this.transactionProductDetails.OrderDate) ? ('Order Date: ' + this.datePipe.transform(this.transactionProductDetails.OrderDate, "mediumDate")) : '',
                        style: 'subHeader',
                        bold: true,
                      }
                    ]]
                  }, '', '', ''],
                // this.createA5ProductTable(),
              ]
            }
          },
          this.getA5ProductDetails(pageSize),
          (this.transactionProductDetails.GetExchageproductDetails.length)?  this.getA5ExchangeheaderDetails():'',
          (this.transactionProductDetails.GetExchageproductDetails.length)? this.getA5ExchangeProductDetails():'',
          (this.transactionProductDetails.ServiceTypeDetails.length)?  this.getA5ServicesDetails():'',
          {
            color: '#444',
            margin: 0,
            table: {
              widths: [25, '*', 35, 40, 60, 44, 50, 60],

              // keepWithHeaderRows: 1,
              body: [
                this.subTotalAndTaxDetailsObj(),
                this.getTotalDiscountAmountDetails(pageSize),
                this.getReverseAmountDetails(pageSize),
              ]
      },

    },
               ...this.getHsnByTaxDetails(pageSize),

                // [
                //   {
                //     border: [true, true, false, true],
                //     text: 'Add. Fright & Forwarding charges ',
                //     colSpan: 7, alignment: 'center', style: 'tableHeader'
                //   },
                //   '', '', '', '', '', '', { text: this.currency + '0.00', border: [false, true, true, true], style: 'smallText' }
                // ],
                {
                  color: '#444',
                  margin: 0,
                  table: {
                    widths: [25, '*', 35, 40, 60, 44, 50, 60],
      
                    // keepWithHeaderRows: 1,
                    body: [
                this.getBalanceSheetObj(pageSize).row1,
                this.getBalanceSheetObj(pageSize).row2,
                this.getBalanceSheetObj(pageSize).row3,
                this.getPaymentDetailsA5Obj(),
                this.getBankAndUpiDetailsA5Obj(),
                this.getAdditionalDetails(pageSize)
                //   [
                //     {border: [true, true, false, true],
                //       text: 'Add. Fright & Forwarding charges ',
                //        colSpan: 7, alignment: 'center',style:'tableHeader'},
                //        '','','','','','',{text:this.currency+'0.00',border: [false, true, true, true],style:'smallText'}],
                // [
                //     {
                //         border: [true, true, false, true],
                //          colSpan: 6,
                //          style:'tableHeader',
                //         columns:[[
                //              {text: 'Round Off: ', alignment: 'right'},
                //              {text: 'Grand Total: ', alignment: 'right'}
                //             ]]


                //     },
                //         '','','','','',
                //         {
                //            alignment:'right',border: [false, true, false, true],
                //            style:'smallText',
                //             columns:[[
                //              {text: this.currency,},
                //              {text: this.currency, }
                //             ]]

                //         },
                //     {
                //         border: [true, true, true, true],
                //         style:'smallText',
                //          columns:[[
                //              {text:' -0.25',},
                //              {text: '75,166.00', }
                //             ]]

                //     }],
                //   [
                //     {border: [true, true, false, true],
                //       text: 'BAL BEFORE LAST PMT: '+this.currency+'1,34,500.00 Dr',
                //        colSpan: 2, alignment: 'center',
                //        style:'paymentText'
                //       },'',
                //       {
                //         colSpan: 3,
                //         style:'paymentText',
                //         columns:[[{
                //           text:'*LAST PMT: '+this.currency+'50,000.00 Cr',

                //         },
                //         {
                //           text:'*DT.'+'09-03-2022'
                //         }

                //         ]]
                //         ,
                //         },'','',
                //         {
                //           text:'CURRENT TOTAL: '+ this.currency+'1,59,666.00',
                //           border: [false, true, true, true],
                //           colSpan:3,

                //           style:'paymentText'},'',''
                //   ],
                //   [
                //   {border: [true, true, false, true],
                //     text: 'PREV. BAL: '+this.currency+'84,500.00 Dr',
                //      colSpan: 2,
                //       alignment: 'center',
                //       style:'paymentText'},'',
                //       {text:'BILL AMT: '+this.currency+'75,166.00',
                //       colSpan: 3,
                //        alignment: 'center',
                //        style:'paymentText'},'','',
                //        {
                //         text:'CURRENT PMT: '+this.currency+'40,000.00 Cr',


                //        border: [false, true, true, true],
                //        colSpan:3,
                //        style:'paymentText'},'',''
                //   ],
                //   [
                //         {border: [true, true, true, true],
                //           text: '',
                //            colSpan: 5,
                //             alignment: 'center',
                //             style:'paymentText'},
                //             '','','','',
                //              {text:'CURRENT TOTAL BAL: '+this.currency+'1,19,666.00 Dr',

                //              border: [false, true, true, true],
                //              colSpan:3,
                //              style:'paymentText'},'',''
                //   ],
              ]
            },

          },
        ],

        info: {

          title: 'smaket solutions',
          author: 'Bikash Mohanty',
          subject: 'Billing Invoice',

        },
        styles: {
          paymentDetails:{
            fontSize: 8,
            alignment: 'right',
          },
          table: {
            margin: '0'
          },
          tableHeader: {
            bold: true,
            fontSize: 10,
            margin: [0, 0, 0, 0]

          },

          header: {
            bold: true,
          },


          // },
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

  getOrgBankDetails(pageSize) {
    if (!this.transactionProductDetails.orgBankDetails) return null
    const pro = [];
    if (pageSize != PageSize.Size58) {
      this.orgBankDetailsToShow.forEach((data, i) => {
        if (data.IsActive)
          pro.push({
            fontSize: 8,


            columns: [[
              {
                style: 'rowTopMargin',
                columns: [
                  {

                    width: 30 + '%',
                    text: 'Account Holder:'
                  },
                  {
                    width: '*',
                    text: data.Account_HolderName

                  }
                ]
              },
              {
                columns: [
                  {
                    width: 30 + '%',
                    text: 'Account No:'
                  },
                  {
                    width: '*',
                    text: data.Account_Number

                  }
                ]
              },
              {
                columns: [
                  {
                    width: 30 + '%',
                    text: 'IFSC Code:'
                  },
                  {
                    width: '*',
                    text: data.IFSC_Code

                  }
                ]
              },
              {
                style: 'rowBottomMargin',
                columns: [
                  {
                    width: 30 + '%',
                    text: 'Bank Name:'
                  },
                  {
                    width: '*',
                    text: data.Bank_Name

                  }
                ]
              },






            ]]

          })

      });

    } else {
      this.orgBankDetailsToShow.forEach((data, i) => {
        if (data.IsActive)
          pro.push({
            fontSize: 7,
            margin: [0, 5, 0, 0],
            columns: [[
              {
                text: 'Account Holder: ' + data.Account_HolderName
              },
              {
                text: 'Account No: ' + data.Account_Number
              },
              {
                text: 'IFSC Code: ' + data.IFSC_Code
              },
              {
                text: 'Bank Name: ' + data.Bank_Name
              },


            ]
            ]
          })

      });

    }

    return {
      margin: [0, 2, 0, 5],
      columns: [[
        {

          table: {

            widths: [100 + '%'],
            body: [
              [
                {
                  style: "tableA4Header",
                  text: (pro.length) ? 'BANK DETAILS' : '',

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

  getUpiDetails(pageSize) {
    if (!this.transactionProductDetails.UpiDetails) return null;
    const pro = [];
    if (pageSize != PageSize.Size58) {
      this.UpiDetailsToShow.forEach((data, i) => {
        if (data.IsActive)
          pro.push({
            fontSize: 7,

            alignment: 'left',

            columns: [

              {
                width: 50 + '%',

                columns: [[
                  {

                    text: 'Scan with UPI app to pay',
                    fontSize: 9,
                    margin: [0, 5, 5, 5],
                  },
                  {
                    fontSize: 9,
                    text: 'UPI ID'
                  },
                  {
                    style: 'rowBottomMargin',
                    text: data.filerUpiId
                  }
                ]]


              },
              {
                margin: [0, 5, 0, 5],
                width: 50 + '%',
                alignment: 'right',
                columns: [[
                  {

                    qr: data.upiIdUrl,
                    fit: 80,

                  },
                ]]
              },

            ],

          })

      });

    } else {
      this.UpiDetailsToShow.forEach((data, i) => {
        if (data.IsActive)
          pro.push({
            fontSize: 7,
            margin: [0, 5, 0, 0],
            alignment: 'center',
            columns: [[
              {
                text: 'Scan with UPI app to pay',
                fontSize: 7,
                margin: [0, 0, 0, 5]
              },
              {
                qr: data.upiIdUrl,
                fit: 100,

              },
              {
                text: data.filerUpiId,
                margin: [0, 5, 0, 0]

              },

            ]
            ]
          })

      });

    }

    return {
      margin: [0, 2, 0, 2],
      columns: [[
        {

          table: {
            widths: [100 + '%'],

            body: [
              [
                {
                  style: "tableA4Header",
                  text: (pro.length) ? 'UPI Details' : '',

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
    /* This method is temprorory fix for payment details display in right side
  **  later we will change pdf UI
  **  Here type means if type=label means A4 size page and lable text UI display
  **  if type=amount means page size A4 and print amount UI
  **  if type=pageSize58 means page size %8mm and label and amount UI will print

    */
    const pro1 = [];
    const pro2 = [];

    if (type === 'label') {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro1.push(
            {
              text: 'Cash Amount: '
            }
          );

        }else if (data.Method_Id === Payment_Method.UPI) {
          pro1.push(
            {
              text: 'UPI Amount: '
            }
          );
        }else if (data.Method_Id === Payment_Method.NEFT) {
          pro1.push(
            {
              text: 'NEFT Amount: '
            }
          );

        }else if (data.Method_Id === Payment_Method.Cheque) {
          pro1.push(
            {
              text: 'Cheque Amount: '
            }
          );
        }else if (data.Method_Id === Payment_Method.Card) {
          pro1.push(
            {
              text: 'Card Amount: '
            }
          );
        }
        else if (data.Method_Id === Payment_Method.CreditNote) {
          pro1.push(
            {
              text: 'CreditNote Amount: '
            },
            // {
            //   text: 'Amount: '
            // }
          );

        }else {
          pro1.push(
            {
              text: 'Payment Amount: '
            }
          )
        }

      });
      return [...pro1]
    } else if (type === PageSize.Size58 || type === PageSize.Size80) {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 2, 0],
              columns: [
                {
                  text: 'Cash Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  width: 50 + '%',
                },

              ]
            },
          );
        }else if (data.Method_Id === Payment_Method.UPI) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 2, 0],
              columns: [
                {
                  text: 'UPI Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  width: 50 + '%',
                },

              ]
            },
          );
        }else if (data.Method_Id === Payment_Method.NEFT) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 2, 0],
              columns: [
                {
                  text: 'NEFT Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  width: 50 + '%',
                },

              ]
            },
          );
        }else if (data.Method_Id === Payment_Method.Card) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 2, 0],
              columns: [
                {
                  text: 'Card Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  width: 50 + '%',
                },

              ]
            },
          );
        } else if (data.Method_Id === Payment_Method.CreditNote) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 0, 0],
              columns: [
                {
                  text: 'CreditNote Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                  fontSize: 7
                },
                // {
                //   text: 'Amount:',
                //   style: 'smallHeader',
                //   width: 50 + '%',
                //   fontSize: 7
                // },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
                  fontSize: 7,
                  width: 50 + '%',
                },

              ]
            },
          );
        }else if (data.Method_Id === Payment_Method.Cheque) {
          pro1.push(
            {
              alignment: 'right',
              margin: [0, 0, 2, 0],
              columns: [
                {
                  text: 'Cheque Amount:',
                  style: 'smallHeader',
                  width: 50 + '%',
                },
                {
                  text: this.currency + ' ' + data.Amount.toFixed(2),
                  style: 'smallHeader',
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
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        pro2.push({
          text: this.currency + data.Amount.toFixed(2)
        })
      });
      return [...pro2]
    }
  }
  getPaymentAmountsObj(pageSize: string) {
    const pro = [];
    if (pageSize !== PageSize.Size58) {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 80,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: '*',
                  text: 'Cash Amount: ',
                },
                {
                  width: '*',
                  columns: [[

                    {
                      text: this.currency + ' ' + data.Amount.toFixed(2)
                    },

                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.UPI) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 80,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
               
                {
                  width: '*',
                  text: 'UPI Amount: ',
                },
                {
                  width: '*',
                  columns: [[

                    {
                      text: this.currency + ' ' + data.Amount.toFixed(2)
                    },

                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.NEFT) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 80,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
               
                {
                  width: '*',
                  text: 'NEFT Amount: ',
                },
                {
                  width: '*',
                  columns: [[

                    {
                      text: this.currency + ' ' + data.Amount.toFixed(2)
                    },

                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.CreditNote) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 80,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
               
                {
                  width: '*',
                  text: 'CreditNote Amount: ',
                },
                {
                  width: '*',
                  columns: [[

                    {
                      text: this.currency + ' ' + data.Amount.toFixed(2)
                    },

                  ]]

                },]
            }
          )
        } else if (data.Method_Id === Payment_Method.Cheque) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 40 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: '20%',
                  alignment: 'left',
                  columns: [[

                    {
                      text: 'Cheque Amount: '
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[


                    {
                      text: this.currency + ' ' + data.Amount.toFixed(2)
                    },

                  ]]

                },]
            }
          )
        }

      });
    } else {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[


                {
                  text: 'Cash Amount: ' + this.currency + ' ' + data.Amount.toFixed(2)
                },


              ]]
            }
          )
        } else if (data.Method_Id === Payment_Method.UPI) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[


                {
                  text: 'UPI Amount: ' + this.currency + ' ' + data.Amount.toFixed(2)
                },


              ]]
            }
          )
        } else if (data.Method_Id === Payment_Method.NEFT) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[


                {
                  text: 'NEFT Amount: ' + this.currency + ' ' + data.Amount.toFixed(2)
                },


              ]]
            }
          )
        } else if (data.Method_Id === Payment_Method.CreditNote) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: 'CreditNote Id: ' + this.currency + ' ' + data.creditnoteId
                },

                {
                  text: 'Amount: ' + this.currency + ' ' + data.Amount.toFixed(2)
                },


              ]]
            }
          )
        }else if (data.Method_Id === Payment_Method.Cheque) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[

                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "medium"),

                },
                {
                  text: 'Cheque Amount: ' + this.currency + ' ' + data.Amount.toFixed(2)
                },

              ]]
            }
          )
        }

      });
    }
    return {

      columns: [[

        ...pro
      ]]


    }
  }
  getBankAndUpiDetailsA5Obj() {
    if (this.transactionProductDetails.IsTaxable) {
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
                width: 50 + '%',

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

                    text: data.filerUpiId
                  }
                ]]


              },
              {
                margin: [0, 5, 0, 0],
                width: 50 + '%',
                alignment: 'right',
                columns: [[
                  {

                    qr: data.upiIdUrl,
                    fit: 80,

                  },
                ]]
              },

            ],

          })
        }

      });

      const bankDetailsStr = {
        //  pageBreak: 'before',
        unbreakable: true,
        colSpan: 3,
        border: (bankDetails.length) ? [true, true, true, true] : (upiDetails.length) ? [true, true, false, true] : [false, false, false, false],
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
                    // fillColor:(this.transactionProductDetails.paymentDetails.length)?'#f2dfd0':'#ffffff',
                    text: (bankDetails.length) ? 'BANK DETAILS' : '',

                  },

                ]
              ]
            },
            layout: 'noBorders'
          },

          ...bankDetails
        ]]


      }

      const upiDetailsStr = {
        //   pageBreak: 'before',
        unbreakable: true,
        colSpan: 5,
        border: (upiDetails.length) ? [false, true, true, true] : (bankDetails.length) ? [false, true, false, false] : [false, false, false, false],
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
                    // fillColor:(this.transactionProductDetails.paymentDetails.length)?'#f2dfd0':'#ffffff',
                    text: (upiDetails.length) ? 'UPI Details' : '',

                  },

                ]
              ]
            },
            layout: 'noBorders'
          },

          ...upiDetails
        ]]


      }


      const structure = [
        bankDetailsStr,
        { text: ' ', border: [false, true, false, true], style: 'smallText' },
        { text: ' ', border: [false, true, false, true], style: 'smallText' },
        //  {text:' ',border:[false,true,false,true],style: 'smallText'},
        //  {text:' ',border:[false,true,false,true],style: 'smallText'},
        upiDetailsStr,
        '', '', '', ''
      ]

      return structure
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
  getPaymentDetailsA5Obj() {
    if (this.transactionProductDetails.paymentDetails && this.transactionProductDetails.paymentDetails.length) {
      const emiDetails = [];
      const paymentDetails = [];
      this.transactionProductDetails.EmiDetails.forEach((data, i) => {
        const status = (data.Status === 'OPEN') ? data.PaymentSchedule : (data.PaymentSchedule === 'Paid') ? data.PaymentSchedule + ' On ' + this.datePipe.transform(data.Paid_Date, "mediumDate") : data.PaymentSchedule;
        emiDetails.push(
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
                    text: 'EMI NO: ',

                  },
                  {
                    text: (data.Status === 'OPEN') ? 'Due Amount: ' : (data.PaymentSchedule === 'Paid') ? 'Paid Amount' : 'EMI Amount',

                  },
                  {
                    text: 'EMI Date: ',

                  },
                  {
                    text: 'Status: '
                  },


                ]]

              },
              {
                width: '*',
                columns: [[
                  {
                    text: data.EMI_no,

                  },
                  {
                    text: this.currency + data.Amount.toFixed(2),

                  },
                  {
                    text: this.datePipe.transform(data.Due_date, "mediumDate"),

                  },
                  {
                    text: status
                  }


                ]]

              },]
          }
        )


      });


      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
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
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.UPI) {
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
                      text: 'UPI Amount: ',

                    },
                    {
                      text: 'Payment Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'UPI Details: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.NEFT) {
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
                      text: 'NEFT Amount: ',

                    },
                    {
                      text: 'Payment Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'Transaction Details: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.CreditNote) {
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
                  width: 30+'%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: ',

                    },
                    {
                      text: 'CreditNote Id: ',

                    },
                    {
                      text: 'Amount: ',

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
                      text: data.Payment_Mode,

                    },
                    {
                      text: data.creditnoteId,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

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
                      text: 'Pay To: '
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
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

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
                      text: data.Pay_to
                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },

                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.Card) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 20 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 5, 0]
                },
                {
                  width: 30 + '%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: '
                    },
                    {
                      text: 'Card Amount: '
                    },
                    {
                      text: 'Payment Date: ',

                    },

                    {
                      text: 'Bank Name: ',

                    },
                    {
                      text: 'Card Name: ',

                    },
                    {
                      text: 'Card No: ',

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
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },

                    {
                      text: data.Card_Bank,

                    },
                    {
                      text: data.Card_Name
                    },
                    {
                      text: data.Card_LastDigit,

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

      const emiDetailsStr = {
        //  pageBreak: 'before',
        unbreakable: true,
        colSpan: 4,
        border: (emiDetails.length) ? [true, true, true, true] : [true, true, false, true],
        // margin: [0, 10, 0, 0],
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
                    text: (emiDetails.length) ? 'EMI DETAILS' : '',

                  },

                ]
              ]
            },
            layout: 'noBorders'
          },

          ...emiDetails
        ]]


      }

      const paymentDetailsStr = {
        //  pageBreak: 'before',
        unbreakable: true,
        colSpan: 4,
        border: (paymentDetails.length) ? [false, true, true, true] : [false, true, false, false],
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
                    // fillColor:(this.transactionProductDetails.paymentDetails.length)?'#f2dfd0':'#ffffff',
                    text: (paymentDetails.length) ? 'PAYMENT DETAILS' : '',

                  },

                ]
              ]
            },
            layout: 'noBorders'
          },

          ...paymentDetails
        ]]


      }


      const structure = [
        emiDetailsStr,
        { text: ' ', border: [false, true, false, true], style: 'smallText' },
        { text: ' ', border: [false, true, false, true], style: 'smallText' },
        { text: ' ', border: [false, true, false, true], style: 'smallText' },
        paymentDetailsStr,
        '', '', ''
      ]

      return structure;
    } else {
      return [{ text: ' ', border: [true, false, true, true], style: 'smallText', colSpan: 8 },
        '', '', '', '', '', '', '']
    }
  }
  getPaymentdetailsObj(pageSize: string) {
    if (!(this.transactionProductDetails.paymentDetails && this.transactionProductDetails.paymentDetails.length)) return null;
    const pro = [];
    if (pageSize === PageSize.SizeA4) {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro.push(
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
                      text: (data.MR_no) ? 'Money Receipt No: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.UPI) {
          pro.push(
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
                      text: 'UPI Amount: ',

                    },
                    {
                      text: 'Payment Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'UPI Details: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.NEFT) {
          pro.push(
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
                      text: 'NEFT Amount: ',

                    },
                    {
                      text: 'Payment Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'Transaction Details: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.CreditNote) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 20 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 30+'%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: ',

                    },
                    {
                      text: 'CreditNote Id: ',

                    },
                    {
                      text: 'Amount: ',

                    },
                    {
                      text: 'Payment Date: ',

                    },
                    {
                      text: (data.MR_no) ? 'Money Receipt No: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: data.creditnoteId,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }
         else if (data.Method_Id === Payment_Method.Cheque) {
          pro.push(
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
                      text: 'Pay To: '
                    },
                    {
                      text: (data.MR_no) ? 'Money Receipt No: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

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
                      text: data.Pay_to,
                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }
         else if (data.Method_Id === Payment_Method.Card) {
          pro.push(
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
                      text: 'Card Amount: '
                    },
                    {
                      text: 'Payment Date: ',

                    },

                    {
                      text: 'Bank Name: ',

                    },
                    {
                      text: 'Card Name: ',

                    },
                    {
                      text: 'Card No: ',

                    },
                    
                    {
                      text: (data.MR_no) ? 'Money Receipt No: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },

                    {
                      text: data.Card_Bank,

                    },
                    {
                      text: data.Card_Name,

                    },
                    {
                      text: data.Card_LastDigit,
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
    }else if (pageSize === PageSize.Size80) {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 65,
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode:  \t',

                    },
                    {
                      text: 'Cash Amount: \t  ',

                    },
                    {
                      text: 'Payment Date: \t  ',

                    },
                    {
                      text: (data.MR_no) ? 'Money Receipt No: \t ' : '',
                    },

                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.UPI) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 65,
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode:  \t',

                    },
                    {
                      text: 'UPI Amount: \t  ',

                    },
                    {
                      text: 'Payment Date: \t  ',

                    },
                    {
                      text: (data.MR_no) ? 'UPI Details: \t ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.NEFT) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 65,
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode:  \t',

                    },
                    {
                      text: 'NEFT Amount: \t  ',

                    },
                    {
                      text: 'Payment Date: \t  ',

                    },
                    {
                      text: (data.MR_no) ? 'Transaction Details: \t ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',

                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.CreditNote) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 65,
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: '

                    },
                    {
                      text:  'CreditNote Id: ' 
    
                    },
                    {
                      text: 'Amount: ' 
                    },
                    {
                      text: 'Payment Date: ',
    
                    },
                    {
                      text: (data.MR_no) ? ('Money Receipt No: ' ) : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text:  data.creditnoteId,
    
                    },
                    {
                      text:  this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),
    
                    },
                    {
                      text: (data.MR_no) ? ( data.MR_no) : '',
                    },


                  ]]

                },]
            }
          )
        } 
         else if (data.Method_Id === Payment_Method.Cheque) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 65,
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: \t'
                    },
                    {
                      text: 'Cheque Amount: \t'
                    },
                    {
                      text: 'Payment Date: \t',

                    },

                    {
                      text: 'Bank Name: \t',

                    },
                    {
                      text: 'Cheque No: \t',

                    },
                    {
                      text: 'Cheque Date:\t ',

                    },
                    {
                      text: 'Pay To: \t '
                    },
                    {
                      text: (data.MR_no) ? 'Money Receipt No: \t' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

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
                      text: data.Pay_to,
                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        } else if (data.Method_Id === Payment_Method.Card) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10,
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 65,
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: \t'
                    },
                    {
                      text: 'Card Amount: \t'
                    },
                    {
                      text: 'Payment Date: \t',

                    },

                    {
                      text: 'Bank Name: \t',

                    },
                    {
                      text: 'Card Name: \t',

                    },
                    {
                      text: 'Card No: \t',

                    },
                    
                    {
                      text: (data.MR_no) ? 'Money Receipt No: \t' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },

                    {
                      text: data.Card_Bank,

                    },
                    {
                      text: data.Card_Name,

                    },
                    
                    {
                      text: data.Card_LastDigit,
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
     else {
      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: i + 1 + '. ' + 'Payment Mode: ' + data.Payment_Mode,

                },
                {
                  text: 'Amount: ' + this.currency + data.Amount.toFixed(2)
                },
                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "mediumDate"),

                },
                {
                  text: (data.MR_no) ? ('Money Receipt No: ' + data.MR_no) : '',
                },



              ]]
            }
          )
        }else if (data.Method_Id === Payment_Method.UPI) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: i + 1 + '. ' + 'Payment Mode: ' + data.Payment_Mode,

                },
                {
                  text: 'Amount: ' + this.currency + data.Amount.toFixed(2)
                },
                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "mediumDate"),

                },
                {
                  text: (data.MR_no) ? ('UPI Details: ' + data.MR_no) : '',
                },
              ]]
            }
          )
        }else if (data.Method_Id === Payment_Method.NEFT) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: i + 1 + '. ' + 'Payment Mode: ' + data.Payment_Mode,

                },
                {
                  text: 'Amount: ' + this.currency + data.Amount.toFixed(2)
                },
                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "mediumDate"),

                },
                {
                  text: (data.MR_no) ? ('Transaction Details: ' + data.MR_no) : '',
                },
              ]]
            }
          )
        }else if (data.Method_Id === Payment_Method.CreditNote) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: i + 1 + '. ' + 'Payment Mode: ' + data.Payment_Mode,

                },
                {
                  text:  'CreditNote Id: ' + data.creditnoteId,

                },
                {
                  text: 'Amount: ' + this.currency + data.Amount.toFixed(2)
                },
                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "mediumDate"),

                },
                {
                  text: (data.MR_no) ? ('Money Receipt No: ' + data.MR_no) : '',
                },



              ]]
            }
          )
        }  else if (data.Method_Id === Payment_Method.Cheque) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: i + 1 + '. ' + 'Payment Mode: ' + data.Payment_Mode
                },
                {
                  text: 'Amount: ' + this.currency + data.Amount.toFixed(2)
                },
                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "mediumDate"),

                },

                {
                  text: 'Bank Name: ' + data.Bank,

                },
                {
                  text: 'Cheque No: ' + data.Cheque_No,

                },
                {
                  text: 'Cheque Date: ' + this.datePipe.transform(data.Cheque_Date, "mediumDate"),

                },
                {
                  text: 'Pay To: ' + data.Pay_to,
                },
                {
                  text: (data.MR_no) ? ('Money Receipt No: ' + data.MR_no) : '',
                },


              ]]
            }
          )
        }
        else if (data.Method_Id === Payment_Method.Card) {
          pro.push(
            {
              style: 'paymentDetails',
              columns: [[
                {
                  text: i + 1 + '. ' + 'Payment Mode: ' + data.Payment_Mode
                },
                {
                  text: 'Amount: ' + this.currency + data.Amount.toFixed(2)
                },
                {
                  text: 'Payment Date: ' + this.datePipe.transform(data.Payment_date, "mediumDate"),

                },

                {
                  text: 'Bank Name: ' + data.Card_Bank,

                },
                {
                  text: 'Card Name: ' + data.Card_Name,

                },
                {
                  text: 'Card No: ' + data.Card_LastDigit,

                },
                {
                  text: (data.MR_no) ? ('Money Receipt No: ' + data.MR_no) : '',
                },


              ]]
            }
          )
        }

      });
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
                  fillColor: (this.transactionProductDetails.paymentDetails.length) ? '#f2dfd0' : '#ffffff',
                  text: (this.transactionProductDetails.paymentDetails.length) ? 'PAYMENT DETAILS' : '',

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
  getAdditionalDetails(pageSize: string) {

    const pro = [];
    if (pageSize === PageSize.SizeA4) {
      if (!(this.checkEwayDetails(this.transactionProductDetails.EwayDetails))) return null;

      pro.push({
        style: 'paymentDetails',
        columns: [

          {
            width: 50 + '%',
            alignment: 'left',
            //    margin: [0, 0, 10, 0],
            columns: [[
              {
                text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.Description) ? 'Description: ' : ''

              },


            ]]

          },
          {
            width: '*',
            columns: [[
              {
                text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? this.transactionProductDetails.EwayDetails.EwayBillNo : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? this.transactionProductDetails.EwayDetails.DeliveryNote : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? this.transactionProductDetails.EwayDetails.BuyerOrderNo : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? this.transactionProductDetails.EwayDetails.DispatchDocNo : '',

              },
              {
                text: (this.transactionProductDetails.EwayDetails.Description) ? this.transactionProductDetails.EwayDetails.Description : ''

              },


            ]]

          },]



      })
    } else if (pageSize === PageSize.Size58 || pageSize === PageSize.Size80) {
      if (!(this.checkEwayDetails(this.transactionProductDetails.EwayDetails))) return null;
      pro.push({
        style: 'paymentDetails',
        columns: [[
          {
            text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' + this.transactionProductDetails.EwayDetails.EwayBillNo : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' + this.datePipe.transform(this.transactionProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' + this.transactionProductDetails.EwayDetails.DeliveryNote : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' + this.datePipe.transform(this.transactionProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " + this.transactionProductDetails.EwayDetails.BuyerOrderNo : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " + this.datePipe.transform(this.transactionProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' + this.transactionProductDetails.EwayDetails.DispatchDocNo : '',

          },
          {
            text: (this.transactionProductDetails.EwayDetails.Description) ? 'Description: ' + this.transactionProductDetails.EwayDetails.Description : ''

          },



        ]]
      })
    } else {
      if ((this.checkEwayDetails(this.transactionProductDetails.EwayDetails))) {
        pro.push({
          style: 'paymentDetails',
          columns: [

            {
              width: 50 + '%',
              alignment: 'left',
              //    margin: [0, 0, 10, 0],
              columns: [[
                {
                  text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.Description) ? 'Description: ' : ''

                },


              ]]

            },
            {
              width: '*',
              columns: [[
                {
                  text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? this.transactionProductDetails.EwayDetails.EwayBillNo : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? this.transactionProductDetails.EwayDetails.DeliveryNote : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? this.transactionProductDetails.EwayDetails.BuyerOrderNo : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? this.transactionProductDetails.EwayDetails.DispatchDocNo : '',

                },
                {
                  text: (this.transactionProductDetails.EwayDetails.Description) ? this.transactionProductDetails.EwayDetails.Description : ''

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
                        // fillColor:(this.transactionProductDetails.paymentDetails.length)?'#f2dfd0':'#ffffff',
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


  getEmiDetailsObj(pageSize: string) {
    if (!(this.transactionProductDetails.EmiDetails && this.transactionProductDetails.EmiDetails.length)) return null;
    const pro = [];
    if (pageSize !== PageSize.Size58) {
      this.transactionProductDetails.EmiDetails.forEach((data, i) => {
        const status = (data.Status === 'OPEN') ? data.PaymentSchedule : (data.PaymentSchedule === 'Paid') ? data.PaymentSchedule + ' On ' + this.datePipe.transform(data.Paid_Date, "mediumDate") : data.PaymentSchedule;
        pro.push(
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
                    text: 'EMI NO: ',

                  },
                  {
                    text: (data.Status === 'OPEN') ? 'Due Amount: ' : (data.PaymentSchedule === 'Paid') ? 'Paid Amount' : 'EMI Amount',

                  },
                  {
                    text: 'EMI Date: ',

                  },
                  {
                    text: 'Status: '
                  },


                ]]

              },
              {
                width: '*',
                columns: [[
                  {
                    text: data.EMI_no,

                  },
                  {
                    text: this.currency + data.Amount.toFixed(2),

                  },
                  {
                    text: this.datePipe.transform(data.Due_date, "mediumDate"),

                  },
                  {
                    text: status
                  }


                ]]

              },]
          }
        )


      });
    } else {
      this.transactionProductDetails.EmiDetails.forEach((data, i) => {
        const amountText = (data.Status === 'OPEN') ? 'Due Amount:' : (data.PaymentSchedule === 'Paid') ? 'Paid Amount: ' : 'EMI Amount';
        const dateText = (data.Status === 'OPEN') ? 'Due Date:' : (data.PaymentSchedule === 'Paid') ? 'Paid Date: ' : 'EMI Date';
        const date = (data.Status === 'OPEN') ? data.Due_date : (data.PaymentSchedule === 'Paid') ? data.Paid_Date : data.Due_date;
        const status = (data.Status === 'OPEN') ? data.PaymentSchedule : (data.PaymentSchedule === 'Paid') ? data.PaymentSchedule + ' On ' + this.datePipe.transform(data.Paid_Date, "mediumDate") : data.PaymentSchedule;
        pro.push(
          {
            style: 'paymentDetails',
            columns: [[
              {
                text: 'EMI NO:' + data.EMI_no,

              },
              {
                text: amountText + this.currency + data.Amount.toFixed(2),
              },
              {
                text: 'EMI Date: ' + this.datePipe.transform(data.Due_date, "mediumDate"),

              },
              {
                text: 'Satus: ' + status
              }




            ]]
          }
        )


      });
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
                  fillColor: (this.transactionProductDetails.EmiDetails.length) ? '#f2dfd0' : '#ffffff',
                  text: (this.transactionProductDetails.EmiDetails.length) ? 'EMI DETAILS' : '',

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
  serialNo(arr, pageSize) {
    return arr.map(item => {
      if (!(pageSize === PageSize.SizeA5)) {
        return {
          text: item.serialNo, style: 'proName',
          alignment: 'left',
        }
      }
      else {
        return {
          text: item.serialNo,
          alignment: 'left', style: 'smallText',
        }
      }
    });
  }
  customField(arr, pageSize) {
    return arr.map(item => {
      if (!(pageSize === PageSize.SizeA5)) {
        return {
          text: item.CustomFieldName + ':' + item.CustomFieldValue, style: 'proName',
          alignment: 'left',
        }
      }
      else {
        return {
          text: item.CustomFieldName + ':' + item.CustomFieldValue,
          alignment: 'left', style: 'smallText',
        }
      }
    });
  }
  getProductDetailsObject(pageSize: string) {
    const pro = [];
    if (pageSize === PageSize.Size58) {
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        const gst = (this.transactionProductDetails.IsTaxable) ? ((data.GstTypeId != 4) ? data.GSTPercentage + '%' : data.NonGst_Tax + '%') : '';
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
                this.customField(data.CustomFieldDetails, pageSize),
                {
                  text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '',
                  style: 'proName',
                  alignment: 'left',
                },
                this.serialNo(data.serialNoDetails, pageSize),
              ]
            ],
          },
          {

            columns: [

              {
                text: (data.FreeProdQty > 0) ? data.Quantity+  '+ '+data.FreeProdQty + 'fr' +' '+ data.MetricUnitShortName+ '  ' + this.currency + rate + '  ' + gst + ' ' + this.currency + data.Amount.toFixed(2)
                 : data.Quantity +' '+ data.MetricUnitShortName+ '  ' + this.currency + rate + '  ' + gst + ' ' + this.currency + data.Amount.toFixed(2),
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
    } 
   else if (pageSize === PageSize.Size80) {
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate.toFixed(2) : data.Base_Rate.toFixed(2);
        const gst = (this.transactionProductDetails.IsTaxable) ? ((data.GstTypeId != 4) ? data.GSTPercentage + '%' : data.NonGst_Tax + '%') : '';
        pro.push(
          {
            margin: [0, 3, 2, 0],
            style: 'amountText',
            alignment: 'right',
            columns: [
              // commented because of req. changes
                // {
                //   width: 10,
                //   text: i + 1 + '.  ',
                //   style: 'proName',
                //   alignment: 'left',
                // },
                
                {
                 
                  width: (this.IsMRP || this.IsLenthWidthColShow)? 60:90,
                  text:[ 
                    data.ProductName, 
                    { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? '\nHSN: ' + data.HSNCode : '' },
                    { text: (data.BatchnoLotNo) ? '\nBatch/Lot No : ' + data.BatchnoLotNo : ''},
                    // { text: (data.BatchBarcode) ? '\nBatch Id : '+ data.BatchBarcode : ''},
                    this.customField(data.CustomFieldDetails, pageSize),
                    {
                      text: (data.serialNoDetails.length > 0) ? '\nIMEI/Serial number' : '',
                    },
                    this.serialNo(data.serialNoDetails, pageSize)
                  ],
                  style: 'proName',
                  alignment: 'left',
                },
                {
                  width: (this.IsMRP)? 30:0,
                  text:(this.IsMRP)? data.MRP.toFixed(2):'',
                  alignment: 'center',
                },
                (this.IsLenthWidthColShow)?{
                  width: 30,
                  columns: [[
                    { text: (data.Unit_Sqft) ?   data.Unit_Sqft.toFixed(3) : ''},
                    { text: (data.Length_ft || data.Length_inch) ? 'L -' + data.Length_ft+ " \' " + data.Length_inch+' \" ' :'L - 0\' 0\"' },
                    { text: (data.Width_ft || data.Width_inch) ? 'W -' + data.Width_ft+ " \' " + data.Width_inch+' \" ' :'W - 0\' 0\"' },
                  ]],
                  alignment: 'center',
                }:{},
                  {
                    width: 23,
                    fontSize: 6,
                    alignment: 'center',
                    text: (data.FreeProdQty > 0) ? data.Quantity+'+'+data.FreeProdQty +'fr'+' '+data.MetricUnitShortName : data.Quantity+' '+ data.MetricUnitShortName
                    // text: (data.FreeProdQty > 0) ? data.Quantity+'+'+data.FreeProdQty +'fr'+' '+data.MetricUnitShortName : data.Quantity+' '+ data.MetricUnitShortName
                    
                  },
                  {
                    width: 30,
                    alignment: 'center',
                    text:  rate
                  },
                  {
                    width:(gst)? 17:0,
                    alignment: 'center',
                    text: gst
                  },
                  {
                    width: 30,
                  text: [
                    { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00' },
                    { text:(data.Discount_Amount) ?'\n(- '+ this.currency + data.Discount_Amount.toFixed(2) +')' : '\n(- '+  this.currency +'0.00'+')'  },
                  ],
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
    else if (pageSize === PageSize.SizeA4) {
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        pro.push(
          {
            style: 'smallText',

            margin: [0, 5, 0, 0],
            columns: [
              {
                width: 40,
                text: i + 1 + '.'

              },

              {
                width: '*',
                columns: [
                  [
                    {
                      text: data.ProductName,

                    },
                    {
                      text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'HSN Code: ' + data.HSNCode : '',

                    },
                    { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : ''},
                    // { text: (data.BatchBarcode) ? 'Batch Id : '+ data.BatchBarcode : ''},
                    this.customField(data.CustomFieldDetails, pageSize),
                    {
                      text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '',

                    },
                    this.serialNo(data.serialNoDetails, pageSize),
                  ]]
              },
              (this.IsLenthWidthColShow) ?{
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                columns: [[
                  { text: (data.Length_ft || data.Length_inch) ? 'L -' + data.Length_ft+ " \' " + data.Length_inch+' \" ' : 'L - 0\' 0\"'},
			            { text: (data.Width_ft || data.Width_inch) ? 'W -' + data.Width_ft+ " \' " + data.Width_inch+' \" ' : 'W - 0\' 0\"'}
                ]]
              }:{width: 0, text: ''},
              (this.IsLenthWidthColShow) ?{
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: (data.Unit_Sqft) ?   data.Unit_Sqft.toFixed(3) : '0'
              }:{width: 0, text: ''},
              {
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 80,
                alignment: 'center',
                text: (data.FreeProdQty > 0) ? data.Quantity+'+'+data.FreeProdQty +'fr'+' '+data.MetricUnitShortName : data.Quantity+' '+ data.MetricUnitShortName,
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 70 : 80,
                alignment: 'center',
                text: this.currency + rate.toFixed(2)
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 60 : 1,
                alignment: 'center',
                text:  (this.transactionProductDetails.IsTaxable) ?(data.Taxable_Amount ) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' : ' '
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 1,
                alignment: 'center',
                columns: [[
                  {
                    text: ( this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency + data.GST_Amount.toFixed(2) : '',
                    fontSize: 8
                  },
                  {
                    text: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? '( GST: ' + data.GSTPercentage + '% )' : '',
                    fontSize: 8
                  },
                  {
                    text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? data.Tax_Amount.toFixed(2) : '',
                    fontSize: 8
                  },
                  {
                    text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? '( Tax: ' +data.NonGst_Tax + '% )'  : '',
                    fontSize: 8
                  }
                  
                ]],
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 80 : 90,
                alignment: 'right',
                // text: this.currency + data.Amount.toFixed(2)
                text:[
                  { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00' },
                  { text:  (data.Discount_Amount) ?'\n( -' + this.currency + data.Discount_Amount.toFixed(2)+')' :'\n( -' + this.currency + '0.00)' },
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
    } else {
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        const taxPer = (this.transactionProductDetails.IsTaxable) ? ((this.transactionProductDetails.IsGstType) ? data.GSTPercentage : data.NonGst_Tax) : '';
        const taxAmount = (this.transactionProductDetails.IsTaxable) ? ((this.transactionProductDetails.IsGstType) ? data.GST_Amount : data.Tax_Amount) : null;
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        let price = (data.Quantity > 0) ? (rate - (data.Discount_Amount / data.Quantity)) : 0;
        price = FunctionUtils.roundDecimal(price, 2);
        pro.push(
          [
            { text: i + 1 + '.', border: [false, false, true, false], style: 'smallText' },
            {
              columns: [[
                { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 },
                { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'smallText'},
                // { text: (data.BatchBarcode) ? 'Batch Id : '+ data.BatchBarcode : '', style: 'smallText'},

                this.customField(data.CustomFieldDetails, pageSize),
                { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'smallText', },

                this.serialNo(data.serialNoDetails, pageSize),
              ]]
            },
            {
              border: [false, false, true, false],
              style: 'smallText',
              columns: [[
                {
                  text: taxPer,
                },
                {
                  text: (taxAmount != null) ? '(' + this.currency + taxAmount.toFixed(2) + ')' : ''
                }
              ]]

            },
            // {text:taxPer,border:[false,false,true,false],style: 'smallText'},
            { text: (data.FreeProdQty > 0) ? data.Quantity +'+'+ data.FreeProdQty +'fr' : data.Quantity, border: [false, false, true, false], style: 'smallText' },
            { text: data.MetricUnitShortName, border: [false, false, true, false], style: 'smallText' },
            { text: this.currency + ' ' + rate.toFixed(2), border: [false, false, true, false], style: 'smallText' },
            {
              border: [false, false, true, false],
              style: 'smallText',
              columns: [[
                {
                  text: (data.Discount_Per > 0) ? data.Discount_Per : null,
                },
                {
                  text: (data.Discount_Amount > 0) ? '(' + this.currency + data.Discount_Amount.toFixed(2) + ')' : '(' + this.currency + '0.00)'
                }
              ]]

            },
            { text: this.currency + ' ' + price.toFixed(2), border: [false, false, true, false], style: 'smallText' },
            { text: this.currency + ' ' + data.Amount.toFixed(2), border: [false, false, false, false], style: 'smallText' }
          ]
        )
      });
      return [
        ...pro,
      ]
    }

  }
  getExchangeProdObject(pageSize: string) {
    const pro = [];
    if (pageSize === PageSize.Size58 || pageSize === PageSize.Size80) {
      this.transactionProductDetails.GetExchageproductDetails.forEach((data, i) => {
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        const gst = (this.transactionProductDetails.IsTaxable) ? ((data.GstTypeId != 4) ? data.GSTPercentage + '%' : data.NonGst_Tax + '%') : '';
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
                  text: (data.Reason) ? 'Reason: ' + data.Reason : '',
                  style: 'proName',
                  alignment: 'left',
                },
                {
                  text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '',
                  style: 'proName',
                  alignment: 'left',
                }
              ]
            ],
          },
          {

            columns: [

              {
                text: data.Quantity+' '+ data.MetricUnitShortName + '  ' + this.currency + rate + '  ' + gst + ' ' + this.currency + data.Amount.toFixed(2),
                margin: [0, 0, 2, 0],
                style: 'amountText',
                alignment: 'right',
              },
            ]
          },
          {
            columns: [
              {
                text: data.Discount_Amount > 0 ? 'Discount:' + '(- ' + this.currency + ' ' + data.Discount_Amount + ')' : '',
                style: 'amountText',
                // margin:data.Discount > 0 ? [0,0,5,5]:[0,0,0,0],
                alignment: 'left'
              }
            ]
          },




        )
      });


      return {
        columns: [[
          {
            text: (pro.length) ? 'Exchange Details: ' : '',
            fontSize: 9,
            bold: true,
          },
          ...pro
        ]]
      }

    } else if (pageSize === PageSize.SizeA4) {
      this.transactionProductDetails.GetExchageproductDetails.forEach((data, i) => {
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        pro.push(
          {
            style: 'smallText',

            margin: [0, 5, 0, 0],
            columns: [
              {
                width: 40,
                text: i + 1 + '.'

              },

              {
                width: '*',
                columns: [
                  [
                    {
                      text: data.ProductName,

                    },
                    {
                      text: (data.Reason) ? 'Reason: ' + data.Reason : '',

                    },
                    {
                      text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '',

                    },

                  ]]
              },
              (this.IsLenthWidthColShow) ?{
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                columns: [[
                  { text: (data.Length_ft || data.Length_inch) ? 'L -' + data.Length_ft+ " \' " + data.Length_inch+' \" ' : 'L - 0\' 0\"'},
			            { text: (data.Width_ft || data.Width_inch) ? 'W -' + data.Width_ft+ " \' " + data.Width_inch+' \" ' : 'W - 0\' 0\"'}
                ]]
              }:{width: 0, text: ''},
              (this.IsLenthWidthColShow) ?{
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 60,
                alignment: 'center',
                text: (data.Unit_Sqft) ?   data.Unit_Sqft.toFixed(3) : '0'
              }:{width: 0, text: ''},
              {
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 80,
                alignment: 'center',
                text: data.Quantity+' '+ data.MetricUnitShortName
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 70 : 80,
                alignment: 'center',
                text: this.currency + rate.toFixed(2)
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 60 : 1,
                alignment: 'center',
                text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' 
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 50 : 1,
                alignment: 'center',
                columns: [[
                  {
                    text: (this.transactionProductDetails.Total_GST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency + data.GST_Amount.toFixed(2) : '',
                    fontSize: 8
                  },
                  {
                    text: (this.transactionProductDetails.Total_GST && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? '( GST: ' + data.GSTPercentage + '% )' : '',
                    fontSize: 8
                  },
                  {
                    text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? data.Tax_Amount.toFixed(2) : '',
                    fontSize: 8
                  },
                  {
                    text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? '( Tax: ' +data.NonGst_Tax + '% )'  : '',
                    fontSize: 8
                  }
                  
                ]],
                // columns: [
                //   {
                //     width: 30 + '%',
                //     alignment: 'left',
                //     columns: [[
                //       {
                //         text: (data.CGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'CGST:' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (data.SGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'SGST:' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (data.IGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'IGST:' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (!data.GST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? 'GST:' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? 'Tax:' : '',
                //         fontSize: 8
                //       }
                //     ]],

                //   },
                //   {
                //     width: 15 + '%',
                //     columns: [[
                //       {
                //         text: (data.CGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? data.CGSTPercentage + '%' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (data.SGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? data.SGSTPercentage + '%' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (data.IGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? data.IGSTPercentage + '%' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (!data.GST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? data.GSTPercentage + '%' : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? data.NonGst_Tax + '%' : '',
                //         fontSize: 8
                //       }
                //     ]],

                //     alignment: 'right',
                //     fontSize: 8
                //   },
                //   {
                //     width: 55 + '%',
                //     columns: [[
                //       {
                //         text: (data.CGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency + data.CGST_Amount.toFixed(2) : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (data.SGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency + data.SGST_Amount.toFixed(2) : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (data.IGST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency + data.IGST_Amount.toFixed(2) : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (!data.GST_Amount && this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) ? this.currency + data.GST_Amount.toFixed(2) : '',
                //         fontSize: 8
                //       },
                //       {
                //         text: (this.transactionProductDetails.IsTaxable && !this.transactionProductDetails.IsGstType) ? data.Tax_Amount.toFixed(2) : '',
                //         fontSize: 8
                //       }
                //     ]],

                //     alignment: 'right',
                //     fontSize: 8
                //   }
                // ],
              },
              {
                width: (this.transactionProductDetails.IsTaxable) ? 85 : 95,
                alignment: 'right',
                text:[
                  { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00' },
                  { text:  (data.Discount_Amount) ?'\n( -' + this.currency + data.Discount_Amount.toFixed(2)+')' :'\n( -' + this.currency + '0.00)' },
                ]
              }
            ]
          },





        )
      });
      return [[
        {
          margin: [0, 5, 0, 0],
          text: (pro.length) ? 'Exchange Details:' : '',
          bold: true,
          fontSize: 10
        },
        ...pro

      ]
      ]
    } else {
      this.transactionProductDetails.GetExchageproductDetails.forEach((data, i) => {
        const taxPer = (this.transactionProductDetails.IsTaxable) ? ((this.transactionProductDetails.IsGstType) ? data.GSTPercentage : data.NonGst_Tax) : '';
        const taxAmount = (this.transactionProductDetails.IsTaxable) ? ((this.transactionProductDetails.IsGstType) ? data.GST_Amount : data.Tax_Amount) : null;
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        let price = (data.Quantity > 0) ? (rate - (data.Discount_Amount / data.Quantity)) : 0;
        price = FunctionUtils.roundDecimal(price, 2);
        pro.push(
          [
            { text: i + 1 + '.', border: [false, false, true, false], style: 'smallText' },
            {
              border: [false, false, true, false,],
              columns: [[
                { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 },
                { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 },
                { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 }


              ]]
            },
            {
              border: [false, false, true, false],
              style: 'smallText',
              columns: [[
                {
                  text: taxPer,
                },
                {
                  text: (taxAmount != null) ? '(' + this.currency + taxAmount.toFixed(2) + ')' : ''
                }
              ]]

            },
            // {text:taxPer,border:[false,false,true,false],style: 'smallText'},
            { text: data.Quantity, border: [false, false, true, false], style: 'smallText' },
            { text: data.MetricUnitShortName, border: [false, false, true, false], style: 'smallText' },
            { text: this.currency + ' ' + rate.toFixed(2), border: [false, false, true, false], style: 'smallText' },
            {
              border: [false, false, true, false],
              style: 'smallText',
              columns: [[
                {
                  text: (data.Discount_Per > 0) ? data.Discount_Per : null,
                },
                {
                  text: (data.Discount_Amount > 0) ? '(' + this.currency + data.Discount_Amount.toFixed(2) + ')' : '(' + this.currency + '0.00)'
                }
              ]]

            },
            { text: this.currency + ' ' + price.toFixed(2), border: [false, false, true, false], style: 'smallText' },
            { text: this.currency + ' ' + data.Amount.toFixed(2), border: [false, false, false, false], style: 'smallText' }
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
      this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {
        pro.push(
          {
            margin: [0, 3, 0, 0],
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
    } else if (pageSize === PageSize.SizeA4) {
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
    } else {
      this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {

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
  getHsnByTaxDetails(pageSize: string): any {


    let obj1: any;
    let obj2: any;
    let obj3: any;
    let  structureforGroupingHSn : any;
    if (pageSize === PageSize.SizeA4 || pageSize === PageSize.SizeA5  || pageSize === PageSize.SizeA4L) {
      if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType){
      if (this.transactionProductDetails.Total_IGST) {
        obj1 = {
          color: '#444',
          style: 'smallText',
          table: {

            headerRows: 1,
            widths: [45+'%', 15+'%', 10+'%', 15+'%', 15+'%'],
            body: [

              ...this.getHsnHeaderDetails()



            ]
          }
        };
        obj2 = {
          color: '#444',
          style: 'smallText',
          table: {
            // widths: [180, 80, 50, 80, '*'],
            widths: [45+'%', 15+'%', 10+'%', 15+'%', 15+'%'],
            body: [

              ...this.gethsnProductDetails()
            ]
          },
          layout: {

            hLineColor: function (i: number, node: { table: { body: string | any[]; }; }) {
              return (i === 0 || i === node.table.body.length) ? 'white' : 'white';
            },
            vLineColor: function (i: number, node: { table: { widths: string | any[]; }; }) {
              return (i === 0 || i === node.table.widths.length) ? 'black' : 'black';
            },
          },
        };
        obj3 = {
          color: '#444',
          style: 'smallText',
          bold: true,
          table: {
            // widths: [180, 80, 50, 80, '*'],
            widths: [45+'%', 15+'%', 10+'%', 15+'%', 15+'%'],

            body: [

              [
                { text: 'Total', alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.TotalTaxableAmt.toFixed(2), alignment: 'right' },
                { text: '', alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.Total_IGST.toFixed(2), alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.Total_GST.toFixed(2), alignment: 'right' },

              ]
            ],
          }
        };
      } else {
        obj1 = {
          style: 'smallText',
          table: {
            // widths: [152, 80, 30, 50, 30, 50, '*'],
            widths: [34+'%', 15+'%', 8+'%', 10+'%',8+'%', 10+'%', 15+'%'],
            body: [
              ...this.getHsnHeaderDetails(),



            ]
          }
        }
        obj2 = {
          style: 'smallText',
          table: {
            // widths: [152, 80, 30, 50, 30, 50, '*'],
            widths: [34+'%', 15+'%', 8+'%', 10+'%',8+'%', 10+'%', 15+'%'],
            body: [
              ...this.gethsnProductDetails()
            ]
          },
          layout: {
            // hLineWidth: function (i: number, node: { table: { body: string | any[]; }; }) {
            //   return (i === 0 || i === node.table.body.length) ? 0.5 : 0.5;
            // },
            // vLineWidth: function (i: number, node: { table: { widths: string | any[]; }; }) {
            //   return (i === 0 || i === node.table.widths.length) ? 0.5 : 0.5;
            // },
            hLineColor: function (i: number, node: { table: { body: string | any[]; }; }) {
              return (i === 0 || i === node.table.body.length) ? 'white' : 'white';
            },
            vLineColor: function (i: number, node: { table: { widths: string | any[]; }; }) {
              return (i === 0 || i === node.table.widths.length) ? 'black' : 'black';
            },
          },
        };

        obj3 = {
          style: 'smallText',
          bold: true,
          table: {
            // widths: [152, 80, 30, 50, 30, 50, '*'],
            widths: [34+'%', 15+'%', 8+'%', 10+'%',8+'%', 10+'%', 15+'%'],

            body: [

              [
                { text: 'Total', alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.TotalTaxableAmt.toFixed(2), alignment: 'right' },
                { text: '', alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.Total_CGST.toFixed(2), alignment: 'right' },
                { text: '', alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.Total_SGST.toFixed(2), alignment: 'right' },
                { text: this.currency + this.transactionProductDetails.Total_GST.toFixed(2), alignment: 'right' },

              ]
            ],
          }
        };
      }
    }
    else{
        return [{}]
      }
    }
 
    return [obj1, obj2, obj3]
   
  }
  private getHsnHeaderDetails() {
    let mainHeader = []
    let subHeader = []
    if (this.transactionProductDetails.Total_IGST) {
      mainHeader = [
        { text: 'HSN/SAC', style: 'smallText', bold: true, rowSpan: 2, alignment: 'center' },
        { text: 'Taxable Amount', style: 'smallText', bold: true, rowSpan: 2, alignment: 'center' },

        { text: 'IGST', style: 'smallText', bold: true, colSpan: 2, alignment: 'center' },
        '',
        { text: 'Total Tax Amount ', style: 'smallText', bold: true, rowSpan: 2, alignment: 'center' }
      ],
        subHeader = [
          { text: '', alignment: 'center' },
          '',
          { text: 'Rate', alignment: 'right' },
          { text: 'Amount', alignment: 'right' },
          '',
        ]

    } else {
      mainHeader = [
        { text: 'HSN/SAC', style: 'smallText', bold: true, rowSpan: 2, alignment: 'center' },
        { text: 'Taxable Amount', style: 'smallText', bold: true, rowSpan: 2, alignment: 'center' },
        { text: 'CGST', style: 'smallText', bold: true, colSpan: 2, alignment: 'center' },
        '',
        { text: 'SGST', style: 'smallText', bold: true, colSpan: 2, alignment: 'center' },
        '',
        { text: 'Total Tax Amount ', style: 'smallText', bold: true, rowSpan: 2, alignment: 'center' }
      ]
      subHeader = ['',
        '',
        { text: 'Rate', alignment: 'center' },
        { text: 'Amount', alignment: 'center' },
        { text: 'Rate', alignment: 'center' },
        { text: 'Amount', alignment: 'center' },
        '',]
    }

    return [mainHeader, subHeader]


  }
  private gethsnProductDetails() {
    // [ '1', '2', '3', '4', '5', '6', '7']
    const prodDetails: any[] = [];

    this.transactionProductDetails.taxDetailsByHsnCode.forEach(data => {
      let newData: any[] = []
      if (this.transactionProductDetails.Total_IGST) {
        newData = [
          {
            text: (data.HSNCODE) ? data.HSNCODE : ''
          },
          {
            text: (data.Taxable_Amount)?this.currency + data.Taxable_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },

          {
            text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'',
            alignment: 'right'
          },
          {
            text: (data.IGST_Amount)?this.currency + data.IGST_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },
          {
            text: (data.GST_Amount)?this.currency + data.GST_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },
        ]
      }
      else {
        newData = [
          {
            text: (data.HSNCODE) ? data.HSNCODE : ''
          },
          {
            text: (data.Taxable_Amount)?this.currency + data.Taxable_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },
          {
            text: data.CGSTPercentage + '%',
            alignment: 'right'
          },
          {
            text: (data.CGST_Amount)?this.currency + data.CGST_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },
          {
            text: data.SGSTPercentage + '%',
            alignment: 'right'
          },
          {
            text: (data.SGST_Amount)?this.currency + data.SGST_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },
          {
            text: (data.GST_Amount)?this.currency + data.GST_Amount.toFixed(2):this.currency +'0.00',
            alignment: 'right'
          },
        ]


      }
      prodDetails.push(newData)
    })
    return prodDetails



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
    if (this.transactionProductDetails.GetExchageproductDetails.length) {
      const exchangeDetails: any = this.getExchangeProdObject(PageSize.SizeA5);
      body.push([
        { text: 'Exchange Details', colSpan: 9, style: 'tableHeader', bold: true, border: [false, true, false, true] },
        '', '', '', '', '', '', '', ''
      ])
      exchangeDetails.forEach((row) => {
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
    /*
    body.push([{text:' ',border:[false,false,true,false],style: 'smallText'},
    {text:' ',border:[false,false,true,false,],style: 'smallText'},
    {text:' ',border:[false,false,true,false],style: 'smallText'},
    {text:' ',border:[false,false,true,false],style: 'smallText'},
    {text:' ',border:[false,false,true,false],style: 'smallText'},
    {text:' ',border:[false,false,true,false],style: 'smallText'},
    {text:' ',border:[false,false,true,false],style: 'smallText'},
    {text:' ',border:[false,false,false,false],style: 'smallText'}])
    */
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
    const TAxaleAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.TotalTaxableAmt.toFixed(2):this.transactionProductDetails.Sub_Total.toFixed(2);
    const ShowTaxable = (this.transactionProductDetails.IsTaxable)?'Taxable: ':'Subtotal: ' ;
    const DiscountShow = (this.transactionProductDetails.IsTaxable)?'Discount on bill: ':'Total Discount: ';
    const DiscountAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.DiscountOnBill.toFixed(2):this.transactionProductDetails.DiscountOnTotal.toFixed(2);
    const data = [
      {
        border: [true, true, false, false],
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
                        text: "Item Disc:  -" + this.currency + this.transactionProductDetails.Total_Discount.toFixed(2),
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
            text: this.transactionProductDetails.TDS != 0 ? 'TDS: ' : '', alignment: 'right'
          },
          // { text: 'Discount: ', alignment: 'right' },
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

          { text: (+DiscountAmt > 0)?DiscountShow:'', alignment: 'right' },
          {
            text: this.transactionProductDetails.TCS != 0 ? 'TCS: ' : '', alignment: 'right'
          },
          { text: (this.transactionProductDetails.TotalExchangeAmount) ? 'Exchange Cost: ' : '', alignment: 'right' },
          { text: 'Round Off: ', alignment: 'right' },
          { text: 'Grand Total: ', alignment: 'right' }
        ]]


      },
      '', '', '', '',
      {
        alignment: 'right', border: [false, true, false, false],
        style: 'smallText',

        columns: [[
          // { text: this.currency, },
          // { text: this.currency },
          {
            text: this.transactionProductDetails.TDS != 0 ? this.currency : '',
          },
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
          { text: this.currency, },
          {

            text: (+DiscountAmt > 0) ? '- ' + this.currency : ''
          },
          {
            text: this.transactionProductDetails.TCS != 0 ? this.currency : '',
          },
          { text: (this.transactionProductDetails.TotalExchangeAmount) ? '- ' + this.currency : '', },
          { text: this.currency, },
          { text: this.currency, }
        ]]

      },
      {
        border: [true, true, true, false],
        style: 'smallText',
        colSpan: 2,
        columns: [[
          {
            text: TAxaleAmt
          },
          {
          text: this.transactionProductDetails.TDS != 0 ? this.transactionProductDetails.TDS.toFixed(2) : '',
          },
          // {
          //   text: '- ' + this.transactionProductDetails.Total_Discount.toFixed(2),
          // },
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
          { text: (+DiscountAmt > 0)? DiscountAmt : '', },
          {
            text: this.transactionProductDetails.TCS != 0 ? this.transactionProductDetails.TCS.toFixed(2) : '',
            },
          { text: (this.transactionProductDetails.TotalExchangeAmount) ? this.transactionProductDetails.TotalExchangeAmount.toFixed(2) : '', },
          { text: this.transactionProductDetails.Round_OFF.toFixed(2), },
          { text: this.transactionProductDetails.TotalAmount.toFixed(2), },
          {text: '(' + toWords.convert(this.transactionProductDetails.TotalAmount) + ')'},
        ]]

      }, '', 
    ]
    return data;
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
        text: ' AUTHORIZED SIGNATORY',
        bold: true,
        fontSize: 10,
        alignment: 'right',

      },];
    //  } else
    //   return null;
  }
  getTransactionDetailsHeader(){
   let obj:any
   if(this.transactionProductDetails.IsTaxable){
    if(this.transactionProductDetails.IsGstType){
    obj= {
    style: 'amountText',
    // decoration: 'underline',
    alignment: 'center',
    bold:true,
			columns: [
        // commented because of req. changes
				// {
				// 	width: 10,
				// 	text: 'Sr.'
				// },
				{
          width: (this.IsMRP || this.IsLenthWidthColShow)? 60:90,
					text: 'Items',
          alignment: 'center',
				},

				{
					width: (this.IsMRP)? 30:0,
          alignment: 'center',
					text:(this.IsMRP)? 'Mrp':'',
				},
				{
					width: (this.IsLenthWidthColShow )? 30:0,
          alignment: 'center',
					text:(this.IsLenthWidthColShow)? 'Sqft':'',
				},
        {
          width: 23,
          text: 'Qty',
          alignment: 'center',
        },
        {
          width: 30,
          alignment: 'center',
          text: 'Rate'
        },
				{
          alignment: 'center',
					width: 17,
					text: 'GST'
				},
				{
					width: 30,
					text: 'Amount',
          alignment: 'center',
				},
			]
    }
  }else{
    obj= {
      style: 'amountText',
      // decoration: 'underline',
      alignment: 'center',
      bold:true,
        columns: [
          // commented because of req. changes
          // {
          //   width: 10,
          //   text: 'Sr.'
          // },
          {
            width: (this.IsMRP || this.IsLenthWidthColShow)? 60:90,
            text: 'Items',
            alignment: 'center',
          },
  
          {
            width: (this.IsMRP)? 30:0,
            alignment: 'center',
            text:(this.IsMRP)? 'Mrp':'',
          },
          {
            width: (this.IsLenthWidthColShow )? 30:0,
            alignment: 'center',
            text:(this.IsLenthWidthColShow)? 'Sqft':'',
          },
          {
            width: 23,
            text: 'Qty',
            alignment: 'center',
          },
          {
            width: 30,
            alignment: 'center',
            text: 'Rate'
          },
          {
            width: 17,
            alignment: 'center',
            text: 'TAX'
          },
          {
            width: 30,
            text: 'Amount',
            alignment: 'center',
          },
        ]
      }

  }
  }else{
    obj= {
      style: 'amountText',
      // decoration: 'underline',
      alignment: 'center',
      bold:true,
        columns: [
          // {
          //   width: 10,
          //   text: 'Sr.'
          // },
          {
            width: (this.IsMRP || this.IsLenthWidthColShow)? 60:90,
            text: 'Items',
            alignment: 'center',
          },
  
          {
            width: (this.IsMRP)? 30:0,
            alignment: 'center',
            text:(this.IsMRP)? 'Mrp':'',
          },
          {
            width: (this.IsLenthWidthColShow )? 30:0,
            alignment: 'center',
            text:(this.IsLenthWidthColShow)? 'Sqft':'',
          },
          {
            width: 23,
            text: 'Qty',
            alignment: 'center',
          },
          {
            width: 30,
            alignment: 'center',
            text: 'Rate'
          },
          {
            width: 30,
            text: 'Amount',
            alignment: 'right',
          },
        ]
      }
  }
    return obj
  }

  getTransactionHeaderDetailsA4L(){
    let header = [];
    if(this.IsIndTypeJewellery){    
      if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
      { 
        if(this.transactionProductDetails.Total_IGST){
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
        if(this.transactionProductDetails.IsTaxable){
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
    if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
    { 
      if(this.transactionProductDetails.Total_IGST){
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
      if(this.transactionProductDetails.IsTaxable){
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
      
      this.transactionProductDetails.productDetails.forEach((data, i) => {
        let newData: any[] = [];
        const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
        const AmtWdDisc={ text: [
          { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
          { text:(data.Discount_Amount) ?'\n- '+ this.currency + data.Discount_Amount.toFixed(2) : '', style: 'paymentDetails' },
        ] };
        if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
          if (this.transactionProductDetails.Total_IGST) {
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
                        { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                        { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                        // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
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
                  { text: (data.IGST_Amount) ? this.currency + data.IGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                 ]]
                },
                  AmtWdDisc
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
                      { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                      { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                      // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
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
                  { text: (data.CGST_Amount) ?  this.currency + data.CGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                 ]]
                },
                {
                  columns:[[
                  { text: (data.SGST_Amount) ?  this.currency + data.SGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                 ]]
                },
                  AmtWdDisc
                ]
      
      
          }
      }
      else {
        if (this.transactionProductDetails.IsTaxable) {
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
                      { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                      { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                      // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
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
                  { text: (data.NonGst_Tax)?data.NonGst_Tax + '%':'0%' },
                  { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                 ]]
                },
                  AmtWdDisc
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
                      { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? 'Hsn Code :'+ data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                      { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                      // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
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
                AmtWdDisc
                ]
          }
      }
  
        prodDetails.push(newData)
      })
     
    }else{
    this.transactionProductDetails.productDetails.forEach((data, i) => {
      const AmtWdDisc={ text: [
        { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
        { text:(data.Discount_Amount) ?'\n- '+ this.currency + data.Discount_Amount.toFixed(2) : '', style: 'paymentDetails' },
      ] };
      let newData: any[] = [];
      const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
      if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
        if (this.transactionProductDetails.Total_IGST) {
            newData = [
                { text: i + 1, style: 'paymentDetails', alignment: 'left' },
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                {
                    columns: [[
                        { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                        { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                        // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                        this.customField(data.CustomFieldDetails, pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (data.ProductSize)?data.ProductSize:''},
                // { text: (data.MRP) ? this.currency +data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
               {
                  columns:[[
                  { text: (data.IGST_Amount) ? this.currency + data.IGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                 ]]
          },
                // { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                AmtWdDisc
            ]
        }
        else {
            newData = [
                { text: i + 1, style: 'smallText' },
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                {
                    columns: [[
                        { text: data.ProductName, style: 'smallText', alignment: 'left' },
                        { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                        // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                        this.customField(data.CustomFieldDetails, pageSize),
                        { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'smallText', alignment: 'left' },
                        this.serialNo(data.serialNoDetails, pageSize),
                    ]]
                },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (data.ProductSize)?data.ProductSize :'' },
                // { text: (data.MRP) ?  this.currency + data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
               {
                  columns:[[
                  { text: (data.CGST_Amount) ?  this.currency + data.CGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                 ]]
          },
               {
                  columns:[[
                  { text: (data.SGST_Amount) ?  this.currency + data.SGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                 ]]
          },
                AmtWdDisc
            ]
    
    
        }
    }
    else {
        if (this.transactionProductDetails.IsTaxable) {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
              {
                  columns: [[
                      { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                      { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                      // { text: (data.BatchBarcode) ? 'Batch Id :'+ data.BatchBarcode : '', style: 'paymentDetails', alignment: 'left' },
                      this.customField(data.CustomFieldDetails, pageSize),
                      { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                      this.serialNo(data.serialNoDetails, pageSize),
                  ]]
              },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                  { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.NonGst_Tax)?data.NonGst_Tax + '%':'0%' },
                 ]]
                },
                // { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                AmtWdDisc
            ]
        }
        else {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              {
                  columns: [[
                      { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                      this.customField(data.CustomFieldDetails, pageSize),
                      { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
                      this.serialNo(data.serialNoDetails, pageSize),
                  ]]
              },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
                // { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                AmtWdDisc
            ]
        }
    }

      prodDetails.push(newData)
    })
  }
    return prodDetails
  }
  getServicesDetailsA4L(){
    const prodDetails: any[] = [];
    let header: any[] = [];
   if(this.transactionProductDetails.ServiceTypeDetails.length) {
      header = (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)?
       ( (this.transactionProductDetails.Total_IGST) ?
        [{text: 'Additional Charges:',colSpan: 8,fontSize: 10, alignment:'left' },'', '', '', '', '', '', '']
        :[{text: 'Additional Charges:',colSpan: 10,fontSize: 10, alignment:'left' },'', '', '', '', '', '', '', '', '']):((this.transactionProductDetails.IsTaxable)?([{text: 'Additional Charges:',colSpan: 8,fontSize: 10, alignment:'left' },'', '', '', '', '', '', '']): ([{text: 'Additional Charges:',colSpan: 5,fontSize: 10, alignment:'left' },'', '', '', '']));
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
    const DiscountAmt = (this.transactionProductDetails.IsTaxable)?this.transactionProductDetails.DiscountOnBill.toFixed(2):this.transactionProductDetails.DiscountOnTotal.toFixed(2);
    let obj = [];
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
                        text: "Total Item:  " +this.transactionProductDetails.Total_Item,
                        alignment: 'left',
                      },
                      (this.transactionProductDetails.IsTaxable)?{
                        width: 35 + '%',
                        margin: [5, 0, 0, 0],
                        text: "Subtotal:  " + this.currency + this.transactionProductDetails.Sub_Total.toFixed(2),
                      }:'',
                      (this.transactionProductDetails.IsTaxable)?{
                        width: 35 + '%',
                        margin: [5, 0, 0, 0],
                        text: "Item Disc:  -" + this.currency + this.transactionProductDetails.Total_Discount.toFixed(2),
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
                      (this.IsBalanceSheet)?( {
                       
                        columns: [[
      
                          this.getBalanceSheetObj(pageSize),
                    
                        ]],
                      
      
                        alignment: 'right',
                    }):''
                  ],
                },
                 {
                  columns: [
                  {
                    width: 40 + '%',
                    alignment: 'left',
                    columns: [[
                      {
                        text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? 'E-way Bill No: ' : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? 'E-way Bill Date: ' : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? 'Delivery Note: ' : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? 'Delivery Note Date: ' : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? "Buyer's Order No: " : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? "Buyer's Order Date: " : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? 'Dispatch Doc No: ' : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.Description) ? 'Description: ' : ''
        
                      },
        
        
                    ]]
        
                  },
                  {
                    width: 40 + '%',
                    alignment: 'justify',
                    columns: [[
                      {
                        text: (this.transactionProductDetails.EwayDetails.EwayBillNo) ? this.transactionProductDetails.EwayDetails.EwayBillNo : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.EwayBillDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.EwayBillDate, "mediumDate") : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.DeliveryNote) ? this.transactionProductDetails.EwayDetails.DeliveryNote : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.DeliveryNoteDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.DeliveryNoteDate, "mediumDate") : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.BuyerOrderNo) ? this.transactionProductDetails.EwayDetails.BuyerOrderNo : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.BuyerOrderDate) ? this.datePipe.transform(this.transactionProductDetails.EwayDetails.BuyerOrderDate, "mediumDate") : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.DispatchDocNo) ? this.transactionProductDetails.EwayDetails.DispatchDocNo : '',
        
                      },
                      {
                        text: (this.transactionProductDetails.EwayDetails.Description) ? this.transactionProductDetails.EwayDetails.Description : ''
        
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
                          {
                            text: this.transactionProductDetails.TDS !=0 ? 'TDS: ' : '',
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
                            text: (+DiscountAmt > 0)? DiscountShow:'',
                          },
                          {
                            text: this.transactionProductDetails.TCS != 0 ? 'TCS: ' : '',
                          },
                          {
                            text: (this.transactionProductDetails.TotalExchangeAmount) ? 'Exchange Cost: ' : ''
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
                          {
                            text: this.transactionProductDetails.TDS !=0 ? '' + this.currency + this.transactionProductDetails.TDS.toFixed(2) : '',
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
                            text: (+DiscountAmt > 0)? '- ' + this.currency + ' ' + DiscountAmt : '',
                          },
                          {
                            text: this.transactionProductDetails.TCS != 0 ? '' + this.currency + this.transactionProductDetails.TCS.toFixed(2) : '',
                            },
                          {
                            text: (this.transactionProductDetails.TotalExchangeAmount) ? '- ' + this.currency + ' ' + this.transactionProductDetails.TotalExchangeAmount.toFixed(2) : '',
                          },
                          {
                            text: this.currency + ' ' + this.transactionProductDetails.Round_OFF.toFixed(2),
                          },
                          {
                            text: this.currency + this.transactionProductDetails.TotalAmount.toFixed(2)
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
                        {
                        columns: [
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
                            text: this.currency + this.transactionProductDetails.Balance.toFixed(2)
                            }
                          ]]
                          }
                        ]
                        },
                        this.getTotalDiscountAmountDetails(pageSize),
                        this.getReverseAmountDetails(pageSize),
                      ]]
                    }
                    ],
              }
            ],
              border: (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)? [true, false, true, false]: [true, false, true, true], 
            }
        ]
    return obj

  }
  getAllDetailsA4LObj() {
    let structureToView =[];
    const emiDetails = [];
      const paymentDetails = [];
      const bankDetails = [];
        const upiDetails = [];
    if (this.transactionProductDetails.paymentDetails && this.transactionProductDetails.paymentDetails.length) {
      
      this.transactionProductDetails.EmiDetails.forEach((data, i) => {
        const status = (data.Status === 'OPEN') ? data.PaymentSchedule : (data.PaymentSchedule === 'Paid') ? data.PaymentSchedule + ' On ' + this.datePipe.transform(data.Paid_Date, "mediumDate") : data.PaymentSchedule;
        emiDetails.push(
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
                    text: 'EMI NO: ',

                  },
                  {
                    text: (data.Status === 'OPEN') ? 'Due Amount: ' : (data.PaymentSchedule === 'Paid') ? 'Paid Amount' : 'EMI Amount',

                  },
                  {
                    text: 'EMI Date: ',

                  },
                  {
                    text: 'Status: '
                  },


                ]]

              },
              {
                width: '*',
                columns: [[
                  {
                    text: data.EMI_no,

                  },
                  {
                    text: this.currency + data.Amount.toFixed(2),

                  },
                  {
                    text: this.datePipe.transform(data.Due_date, "mediumDate"),

                  },
                  {
                    text: status
                  }


                ]]

              },]
          }
        )


      });


      this.transactionProductDetails.paymentDetails.forEach((data, i) => {
        if (data.Method_Id === Payment_Method.Cash) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 40 + '%',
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
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.UPI) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 40 + '%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: ',
                    },
                    {
                      text: 'UPI Amount: ',
                    },
                    {
                      text: 'Payment Date: ',
                    },
                    {
                      text: (data.MR_no) ? 'UPI Details: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.NEFT) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 40 + '%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: ',
                    },
                    {
                      text: 'NEFT Amount: ',
                    },
                    {
                      text: 'Payment Date: ',
                    },
                    {
                      text: (data.MR_no) ? 'Transaction Details: ' : '',
                    },


                  ]]

                },
                {
                  width: '*',
                  columns: [[
                    {
                      text: data.Payment_Mode,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.CreditNote) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 40+'%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: ',

                    },
                    {
                      text: 'CreditNote Id: ',

                    },
                    {
                      text: 'Amount: ',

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
                      text: data.Payment_Mode,

                    },
                    {
                      text: data.creditnoteId,

                    },
                    {
                      text: this.currency + data.Amount.toFixed(2),

                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },


                  ]]

                },]
            }
          )
        }
        else if (data.Method_Id === Payment_Method.Cheque) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 10, 0]
                },
                {
                  width: 40 + '%',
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
                      text: 'Pay To: '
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
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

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
                      text: data.Pay_to
                    },
                    {
                      text: (data.MR_no) ? data.MR_no : '',
                    },

                  ]]

                },]
            }
          )
        }else if (data.Method_Id === Payment_Method.Card) {
          paymentDetails.push(
            {
              style: 'paymentDetails',
              columns: [
                {
                  width: 10 + '%',
                  text: i + 1 + '. ',
                  margin: [0, 0, 5, 0]
                },
                {
                  width: 40 + '%',
                  alignment: 'left',
                  columns: [[
                    {
                      text: 'Payment Mode: '
                    },
                    {
                      text: 'Card Amount: '
                    },
                    {
                      text: 'Payment Date: ',

                    },

                    {
                      text: 'Bank Name: ',

                    },
                    {
                      text: 'Card Name: ',

                    },
                    {
                      text: 'Card No: ',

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
                      text: data.Payment_Mode
                    },
                    {
                      text: this.currency + data.Amount.toFixed(2)
                    },
                    {
                      text: this.datePipe.transform(data.Payment_date, "mediumDate"),

                    },

                    {
                      text: data.Card_Bank,

                    },
                    {
                      text: data.Card_Name
                    },
                    {
                      text: data.Card_LastDigit,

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
    this.orgBankDetailsToShow.forEach((data, i) => {
          if (data.IsActive) {
            bankDetails.push({
              fontSize: 8,


              columns: [[
                {

                  columns: [
                    {

                      width: 50 + '%',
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
                      width: 50 + '%',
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
                      width: 50 + '%',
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
                      width: 50 + '%',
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
          margin: [0, 1, 0, 0],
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
          margin: [5, 1, 0, 0],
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
                      text: (upiDetails.length) ? 'UPI Details' : '',

                    },

                  ]
                ]
              },
              layout: 'noBorders'
            },

            ...upiDetails
          ]]


        }:{text:''}):{text:''};
        const emiDetailsStr = (emiDetails.length) ?{
          //  pageBreak: 'before',
          unbreakable: true,
          colSpan: 4,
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
                      text: (emiDetails.length) ? 'EMI DETAILS' : '',

                    },

                  ]
                ]
              },
              layout: 'noBorders'
            },

            ...emiDetails
          ]]


        }:{text:''};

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
                      // fillColor:(this.transactionProductDetails.paymentDetails.length)?'#f2dfd0':'#ffffff',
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
                  [upiDetailsStr],
                  [bankDetailsStr],
                  [emiDetailsStr],
                  [paymentDetailsStr],
              ],border: [true, false, true, false]}]
    return structureToView

  }
  getWidthA4L(){
    let width = [];
    if(this.IsIndTypeJewellery){
      if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
        { 
          if(this.transactionProductDetails.Total_IGST){
          width = [ 6+'%', 35+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%',7+'%',8+'%'];
        }
        else 
        {
          width = [ 6+'%', 28+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%',7+'%',7+'%',8+'%'];
        }
      }
      else
      {
        if(this.transactionProductDetails.IsTaxable){
          width = [ 6+'%', 35+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%',7+'%',8+'%'];
        }
        else{
          width = [ 6+'%', 50+'%',5+'%',7+'%',5+'%',5+'%',7+'%',7+'%',8+'%'];
        }
      } 
    }else{
    switch (this.checkForPdfShow) {
      case 0:
         if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
        { 
          if(this.transactionProductDetails.Total_IGST){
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
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 58+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else{
            width = [3+'%', 79+'%',7+'%',3+'%',8+'%'];
          }
        }
        break;
      case 1:
         if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType){ 
          if(this.transactionProductDetails.Total_IGST){
            width = [3+'%', 6+'%', 50+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 43+'%',8+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
          }
        }
        else{
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 50+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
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
            width = [3+'%', 6+'%', 42+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
          }
          else 
          {
            width = [3+'%', 6+'%', 35+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
          }
        }
        else
        {
          if(this.transactionProductDetails.IsTaxable){
            width = [3+'%', 6+'%', 42+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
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
             width = [3+'%', 6+'%', 34+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',8+'%'];
           }
           else 
           {
             width = [3+'%', 6+'%', 27+'%',8+'%',8+'%',8+'%',7+'%',3+'%',8+'%',7+'%',7+'%',8+'%'];
           }
        }
        else
        {
          if(this.transactionProductDetails.IsTaxable){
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
  getcol3productDetailsforprintA4(data){
    const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
            let x:any[] =[];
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
            if(this.IsProductManufactureDate) {
              x.push({ text: (data.Manufacturedate)?this.datePipe.transform(data.Manufacturedate, "shortDate") :'' })
            }
            if(this.IsProductExpiryDate) {
              x.push({ text: (data.Expdate)?this.datePipe.transform(data.Expdate, "shortDate") :'' })
            }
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

            x.push({ text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+'\n'+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },)
            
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
    if(this.IsProductManufactureDate) {
      x.push({ text: 'mfgdate' })
    }
    if(this.IsProductExpiryDate) {
      x.push({ text: 'exp date' },)
    }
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
  getExchangeProductDetailsforA4L(){
    const pro = [];
   if (this.transactionProductDetails.GetExchageproductDetails.length){
      this.transactionProductDetails.GetExchageproductDetails.forEach((data, i) => {
        const AmtWdDisc={ text: [
          { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
          { text:(data.Discount_Amount) ?'\n- '+ this.currency + data.Discount_Amount.toFixed(2) : '', style: 'paymentDetails' },
        ] };
      let newData: any[] = [];
      const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
      let price = (data.Quantity > 0) ? (rate - (data.Discount_Amount / data.Quantity)) : 0;
      price = FunctionUtils.roundDecimal(price, 2);
      if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
        if (this.transactionProductDetails.Total_IGST) {
            newData = [
                { text: i + 1, style: 'paymentDetails', alignment: 'left' },
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                {
                  border: [false, false, true, true,],
                  columns: [[
                    { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 ,alignment: 'left'},
                    { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', alignment: 'left'},
                    { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', alignment: 'left' }
      
                  ]]
                },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (data.ProductSize)?data.ProductSize:''},
                // { text: (data.MRP) ? this.currency +data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
                {
                  columns:[[
                  { text: (data.IGST_Amount) ? this.currency + data.IGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.IGSTPercentage)?data.IGSTPercentage + '%':'0%' },
                 ]]
                },
                // { text: [
                //   { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                //   { text:(data.Discount_Amount) ?'- '+ this.currency + data.Discount_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // ] },
                AmtWdDisc
            ]
        }
        else {
            newData = [
                { text: i + 1, style: 'smallText' },
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                {
                  border: [false, false, true, true,],
                  columns: [[
                    { text: data.ProductName, border: [false, false, true, false,], style: 'smallText',alignment: 'left' },
                    { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText',alignment: 'left' },
                    { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText',alignment: 'left' },
      
                  ]]
                },
                ...this.getcol3productDetailsforprintA4(data),
                // { text: (data.ProductSize)?data.ProductSize :'' },
                // { text: (data.MRP) ?  this.currency + data.MRP.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                // { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
                {
                  columns:[[
                  { text: (data.CGST_Amount) ?  this.currency + data.CGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.CGSTPercentage)?data.CGSTPercentage + '%':'0%', style: 'paymentDetails' },
                 ]]
                },
                {
                  columns:[[
                  { text: (data.SGST_Amount) ?  this.currency + data.SGST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                  { text: (data.SGSTPercentage)?data.SGSTPercentage + '%':'0%', style: 'paymentDetails' },
                 ]]
                },
                // { text: (data.Amount) ?  this.currency +data.Amount.toFixed(2) + disc : this.currency +'0.00' + disc, style: 'paymentDetails' },
                AmtWdDisc
            ]
    
    
        }
    }
    else {
    if (this.transactionProductDetails.IsTaxable) {
        newData = [
          { text: i + 1, style: 'paymentDetails', alignment: 'left' },
          { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
          {
            border: [false, false, true, true,],
            columns: [[
              { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 ,alignment: 'left'},
              { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', alignment: 'left'},
              { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', alignment: 'left' }

            ]]
          },
          ...this.getcol3productDetailsforprintA4(data),
          // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
          // { text: (data.Quantity) ? ((data.FreeProdQty > 0) ? (data.Quantity +'+'+ data.FreeProdQty +'fr'+' '+data.MetricUnitShortName):(data.Quantity+data.MetricUnitShortName)) : '', style: 'smallText' },
          { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
          { 
            columns:[[
            { text: (data.Tax_Amount) ? this.currency + data.Tax_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            { text: (data.NonGst_Tax)?data.NonGst_Tax + '%':'0%' },
            ]]
          },
          // { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
          AmtWdDisc
      ]
    }
    else {
        newData = [
          { text: i + 1, style: 'paymentDetails', alignment: 'left' },
          {
            border: [false, false, true, true,],
            columns: [[
              { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 ,alignment: 'left'},
              { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', alignment: 'left'},
              { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', alignment: 'left' }

            ]]
          },
            ...this.getcol3productDetailsforprintA4(data),
            // { text: (rate) ? this.currency + rate.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            // { text: (data.Quantity) ? data.Quantity : '', style: 'smallText' },
            // { text: (data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
            AmtWdDisc
        ]
    }
    }
    pro.push(newData)
    })
  }
    return pro 
    
  }
  onclickChequeImage(val){
    this.IsClickChequeImage = true;
    console.log("gvfyfcgfdgfdb----",this.IsClickChequeImage)
    if(val == 1){
      this.ChequeImage = this.transactionProductDetails.ChequeFrontpage;
    }else{
      this.ChequeImage = this.transactionProductDetails.ChequeBackpage;
    }
  }
  ChangebankDetails(bank){
    let bankDetailsModel = new Bank();
    bankDetailsModel = {...bank};
    console.log('gbijerghdfjkfk----',bank);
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
    let  UpiModel = new Upi();
    UpiModel = {...upi};
    console.log('gbijerghdfjkfk----',upi);
    this.UpiDetailsToShow.forEach((data, i) => {
      if(data.UPI_id === upi.UPI_id ){
        data.IsActive = true;
      }
      else{
        data.IsActive = false;
      }
    });

  }
  OnClickEdit(selectedtransactionId){
    this.logService.error('AccountComponent', 'OnClickEdit()', 'Edit Data Tranasction ID------',selectedtransactionId);
    this.dataService.IsSaleEdit = true;
    this.dataService.IsSaleDraft = false;
    this.getproductDetailsbyTranctionId(selectedtransactionId,this.retailerUserType);
  }
  OnClickEditOption(){
    this.logService.error('AccountComponent', 'OnClickEditOption()', 'Edit Data------', this.transactionProductDetails);
    this.dataService.IsSaleEdit = true;
    this.dataService.SaleInvoiceDetailsObj = this.transactionProductDetails;
    this.router.navigate(['../Billing'], { relativeTo: this.activedRouter });
  }
  getproductDetailsbyTranctionId (transactionId,  retailerUserId='' ) {
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.ShowFullOrgDetails=false;
    this.ShowFullUserDetails=false;
    this.ShowFullShippingDetails=false;
    this.IsEmiPayment = false;
    this.transactionProductDetails = null;
    this.IsUpdate = false;
    const proarry = [];
    this.allServices.GetBillingDetails( transactionId, retailerUserId, ).subscribe(
      data => {
        if (data.length > 0) {
          this.message = this.stringUtility.waitingMessage;
          const fullData = data[0];
          const transactionObj = new AccountTransactionDetails(fullData);
          // ✅ Map MultiDiscountOnSale to productDetails
          const multiDiscountArray = fullData.MultiDiscountOnSale || [];
        if (transactionObj.productDetails?.length && multiDiscountArray.length) {
          transactionObj.productDetails.forEach(prod => {
            // Assign MultiDiscountOnSale
            prod.MultiDiscountOnSale = multiDiscountArray
              .filter(d => d.ProductId === prod.ProductID)
              .map(d => ({
                ProductId: d.ProductId,
                Discount: d.Discount,
                Amount: d.Amount
              }));
            // ✅ Also assign DiscountBreakdown for UI binding
            prod.DiscountBreakdown = prod.MultiDiscountOnSale.map(dis => ({
              percent: dis.Discount,
              amount: dis.Amount
            }));
          });
        }
          proarry.push(transactionObj);
          this.transactionProductDetails = { ...proarry[0] };
          this.calculateGroupedDiscounts();
          this.logService.log('AccountComponent', 'getproductDetailsbyTranctionId()', 'transaction details', this.transactionProductDetails)
          this.orgBankDetailsToShow = null;
          this.UpiDetailsToShow = null;
          this.orgBankDetailsToShow = (this.transactionProductDetails.orgBankDetails)?[...this.transactionProductDetails.orgBankDetails]:[];
          this.UpiDetailsToShow = (this.transactionProductDetails.UpiDetails)?[...this.transactionProductDetails.UpiDetails]:[];
          this.isLoading = false;
          this.message = '';
          if(this.dataService.IsSaleEdit){
          // const accountTransactionDetails = new AccountTransactionDetails(this.transactionProductDetails);
          this.dataService.SaleInvoiceDetailsObj = this.transactionProductDetails;
          this.router.navigate(['../Billing'], { relativeTo: this.activedRouter });
          // const billingEditModel = this.mapAccountTransactionToBillingEdit(accountTransactionDetails);
          // console.log("jhfverjhfrhjfjherjhrejh------------",this.dataService.SaleInvoiceDetailsObj)
          //  this.BillingEditModelSet (this.transactionProductDetails)
            
          }
        } else {
          this.isLoading = false;
          this.message = (!this.IsUpdate) ? this.stringUtility.unAvailableMessage : '';
          this.logService.warn('AccountComponent', 'getproductDetailsbyTranctionId()', 'onSuccess-', 'data is empty')
        }
        return true;
      },
      error => {
        this.isLoading = false;
        this.logService.error('AccountComponent', 'getproductDetailsbyTranctionId()', 'onError-', 'error-', error);
        if (!this.IsUpdate && !this.transactionDetails) {
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.message = this.stringUtility.errorMessage;
        } else
          this.message = '';
        return throwError(error);
      });
      this.transactionDetails = true;
  }
  getWidthA5(){
    let width = [];
    switch (this.checkForPdfShow) {
      case 0:
        width = (this.transactionProductDetails.IsTaxable)?[3+'%',  55+'%',8+'%',8+'%',8+'%', 8+'%',10+'%']:[3+'%',  71+'%',8+'%',8+'%',10+'%'];
        break;
      case 1:
        width = (this.transactionProductDetails.IsTaxable)? [3+'%',  47+'%',8+'%',8+'%',8+'%',8+'%', 8+'%',10+'%']:[3+'%',  63+'%',8+'%',8+'%',8+'%',10+'%'] ;
        break;
      case 2:
        width = (this.transactionProductDetails.IsTaxable)? [3+'%', 39+'%',8+'%',8+'%',8+'%',8+'%',8+'%', 8+'%', 10+'%'] : [3+'%',  55+'%',8+'%',8+'%',8+'%',8+'%',10+'%'] ;
        break;
      case 3:
        width = (this.transactionProductDetails.IsTaxable)?  [3+'%', 31+'%',8+'%',8+'%',8+'%',8+'%',8+'%',8+'%', 8+'%',10+'%'] : [3+'%',  47+'%',8+'%',8+'%',8+'%',8+'%',8+'%',10+'%'] ;
        
    }
  
    return width
  }
  getA5ProductDetails(pageSize){
    const obj =
    (this.transactionProductDetails.productDetails.length) ?({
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
  getA5ExchangeheaderDetails(){
    const obj =
    (this.transactionProductDetails.GetExchageproductDetails.length) ?({
      colSpan: 8,
      style: 'smallText',
      table: {
        widths: [100 + '%'],
          
         body: [
         [ {text: 'Exchange Details:',fontSize: 10, alignment:'left', },]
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
  getA5ExchangeProductDetails(){
    const obj =
    (this.transactionProductDetails.GetExchageproductDetails.length) ?({
      colSpan: 8,
      style: 'smallText',
      table: {
        widths: this.getWidthA5(),
        headerRows: 1,
       body: [
        ...this.getExchangeDetailsA5(),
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
  getA5ServicesDetails (){
    const widthSforA4l:any[] =  (this.transactionProductDetails.IsTaxable)?[3+'%',  63+'%',8+'%',8+'%',8+'%',10+'%']:[3+'%',  71+'%',8+'%',8+'%',10+'%'];
    const obj =
    (this.transactionProductDetails.ServiceTypeDetails.length) ?({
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
  getTransactionHeaderDetailsA5(){
    let header = [];
   
    if(this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType)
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
      if(this.transactionProductDetails.IsTaxable){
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
    this.transactionProductDetails.productDetails.forEach((data, i) => {
      const AmtWdDisc={ text: [
        { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
        { text:(data.Discount_Amount) ?'\n- '+ this.currency + data.Discount_Amount.toFixed(2) : '\n- '+  this.currency +'0.00' , style: 'paymentDetails' },
      ] };
      let newData: any[] = [];
      const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
      if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
        newData = [
          { text: i + 1, style: 'paymentDetails', alignment: 'left' },
          {
            columns: [[
              { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
              { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
              { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
              this.customField(data.CustomFieldDetails, pageSize),
              { text: (data.serialNoDetails.length > 0) ? 'IMEI/Serial number' : '', style: 'paymentDetails', alignment: 'left' },
              this.serialNo(data.serialNoDetails, pageSize),
              ]]
          },
          ...this.getcol3productDetailsforprintA4(data),
          { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
          {
            columns: [[
              { text: (data.GST_Amount) ? this.currency + data.GST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
              { text: (data.GSTPercentage)? '( '+data.GSTPercentage + '% )':'( 0% )', alignment: 'center' },
              ]]
          },
          AmtWdDisc
        ]
      }
    else {
        if (this.transactionProductDetails.IsTaxable) {
            newData = [
              { text: i + 1, style: 'paymentDetails', alignment: 'left' },
              {
                columns: [[
                  { text: data.ProductName, style: 'paymentDetails', alignment: 'left' },
                  { text: (data.BatchnoLotNo) ? 'Batch/Lot No : ' + data.BatchnoLotNo : '', style: 'paymentDetails', alignment: 'left' },
                  { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                  this.customField(data.CustomFieldDetails, pageSize),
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
                      this.customField(data.CustomFieldDetails, pageSize),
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
  getExchangeDetailsA5 (){
    const pro = [];
   if (this.transactionProductDetails.GetExchageproductDetails.length){
      this.transactionProductDetails.GetExchageproductDetails.forEach((data, i) => {
        const AmtWdDisc={ text: [
          { text:(data.Amount) ? this.currency + data.Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
          { text:(data.Discount_Amount) ?'\n- '+ this.currency + data.Discount_Amount.toFixed(2) : '', style: 'paymentDetails' },
        ] };
      let newData: any[] = [];
      const rate = (this.transactionProductDetails.IsInclusive) ? data.Unit_Rate : data.Base_Rate;
      let price = (data.Quantity > 0) ? (rate - (data.Discount_Amount / data.Quantity)) : 0;
      price = FunctionUtils.roundDecimal(price, 2);
      if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
        newData = [
            { text: i + 1, style: 'paymentDetails', alignment: 'left' },
            {
              border: [false, false, true, true,],
              columns: [[
                { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 ,alignment: 'left'},
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
                { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', alignment: 'left'},
                { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', alignment: 'left' }
  
              ]]
            },
            ...this.getcol3productDetailsforprintA4(data),
            { text: (data.Taxable_Amount) ? this.currency + data.Taxable_Amount.toFixed(2) : this.currency +'0.00' , style: 'paymentDetails' },
            {
              columns: [[
                { text: (data.GST_Amount) ? this.currency + data.GST_Amount.toFixed(2) : this.currency +'0.00', style: 'paymentDetails' },
                { text: (data.GSTPercentage)? '( '+data.GSTPercentage + '% )':'( 0% )', alignment: 'center' },
                ]]
            },
            AmtWdDisc
        ]
        
    }
    else {
    if (this.transactionProductDetails.IsTaxable) {
        newData = [
          { text: i + 1, style: 'paymentDetails', alignment: 'left' },
          {
            border: [false, false, true, true,],
            columns: [[
              { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 ,alignment: 'left'},
              { text: (data.HSNCode && this.transactionProductDetails.IsTaxable) ? data.HSNCode : '', style: 'paymentDetails', alignment: 'left' },
              { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', alignment: 'left'},
              { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', alignment: 'left' }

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
            border: [false, false, true, true,],
            columns: [[
              { text: data.ProductName, border: [false, false, true, false,], style: 'smallText', colSpan: (this.transactionProductDetails.IsTaxable) ? 1 : 2 ,alignment: 'left'},
              { text: (data.Reason) ? 'Reason: ' + data.Reason : '', style: 'smallText', alignment: 'left'},
              { text: (data.ReturnTransactionId) ? 'Return Transaction Id: ' + data.ReturnTransactionId : '', style: 'smallText', alignment: 'left' }

            ]]
          },
            ...this.getcol3productDetailsforprintA4(data),
            AmtWdDisc
        ]
    }
    }
    pro.push(newData)
    })
  }
    return pro 
    
  }
  getServicesDetailsA5(){
    const prodDetails: any[] = [];
    let header: any[] = [];
   if(this.transactionProductDetails.ServiceTypeDetails.length) {
      header = (this.transactionProductDetails.IsTaxable)?      
        [{text: 'Additional Charges:',colSpan: 6,fontSize: 10, alignment:'left' },'', '', '', '', '']
        : ([{text: 'Additional Charges:',colSpan: 5,fontSize: 10, alignment:'left' },'', '', '', '']);
    }
    prodDetails.push(header);
    this.transactionProductDetails.ServiceTypeDetails.forEach((data, i) => {
      let newData: any[] = [];
        if (this.transactionProductDetails.IsTaxable && this.transactionProductDetails.IsGstType) {
          newData = [
            { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
            {
              columns: [
                {text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
              ]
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
          if (this.transactionProductDetails.IsTaxable) {
            newData = [
              { text: i + 1 ,style: 'paymentDetails' ,alignment:'center'},
              {
                columns: [
                  {text:( data.Service_Name? data.Service_Name:''),  style: 'paymentDetails',   alignment:'left'},
                  { text: (data.HSNCode && this.transactionProductDetails.IsTaxable)?data.HSNCode:'', style: 'paymentDetails' },
                ]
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
  }


}


