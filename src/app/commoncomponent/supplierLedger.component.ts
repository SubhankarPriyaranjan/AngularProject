import { Component, OnInit } from '@angular/core';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService } from 'app/_services';
import {  OrganisationDetails, SuppliersDetails, SupplierLedgerReport } from 'app/_models';
import { Key_Name, currency, PageOrientation, PageNo, ROW_COUNT } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';


@Component({
  moduleId: module.id,
  templateUrl: 'supplierLedger.component.html',
  providers: [DatePipe]

})
export class SupplierLedgerReportComponent implements OnInit {
 
  supplierTerm: string;
  isLoading: boolean;
  IsSupplierData: boolean;
  isflag: boolean;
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
  ReportDetailsBySupplier: SupplierLedgerReport;
  currency: currency;
  orgDetails: OrganisationDetails = null;
  message: string;
  searchSupplierMsg = '';
  filterData: any[];
  isSupplierDataLoading: boolean;
  supplierDetails: any[] = [];
  mPageNo: number;
  isSupplierAdded = false;
  // 
  supplier: SuppliersDetails;
  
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
    this.supplierTerm = '';
    this.getOrgDetails();
    this.getSuppliers();
    this.searchSupplierMsg = '';
    this.isSupplierDataLoading = false;
    this.mPageNo = PageNo;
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
  // supplier details
  async getSuppliers(pageNumber = PageNo, rowCount = ROW_COUNT) {
    this.searchSupplierMsg = this.stringUtility.loadingMessage;
    this.isSupplierDataLoading = true;
    if (pageNumber === 1) {
      this.supplierDetails = [];
    }
    this.AllServices.GetSuppliers(pageNumber, rowCount).subscribe(
      data => {
        if (data.length > 0) {
          this.logService.log('createPurchaseInvoiceComponent', 'getSuppliers()', 'onSuccess ', 'data-', data);
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new SuppliersDetails(item));
            }
          });
          this.supplierDetails = [...this.supplierDetails, ...proarry];
          this.logService.log('createPurchaseInvoiceComponent', 'getSuppliers()', 'onSuccess ', 'supplier data in local array-', this.supplierDetails);
          const totalRowCount = proarry[0].totalRowCount;
          let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
          if ((totalRowCount % ROW_COUNT) > 0) {
            ++totalPageCount;
          }
          if (++this.mPageNo <= totalPageCount) {
            this.getSuppliers(this.mPageNo, ROW_COUNT);
          } else {
            this.searchSupplierMsg = '';
            this.filterSupplierData();
            this.isSupplierDataLoading = false;
            //Reset to 1 once fetched
            this.mPageNo = 1;
          }
        } else {
          this.searchSupplierMsg = this.stringUtility.unAvailableMessage;
          this.logService.warn('createPurchaseInvoiceComponent', 'getSuppliers()', 'onSuccess ', 'data is empty, data-', data);
          this.isSupplierDataLoading = false;
        }
        return true;
      },
      error => {
        this.isSupplierDataLoading = false;
        if (pageNumber === 1) {

          this.searchSupplierMsg = this.stringUtility.errorMessage;
        } else
          this.searchSupplierMsg = '';

        this.logService.error('createPurchaseInvoiceComponent', 'getSuppliers()', 'getError()', 'onSuccess ', 'error details-', error);
        return throwError(error);
      });
  }
  filterSupplierData() {
    if (this.supplierDetails.length) {
      const searchTermRegExp = new RegExp(this.supplierTerm, 'i')
      this.filterData = this.supplierDetails.filter((item) => {
        return (((searchTermRegExp.test(item.SupplierName)) || (searchTermRegExp.test(item.id))
          || (searchTermRegExp.test(item.ContactNo)) || (searchTermRegExp.test(item.EmailId))));
      });
    } else
      this.filterData = [];


  }
  searchSupplier() {
    this.IsSupplierData = false;
    this.ReportDetailsBySupplier = null;
    this.searchSupplierMsg=this.stringUtility.loadingMessage;
    this.isflag = true;
    if (!this.supplierTerm) {
      this.filterData = this.supplierDetails;
    }else
    this.filterSupplierData();
    if (!this.isSupplierDataLoading) {
      this.searchSupplierMsg = (!this.filterData.length) ? this.stringUtility.unAvailableMessage : '';
    }
    return this.filterData;
  }
  onSupplierSelect(data) {
    this.IsSupplierData = true;
    this.supplierTerm = '';
    this.isflag = false;
    this.isSupplierAdded = true;
    this.supplier = {...data};
    this.onChangeDate(Key_Name.Today)
   
  }

