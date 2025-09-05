import { Component, OnInit } from '@angular/core';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService } from 'app/_services';
import { UserDetails, ReportDetailsByRetailerId, OrganisationDetails } from 'app/_models';
import { UserType, Key_Name, currency, PageOrientation } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';


@Component({
  moduleId: module.id,
  templateUrl: 'customerLaser.component.html',
  providers: [DatePipe]

})
export class CustomerLaserReportComponent implements OnInit {

  searchRetailerTerm: string;
  isLoading: boolean;
  IsRetailerData: boolean;
  isflag: boolean;
  searchRetailerMessage: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  SearchRetailersDetails: UserDetails[] = [];
  RetailorDetails: UserDetails = null;
  IsDocumenentLoading: boolean;
  IsUserSelectDate: boolean;
  minToDate: Date;
  fromDate: Date;
  toDate: Date;
  today: Date;
  maxFromDate: Date;
  selectedOption: string;
  startDate: Date;
  endDate: Date;
  ReportDetailsByRetailer: ReportDetailsByRetailerId;
  currency: currency;
  orgDetails: OrganisationDetails = null;
  message: string;


  constructor(
    private AllServices: AllService,
    //private pagerService: PagerService,
    private functionUtil: FunctionUtils,
    private logService: LogService,
    private datePipe: DatePipe,
  ) { }

  ngOnInit() {
    this.today = new Date();
    this.currency = FunctionUtils.getCurrency();
    this.searchRetailerTerm = '';
    this.getOrgDetails();
  }

  getOrgDetails() {
    this.AllServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log('CustomerLaserReportComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
        } else {
          this.logService.warn('CustomerLaserReportComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('CustomerLaserReportComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }



  searchRetailer(data = '') {
    this.ReportDetailsByRetailer = null;
    this.IsRetailerData = false;
    this.isflag = true;
    this.searchRetailerTerm = (data) ? data : this.searchRetailerTerm;
    this.searchRetailerMessage = this.stringUtility.loadingMessage;
    this.AllServices.SearchUserByUserTypeAndName(this.searchRetailerTerm, UserType.Retailer).subscribe(
      data => {
        this.logService.log('CustomerLaserReportComponent', ' searchRetailer()', 'on Success-', data);
        if (data.length > 0) {
          let proarry = [];
          this.SearchRetailersDetails = [];
          map(data, (item, i) => {
            if (item) {
              proarry.push(new UserDetails(item));
            }
          });
          this.SearchRetailersDetails = proarry;
          this.logService.log('CustomerLaserReportComponent', ' searchRetailer()', 'retailer details-', this.SearchRetailersDetails);
          this.searchRetailerMessage = '';

        } else {
          this.logService.warn('CustomerLaserReportComponent', ' searchRetailer()', 'no retailers found', data);
          this.SearchRetailersDetails = [];
          this.searchRetailerMessage = this.stringUtility.unAvailableMessage;
        }
        return true;
      },
      error => {
        this.logService.error('CustomerLaserReportComponent', ' searchRetailer()', 'on Error', error)
        this.searchRetailerMessage = this.stringUtility.errorMessage;
        return throwError(error);
      });
  }

  onSelectRetailer(user) {
    this.RetailorDetails = null;
    this.isflag = false;
    this.RetailorDetails = {...user};
    this.IsRetailerData = true;
    this.searchRetailerTerm = '';
    this.onChangeDate(Key_Name.Today)

  }

  getReportDetailsByRetailerId(startDate?: Date, endDate?: Date) {
    this.ReportDetailsByRetailer = null;
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetReportDetailsByRetailerId(this.RetailorDetails.UserId, startDate, endDate).subscribe(
      data => {
        this.logService.log('CustomerLaserReportComponent', 'getReportDetailsByRetailerId()', 'retailer report details-', data);
        if (data.length > 0) {
          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new ReportDetailsByRetailerId(item));
            }
          });
          this.message = ''
          this.ReportDetailsByRetailer = proarry[0];
        } else {
          this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('CustomerLaserReportComponent', 'getReportDetailsByRetailerId()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.isLoading = false;
        this.message = this.stringUtility.errorMessage;
        this.logService.error('CustomerLaserReportComponent', 'getReportDetailsByRetailerId()', 'error details-', error);
      }
    )
  }

