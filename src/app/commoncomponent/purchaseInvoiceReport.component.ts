import { DatePipe } from "@angular/common";
import { Component } from "@angular/core";
import { currency, Key_Name, PageOrientation } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { OrganisationDetails, PurchaseInvoiceReport } from "app/_models";
import { AllService, LogService } from "app/_services";
import { throwError } from "rxjs";
import pdfMake from 'pdfmake/build/pdfmake';
import * as fs from 'file-saver';
import { Workbook } from "exceljs";

@Component({
moduleId:module.id,
templateUrl:'purchaseInvoiceReport.component.html',
providers: [DatePipe]
})
export class PurchaseInvoiceReportComponent{
  isLoading: boolean;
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
  currency: currency;
  orgDetails: OrganisationDetails = null;
  message: string;
  purchaseInvoiceReportDetails: PurchaseInvoiceReport;
  IsIndTypeJewellery : boolean; 

constructor(
  private AllServices: AllService,
  //private pagerService: PagerService,
  private functionUtil: FunctionUtils,
  private logService: LogService,
  private datePipe: DatePipe,
){

}

ngOnInit() {
  this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
  this.today = new Date();
  this.currency = FunctionUtils.getCurrency();
  this.getOrgDetails();
  this.onChangeDate(Key_Name.Today)

}



  getOrgDetails() {
    this.AllServices.getOrgDetails().subscribe(
      data => {
        if (data != null) {
          this.logService.log('PurchaseInvoiceComponent', 'getOrgDetails()', 'onSuccess', data)
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.orgDetails = orgDetails;
        } else {
          this.logService.warn('PurchaseInvoiceComponent', 'getOrgDetails()', 'onSuccess', data)
        }
        return true;
      },
      error => {
        this.logService.error('PurchaseInvoiceComponent', 'getOrgDetails()', 'onError', error)
        return throwError(error);
      });
  }