// supplier details

  getReportDetailsBySupplier(startDate?: Date, endDate?: Date) {
    this.ReportDetailsBySupplier = null;
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetReportDetailsBySupplierId(this.supplier.id, startDate, endDate).subscribe(
      data => {
        this.logService.log('CustomerLaserReportComponent', 'getReportDetailsByRetailerId()', 'retailer report details-', data);
        if (data && data.supplierReportDetails && data.supplierReportDetails.length  ) {
          const proarry = new SupplierLedgerReport(data)
          
          this.message = ''
          this.ReportDetailsBySupplier= proarry;
          
          this.logService.log('GSTR2Component', 'getReportDetailsByRetailerId()', 'data in local ', this.ReportDetailsBySupplier);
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
    this.ReportDetailsBySupplier = null;


    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsBySupplier(date1, date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsBySupplier(date1, date2);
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
        this.getReportDetailsBySupplier(date1, date2);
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
        this.getReportDetailsBySupplier(date1, date2);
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
        this.getReportDetailsBySupplier(date1, date2);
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
        this.getReportDetailsBySupplier(date1, date2);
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
         this.getReportDetailsBySupplier(date1, date2);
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
        this.getReportDetailsBySupplier()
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
        this.getReportDetailsBySupplier(date1, date2)
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }


  getTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsBySupplier.supplierReportDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.BillNo,
            style: 'tableBody'
          },
          {
            text: data.InvoiceNo,
            style: 'tableBody'
          },
          {
            text: data.InvoiceDate ? this.datePipe.transform(new Date(data.InvoiceDate), "medium") : '',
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
            text: this.currency + data.InvoiceAmount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.PaidAmount.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.CarriedBalance.toFixed(2),
            style: 'tableBody'
          },
          // {
          //   text: this.currency + data.Balance.toFixed(2),
          //   style: 'tableBody'
          // },
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Bill No.', style: 'tableHeader', fontSize: 10 },
        { text: 'Invoice No.', style: 'tableHeader', fontSize: 10 },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, { text: 'Amount Received', style: 'tableHeader' },
        { text: 'Carried Balance', style: 'tableHeader' }, 
        // { text: 'Balance', style: 'tableHeader' },
      ],
      ...pro,
     

    ]
  }
  getReturnTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsBySupplier.supplierReturns.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody'
          },
          {
            text: data.PurchaseOrder_ID,
            style: 'tableBody'
          },
          {
            text: this.datePipe.transform(new Date(data.ReturnDate), "medium"),
            style: 'tableBody',

          },
          {
            text: this.currency + data.CGST_AMOUNT.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.SGST_AMOUNT.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.IGST_AMOUNT.toFixed(2),
            style: 'tableBody'
          },
          {
            text: this.currency + data.Returnprice.toFixed(2),
            style: 'tableBody'
          },
          
        ]
      )
    });
    return [

      [
        { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Invoice Id', style: 'tableHeader', fontSize: 10 },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, ],
      ...pro,
    
    ]
  }
  // getCancelTransactionDetailsObject() {
  //   let pro = [];
  //   this.ReportDetailsByRetailer.lstCancelTransactionDetails.forEach((data, i) => {
  //     pro.push(
  //       [
  //         {
  //           text: i + 1,
  //           style: 'tableBody'
  //         },
  //         {
  //           text: data.TransactionId,
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.datePipe.transform(new Date(data.Date), "medium"),
  //           style: 'tableBody',

  //         },
  //         {
  //           text: this.currency + data.CGST_Amount.toFixed(2),
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.currency + data.SGST_Amount.toFixed(2),
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.currency + data.IGST_Amount.toFixed(2),
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.currency + data.TotalAmount.toFixed(2),
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.currency + data.AmountPaid.toFixed(2),
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.currency + data.Carried_Balance.toFixed(2),
  //           style: 'tableBody'
  //         },
  //         {
  //           text: this.currency + data.Balance.toFixed(2),
  //           style: 'tableBody'
  //         },
  //       ]
  //     )
  //   });
  //   return [

  //     [
  //       { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'TransactionId', style: 'tableHeader', fontSize: 10 },
  //       { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
  //       { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
  //       { text: 'Invoice Amount', style: 'tableHeader' }, { text: 'Amount Received', style: 'tableHeader' },
  //       { text: 'Carried Balance', style: 'tableHeader' }, { text: 'Balance', style: 'tableHeader' },],
  //     ...pro,
   
  //   ]
  // }
  getFinalTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsBySupplier.finalinvoicetotal.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsBySupplier.finalinvoicetotal.Discount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsBySupplier.finalinvoicetotal.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsBySupplier.finalinvoicetotal.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsBySupplier.finalinvoicetotal.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsBySupplier.finalinvoicetotal.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsBySupplier.finalinvoicetotal.CESS_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsBySupplier.finalinvoicetotal.CESS_Amount)?( this.currency + this.ReportDetailsBySupplier.finalinvoicetotal.CESS_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsBySupplier.finalinvoicetotal.NonGst_Tax)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsBySupplier.finalinvoicetotal.NonGst_Tax)?(this.currency + this.ReportDetailsBySupplier.finalinvoicetotal.NonGst_Tax.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsBySupplier.finalinvoicetotal.RoundUp.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsBySupplier.finalinvoicetotal.InvoiceAmount.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsBySupplier.finalinvoicetotal.TotalTaxValueWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsBySupplier.finalinvoicetotal.Words , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],

    ]
  
  }
  // getFinalCancelTransactionDetailsObject() {
  //   return [

      
        
  //     [ '', '', '', '', '',{ text: 'SubTotal: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
  //     { text:this.currency+this.ReportDetailsByRetailer.FinalCancelBillDetails.SubTotal.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
  //     [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
  //     '', { text: '- ' + this.currency +this.ReportDetailsByRetailer.FinalCancelBillDetails.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
  //     { text: this.currency +  this.ReportDetailsByRetailer.FinalCancelBillDetails.SGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
  //     '', { text: this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.CGST_Amount.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
  //     '', { text: this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.IGST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
  //     '', { text: this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.GST_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalCancelBillDetails.Cess_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
  //     '', { text:(this.ReportDetailsByRetailer.FinalCancelBillDetails.Cess_Amount)?( this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.Cess_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '', { text: (this.ReportDetailsByRetailer.FinalCancelBillDetails.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
  //     '', { text: (this.ReportDetailsByRetailer.FinalCancelBillDetails.Tax_Amount)?(this.currency + this.ReportDetailsByRetailer.FinalCancelBillDetails.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
     
  //     [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
  //      '', { text: this.currency +this.ReportDetailsByRetailer.FinalCancelBillDetails.Round_Off.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
  //     [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
  //      '', { text: this.currency +this.ReportDetailsByRetailer.FinalCancelBillDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
  //      [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
  //      '', '', '',''],
  //      [ { text: this.ReportDetailsByRetailer.FinalCancelBillDetails.GstInWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
  //      '', '', ''],
  //      [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
  //      '', '', '',''],
  //      [ { text: this.ReportDetailsByRetailer.FinalCancelBillDetails.TotalInWords , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
  //      '', '', ''],

  //   ]
  
  // }

  getFinalReturnTransactionDetailsObject() {
    return [

      
        
      [ '', '', '', '', '',{ text: 'Taxable: ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
      { text:this.currency+this.ReportDetailsBySupplier.finalReturnDebitNote.TotalTaxableAmt.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
      // [ '', '', '', '', '', { text: 'Cash Discount: ',  colSpan: 2, alignment: 'right' }, 
      // '', { text: '- ' + this.currency +this.ReportDetailsBySupplier.finalReturnDebitNote.Discount_Amount.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '',{ text: 'SGST:',  colSpan: 2, alignment: 'right' }, '', 
      { text: this.currency +  this.ReportDetailsBySupplier.finalReturnDebitNote.SGST_AMOUNT.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'CGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsBySupplier.finalReturnDebitNote.CGST_AMOUNT.toFixed(2), bold:true,style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'IGST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsBySupplier.finalReturnDebitNote.IGST_AMOUNT.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'GST:',  colSpan: 2, alignment: 'right' }, 
      '', { text: this.currency + this.ReportDetailsBySupplier.finalReturnDebitNote.GST_AMOUNT.toFixed(2),bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsBySupplier.finalReturnDebitNote.CESS_Amount)?'CESS:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text:(this.ReportDetailsBySupplier.finalReturnDebitNote.CESS_Amount)?( this.currency + this.ReportDetailsBySupplier.finalReturnDebitNote.CESS_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: (this.ReportDetailsBySupplier.finalReturnDebitNote.Tax_Amount)?'NON-GST TAX:':'',  colSpan: 2, alignment: 'right' }, 
      '', { text: (this.ReportDetailsBySupplier.finalReturnDebitNote.Tax_Amount)?(this.currency + this.ReportDetailsBySupplier.finalReturnDebitNote.Tax_Amount.toFixed(2)):'',bold:true, style: 'smallText', colSpan: 3, alignment: 'right' }, ''],
      
      [ '', '', '',  '','', { text: 'Round off:',colSpan: 2, alignment: 'right' },
       '', { text: this.currency +this.ReportDetailsBySupplier.finalReturnDebitNote.RoundOff.toFixed(2), style: 'smallText',bold:true, colSpan: 3, alignment: 'right' }, ''],
      [ '', '', '', '', '', { text: 'Total:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
       '', { text: this.currency +this.ReportDetailsBySupplier.finalReturnDebitNote.Returnprice.toFixed(2), style: 'smallText', bold:true,colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
       [ { text: 'Total GST in Words:', colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsBySupplier.finalReturnDebitNote.TotalTaxValueWords , style: 'subheader',fontSize:11, colSpan: 10,bold:true, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
       '', '', ''],
       [ { text: 'Total Billing Amount in Words:',  colSpan: 10,  margin: [0, 0, 0, 0],decoration:'underline' }, '', '', '', '', '',
       '', '', '',''],
       [ { text: this.ReportDetailsBySupplier.finalReturnDebitNote.Words , style: 'subheader',bold:true,fontSize:11, colSpan: 10, margin: [0, 0, 10, 0] },'', '', '', '', '', '',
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
        text: 'Supplier Ledger',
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
                    text: this.supplier.SupplierName ,
                    bold: true,
                    fontSize: 14,
                    alignment: 'left',
                    decoration: 'underline',
                  },
                    
                  {
                    text: 'Contact: ' + this.supplier.ContactNo,
                    alignment: 'left'
                  },
                  {
                    text: 'eMail: ' + this.supplier.EmailId,
                    alignment: 'left',

                  },            
               
                ]]
              },


            ]
          }

        ]
      },
      {
        text:(this.ReportDetailsBySupplier.supplierReportDetails
          && this.ReportDetailsBySupplier.supplierReportDetails.length)?'Transaction by Invoice':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,20,0,5]
      },
      {
        table: {
          style: 'table',

          widths:(this.ReportDetailsBySupplier.supplierReportDetails
            && this.ReportDetailsBySupplier.supplierReportDetails.length)?
             [4 + '%', 12 + '%', 12 + '%' , 11 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', ]:[1],
          body:(this.ReportDetailsBySupplier.supplierReportDetails
            && this.ReportDetailsBySupplier.supplierReportDetails.length)? this.getTransactionDetailsObject():[''],

        },

      },
      {
        text:(this.ReportDetailsBySupplier.supplierReportDetails
          && this.ReportDetailsBySupplier.supplierReportDetails.length)?'Final Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsBySupplier.supplierReportDetails
            && this.ReportDetailsBySupplier.supplierReportDetails.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsBySupplier.supplierReportDetails
            && this.ReportDetailsBySupplier.supplierReportDetails.length)? this.getFinalTransactionDetailsObject():[''],

        },
        layout: 'noBorders',

      },
      // {
      //   text:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
      //     && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?'Cancel Transaction ':null,
      //   bold:true,
      //   decoration:'underline',
      //   fontSize:16,
      //   margin:[0,10,0,5]
      // },
      // {
      //   table: {
      //     style: 'table',

      //     widths: (this.ReportDetailsByRetailer.lstCancelTransactionDetails
      //        && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?
      //        [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
      //     body: (this.ReportDetailsByRetailer.lstCancelTransactionDetails && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?this.getCancelTransactionDetailsObject():[''],

      //   },

      // },
      // {
      //   text:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
      //     && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?'Final Cancel Bill  Details':null,
      //   decoration:'underline',
      //   fontSize:16,
      //   bold:true,
      //   margin:[0,10,0,20]
      // },
      // {
      //   table: {
      //     style: 'table',
         
      //     widths:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
      //       && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?
      //        [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
      //     body:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
      //       && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)? this.getFinalCancelTransactionDetailsObject():[''],

      //   },
      //   layout: 'noBorders',

      // },
    
      {
        text:(this.ReportDetailsBySupplier.supplierReturns
          && this.ReportDetailsBySupplier.supplierReturns.length)?'Return Transaction ':null,
        bold:true,
        decoration:'underline',
        fontSize:16,
        margin:[0,10,0,5]
      },
      {
        table: {
          style: 'table',
          widths:(this.ReportDetailsBySupplier.supplierReturns
            && this.ReportDetailsBySupplier.supplierReturns.length)?
             [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%',]:[1],
          body:(this.ReportDetailsBySupplier.supplierReturns
            && this.ReportDetailsBySupplier.supplierReturns.length)? this.getReturnTransactionDetailsObject():[''],

        },

      },
   
     
    
      {
        text:(this.ReportDetailsBySupplier.supplierReturns
          && this.ReportDetailsBySupplier.supplierReturns.length)?'Final Return Bill  Details':null,
        decoration:'underline',
        fontSize:16,
        bold:true,
        margin:[0,10,0,20]
      },
      {
        table: {
          style: 'table',
         
          widths:(this.ReportDetailsBySupplier.supplierReturns
            && this.ReportDetailsBySupplier.supplierReturns.length)?
             [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
          body:(this.ReportDetailsBySupplier.supplierReturns
            && this.ReportDetailsBySupplier.supplierReturns.length)? this.getFinalReturnTransactionDetailsObject():[''],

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
    if(!(this.orgDetails && this.supplier && this.ReportDetailsBySupplier)) return null;
    const documentDefinition = await this.getReportContent();
    //pdfMake.createPdf(documentDefinition).open();
    pdfMake.createPdf(documentDefinition).download('Supplier-Ledger.pdf');
  }

}