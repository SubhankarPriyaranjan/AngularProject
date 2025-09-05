import { Component, OnInit } from '@angular/core';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService } from 'app/_services';
import {  OrganisationDetails, ProfitLossReportByDate } from 'app/_models';
import {  currency, PageOrientation, Key_Name } from 'app/constants/AllConstrants';
import {  throwError } from 'rxjs';
import { map } from 'underscore';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';

@Component({
  moduleId: module.id,
  templateUrl: 'revenueReport.component.html',
  providers: [DatePipe]

})
export class RevenueReportComponent implements OnInit {

 
  isLoading: boolean;
 
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  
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
  ProfitLossReportDetails: ProfitLossReportByDate;
  currency: currency;
  orgDetails: OrganisationDetails = null;
  message: string;
  IsIndTypeJewellery : boolean;
  colArrItemWiseRprt : string[] = []; 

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
    this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
    this.getOrgDetails();
    this.onChangeDate(Key_Name.Today);
    this.colArrItemWiseRprt = (this.IsIndTypeJewellery ? 
      [3 + '%', 8 + '%', 5 + '%', 4 + '%', 11 + '%', 8 + '%', 10 + '%', 5 + '%', 4 + '%', 7 + '%', 8 + '%', 9 + '%', 9 + '%', 9 + '%',] : 
      [3 + '%', 8 + '%', 4 + '%', 15 + '%', 10 + '%', 10 + '%', 4 + '%', 7 + '%', 9 + '%', 10 + '%', 10 + '%', 10 + '%',] );
  }

  getOrgDetails() {
    this.AllServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log('RevenueReportComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
        } else {
          this.logService.warn('RevenueReportComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('RevenueReportComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }





  
  getProfitLossReportByDate(startDate?: Date, endDate?: Date) {
    this.message = this.stringUtility.loadingMessage;
    this.ProfitLossReportDetails = null;
    this.isLoading = true;
    this.AllServices.GetProfitLossReportByDate(startDate, endDate).subscribe(
      data => {
        this.logService.log('RevenueReportComponent', 'getProfitLossReportByDate()', 'retailer report details-', data);
        if (data.length > 0) {
          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new ProfitLossReportByDate(item));
            }
          });
          this.message = ''
          this.ProfitLossReportDetails = proarry[0];
        } else {
          this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('RevenueReportComponent', 'getProfitLossReportByDate()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.isLoading = false;
        this.message = this.stringUtility.errorMessage;
        this.logService.error('RevenueReportComponent', 'getProfitLossReportByDate()', 'error details-', error);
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
    this.ProfitLossReportDetails = null;


    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this. getProfitLossReportByDate(date1, date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this. getProfitLossReportByDate(date1, date2);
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
        this. getProfitLossReportByDate(date1, date2);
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
        this. getProfitLossReportByDate(date1, date2);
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
        this. getProfitLossReportByDate(date1, date2);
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
        this. getProfitLossReportByDate(date1, date2);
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
         this.getProfitLossReportByDate(date1, date2);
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
        this. getProfitLossReportByDate()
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
        this. getProfitLossReportByDate(date1, date2)
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }


  getTransactionDetailsObject() {
    let pro = [];
    this.ProfitLossReportDetails.lstTransactionDetails.forEach((data, i) => {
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
 
 
  getFinalTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ProfitLossReportDetails.FinalBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ProfitLossReportDetails.FinalBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ProfitLossReportDetails.FinalBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ProfitLossReportDetails.FinalBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ProfitLossReportDetails.FinalBillDetails.Cess_Amount)?( this.currency + this.ProfitLossReportDetails.FinalBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ProfitLossReportDetails.FinalBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ProfitLossReportDetails.FinalBillDetails.Tax_Amount)?(this.currency + this.ProfitLossReportDetails.FinalBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ProfitLossReportDetails.FinalBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ProfitLossReportDetails.FinalBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ProfitLossReportDetails.FinalBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ProfitLossReportDetails.FinalBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }

  getReturnTransactionDetailsObject() {
    let pro = [];
    this.ProfitLossReportDetails.lstReturnTransactionDetails.forEach((data, i) => {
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
    this.ProfitLossReportDetails.lstCancelTransactionDetails.forEach((data, i) => {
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
        //  { text: 'Amount Received', style: 'tableHeader' },
        // { text: 'Carried Balance', style: 'tableHeader' }, { text: 'Balance', style: 'tableHeader' },
      ],
      ...pro,
   
    ]
  }
  getDamageProductDetailsObject() {
    let pro = [];
    this.ProfitLossReportDetails.lstDamageproductDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.ProductCode,
            style: 'tableBody'
          },
          {
            text: data.ProductName,
            style: 'tableBody'
          },
          {
            text: this.datePipe.transform(new Date(data.ReportDate), "medium"),
            style: 'tableBody',

          },
          {
            text:  data.damageqty,
            style: 'tableBody'
          },
          {
            text: this.currency + data.PurchaseCostPerUnit.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.TotalDamageCost.toFixed(2),
            style: 'tableBody'
          },
          
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Product Code', style: 'tableHeader', fontSize: 9 },
        { text: 'Product Name', style: 'tableHeader', fontSize: 10 },  { text: 'Date', style: 'tableHeader' },
        { text: 'Qty', style: 'tableHeader' }, { text: 'Rate', style: 'tableHeader' },
        { text: 'Total Amount', style: 'tableHeader' }],
      ...pro,
    
    ]
  }

  getFinalCancelTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ProfitLossReportDetails.FinalCancelBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '(- ' + this.currency +this.ProfitLossReportDetails.FinalCancelBillDetails.Discount_Amount.toFixed(2)+ ')',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ProfitLossReportDetails.FinalCancelBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalCancelBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalCancelBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalCancelBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ProfitLossReportDetails.FinalCancelBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ProfitLossReportDetails.FinalCancelBillDetails.Cess_Amount)?( this.currency + this.ProfitLossReportDetails.FinalCancelBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ProfitLossReportDetails.FinalCancelBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ProfitLossReportDetails.FinalCancelBillDetails.Tax_Amount)?(this.currency + this.ProfitLossReportDetails.FinalCancelBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
     
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ProfitLossReportDetails.FinalCancelBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ProfitLossReportDetails.FinalCancelBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ProfitLossReportDetails.FinalCancelBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ProfitLossReportDetails.FinalCancelBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }

  getFinalReturnTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ProfitLossReportDetails.FinalReturnBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '(- ' + this.currency +this.ProfitLossReportDetails.FinalReturnBillDetails.Discount_Amount.toFixed(2)+ ')',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ProfitLossReportDetails.FinalReturnBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalReturnBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalReturnBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ProfitLossReportDetails.FinalReturnBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ProfitLossReportDetails.FinalReturnBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ProfitLossReportDetails.FinalReturnBillDetails.Cess_Amount)?( this.currency + this.ProfitLossReportDetails.FinalReturnBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ProfitLossReportDetails.FinalReturnBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ProfitLossReportDetails.FinalReturnBillDetails.Tax_Amount)?(this.currency + this.ProfitLossReportDetails.FinalReturnBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ProfitLossReportDetails.FinalReturnBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ProfitLossReportDetails.FinalReturnBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ProfitLossReportDetails.FinalReturnBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ProfitLossReportDetails.FinalReturnBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }
  
  getProfitLossDetailsByItemObject() {
    let pro = [];
    this.ProfitLossReportDetails.lstItemWiseProfitLossDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.ProductName +','+ data.ProductCode,
            style: 'tableBody'
          },
          this.IsIndTypeJewellery ?           {
            text: data.PurchaseNet_weight+','+data.PurchaseGross_weight,
            style: 'tableBody',
          } : null,

          {
            text: data.Receiveqty,
            style: 'tableBody',

          },
          {
            text: this.currency + data.PurchaseGSTAmount.toFixed(2)+','+ data.PurchaseGSTPercentage.toFixed(2) +'%',
            style: 'tableBody'
          },
          {
            text: this.currency + data.PurchaseAmount.toFixed(2),
            style: 'tableBody'
          },
          
          {
            text: this.currency + data.AveragePurchasePerItem.toFixed(2)+',' + data.AveragePurchasePercentagePerItem.toFixed(2)+'%',
            style: 'tableBody'
          },
          this.IsIndTypeJewellery ?  {
            text: data.SalesGross_weight+','+data.SalesNet_weight,
            style: 'tableBody',
          }  : null,
         
          {
            text: data.SalesQuantity,
            style: 'tableBody',

          },
          {
            text: this.currency + data.SalesGST_Amount.toFixed(2)+',' + data.SalesGSTPercentag.toFixed(2)+'%',
            style: 'tableBody'
          },
          {
            text: this.currency + data.SalesAmount.toFixed(2),
            style: 'tableBody'
          },
          
          {
            text: this.currency + data.AverageSalesPerItem.toFixed(2)+','+ data.AvrageSalesPercentagePerItem.toFixed(2)+'%',
            style: 'tableBody'
          },

          {
            text: this.currency + data.ItemProfitLos.toFixed(2)+','+  data.ProfitLossPercentage.toFixed(2)+'%',
            style: 'tableBody'
          },
         
         
          {
            text: data.AvgProfitLoss.toFixed(2)+','+  (data.AvgProfitLossPercentage?data.AvgProfitLossPercentage:'')+'%',
            style: 'tableBody'
          },
          
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'ITEM', style: 'tableHeader', fontSize: 9 },
        this.IsIndTypeJewellery ?  { text: 'Nt.Wt./ Gr.Wt.(P)', style: 'tableHeader', fontSize: 9 } : null,
       
        { text: 'QTY(P)', style: 'tableHeader', fontSize: 10 },  { text: 'GST (PURCHASE)', style: 'tableHeader' },
        { text: 'Purchase Amt', style: 'tableHeader' },
        { text: 'Avg PURCHASE PER ITEM', style: 'tableHeader' },
        this.IsIndTypeJewellery ? { text: 'Nt.Wt./ Gr.Wt.(S)', style: 'tableHeader', fontSize: 9 } : null,
        { text: 'Qty(S)', style: 'tableHeader' },{ text: 'GST (SALES)', style: 'tableHeader' },
        { text: 'Sales Amt', style: 'tableHeader' },{ text: 'Avg Sales Per Item', style: 'tableHeader' },
        { text: 'Item Profit/Loss', style: 'tableHeader' },{ text: 'Avg Profit/Loss', style: 'tableHeader' },],
      ...pro,
    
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
        text: 'Profit & Loss Statement',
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
                  text: 
                  (this.orgDetails.Address.Address1 ? this.orgDetails.Address.Address1 + ',' : '') +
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
               
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'SoldCost : '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ProfitLossReportDetails.SoldCost.toFixed(2),
                      }
                    ]
                  },
                 
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Purchase Cost : '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text: this.currency + this.ProfitLossReportDetails.PurchaseCost.toFixed(2),
                      }
                    ]
                  },
                  // {
                  //   columns:[
                  //     {
                  //       width:50+'%',
                  //       alignment:'right',
                  //       text: 'Damage Cost : ' ,
                  //     },
                  //     {
                  //       width:50+'%',
                  //       bold:true,
                  //       alignment:'right',
                  //       text:this.currency + this.ProfitLossReportDetails.Damagecost.toFixed(2),
                  //     }
                  //   ]
                  // },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Return Product Cost : '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ProfitLossReportDetails.ReturnProductCost.toFixed(2),
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Total Expense : '
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ProfitLossReportDetails.TotalExpense.toFixed(2),
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text: 'Profit : ' 
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text:this.currency + this.ProfitLossReportDetails.Profit.toFixed(2),
                    
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text:  'Loss : ' 
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text: this.currency + this.ProfitLossReportDetails.Loss.toFixed(2),
                    
                      }
                    ]
                  },
                  {
                    columns:[
                      {
                        width:50+'%',
                        alignment:'right',
                        text:  'Total Amount Credited: ' 
                      },
                      {
                        width:50+'%',
                        bold:true,
                        alignment:'right',
                        text: this.currency + this.ProfitLossReportDetails.Collection.toFixed(2),
                    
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
        text:(this.ProfitLossReportDetails.lstTransactionDetails
          && this.ProfitLossReportDetails.lstTransactionDetails.length)?'Transaction by Invoice':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,20,0,5]
      },
      {
        table: {
          style: 'table',

          widths:(this.ProfitLossReportDetails.lstTransactionDetails
            && this.ProfitLossReportDetails.lstTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ProfitLossReportDetails.lstTransactionDetails
            && this.ProfitLossReportDetails.lstTransactionDetails.length)? this.getTransactionDetailsObject():[''],

        },

      },
      {
        text:(this.ProfitLossReportDetails.lstTransactionDetails
          && this.ProfitLossReportDetails.lstTransactionDetails.length)?'Final Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ProfitLossReportDetails.lstTransactionDetails
            && this.ProfitLossReportDetails.lstTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ProfitLossReportDetails.lstTransactionDetails
            && this.ProfitLossReportDetails.lstTransactionDetails.length)? this.getFinalTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
      {
        text:(this.ProfitLossReportDetails.lstCancelTransactionDetails
          && this.ProfitLossReportDetails.lstCancelTransactionDetails.length)?'Cancel Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',

          widths: (this.ProfitLossReportDetails.lstCancelTransactionDetails
             && this.ProfitLossReportDetails.lstCancelTransactionDetails.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
          body: (this.ProfitLossReportDetails.lstCancelTransactionDetails 
            && this.ProfitLossReportDetails.lstCancelTransactionDetails.length)?this.getCancelTransactionDetailsObject():[''],

        },

      },
      {
        text:(this.ProfitLossReportDetails.lstCancelTransactionDetails
          && this.ProfitLossReportDetails.lstCancelTransactionDetails.length)?'Final Cancel Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ProfitLossReportDetails.lstCancelTransactionDetails
            && this.ProfitLossReportDetails.lstCancelTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ProfitLossReportDetails.lstCancelTransactionDetails
            && this.ProfitLossReportDetails.lstCancelTransactionDetails.length)? this.getFinalCancelTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
    
      {
        text:(this.ProfitLossReportDetails.lstReturnTransactionDetails
          && this.ProfitLossReportDetails.lstReturnTransactionDetails.length)?'Return Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',
          widths:(this.ProfitLossReportDetails.lstReturnTransactionDetails
            && this.ProfitLossReportDetails.lstReturnTransactionDetails.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
          body:(this.ProfitLossReportDetails.lstReturnTransactionDetails
            && this.ProfitLossReportDetails.lstReturnTransactionDetails.length)? this.getReturnTransactionDetailsObject():[''],

        },

      },
   
     
    
      {
        text:(this.ProfitLossReportDetails.lstReturnTransactionDetails
          && this.ProfitLossReportDetails.lstReturnTransactionDetails.length)?'Final Return Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ProfitLossReportDetails.lstReturnTransactionDetails
            && this.ProfitLossReportDetails.lstReturnTransactionDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ProfitLossReportDetails.lstReturnTransactionDetails
            && this.ProfitLossReportDetails.lstReturnTransactionDetails.length)? this.getFinalReturnTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },

      // {
      //   text:(this.ProfitLossReportDetails.lstDamageproductDetails
      //     && this.ProfitLossReportDetails.lstDamageproductDetails.length)?'Damage Product Details':null,
      //   bold:true,
      //   decoration:'underline',
      //   fontSize:16,
      //   margin:[0,10,0,5]
      // },
      // {
      //   table: {
      //     style: 'table',
      //     widths:(this.ProfitLossReportDetails.lstDamageproductDetails
      //       && this.ProfitLossReportDetails.lstDamageproductDetails.length)?
      //        [4 + '%', 13 + '%', '*', 15 + '%', 8 + '%', 16 + '%', 16 + '%' ]:[1],
      //     body:(this.ProfitLossReportDetails.lstDamageproductDetails
      //       && this.ProfitLossReportDetails.lstDamageproductDetails.length)? this.getDamageProductDetailsObject():[''],

      //   },

      // },

      {
        text:(this.ProfitLossReportDetails.lstItemWiseProfitLossDetails
          && this.ProfitLossReportDetails.lstItemWiseProfitLossDetails.length)?'Item Wise Profit/Loss Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ProfitLossReportDetails.lstItemWiseProfitLossDetails
            && this.ProfitLossReportDetails.lstItemWiseProfitLossDetails.length)?
            this.colArrItemWiseRprt : [1],
          body:(this.ProfitLossReportDetails.lstItemWiseProfitLossDetails
            && this.ProfitLossReportDetails.lstItemWiseProfitLossDetails.length)? this.getProfitLossDetailsByItemObject():[''],

        },
        // layout: 'noBorders',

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
    if(!(this.orgDetails && this.ProfitLossReportDetails)) return false;
    const documentDefinition = await this.getReportContent();
    //pdfMake.createPdf(documentDefinition).open();
    pdfMake.createPdf(documentDefinition).download('Profit-&-Loss-Statement.pdf');

  }

}