  getPurchaseInvoiceReport(startDate?: Date, endDate?: Date) {
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetPurchaseInvoiceReport( startDate, endDate).subscribe(
      data => {
        this.logService.log('PurchaseInvoiceComponent', 'getPurchaseInvoiceReport()', 'retailer report details-', data);
        if (data && data.lstDateWise && data.lstDateWise.length) {
        this.purchaseInvoiceReportDetails= new PurchaseInvoiceReport(data);
          this.message = '';
        } else {
          this.message = this.stringUtility.unAvailableMessage;
          this.purchaseInvoiceReportDetails = null;
          this.logService.warn('PurchaseInvoiceComponent', 'getPurchaseInvoiceReport()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.isLoading = false;
        this.message = this.stringUtility.errorMessage;
        this.logService.error('PurchaseInvoiceComponent', 'getPurchaseInvoiceReport()', 'error details-', error);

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
    this.purchaseInvoiceReportDetails = null;


    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getPurchaseInvoiceReport(date1, date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
       this.getPurchaseInvoiceReport(date1, date2);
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
        this.getPurchaseInvoiceReport(date1, date2);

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
        this.getPurchaseInvoiceReport(date1, date2);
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
        this.getPurchaseInvoiceReport(date1, date2);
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
        this.getPurchaseInvoiceReport(date1, date2);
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
         this.getPurchaseInvoiceReport(date1, date2);
        break;
      }

      case Key_Name.SelectDateFromCalender: {
        this.startDate = null;
        this.endDate = null;
        this.message = 'Please select the Date';
        this.isLoading = false;
        this.message = '';
        this.IsUserSelectDate = true;
        break;
      }
      default: {
        this.selectedOption = 'All';
        this.startDate = null;
        this.endDate = this.today;
        this.getPurchaseInvoiceReport()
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
        this.getPurchaseInvoiceReport(date1, date2)
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }


  async getPdfDocumentDefinition() {
 return{
  pageSize: 'A4',
  pageOrientation: PageOrientation.portrait,
  // [left, top, right, bottom] or [horizontal, vertical] or just a number
  // for equal margins
  pageMargins: [15,20,15,17],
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
        fit: [50,50],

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
        heights: [pageSize.height - 42],
        body: [['']]
      },
      margin: [10, 15, 10, 10]
    };
  },
  

        content: [
          {
            text: 'Purchase Ledger',
            bold: true,
            fontSize: 16,
            alignment: 'center',
            decoration: 'underline',
            margin: [0, 0, 0, 5]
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
                style:'smallTextSize',
                margin: [0, 0, 10, 0],
                columns: [[
  
                  {
                    text: this.orgDetails.Name,
                    bold: true,
                    fontSize: 14,
                    decoration: 'underline',
                  },
                  {
                    text: (this.orgDetails.GSTNo) ? ('GST NO: ' + this.orgDetails.GSTNo) : '',
  
                  },
                  {
                    columns: [[{
                      text: (this.orgDetails.Address.Address1 ? this.orgDetails.Address.Address1 + ',' : '') +
                      (this.orgDetails.Address.Address2 ? this.orgDetails.Address.Address2 + ',' : '') +
                      (this.orgDetails.Address.CityName ? this.orgDetails.Address.CityName+ ',' : ''),
                      width: 250,
                    },
                    {
                      text: (this.orgDetails.Address.DistrictName ? this.orgDetails.Address.DistrictName + ',' : '') +
                      (this.orgDetails.Address.StateName ? this.orgDetails.Address.StateName : '') +
                      (this.orgDetails.Address.Pin ? ','+this.orgDetails.Address.Pin : ''),
                      width: 250,
                    }
  
                    ]],
                  },
                  {
                    text: 'Contact: ' + this.orgDetails.Phone,
                  },
                  {
                    columns: [
                      {
                        text: 'eMail: ' + this.orgDetails.EmailId,
                        margin: [0, 0, 0, 15],
                        width: 280,
                      },
                    ]
                  },
  
  
  
                ]],
  
              },
  
  
            ]
          },
  
          this.getTransactionProductDetailsObject(),
  
          {
            alignment: 'center',
            margin: [0, 10, 0, 0],
            bold: true,
            columns: [[
  
              {
                margin: [0, 10, 0, 0],
                text: 'Thank you for being our partner!!',
  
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
          tableHeader1: {
            bold: true,
            fontSize: 10,
            color: 'black'
          },
          header: {
            bold: true,
          },
          smallTextSize:{
            fontSize:9,
          },
          tableBody: {
            fontSize: 9,
          },

          tableHeader: {
            bold: true,
            fontSize:7,
            color: 'black'

          },
          smallTableHeader:{
            bold: true,
            fontSize: 8,
            color: 'black'
          },
          smallText: {
            fontSize: 7,
          },
          subheader: {
            fontSize: 9,
            bold: true,
          },
          colHeader:{
            bold:true,
            fontSize:10
          },
          colBody:{
            fontSize:9
          },
          footerStyle:{
            fontSize: 8,
            bold:true,
          },
        }
        ,

        defaultStyle: {
          // alignment: 'justify'
        },

      }


  }

  colArrStockRprt(){
   
    return this.IsIndTypeJewellery ? 
    [29,29,29,43, '*', 29, 19,22, 23, 19, 19, 29, 37] : 
    [30,30,30,48, '*', 30, 20, 24, 20, 20, 30, 45] ;
   }
  colArrInvcByPrdt(){
   
    return this.IsIndTypeJewellery ? 
    ['*','*','*','*','*'] : 
    ['*','*','*','*'] ;
   }


  getTransactionProductDetailsObject() {
    const pro = [];
    const pro1=[];
    const pro2=[];
    const pro3=[];

    this.purchaseInvoiceReportDetails.lstDateWise.forEach((data, i) => {
      const taxPer = (data.Non_GstAmount)?data.NonGst_Tax:data.Gst;
      pro.push(
        [
          {
            text: data.InvoiceNo,
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text: data.Billno,
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text: data.orderId,
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text: this.datePipe.transform(data.BillDate, "mediumDate"),
            style: 'smallText',
            fontSize:7

          },
          {


            text: data.Item,
            style: 'smallText'

          },
          {
            text: data.SupplierName,
            style: 'smallText'
          },

          {
            text: taxPer + '%',
            style: 'smallText'
          },

          ...(this.IsIndTypeJewellery ? [{ text: data.Net_weight+","+data.Gross_weight , style: 'smallText' }] : []),
          {
            text: data.ReceiveQty,
            style: 'smallText'
          },

          {
            text: data.OrderQty,
            style: 'smallText'
          },
          {
            text: data.MetricUnitShortName,
            style: 'smallText'
          },
          {
            text:this.currency+ data.UnitPrice.toFixed(2),
            style: 'smallText'
          },

          {
            columns:[[
           
              {
            text:this.currency + data.Total.toFixed(2),
            style: 'smallText',
            alignment: 'right', 
              },
              {
                text:(data.Discount)?'Discount -\n'+this.currency + data.Discount.toFixed(2):'',
                style: 'smallText',
                fontSize:6,
                alignment: 'right',
                  },
            ]]
            
          }

        ],



      );
    });
    this.purchaseInvoiceReportDetails.lstHSNCOdeWise.forEach(data1=>{
      pro1.push(
        [{ text: data1.HSNCOde, style: 'smallText', },

         {
          style: 'smallText',
          columns: [
            {
              text:data1.CGSTPercentage +'%',
              alignment: 'left',

            },
            {
              text:this.currency + data1.CGSTAmount.toFixed(2),
              alignment: 'right',


            }
          ]
        },
        {
          style: 'smallText',
          columns: [
            {
              text: data1.SGSTPercentage+'%',
              alignment: 'left',
            },
            {
              text:this.currency +data1.SGSTAmount.toFixed(2),
              alignment: 'right'

            }
          ]
        },
        {
          style: 'smallText',
          columns: [
            {
              text: data1.IGSTPercentage+'%',
              alignment: 'left'
            },
            {
              text:this.currency + data1.IGSTAmount.toFixed(2),
              alignment: 'right'

            }
          ]
        },
        {
          text: this.currency +  data1.GSTAmount.toFixed(2),
          alignment: 'right',
          style: 'smallText',
        
        },
        ],
      )
    });

    this.purchaseInvoiceReportDetails.lstTransactionWise.forEach((data, i) => {
      pro2.push(
        [
          {
            text: (data.InvoiceNo)?data.InvoiceNo:'',
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text: this.datePipe.transform(data.Approved_Date, "mediumDate"),
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text:this.currency+ data.TotalAmount.toFixed(2),
            style: 'smallText',
            margin:[0,0,0,0]

          },

        ],



      );
    });

    this.purchaseInvoiceReportDetails.lstProductWise.forEach((data, i) => {
      
      const soldPer = (data.SoldPercentage)?data.SoldPercentage:0;
      pro3.push(
        [
          {
            text: data.Name,
            style: 'smallText',
            margin:[0,0,0,0]

          },
         
          {
            text: soldPer.toFixed(2) +'%',
            style: 'smallText',
            margin:[0,0,0,0]

          },
          ...(this.IsIndTypeJewellery ? [{ text: data.Net_weight+","+data.Gross_weight , style: 'smallText' }] : []),
          {
            text: data.Receiveqty,
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text:this.currency+ data.SoldCost.toFixed(2),
            style: 'smallText',
            margin:[0,0,0,0]

          },

        ],



      );
    });

    if (pro.length) {
      const numberOfEmptyStrings = (this.IsIndTypeJewellery) ? 7 : 6;
      let emptyStrings = Array(numberOfEmptyStrings).fill('');
      return [
        {
          text:'Purchase Invoice By Date',
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,10,0,5]
        },
        {

          margin: [0, 5, 5, 0],

          table: {
            headerRows: 1,
            style: 'table',
            widths: this.colArrStockRprt(),
            body: [
              [

               {text:'Invoice No',style:'tableHeader'},
               { text: 'Bill No', style: 'tableHeader'  },
               { text: 'Order Id', style: 'tableHeader' },
                { text: 'Bill Date', style: 'tableHeader'},
                { text: 'Item', style: 'tableHeader' },
                { text: 'Supplier Name', style: 'tableHeader' },

                { text: 'TAX', style: 'tableHeader' },
                ...(this.IsIndTypeJewellery ? [{ text: 'Nt Wt/Gr Wt', style: 'tableHeader' }] : []),
                { text: 'Receive Qty', style: 'tableHeader' },
                { text: 'Order Qty', style: 'tableHeader' },
                { text: 'Units', style: 'tableHeader' },
                { text: 'Unit Price', style: 'tableHeader' },
                { text: 'Total', style: 'tableHeader', alignment: 'right' }],
              ...pro,
              emptyStrings.concat([
                '',{ text: 'Taxable: ', style: 'subheader', colSpan: 3, margin: [0, 10, 0, 0], alignment: 'right' }, '', '',
              { text:this.currency+this.purchaseInvoiceReportDetails.SubtotalDetails.TotalTaxableAmt.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] }, '']),
              // ['', '', '', '', '', '','', { text: 'Cash Discount: ', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              // '', { text: '- ' + this.currency +this.purchaseInvoiceReportDetails.SubtotalDetails.Discount_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
             
              emptyStrings.concat(['',  { text: 'SGST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '', '',
              { text: this.currency +  this.purchaseInvoiceReportDetails.SubtotalDetails.SGST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
              emptyStrings.concat(['', { text: 'CGST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text: this.currency + this.purchaseInvoiceReportDetails.SubtotalDetails.CGST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
              emptyStrings.concat(['',  { text: 'IGST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text: this.currency + this.purchaseInvoiceReportDetails.SubtotalDetails.IGST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
              emptyStrings.concat(['',  { text: 'GST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text: this.currency + this.purchaseInvoiceReportDetails.SubtotalDetails.GST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
              emptyStrings.concat(['',  { text: 'TAX:', style: 'subheader', colSpan: 3, alignment: 'right' },'',
              '', { text: this.currency +this.purchaseInvoiceReportDetails.SubtotalDetails.Tax_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
              emptyStrings.concat(['',  { text: 'CESS:', style: 'subheader', colSpan: 3, alignment: 'right' },'',
              '', { text: this.currency +this.purchaseInvoiceReportDetails.SubtotalDetails.Cess_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
              emptyStrings.concat(['',  { text: 'Round Off:', style: 'subheader', colSpan: 3, alignment: 'right' },'',
              '', { text: this.currency +this.purchaseInvoiceReportDetails.SubtotalDetails.RoundOff.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, '']),
             
               emptyStrings.concat(['',  { text: 'Total:', style: 'subheader', colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] },'',
               '', { text: this.currency +this.purchaseInvoiceReportDetails.SubtotalDetails.Total.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] }, '']),
              



            ]
          },
          layout: 'headerLineOnly'

        },
        {
          text:(pro1.length)?'Purchase Invoice  by HSNCODE':'',
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,20,0,5]
        },
        {
          margin: [0, 5, 10, 50],
          table: {
            style: 'table',
            headerRows: 1,
            widths: [60,  100, 100, 100, '*'],
            body:(pro1.length)?
             [
              [

                { text: 'HSN/SAC', style: 'tableHeader1' },
                /*
                {
                  text: 'Taxable Value',
                  style: 'tableHeader'
                },
                */
                {
                  columns: [[{ text: 'CGST Tax', style: 'tableHeader1', alignment: 'center' },
                  {
                    columns: [
                      {
                        text: 'Rate',
                        alignment: 'left',
                        style: 'subheader'
                      },
                      {
                        text: 'Amount',
                        alignment: 'right',
                        style: 'subheader'

                      }
                    ]
                  }]]
                },
                {
                  columns: [[{ text: 'SGST Tax', style: 'tableHeader1', alignment: 'center' },
                  {
                    columns: [
                      {
                        text: 'Rate',
                        alignment: 'left',
                        style: 'subheader'
                      },
                      {
                        text: 'Amount',
                        alignment: 'right',
                        style: 'subheader'

                      }
                    ]
                  }]]
                },
                {
                  columns: [[{ text: 'IGST Tax', style: 'tableHeader1', alignment: 'center' },
                  {
                    columns: [
                      {
                        text: 'Rate',
                        alignment: 'left',
                        style: 'subheader'
                      },
                      {
                        text: 'Amount',
                        alignment: 'right',
                        style: 'subheader'

                      }
                    ]
                  }]]
                },
                { text: 'Total Tax', style: 'tableHeader1', alignment: 'right' },
              ],
             ...pro1,

            ]:[[{text:''},{text:''},{text:''},{text:''},{text:''}]],


          },
          layout: 'headerLineOnly'
        },
        {
          text:(pro2.length)?('Purchase Invoice By Transaction'):'',
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,10,0,5]
        },
        {

          margin: [0, 5, 5, 0],

          table: {
            headerRows: 1,
            style: 'table',
            widths: ['*','*','*'],
            body:(pro2.length)?
             
             [ [

               {text:'Invoice No',style:'tableHeader1'},
               { text: 'Approve Date', style: 'tableHeader1'  },
               { text: 'Total Amount', style: 'tableHeader1' },
               ],
              ...pro2,


            ]:[[{text:''},{text:''},{text:''}]]
          },
          layout: 'headerLineOnly'

        },
        {
          text:(pro3.length)?'Purchase Invoice By Product':'',
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,10,0,5]
        },
        {

          margin: [0, 5, 5, 0],

          table: {
            headerRows: 1,
            style: 'table',
            widths: this.colArrInvcByPrdt(),
            body: (pro3.length)?
            [
              [

               {text:'Name',style:'tableHeader1'},
               { text: 'Sold Percentage', style: 'tableHeader1'  },
               ...(this.IsIndTypeJewellery ? [{ text: 'Nt Wt/Gr Wt', style: 'tableHeader1' }] : []),
               { text: 'Receive Qty', style: 'tableHeader1' },
                { text: 'Sold Cost', style: 'tableHeader1'},
               ],
              ...pro3,


            ]:[[{text:''},{text:''},{text:''},{text:''}]]
          },
          layout: 'headerLineOnly'

        },

      ]
    } else {
      return {

        text: ''
      }
    }



  }
  async generatePdf() {
    const documentDefinition = await this.getPdfDocumentDefinition();

    if(this.orgDetails && this.purchaseInvoiceReportDetails ){
      pdfMake.createPdf(documentDefinition).download('Purchase-Ledger.pdf');
      //  pdfMake.createPdf(documentDefinition).open();
      return true;
      }else{

        return false;
      }

  }

  exportExcel() {

    const workbook = new Workbook();
    const worksheet1 = workbook.addWorksheet('Purchase Invoice By Date');
    const worksheet2 = workbook.addWorksheet('Purchase Invoice By HSNCode');
    const worksheet3 = workbook.addWorksheet('HSNCodeGStDetails');
    const worksheet4 = workbook.addWorksheet('TransactionDetails');



    worksheet1.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Invoice No', key: 'InvoiceNo', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Bill No', key: 'BillNo', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Order Id', key: 'OrderId', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Bill Date', key: 'BillDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Item', key: 'items', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Supplier Name', key: 'SupplierName', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'GST (%)', key: 'gst', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Receive Qty', key: 'ReceiveQty', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Order Qty', key: 'OrderQty', width: 20, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Units', key: 'unit', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Unit Price (' + this.currency + ')', key: 'unitPrice', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Total (' + this.currency + ')', key: 'total', width: 40, style: { font: { name: 'Arial Black', size: 10 }, alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];


    this.purchaseInvoiceReportDetails.lstDateWise.forEach((pro, i) => {
      worksheet1.addRow({
        sr: i + 1,InvoiceNo:pro.InvoiceNo,BillNo:pro.Billno,OrderId:pro.orderId, BillDate: this.datePipe.transform(pro.BillDate, "medium"), items: pro.Item, SupplierName: pro.SupplierName,
        gst: pro.Gst, ReceiveQty: pro.ReceiveQty, OrderQty: pro.OrderQty,
        unit: pro.MetricUnitShortName, unitPrice: pro.UnitPrice.toFixed(2), total: pro.Total.toFixed(2)
      }, "n");
    });
    worksheet1.addRow("n");

  worksheet2.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'HSNCode', key: 'HSNCode', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST Percentage', key: 'CGSTPercentage', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST Amount', key: 'CGSTAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST Percentage', key: 'SGSTPercentage', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST Amount', key: 'SGSTAmount', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST Percentage', key: 'IGSTPercentage', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST Amount', key: 'IGSTAmount', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Total Tax (' + this.currency + ')', key: 'TotalTax', width: 40, style: { font: { name: 'Arial Black', size: 10 }, alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];


    this.purchaseInvoiceReportDetails.lstHSNCOdeWise.forEach((pro, i) => {
      worksheet2.addRow({
        sr: i + 1,HSNCode:pro.HSNCOde,CGSTPercentage:pro.CGSTPercentage,CGSTAmount:pro.CGSTAmount.toFixed(2), SGSTPercentage:pro.SGSTPercentage,
        SGSTAmount: pro.SGSTAmount.toFixed(2), IGSTPercentage: pro.IGSTPercentage,IGSTAmount:pro.IGSTAmount.toFixed(2),
        TotalTax: pro.TotalTax.toFixed(2)
      }, "n");
    });
    worksheet2.addRow("n");


    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      fs.saveAs(blob, 'PurchaseInvoiceReport.xlsx');
    });

  }


}
