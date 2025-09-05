import { Component, OnInit } from '@angular/core';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService,  LogService } from 'app/_services';
import { UserDetails, ReportDetailsByDistributorId, OrganisationDetails } from 'app/_models';
import { UserType, Key_Name, currency, PageOrientation } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';

@Component({
  moduleId: module.id,
  templateUrl: 'distributorLaserReport.component.html',
  providers: [DatePipe]

})
export class DistributorLaserReportComponent implements OnInit {

  searchDistributorTerm: string;
  isLoading: boolean;
  IsDistributorData: boolean;
  isflag: boolean;
  searchDistributorMessage: string;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  SearchDistributorsDetails: UserDetails[] = [];
  DistributorDetails: UserDetails = null;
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
  ReportDetailsByDistributor: ReportDetailsByDistributorId;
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
    this.searchDistributorTerm = '';
    this.getOrgDetails();
  }

  getOrgDetails() {
    this.AllServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log('DistributorLaserReportComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
        } else {
          this.logService.warn('DistributorLaserReportComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('DistributorLaserReportComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }



  searchDistributor(data = '') {
    this.ReportDetailsByDistributor = null;
    this.IsDistributorData = false;
    this.isflag = true;
    this.searchDistributorTerm = (data) ? data : this.searchDistributorTerm;
    this.searchDistributorMessage = this.stringUtility.loadingMessage;
    this.AllServices.SearchUserByUserTypeAndName(this.searchDistributorTerm, UserType.All).subscribe(
      data => {
        this.logService.log('DistributorLaserReportComponent', ' searchDistributor()', 'on Success-', data);
        if (data.length) {
          let proarry:UserDetails[] = [];
          this.SearchDistributorsDetails = [];
          map(data, (item, i) => {
            if (item) {
              proarry.push(new UserDetails(item));
            }
          });
          proarry = proarry.filter(user => 
                                    (  (user.UserType === UserType.SuperAdmin) ||
                                        ( user.UserType === UserType.Admin) ||
                                        ( user.UserType === UserType.Employee)
                                    ));
          if(proarry.length){
          this.SearchDistributorsDetails = proarry;

          this.logService.log('DistributorLaserReportComponent', ' searchDistributor()', 'Distributor details-', this.SearchDistributorsDetails);
          this.searchDistributorMessage = '';
          }else{
            this.logService.warn('DistributorLaserReportComponent', ' searchDistributor()', 'no Distributor found', data);
            this.SearchDistributorsDetails = [];
            this.searchDistributorMessage = this.stringUtility.unAvailableMessage;  
          }

        } else {
          this.logService.warn('DistributorLaserReportComponent', ' searchDistributor()', 'no Distributor found', data);
          this.SearchDistributorsDetails = [];
          this.searchDistributorMessage = this.stringUtility.unAvailableMessage;
        }
        return true;
      },
      error => {
        this.logService.error('DistributorLaserReportComponent', ' searchDistributor()', 'on Error', error)
        this.searchDistributorMessage = this.stringUtility.errorMessage;
        return throwError(error);
      });
  }

  onSelectDistributor(user) {
    this.DistributorDetails = null;
    this.isflag = false;
    this.DistributorDetails = {...user};
    this.IsDistributorData = true;
    this.searchDistributorTerm = '';
    this.onChangeDate(Key_Name.Today)

  }

  getReportDetailsByDistributorId(startDate?: Date, endDate?: Date) {
    this.ReportDetailsByDistributor=null;
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetReportDetailsByDistributorId(this.DistributorDetails.UserId, startDate, endDate).subscribe(
      data => {
        this.logService.log('DistributorLaserReportComponent', 'getReportDetailsByDistributorId()', 'Distributor report details-', data);
        if (data.length > 0) {
          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new ReportDetailsByDistributorId(item));
            }
          });
          this.message = ''
          this.ReportDetailsByDistributor = proarry[0];
        } else {
          this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('DistributorLaserReportComponent', 'getReportDetailsByDistributorId()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.isLoading = false;
        this.message = this.stringUtility.errorMessage;
        this.logService.error('DistributorLaserReportComponent', 'getReportDetailsByDistributorId()', 'error details-', error);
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
    this.message = this.stringUtility.loadingMessage;
    this.ReportDetailsByDistributor = null;

    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByDistributorId(date1, date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByDistributorId(date1, date2);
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
        this.getReportDetailsByDistributorId(date1, date2);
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
        this.getReportDetailsByDistributorId(date1, date2);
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
        this.getReportDetailsByDistributorId(date1, date2);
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
        this.getReportDetailsByDistributorId(date1, date2);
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
         this.getReportDetailsByDistributorId(date1, date2);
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
        this.getReportDetailsByDistributorId()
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
        this.getReportDetailsByDistributorId(date1, date2)
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }


  getTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsByDistributor.lstTransactionDetails.forEach((data, i) => {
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
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Transaction Id', style: 'tableHeader', fontSize: 10 },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, { text: 'Amount Received', style: 'tableHeader' },
      { text: 'Carried Balance', style: 'tableHeader' },],
      ...pro,


    ]
  }
  getReturnTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsByDistributor.lstReturnTransactionDetails.forEach((data, i) => {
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
    this.ReportDetailsByDistributor.lstCancelTransactionDetails.forEach((data, i) => {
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
      { text:this.currency+this.ReportDetailsByDistributor.FinalBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsByDistributor.FinalBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsByDistributor.FinalBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByDistributor.FinalBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByDistributor.FinalBillDetails.Cess_Amount)?(this.currency + this.ReportDetailsByDistributor.FinalBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByDistributor.FinalBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByDistributor.FinalBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByDistributor.FinalBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsByDistributor.FinalBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsByDistributor.FinalBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByDistributor.FinalBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByDistributor.FinalBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }
  getFinalCancelTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsByDistributor.FinalCancelBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsByDistributor.FinalCancelBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsByDistributor.FinalCancelBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalCancelBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalCancelBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalCancelBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByDistributor.FinalCancelBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsByDistributor.FinalCancelBillDetails.Cess_Amount)?( this.currency + this.ReportDetailsByDistributor.FinalCancelBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByDistributor.FinalCancelBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByDistributor.FinalCancelBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByDistributor.FinalCancelBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
     
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsByDistributor.FinalCancelBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsByDistributor.FinalCancelBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByDistributor.FinalCancelBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByDistributor.FinalCancelBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }

  getFinalReturnTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsByDistributor.FinalReturnBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsByDistributor.FinalReturnBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsByDistributor.FinalReturnBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalReturnBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalReturnBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsByDistributor.FinalReturnBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByDistributor.FinalReturnBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsByDistributor.FinalReturnBillDetails.Cess_Amount)?( this.currency + this.ReportDetailsByDistributor.FinalReturnBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsByDistributor.FinalReturnBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsByDistributor.FinalReturnBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByDistributor.FinalReturnBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsByDistributor.FinalReturnBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsByDistributor.FinalReturnBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByDistributor.FinalReturnBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsByDistributor.FinalReturnBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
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
        text: 'Employee Ledger',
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
                  text: (this.orgDetails.Address.Address1 ? this.orgDetails.Address.Address1 + ',' : '') +
                  (this.orgDetails.Address.Address2 ? this.orgDetails.Address.Address2 + ',' : '') +
                  (this.orgDetails.Address.CityName ? this.orgDetails.Address.CityName+ ',' : '')+
                  (this.orgDetails.Address.DistrictName ? this.orgDetails.Address.DistrictName + ',' : '') +
                  (this.orgDetails.Address.StateName ? this.orgDetails.Address.StateName : '') +
                  (this.orgDetails.Address.Pin ? ','+this.orgDetails.Address.Pin : ''),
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
                    text:this.ReportDetailsByDistributor.objDistributorPresonalDetails.DistributorName,
                    bold: true,
                    fontSize: 14,
                    alignment: 'left',
                    decoration: 'underline',
                  },
                  {
                    text:this.DistributorDetails.UserTypeValue,
                    alignment:'left'
                  },

                  {
                    text: 
                    (this.DistributorDetails.Address.Address1 ? this.DistributorDetails.Address.Address1 + ',' : '') +
                  (this.DistributorDetails.Address.Address2 ? this.DistributorDetails.Address.Address2 + ',' : '') +
                  (this.DistributorDetails.Address.CityName ? this.DistributorDetails.Address.CityName+ ',' : '')+
                  (this.DistributorDetails.Address.DistrictName ? this.DistributorDetails.Address.DistrictName + ',' : '') +
                  (this.DistributorDetails.Address.StateName ? this.DistributorDetails.Address.StateName : '') +
                  (this.DistributorDetails.Address.Pin ? ','+this.DistributorDetails.Address.Pin : ''),
                  
                    alignment: 'left',
                  },

                  {
                    text: 'Contact: ' + this.DistributorDetails.Mobile,
                    alignment: 'left'
                  },
                  {
                    text: 'eMail: ' + this.DistributorDetails.EmailId,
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
                        text:this.currency + this.ReportDetailsByDistributor.CollectionAndCreditByOrg.TotalBillAmount.toFixed(2),
                      }
                    ]
                  },
                 
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Total Amount Credited: '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text: this.currency + this.ReportDetailsByDistributor.CollectionAndCreditByOrg.TotalCollection.toFixed(2),
                      }
                    ]
                  },
                
                
                
                 
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text:(this.ReportDetailsByDistributor.CollectionAndCreditByOrg.CollectedAmountIncheque)?'Amount Received In Bank: ':null,
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:(this.ReportDetailsByDistributor.CollectionAndCreditByOrg.CollectedAmountIncheque)?
                        (this.currency + this.ReportDetailsByDistributor.CollectionAndCreditByOrg.CollectedAmountIncheque.toFixed(2)):null,
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text:(this.ReportDetailsByDistributor.CollectionAndCreditByOrg.CollectedAmountInCash)?'Amount Received In Cash: ':null,
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:(this.ReportDetailsByDistributor.CollectionAndCreditByOrg.CollectedAmountInCash)?
                        (this.currency + this.ReportDetailsByDistributor.CollectionAndCreditByOrg.CollectedAmountInCash.toFixed(2)):null,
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
        text:'Transaction Details',
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,20,0,5]
      },
      {
        table: {
          style: 'table',

          widths: [4 + '%', 14 + '%', 12 + '%', 11 + '%', 11 + '%', 10 + '%', 13 + '%', 13 + '%', 12 + '%',],
          body: this.getTransactionDetailsObject(),

        },

      },
      {
        text:(this.ReportDetailsByDistributor.lstTransactionDetails
          && this.ReportDetailsByDistributor.lstTransactionDetails.length)?'Final Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsByDistributor.lstTransactionDetails
            && this.ReportDetailsByDistributor.lstTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByDistributor.lstTransactionDetails
            && this.ReportDetailsByDistributor.lstTransactionDetails.length)? this.getFinalTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
      {
        text:(this.ReportDetailsByDistributor.lstCancelTransactionDetails
          && this.ReportDetailsByDistributor.lstCancelTransactionDetails.length)?'Cancel Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',

          widths: (this.ReportDetailsByDistributor.lstCancelTransactionDetails
             && this.ReportDetailsByDistributor.lstCancelTransactionDetails.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%',]:[1],
          body: (this.ReportDetailsByDistributor.lstCancelTransactionDetails && this.ReportDetailsByDistributor.lstCancelTransactionDetails.length)?this.getCancelTransactionDetailsObject():[''],

        },

      },
      {
        text:(this.ReportDetailsByDistributor.lstCancelTransactionDetails
          && this.ReportDetailsByDistributor.lstCancelTransactionDetails.length)?'Final Cancel Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsByDistributor.lstCancelTransactionDetails
            && this.ReportDetailsByDistributor.lstCancelTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByDistributor.lstCancelTransactionDetails
            && this.ReportDetailsByDistributor.lstCancelTransactionDetails.length)? this.getFinalCancelTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
    
      {
        text:(this.ReportDetailsByDistributor.lstReturnTransactionDetails
          && this.ReportDetailsByDistributor.lstReturnTransactionDetails.length)?'Return Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',
          widths:(this.ReportDetailsByDistributor.lstReturnTransactionDetails
            && this.ReportDetailsByDistributor.lstReturnTransactionDetails.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
          body:(this.ReportDetailsByDistributor.lstReturnTransactionDetails
            && this.ReportDetailsByDistributor.lstReturnTransactionDetails.length)? this.getReturnTransactionDetailsObject():[''],

        },

      },
   
     
    
      {
        text:(this.ReportDetailsByDistributor.lstReturnTransactionDetails
          && this.ReportDetailsByDistributor.lstReturnTransactionDetails.length)?'Final Return Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsByDistributor.lstReturnTransactionDetails
            && this.ReportDetailsByDistributor.lstReturnTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsByDistributor.lstReturnTransactionDetails
            && this.ReportDetailsByDistributor.lstReturnTransactionDetails.length)? this.getFinalReturnTransactionDetailsObject():[''],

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
    if(!(this.orgDetails && this.DistributorDetails && this.ReportDetailsByDistributor)) return null;
    const documentDefinition = await this.getReportContent();

   // pdfMake.createPdf(documentDefinition).open();
   pdfMake.createPdf(documentDefinition).download('Employee-Ledger.pdf');

  }

}