  onChangeDate(value: any) {
    this.IsDocumenentLoading = true;
    this.IsUserSelectDate = false;
    this.fromDate = null;
    this.toDate = null;
    this.minToDate = this.today;
    this.maxFromDate = this.today;
    this.isLoading = true;
    this.ReportDetailsByRetailer = null;


    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2);
        break;
      }
      case Key_Name.LastOneMonth: {
        const todayDate = new Date();
        const last1monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 1))
        const date2 = last1monthDay;
        const date1 = this.today;
        this.selectedOption = 'Last One Month'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2);
        // date2 = 
        break;
      }
      case Key_Name.LastThreeMonth: {
        const todayDate = new Date();
        const last3monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 3))
        const date2 = last3monthDay;
        const date1 = this.today;
        this.selectedOption = 'Last Three Month'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2);
        break;
      }
      case Key_Name.LastSixMonth: {
        const todayDate = new Date();
        const last6monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 6))
        const date2 = last6monthDay;
        const date1 = this.today;
        this.selectedOption = 'Last Six Month'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2);
        break;
      }
      case Key_Name.LastOneYear: {
        const todayDate = new Date();
        const last1yearDay = new Date(todayDate.setFullYear(todayDate.getFullYear() - 1))
        const date2 = last1yearDay;
        const date1 = this.today;
        this.selectedOption = 'Last 1 Year'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2);
        break;
      }
      case Key_Name.CurrentFiscalYear: {  
        const todayDate = new Date();
         const date1 = this.today; 
        const month = todayDate.getMonth();
        const year= month < 3 ? todayDate.getFullYear()-1 : todayDate.getFullYear();
        this.selectedOption = 'Current Fiscal Year';
        const date2 = new Date(year,3,1);
         this.startDate = date2;
         this.endDate = date1;
         this.getReportDetailsByRetailerId(date1, date2);
        break;
      }

      case Key_Name.SelectDateFromCalender: {
        this.isLoading = false;
        this.message = '';
        this.IsUserSelectDate = true;
        break;
      }
      default: {
        this.selectedOption = 'All';
        this.startDate = null;
        this.endDate = this.today;
        this.getReportDetailsByRetailerId()
        break;
      }
    }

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
    this.isLoading = true;
    if (this.fromDate != null && this.toDate != null) {
      if (this.fromDate > this.toDate) {
        this.isLoading = false;
        return false;
      } else {
        const date2 = this.fromDate;
        const date1 = this.toDate;
        this.selectedOption = ''
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByRetailerId(date1, date2)
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }


  getTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsByRetailer.lstTransactionDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.TransactionId,
            style: 'tableBody'
          },
          {
            text: this.datePipe.transform(new Date(data.Date), "medium"),
            style: 'tableBody',

          },
          {
            text: this.currency + data.CGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.SGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.IGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.TotalAmount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.AmountPaid.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.Carried_Balance.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.Balance.toFixed(2),
            style: 'tableBody'
          },
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'TransactionId', style: 'tableHeader', fontSize: 10 },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, { text: 'Amount Received', style: 'tableHeader' },
        { text: 'Carried Balance', style: 'tableHeader' }, { text: 'Balance', style: 'tableHeader' },],
      ...pro,
     

    ]
  }
  getReturnTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsByRetailer.lstReturnTransactionDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.TransactionId,
            style: 'tableBody'
          },
          {
            text: this.datePipe.transform(new Date(data.Date), "medium"),
            style: 'tableBody',

          },
          {
            text: this.currency + data.CGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.SGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.IGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.TotalAmount.toFixed(2),
            style: 'tableBody'
          },
          // {
          //   text: this.currency + data.AmountPaid.toFixed(2),
          //   style: 'tableBody'
          // },
          // {
          //   text: this.currency + data.Carried_Balance.toFixed(2),
          //   style: 'tableBody'
          // },
          // {
          //   text: this.currency + data.Balance.toFixed(2),
          //   style: 'tableBody'
          // },
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'TransactionId', style: 'tableHeader', fontSize: 10 },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, 
        // { text: 'Amount Received', style: 'tableHeader' },
        // { text: 'Carried Balance', style: 'tableHeader' }, { text: 'Balance', style: 'tableHeader' },
      ],
      ...pro,
    
    ]
  }
  getCancelTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsByRetailer.lstCancelTransactionDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.TransactionId,
            style: 'tableBody'
          },
          {
            text: this.datePipe.transform(new Date(data.Date), "medium"),
            style: 'tableBody',

          },
          {
            text: this.currency + data.CGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.SGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.IGST_Amount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.TotalAmount.toFixed(2),
            style: 'tableBody'
          },
          // {
          //   text: this.currency + data.AmountPaid.toFixed(2),
          //   style: 'tableBody'
          // },
          // {
          //   text: this.currency + data.Carried_Balance.toFixed(2),
          //   style: 'tableBody'
          // },
          // {
          //   text: this.currency + data.Balance.toFixed(2),
          //   style: 'tableBody'
          // },
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'TransactionId', style: 'tableHeader', fontSize: 10 },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, 
        // { text: 'Amount Received', style: 'tableHeader' },
        // { text: 'Carried Balance', style: 'tableHeader' }, { text: 'Balance', style: 'tableHeader' },
      ],
      ...pro,
   
    ]
  }
  getFinalTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsByRetailer.FinalBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsByRetailer.FinalBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsByRetailer.FinalBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsByRetailer.FinalBillDetails.Cess_Amount)?( this.currency + this.ReportDetailsByRetailer.FinalBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByRetailer.FinalBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByRetailer.FinalBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsByRetailer.FinalBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsByRetailer.FinalBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByRetailer.FinalBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByRetailer.FinalBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }
  getFinalCancelTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsByRetailer.FinalCancelBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsByRetailer.FinalCancelBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsByRetailer.FinalCancelBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalCancelBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsByRetailer.FinalCancelBillDetails.Cess_Amount)?( this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalCancelBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByRetailer.FinalCancelBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
     
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsByRetailer.FinalCancelBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsByRetailer.FinalCancelBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByRetailer.FinalCancelBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByRetailer.FinalCancelBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }

  getFinalReturnTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsByRetailer.FinalReturnBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsByRetailer.FinalReturnBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsByRetailer.FinalReturnBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalReturnBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalReturnBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByRetailer.FinalReturnBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalReturnBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsByRetailer.FinalReturnBillDetails.Cess_Amount)?( this.currency + this.ReportDetailsByRetailer.FinalReturnBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalReturnBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByRetailer.FinalReturnBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByRetailer.FinalReturnBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsByRetailer.FinalReturnBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsByRetailer.FinalReturnBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByRetailer.FinalReturnBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByRetailer.FinalReturnBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }

  async getReportContent() {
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
        text: 'Retailer Ledger',
        bold: true,
        fontSize: 16,
        alignment: 'center',
        decoration: 'underline',
        margin: [0, 0, 0, 10]
      },
      {
        text: this.selectedOption + '('+ this.datePipe.transform(this.startDate, "mediumDate") +'  -  '+ this.datePipe.transform(this.endDate, "mediumDate")+')',
        bold: true,
        fontSize: 14,
        alignment: 'center',
        decoration: 'underline',
        margin: [0, 0, 0, 10]
      },

      {
        columns: [
          {
            alignment: 'left',
            margin: [0, 0, 10, 0],
            columns: [[
              // await this.getOrgLogoImage(printType),
              {
                text: this.orgDetails.Name,
                bold: true,
                fontSize: 14,
                decoration: 'underline',
              },
              {
                text: (this.orgDetails.GSTNo) ? ('GST NO: ' + this.orgDetails.GSTNo) : '',
                fontSize: 11,
              },
              {
                columns: [{
                  text:(this.orgDetails.Address.Address1 ? this.orgDetails.Address.Address1 + ',' : '') +
                  (this.orgDetails.Address.Address2 ? this.orgDetails.Address.Address2 + ',' : '') +
                  (this.orgDetails.Address.CityName ? this.orgDetails.Address.CityName+ ',' : '') +
                  (this.orgDetails.Address.DistrictName ? this.orgDetails.Address.DistrictName + ',' : '') +
                  (this.orgDetails.Address.StateName ? this.orgDetails.Address.StateName : '') +
                  (this.orgDetails.Address.Pin  ? ','+this.orgDetails.Address.Pin : ''),
                  width: 250,
                },],
              },
              {
                text: 'Contact: ' + this.orgDetails.Phone,
              },
              {
                columns: [
                  {
                    text: 'eMail: ' + this.orgDetails.EmailId,
                    margin: [0, 0, 0, 15],
                    width: 250,
                  },
                ]
              },





            ]],


          },

          {
            alignment: 'right',
            columns: [
              {
                columns: [[
                  //   await this.getSupplierImage(printType),
                  {
                    text:(this.RetailorDetails.CompanyName) ?this.RetailorDetails.CompanyName:(this.ReportDetailsByRetailer.objRetailerPresonalDetails.RetailerName) ,
                    bold: true,
                    fontSize: 14,
                    alignment: 'left',
                    decoration: 'underline',
                  },
                  {
                    text: (this.RetailorDetails.CompanyName) ? (this.ReportDetailsByRetailer.objRetailerPresonalDetails.RetailerName) : '',
                    alignment: 'left',
                    fontSize: 11,
                  },
                  {
                    text: (this.RetailorDetails.GSTNo) ? ('GST NO: ' + this.RetailorDetails.GSTNo) : '',
                    alignment: 'left',
                    fontSize: 11
                  },

                  {
                    text: 
                    (this.RetailorDetails.Address.Address1 ? this.RetailorDetails.Address.Address1 + ',' : '') +
                  (this.RetailorDetails.Address.Address2 ? this.RetailorDetails.Address.Address2 + ',' : '') +
                  (this.RetailorDetails.Address.CityName ? this.RetailorDetails.Address.CityName+ ',' : '') +
                  (this.RetailorDetails.Address.DistrictName ? this.RetailorDetails.Address.DistrictName + ',' : '') +
                  (this.RetailorDetails.Address.StateName ? this.RetailorDetails.Address.StateName : '') +
                  (this.RetailorDetails.Address.Pin ? ','+this.RetailorDetails.Address.Pin : ''),
                  
                    alignment: 'left',
                  },

                  {
                    text: 'Contact: ' + this.RetailorDetails.Mobile,
                    alignment: 'left'
                  },
                  {
                    text: 'eMail: ' + this.RetailorDetails.EmailId,
                    alignment: 'left',

                  },

                  {
                    margin: [0, 10, 0, 5],
                    text: 'Credit And Receivable Details',
                    decoration: 'underline',
                    bold: true,
                    alignment: 'center',
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Billed Amount: '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.TotalBillAmount.toFixed(2),
                      }
                    ]
                  },
                 
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Total Amount Credited:  '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text: this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.TotalCollection.toFixed(2),
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Opening Balance: ' ,
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.OpeningBalance.toFixed(2),
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Total Credit Limit: '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.TotalCreditLimit.toFixed(2),
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Total Receivable: ' 
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.UsedCreditBalance.toFixed(2),
                    
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text:  'Available Balance: ' 
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text: this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.AvailableBalance.toFixed(2),
                    
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Amount Received In Bank: '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.CollectedAmountIncheque.toFixed(2),
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Amount Received In Cash: '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ReportDetailsByRetailer.CollectionAndCreditByOrg.CollectedAmountInCash.toFixed(2),
                      }
                    ]
                  },
               
                ]]
              },


            ]
          }

        ]
      },
      {
        text:(this.ReportDetailsByRetailer.lstTransactionDetails
          && this.ReportDetailsByRetailer.lstTransactionDetails.length)?'Transaction by Invoice':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,20,0,5]
      },
      {
        table: {
          style: 'table',

          widths:(this.ReportDetailsByRetailer.lstTransactionDetails
            && this.ReportDetailsByRetailer.lstTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByRetailer.lstTransactionDetails
            && this.ReportDetailsByRetailer.lstTransactionDetails.length)? this.getTransactionDetailsObject():[''],

        },

      },
      {
        text:(this.ReportDetailsByRetailer.lstTransactionDetails
          && this.ReportDetailsByRetailer.lstTransactionDetails.length)?'Final Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsByRetailer.lstTransactionDetails
            && this.ReportDetailsByRetailer.lstTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByRetailer.lstTransactionDetails
            && this.ReportDetailsByRetailer.lstTransactionDetails.length)? this.getFinalTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
      {
        text:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
          && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?'Cancel Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',

          widths: (this.ReportDetailsByRetailer.lstCancelTransactionDetails
             && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
          body: (this.ReportDetailsByRetailer.lstCancelTransactionDetails && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?this.getCancelTransactionDetailsObject():[''],

        },

      },
      {
        text:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
          && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?'Final Cancel Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
            && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
            && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)? this.getFinalCancelTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
    
      {
        text:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
          && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)?'Return Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',
          widths:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
            && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
          body:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
            && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)? this.getReturnTransactionDetailsObject():[''],

        },

      },
   
     
    
      {
        text:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
          && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)?'Final Return Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
            && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
            && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)? this.getFinalReturnTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },




      {
        alignment: 'center',
        margin: [0, 10, 0, 0],
        bold: true,
        columns: [[

          {
            margin: [0, 10, 0, 0],
            text: 'Thank You for shopping with us.',

          },
          {
            text: 'Please visit again.',

          },

          {
            margin: [0, 0, 0, 15],

            text: this.datePipe.transform(new Date(), "medium"),



          },




        ]]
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
          fontSize: 11
        },
        header: {
          bold: true,
        },
        tableBody: {
          fontSize: 9,
        },
        footerStyle:{
          fontSize: 8,
          bold:true,
        },
      }
    }
  }
  async   exportLaserReport() {
    if(!(this.orgDetails && this.RetailorDetails && this.ReportDetailsByRetailer)) return null;
    const documentDefinition = await this.getReportContent();
    //pdfMake.createPdf(documentDefinition).open();
    pdfMake.createPdf(documentDefinition).download('Retailer-Ledger.pdf');
  }

}