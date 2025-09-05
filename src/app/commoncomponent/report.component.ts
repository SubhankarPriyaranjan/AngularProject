import { Component, OnInit } from '@angular/core';
import { ChartOptions, ChartType } from 'chart.js';
import { Label, SingleDataSet, PluginServiceGlobalRegistrationAndOptions, Color } from 'ng2-charts';
import { Key_Name, Position, Chart_Types, PageOrientation, currency, Chart_Color_Array, Status_Class_Array } from 'app/constants/AllConstrants';
import { dashboardSchema } from 'app/superadmin/dashboard/dashboardScema';
import { FunctionUtils, StringUtility, AlertUtility } from 'app/Utils';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
import { AllService, LogService, DownloadService } from 'app/_services';
import { map } from 'underscore';
import { Observable, throwError } from 'rxjs';
import { BestRetailerDistributorProductDetails, ReportDetailsByOrg, ReportDetailsByRetailerId } from 'app/_models/report';
import { Workbook } from 'exceljs';
import * as fs from 'file-saver';
import domtoimage from 'dom-to-image';





@Component({
  moduleId: module.id,
  templateUrl: 'report.component.html',
  providers: [DatePipe]
})

export class ReportComponent implements OnInit {
  BestRetailerDistributorProductDetails: BestRetailerDistributorProductDetails = null;
  ReportDetails: ReportDetailsByOrg = null;
  doughtnutChartOptions: ChartOptions;
  doughnutChartLabels: Label[];
  doughnutChartData: SingleDataSet;
  doughnutChartType: ChartType;
  doughnutChartPlugins: PluginServiceGlobalRegistrationAndOptions[];
  donutColors: Color[];
  donutDatasets: { data: SingleDataSet, label: string }[];
  imgData: string;
  docDefinition: any;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  IsDocumenentLoading: boolean;
  isLoading: boolean;
  message: string;
  bestProductDetails: any[] = [];
  bestProductPercentage: any[] = [];
  currency: currency;
  today: Date;
  IsUserSelectDate: boolean;
  fromDate: Date;
  toDate: Date;
  minToDate: Date;
  maxFromDate: Date;
  chartColor:string[];
  startDate:Date;
  endDate:Date;
  selectedOption:string;
  setInterVar: any;
  ReportDetailsByRetailer: ReportDetailsByRetailerId;
  best12ProductDetails: any[];
  best12ProductPercentage: any[];
  checkImageFile: File;
  IsIndTypeJewellery : boolean; 

  constructor(
    private functionUtil: FunctionUtils,
    private datePipe: DatePipe,
    private AllServices: AllService,
    private logService: LogService,
    private downloadService: DownloadService,
  ) {

  }

  ngOnInit() {
    // this.today = new Date();
    this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
    this.chartColor = Chart_Color_Array;
    this.today = new Date();
    this.IsDocumenentLoading = true;
    this.docDefinition = null;
    this.currency = FunctionUtils.getCurrency();
    this.onChangeDate(Key_Name.Today);
    this.maxFromDate = this.today;
    this.minToDate= this.today;
  }

  getReportDetailsByOrganizationId(date1?, date2?) {
    this.ReportDetails = null;
    this.BestRetailerDistributorProductDetails=null;
    this.IsDocumenentLoading = true;
    this.isLoading = true;
    this.message = this.stringUtility.loadingMessage;
    this.AllServices.GetReportDetailsByOrganizationId(date1, date2).subscribe(
      data => {
        this.logService.log('ReportComponent', 'getReportDetailsByOrganizationId()', 'onSuccess', 'data-', data)
        this.message = this.stringUtility.waitingMessage;
        if (data.length > 0) {
          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new ReportDetailsByOrg(item));
            }
          });
          this.ReportDetails = proarry[0];
          this.getBestRetailerDistributorProduct(date1, date2);
          this.getReportDetailsByRetailerId(date1,date2)

          this.logService.log('ReportComponent', 'getReportDetailsByOrganizationId()', 'Report Details-', this.ReportDetails)
          this.message = '';
        } else {
          this.logService.warn('ReportComponent', 'getReportDetailsByOrganizationId()', 'onSuccess', 'user details is empty')
          this.message = this.stringUtility.unAvailableMessage;
        }
        this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('ReportComponent', 'getReportDetailsByOrganizationId()', 'onError', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.message = this.stringUtility.errorMessage;
        this.isLoading = false;
        return throwError(error);
      });

  }


  getBestRetailerDistributorProduct(date1, date2) {
    this.IsDocumenentLoading = true;
    this.isLoading = true;
    this.message = this.stringUtility.loadingMessage;
    this.AllServices.GetBestRetailerDistributorProduct(date1, date2).subscribe(
      data => {
        this.logService.log('ReportComponent', 'getBestRetailerDistributorProduct()', 'onSuccess', 'data-', data)
        this.message = this.stringUtility.waitingMessage;
        if (data.length > 0) {
          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new BestRetailerDistributorProductDetails(item));
            }
          });
          this.BestRetailerDistributorProductDetails = proarry[0];
     //     this.downloadService.dynamicDownloadJson('report.json',this.ReportDetails)
          this.bestProductDetails = [];
          this.bestProductPercentage = [];
          this.best12ProductDetails = [];
          this.best12ProductPercentage = [];
          let otherPercentage =0;
          this.BestRetailerDistributorProductDetails.BestProductBySoldRate.forEach((data2,i) => {
            if(i<12)
            data2.chartColor = Chart_Color_Array[i];

              this.bestProductDetails.push(data2.ProductName);
              this.bestProductPercentage.push(data2.ProductSoldPercentageByRate);
              if(i < 11){

                this.best12ProductDetails.push(data2.ProductName);
                this.best12ProductPercentage.push(data2.ProductSoldPercentageByRate);
              }
          });




          if(this.bestProductDetails.length > 0){
            if(this.bestProductDetails.length > 11){
              const productName = 'Others';

              let productPer = 0;
              this.bestProductPercentage.forEach((per,i) =>{
                if(i>11)
                productPer += per;
              });
              this.best12ProductDetails.push(productName);
              this.best12ProductPercentage.push(FunctionUtils.roundDecimal(productPer,2));

            }

          this.doughtnutChart();
          this.logService.log('ReportComponent', 'getBestRetailerDistributorProduct()', 'BestRetailerProductDetails-', this.BestRetailerDistributorProductDetails)
        
            this.getPdfDocumentDefinition();
         //  this.IsDocumenentLoading = false;
       //  this.convertToImage()
          
        }
          this.message = '';
        } else {
          this.logService.warn('ReportComponent', 'getBestRetailerDistributorProduct()', 'onSuccess', 'Report details is empty')
          this.message = this.stringUtility.unAvailableMessage;
        }
        this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('ReportComponent', 'getBestRetailerDistributorProduct()', 'onError', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.message = this.stringUtility.errorMessage;
        this.isLoading = false;
        return throwError(error);
      });

  }


  getReportDetailsByRetailerId(startDate?: Date, endDate?: Date) {
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    const RetailerId = ''
    this.AllServices.GetReportDetailsByRetailerId(RetailerId, startDate, endDate).subscribe(
      data => {
        this.logService.log('ReportComponent', 'getReportDetailsByRetailerId()', 'retailer report details-', data);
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
          this.logService.warn('ReportComponent', 'getReportDetailsByRetailerId()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.isLoading = false;
        this.message = this.stringUtility.errorMessage;
        this.logService.error('ReportComponent', 'getReportDetailsByRetailerId()', 'error details-', error);
      }
    )
  }


  onChangeDate(value: any) {
    clearInterval(this.setInterVar);
    this.IsDocumenentLoading = true;
    this.IsUserSelectDate = false;
    this.fromDate = null;
    this.toDate = null;
    this.ReportDetailsByRetailer = null;
    this.BestRetailerDistributorProductDetails = null;
    this.ReportDetails = null;
    this.docDefinition = null;
    this.minToDate = this.today;
    this.maxFromDate = this.today;
    this.isLoading = true;


    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear ))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByOrganizationId(date1, date2);
        break;
      }
      case Key_Name.Today: {
      const date2 = new Date(this.datePipe.transform(this.today,'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByOrganizationId(date1,date2);
        break;
      }
      case Key_Name.LastOneMonth: {
        const todayDate =new Date();
        const last1monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 1))
        const date2 = last1monthDay;
        const date1 = this.today;
        this.selectedOption = 'Last One Month'
        this.startDate = date2;
        this.endDate = date1;
        this.getReportDetailsByOrganizationId(date1, date2);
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
        this.getReportDetailsByOrganizationId(date1, date2);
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
        this.getReportDetailsByOrganizationId(date1, date2);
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
        this.getReportDetailsByOrganizationId(date1, date2);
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
         this.getReportDetailsByOrganizationId(date1, date2);
        break;
      }
      case Key_Name.SelectDateFromCalender: {
        this.isLoading = false;
        this.startDate = null;
        this.endDate = null;
        this.message = 'Please select the Date';
        this.IsUserSelectDate = true;
        break;
      }
      default: {
        this.selectedOption = 'All'
        this.startDate = null;
        this.endDate = this.today;
        this.getReportDetailsByOrganizationId()
        break;
      }
    }

  }
  onChooseDate(date, data) {
    switch (data) {
      case 'from': {
        this.fromDate = new Date(date);
        this.minToDate= date;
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
      if(this.fromDate > this.toDate){
        this.isLoading = false;
        return false;
      }else{
      const date2 = this.fromDate;
      const date1 = this.toDate;
      this.selectedOption = ''
        this.startDate = date2;
        this.endDate = date1;
      this.getReportDetailsByOrganizationId(date1, date2)
      return true;
      }
    }else{
    this.isLoading = false;
      return false;
    }
  }


  doughtnutChart() {
    this.doughtnutChartOptions = {
      responsive: true,
      legend: {
        position: 'right',
        labels: {
          fontSize: 12,
          fontColor:'#000',
        }
      }
    }

    this.doughnutChartLabels = this.best12ProductDetails;
    this.doughnutChartData = this.best12ProductPercentage;;


    this.doughnutChartType = Chart_Types.Doughnut;
    this.donutColors = [
      {
        backgroundColor:Chart_Color_Array,

      }
    ];
    this.doughnutChartPlugins = [{
      afterDraw(chart: any) {
        const ctx = chart.ctx;
        let txt1 = '';
        let txt2 = '';
        const txt3 = '%'
        try {
          const check = chart.active ? chart.tooltip._active[0]._datasetIndex : Key_Name.NONE;
          if (check !== Key_Name.NONE) {
            const value1: number = +chart.tooltip._data.datasets[0].data[chart.tooltip._active[0]._index];
            //  let value2: number = (value1 / totaldata) * 100;
            //  value2 = Math.round(value2);
            txt1 = value1 + txt3;
            txt2 = chart.tooltip._data.labels[chart.tooltip._active[0]._index];
          } else {
            const value1: number = +chart.tooltip._data.datasets[0].data[0];
            //  let value2: number = (value1 / totaldata) * 100;
            //  value2 = Math.round(value2)

            txt1 = value1 + txt3;//'Total Sales'
            txt2 = chart.tooltip._data.labels[0];
          }
        }
        catch (err) {
          const value1: number = +chart.tooltip._data.datasets[0].data[0];
          //  let value2: number = (value1 / totaldata) * 100;
          //   value2 = Math.round(value2);
          txt1 = value1 + txt3;//'Total Sales'
          txt2 = chart.tooltip._data.labels[0];
        }
        //Get options from the center object in options
        const sidePadding = 80;
        const sidePaddingCalculated = (sidePadding / 100) * (chart.innerRadius * 2)
        ctx.textAlign = Position.CENTER;
        ctx.textBaseline = Position.MIDDLE;
        const centerX = ((chart.chartArea.left + chart.chartArea.right) / 2);
        const centerY = ((chart.chartArea.top + chart.chartArea.bottom) / 2);

        //Get the width of the string and also the width of the element minus 10 to give it 5px side padding

        const stringWidth = ctx.measureText(txt1).width;
        const elementWidth = (chart.innerRadius * 2) - sidePaddingCalculated;

        // Find out how much the font can grow in width.
        const widthRatio = elementWidth / stringWidth;
        const newFontSize = Math.floor(30 * widthRatio);
        const elementHeight = (chart.innerRadius * 2);

        // Pick a new font size so it will not be larger than the height of label.
        const fontSizeToUse = 10;
        ctx.font = fontSizeToUse + dashboardSchema.Chart_Key.FONT;
        ctx.fillStyle = dashboardSchema.Chart_Key.FILL_STYLE;
        ctx.fontSize=fontSizeToUse;
        ctx.fontColor='#000'

        // Draw text in center
        ctx.fillText(txt2, centerX, centerY - 10);
        const fontSizeToUse1 = 10;
        ctx.font = fontSizeToUse1 + dashboardSchema.Chart_Key.FONT;
        ctx.fillText(txt1, centerX, centerY + 10);
      }
    }];
  }
  // events
  doughtnutchartClicked({ event, active }: { event: MouseEvent, active: {}[] }): void {
    //   console.log(event, active);

  }

  doughnutchartHovered({ event, active }: { event: MouseEvent, active: {}[] }): void {
    //   console.log(event, active);
  }

  exportExcel() {

    const workbook = new Workbook();
    const worksheet1 = workbook.addWorksheet('BestProductBySoldRate');
    const worksheet2 = workbook.addWorksheet('TransactionProductDetails');
    const worksheet3 = workbook.addWorksheet('HSNCodeGStDetails');
    const worksheet4 = workbook.addWorksheet('TransactionDetails');
    const worksheet5 = workbook.addWorksheet('CancelTransactionDetails');
    const worksheet6 = workbook.addWorksheet('ReturnTransactionDetails');
    // const newColumn = { header: 'Nt Wt/Gr Wt', key: 'ntwtgrwt', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } };

    /*
    workbook.csv.writeBuffer().then((data) => {
      let blob = new Blob([data], { type: 'text/csv' });
      fs.saveAs(blob, 'ProductData.csv');
    });
    */
    worksheet1.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'ProductName', key: 'productName', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SoldPercentage (%)', key: 'soldPercantage', width: 18, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Nt Wt/Gr Wt', key: 'ntwtgrwt', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Quantity', key: 'qty', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Tax (' + this.currency + ')', key: 'tax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Discount (' + this.currency + ')', key: 'discount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Sold Amount (' + this.currency + ')', key: 'soldAmount', width: 40, style: { font: { name: 'Arial Black', size: 10 }, alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];
    if(!this.IsIndTypeJewellery){
    worksheet1.spliceColumns(4,1);}
    this.BestRetailerDistributorProductDetails.BestProductBySoldRate.forEach((e, i) => {
      worksheet1.addRow({
        sr: i + 1, productName: e.ProductName, soldPercantage: e.ProductSoldPercentageByRate, ntwtgrwt: this.IsIndTypeJewellery ? (e.Net_weight+","+e.Gross_weight) : null,
         qty: e.PackedQTY + ':' + e.LooseQTY,
        tax: e.GST_Amount.toFixed(2), discount: e.Discount_Amount.toFixed(2), soldAmount: e.SoldCost.toFixed(2)
      }, "n");
    });
    worksheet1.addRow("n");
    worksheet1.addRow({ discount: 'Total', soldAmount: this.BestRetailerDistributorProductDetails.BestProductBySoldRate[0].TotalSoldCost.toFixed(2) }, "n");
    worksheet2.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Transaction Id', key: 'transactionId', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Transaction Date', key: 'transactionDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Items', key: 'items', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'HSN Code', key: 'hsn', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'GST (%)', key: 'gst', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      // { header: 'Items in stock', key: 'stockItems', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Nt Wt/Gr Wt', key: 'ntwtgrwt', width: 15,  style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Quantity', key: 'qty', width: 20, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Units', key: 'unit', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Rate (' + this.currency + ')', key: 'rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Basic Price (' + this.currency + ')', key: 'basicPrice', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Discount (' + this.currency + ')', key: 'discount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Amount (' + this.currency + ')', key: 'amount', width: 40, style: { font: { name: 'Arial Black', size: 10 }, alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ]; 
    if(!this.IsIndTypeJewellery){
      worksheet2.spliceColumns(7,1);}
    this.ReportDetails.TransactionProductDetails.forEach((pro, i) => {
      worksheet2.addRow({
        sr: i + 1,transactionId:pro.TransactionId, transactionDate: this.datePipe.transform(pro.Date, "medium"), items: pro.ProductName, hsn: pro.HSNCODE,
        gst: pro.GSTPercentage, 
        // stockItems: pro.AvailableStockPackedQty + ':' + pro.AvailableStockLooseQty, 
        ntwtgrwt: this.IsIndTypeJewellery ? (pro.Net_weight+","+pro.Gross_weight) : null,
        qty: pro.PackedQty + ':' + pro.LooseQty,
        unit: pro.MetricUnitShortName, rate: pro.PackedRate.toFixed(2), basicPrice: pro.Base_Amount.toFixed(2), discount: pro.Discount_Amount.toFixed(2), amount: pro.TotalAmount.toFixed(2)
      }, "n");
    });
    worksheet2.addRow("n");
    worksheet2.addRow("n");
    worksheet2.addRow({ discount: 'Subtotal', amount: this.ReportDetails.FinalBillDetails.SubTotal.toFixed(2) }, "n");
    worksheet2.addRow({ discount: 'CGST', amount: this.ReportDetails.FinalBillDetails.CGST_Amount.toFixed(2) }, "n");
    worksheet2.addRow({ discount: 'SGST', amount: this.ReportDetails.FinalBillDetails.SGST_Amount.toFixed(2) }, "n");
    worksheet2.addRow({ discount: 'IGST', amount: this.ReportDetails.FinalBillDetails.IGST_Amount.toFixed(2) }, "n");
    worksheet2.addRow({ discount:this.ReportDetails.FinalBillDetails.Cess_Amount? 'CESS':'', amount: this.ReportDetails.FinalBillDetails.Cess_Amount?this.ReportDetails.FinalBillDetails.Cess_Amount.toFixed(2):'' }, "n");
    worksheet2.addRow({ discount:(this.ReportDetails.FinalBillDetails.Tax_Amount)? 'NON-GST TAX':'', amount: (this.ReportDetails.FinalBillDetails.Tax_Amount)?this.ReportDetails.FinalBillDetails.Tax_Amount.toFixed(2):'' }, "n");
    worksheet2.addRow({ discount: 'Discount', amount:'- '+ this.ReportDetails.FinalBillDetails.Discount_Amount.toFixed(2) }, "n");
    worksheet2.addRow({ discount: 'Round off', amount: this.ReportDetails.FinalBillDetails.Round_Off.toFixed(2) }, "n");
    worksheet2.addRow("n");
    worksheet2.addRow({ discount: 'Total', amount: this.ReportDetails.FinalBillDetails.Total.toFixed(2) }, "n");
    worksheet2.addRow("n");
    worksheet2.addRow({ transactionDate: 'Amount Chargeable(in word)' }, "n");
    worksheet2.addRow({ transactionDate: this.ReportDetails.FinalBillDetails.TotalInWords }, "n");
    worksheet3.columns = [
      { header: 'HSN Code', key: 'hsnCode', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST Rate (%)', key: 'cgstRate', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST Amount (' + this.currency + ')', key: 'cgstAmount', width: 30, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST Rate (%)', key: 'sgstRate', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST Amount (' + this.currency + ')', key: 'sgstAmount', width: 30, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST Rate (%)', key: 'igstRate', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST Amount (' + this.currency + ')', key: 'igstAmount', width: 30, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Total Tax Amount (' + this.currency + ')', key: 'amount', width: 40, style: { font: { name: 'Arial Black', size: 10 }, alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];

    this.ReportDetails.TransactionProductDetailsByHSNCode.forEach(data => {
      worksheet3.addRow({
        hsnCode: data.HSNCODE, cgstRate: data.CGSTPercentage, cgstAmount: data.CGST_Amount.toFixed(2), sgstRate: data.SGSTPercentage, sgstAmount: data.SGST_Amount.toFixed(2),
        igstRate: data.IGSTPercentage, igstAmount: data.IGST_Amount.toFixed(2), amount: data.GST_Amount.toFixed(2),
      }, "n");
    });
    worksheet3.addRow("n");
    worksheet3.addRow({
      cgstRate: 'Total CGST:', cgstAmount: this.ReportDetails.HsnFinal.CGST_Amount.toFixed(2), sgstRate: 'Total SGST', sgstAmount: this.ReportDetails.HsnFinal.SGST_Amount.toFixed(2),
      igstRate: 'Total IGST', igstAmount: this.ReportDetails.HsnFinal.IGST_Amount.toFixed(2), amount: this.ReportDetails.HsnFinal.GST_Amount.toFixed(2),
    }, "n");
    worksheet4.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Trasaction Id', key: 'TrasactionId', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Date', key: 'Date', width: 18, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST (' + this.currency + ')', key: 'CGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST (' + this.currency + ')', key: 'SGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST (' + this.currency + ')', key: 'IGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Invoice Amount (' + this.currency + ')', key: 'TotalAmount', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
    { header: 'Amount  Paid (' + this.currency + ')', key: 'AmountPaid', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Carried Balance (' + this.currency + ')', key: 'CarriedBalance', width: 40, style: {alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Balance (' + this.currency + ')', key: 'Balance', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];
    this.ReportDetailsByRetailer.lstTransactionDetails.forEach((e, i) => {
      worksheet4.addRow({
        sr: i + 1, TrasactionId: e.TransactionId, Date: this.datePipe.transform(e.Date, "medium"), CGST: e.CGST_Amount.toFixed(2),
        SGST:e.SGST_Amount.toFixed(2),IGST:e.IGST_Amount.toFixed(2),
        TotalAmount: e.TotalAmount.toFixed(2), AmountPaid: e.AmountPaid.toFixed(2), CarriedBalance: e.Carried_Balance.toFixed(2),
        Balance:e.Balance.toFixed(2)
      }, "n");
    });
    worksheet5.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Trasaction Id', key: 'TrasactionId', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Date', key: 'Date', width: 18, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST (' + this.currency + ')', key: 'CGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST (' + this.currency + ')', key: 'SGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST (' + this.currency + ')', key: 'IGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Invoice Amount (' + this.currency + ')', key: 'TotalAmount', width: 40, style: {  alignment: { vertical: 'middle', horizontal: 'center' }, } },
    // { header: 'Amount  Paid (' + this.currency + ')', key: 'AmountPaid', width: 40, style: {alignment: { vertical: 'middle', horizontal: 'center' }, } },
    //   { header: 'Carried Balance (' + this.currency + ')', key: 'CarriedBalance', width: 40, style: {  alignment: { vertical: 'middle', horizontal: 'center' }, } },
    //   { header: 'Balance (' + this.currency + ')', key: 'Balance', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];
    this.ReportDetailsByRetailer.lstCancelTransactionDetails.forEach((e, i) => {
      worksheet5.addRow({
        sr: i + 1, TrasactionId: e.TransactionId, Date: this.datePipe.transform(e.Date, "medium"), CGST: e.CGST_Amount.toFixed(2),
        SGST:e.SGST_Amount.toFixed(2),IGST:e.IGST_Amount.toFixed(2),
        TotalAmount: e.TotalAmount.toFixed(2),
        //  AmountPaid: e.AmountPaid.toFixed(2), CarriedBalance: e.Carried_Balance.toFixed(2),
        // Balance:e.Balance.toFixed(2)
      }, "n");
    });
    worksheet6.columns = [
      { header: 'Sr.', key: 'sr', width: 10, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Trasaction Id', key: 'TrasactionId', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Date', key: 'Date', width: 18, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'CGST (' + this.currency + ')', key: 'CGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'SGST (' + this.currency + ')', key: 'SGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'IGST (' + this.currency + ')', key: 'IGST', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      { header: 'Invoice Amount (' + this.currency + ')', key: 'TotalAmount', width: 40, style: {alignment: { vertical: 'middle', horizontal: 'center' }, } },
    // { header: 'Amount  Paid (' + this.currency + ')', key: 'AmountPaid', width: 40, style: {  alignment: { vertical: 'middle', horizontal: 'center' }, } },
    //   { header: 'Carried Balance (' + this.currency + ')', key: 'CarriedBalance', width: 40, style: {  alignment: { vertical: 'middle', horizontal: 'center' }, } },
    //   { header: 'Balance (' + this.currency + ')', key: 'Balance', width: 40, style: {  alignment: { vertical: 'middle', horizontal: 'center' }, } },
    ];
    this.ReportDetailsByRetailer.lstReturnTransactionDetails.forEach((e, i) => {
      worksheet6.addRow({
        sr: i + 1, TrasactionId: e.TransactionId, Date: this.datePipe.transform(e.Date, "medium"), CGST: e.CGST_Amount.toFixed(2),
        SGST:e.SGST_Amount.toFixed(2),IGST:e.IGST_Amount.toFixed(2),
        TotalAmount: e.TotalAmount.toFixed(2)
        // , AmountPaid: e.AmountPaid.toFixed(2), CarriedBalance: e.Carried_Balance.toFixed(2),
        // Balance:e.Balance.toFixed(2)
      }, "n");
    });


    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      fs.saveAs(blob, 'reportData.xlsx');
    });

  }
 convertToImage():Promise<any> {
   return new Promise((resolve, reject) => {
    this.setInterVar= setTimeout(() => {
      const node =  document.getElementById('chart');
      domtoimage.toPng(node)
      .then(dataUrl=> {
      return resolve(dataUrl) ;
  
      })
      .catch(error => {
        console.error('oops, something went wrong!', error);
        return reject(error);
        
      });
      clearInterval(this.setInterVar)
    }, 2 * 1000);
  
  });


    
    }
    async getPdfDocumentDefinition(){
      if(!this.ReportDetails) return null;
      this.IsDocumenentLoading = true;
      this.docDefinition = null;
      this.convertToImage().then(async (chartImageUrl)=>{
        this.logService.log('ReportComponent','getPdfDocumentDefinition()','.then','chartImageUrl',chartImageUrl);
        if(!StringUtility.isEmpty(chartImageUrl)){
       
        const docDefinition = {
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
            text: 'Sales Ledger',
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
            fontSize: 9,
            columns: [
              {
                width:40+'%',
                alignment: 'left',
                margin: [0, 0, 10, 0],
                columns: [[
                  // await this.getOrgLogoImage(printType),
                  {
                    text: this.ReportDetails.OrganizationDetails.Name,
                    bold: true,
                    fontSize: 14,
                    decoration: 'underline',
                  },
                  {
                    fontSize: 9,
                    text: ( this.ReportDetails.OrganizationDetails.GSTNo) ? ('GST NO: ' +  this.ReportDetails.OrganizationDetails.GSTNo) : '',
  
                  },
                  {
                    columns: [[{
                      text: (this.ReportDetails.OrganizationDetails.Address.Address1 ? this.ReportDetails.OrganizationDetails.Address.Address1 + ',' : '') +
                      (this.ReportDetails.OrganizationDetails.Address.Address2 ? this.ReportDetails.OrganizationDetails.Address.Address2 + ',' : '') +
                      (this.ReportDetails.OrganizationDetails.Address.CityName ? this.ReportDetails.OrganizationDetails.Address.CityName+ ',' : ''),
                      width: 200,
                    },
                    {
                      text:  (this.ReportDetails.OrganizationDetails.Address.DistrictName ? this.ReportDetails.OrganizationDetails.Address.DistrictName + ',' : '') +
                      (this.ReportDetails.OrganizationDetails.Address.StateName ? this.ReportDetails.OrganizationDetails.Address.StateName : '') +
                      (this.ReportDetails.OrganizationDetails.Address.Pin ? ','+this.ReportDetails.OrganizationDetails.Address.Pin : ''),
                      width: 200,
                    }
  
                    ]],
                  },
                  {
                    text: 'Contact: ' + this.ReportDetails.OrganizationDetails.Phone,
                  },
                  {
                    columns: [
                      {
                        text: 'eMail: ' + this.ReportDetails.OrganizationDetails.EmailId,
                        margin: [0, 0, 0, 15],
                        width: 280,
                      },
                    ]
                  },
  
  
  
                ]],
  
              },
              {
                width:60+'%',
                 alignment: 'right',
                 columns: [
       
       
                   {
                     margin: [0, 0, 0, 20],
                     columns: [[
       
       
                       {
                         image: chartImageUrl,
                       //  fit:[100,100],
                         width: 300
                       }
                     ]]
                   },
       
       
                 ]
               },
             
  
            ]
          },
          {
            margin:[0,10,0,10],
            columns:[
              {
                text:'Sr.',
                width:20,
                style:'colHeader'
              },
              {
                text:'Product Name',
                width:'*',
                style:'colHeader'
              },
              {
                text:'Sold Percentage',
                width:100,
                style:'colHeader',
                margin:[5,0,5,0]
  
  
              },
              ...(this.IsIndTypeJewellery ? [{ text: 'Nt Wt/Gr Wt',  width:50, alignment:'center',
              style:'colHeader', }] : []),
              {
                text:'Quantity',
                width:60,
                style:'colHeader',
                alignment:'center'
              },
              {
                text:'Tax',
                width:80,
                style:'colHeader'
              },
              {
                text:'Discount',
                width:80,
                style:'colHeader'
              },
              {
                text:'Sold Cost',
                width: this.IsIndTypeJewellery ?  50 : 100,
                style:'colHeader',
                alignment:'right',
              }
            ]
  
          },
  
          this.getBestProductDetailsObj(),
  
          this.getTransactionProductDetailsObject(),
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
              headerRows: 1,
              widths:(this.ReportDetailsByRetailer.lstTransactionDetails
                && this.ReportDetailsByRetailer.lstTransactionDetails.length)?
                 [4 + '%', 12 + '%', 12 + '%', 10 + '%', 10 + '%', 9 + '%', 11 + '%', 11 + '%', 10 + '%', 11 + '%',]:[1],
              body:(this.ReportDetailsByRetailer.lstTransactionDetails
                && this.ReportDetailsByRetailer.lstTransactionDetails.length)? this.getTransactionDetailsObject():[''],
  
            },
            layout: 'headerLineOnly'
  
          },
          {
            text:(this.ReportDetailsByRetailer.lstCancelTransactionDetails
              && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?'Cancel Transaction':null,
            bold:true,
            decoration:'underline',
            fontSize:16,
            margin:[0,10,0,5]
          },
          {
            table: {
              style: 'table',
              headerRows: 1,
              widths: (this.ReportDetailsByRetailer.lstCancelTransactionDetails
                 && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?
                 [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
              body: (this.ReportDetailsByRetailer.lstCancelTransactionDetails && this.ReportDetailsByRetailer.lstCancelTransactionDetails.length)?this.getCancelTransactionDetailsObject():[''],
  
            },
            layout: 'headerLineOnly'
  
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
              headerRows: 1,
              widths:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
                && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)?
                 [4 + '%', 23 + '%', 23 + '%', 10 + '%', 10 + '%', 9 + '%', 21 + '%', ]:[1],
              body:(this.ReportDetailsByRetailer.lstReturnTransactionDetails
                && this.ReportDetailsByRetailer.lstReturnTransactionDetails.length)? this.getReturnTransactionDetailsObject():[''],
  
            },
            layout: 'headerLineOnly'
  
          },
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
              fontSize: 12
            },
            header: {
              bold: true,
            },
            footerStyle:{
              fontSize: 8,
              bold:true,
            },
  
  
            tableBody: {
              fontSize: 8,
            },
  
            tableHeader: {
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
            }
          }
          ,
  
          defaultStyle: {
            // alignment: 'justify'
          },
  
        };
        this.docDefinition = docDefinition;
      }else{
          this.docDefinition = null;
        }
        this.IsDocumenentLoading = false;
        return this.docDefinition;
      },
      error =>{
        this.logService.log('ReportComponent','getPdfDocumentDefinition()','.error','chartData',error);
      this.docDefinition = null;
      this.IsDocumenentLoading = false;
      return this.docDefinition;
      },
      
      );

      
    }
  
  getTransactionDetailsObject() {
    let pro = [];
    this.ReportDetailsByRetailer.lstTransactionDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'tableBody',
            fontSize:7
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
        { text: 'Sr.', style: 'tableHeader',  }, { text: 'Transaction Id', style: 'tableHeader',},
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, { text: 'Amount Paid', style: 'tableHeader' },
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
        { text: 'Sr.', style: 'tableHeader', }, { text: 'Transaction Id', style: 'tableHeader', },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' }, 
        // { text: 'Amount Paid', style: 'tableHeader' },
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
            style: 'tableBody',
            fontSize:7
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
        { text: 'Sr.', style: 'tableHeader',  }, { text: 'Transaction Id', style: 'tableHeader', },
        { text: 'Date', style: 'tableHeader' }, { text: 'CGST', style: 'tableHeader' },
        { text: 'SGST', style: 'tableHeader' }, { text: 'IGST', style: 'tableHeader' },
        { text: 'Invoice Amount', style: 'tableHeader' },
        //  { text: 'Amount Paid', style: 'tableHeader' },
        // { text: 'Carried Balance', style: 'tableHeader' }, { text: 'Balance', style: 'tableHeader' },
      ],
      ...pro,

    ]
  }
  getClass(){
   return this.IsIndTypeJewellery ? "col-sm-1 text-center" : "col-sm-2 text-center";
  }

  colArrInvcByPrdt(){
   
    return this.IsIndTypeJewellery ? 
    [16,40,48, '*', 33, 20, 30, 35, 35, 35, 30, 40] : 
    [16,40,48, '*', 33, 20, 35, 35, 40, 35, 45] ;
   }
  getBestProductDetailsObj(){
    const pro= []
    this.BestRetailerDistributorProductDetails.BestProductBySoldRate.forEach((data,i)=>{
      pro.push(
        {
          margin:[0,5,0,5],
        columns:[
            {
              text:i+1+'.',
              width:20,
              fontSize:7
            },
            {
              text:data.ProductName,
              color:'blue',
              width:'*'
            },

              {
                width:100,
                margin:[5,0,5,0],

             columns:[
            {
              width:70,
              heights:20,
              table: {
                widths: [data.ProductSoldPercentageByRate+'%'],
                heights:[10],
                body: [
                    [
                        {
                          text: '',
                          fillColor: data.chartColor,
                          alignment:'right',

                        },

                    ]
                ]
            },
            layout: 'noBorders'


            },

            {
              width:30,
              table: {
                widths: [ '30'],
                body: [
                    [
                        {
                          text: data.ProductSoldPercentageByRate+'%',
                          alignment:'left'
                        },

                    ]
                ]
            },
            layout: 'noBorders'
             },
            ]
          },
          ...(this.IsIndTypeJewellery ? [{ text: data.Net_weight+","+data.Gross_weight ,  width:50, alignment:'center' }] : []),
            {
              text:data.PackedQTY+':'+data.LooseQTY,
              width:60,
              alignment:'center'
            },
            {
              text:this.currency + data.GST_Amount.toFixed(2),
              width:80,
            },
            {
              text:this.currency +data.Discount_Amount.toFixed(2),
              width:80,
            },
            {
              text:this.currency + data.SoldCost.toFixed(2),
              width: this.IsIndTypeJewellery ?  50 : 100,
              alignment:'right'
            }
        ]}

      )


    });
    return{
      margin:[0,0,0,20],
      style:'colBody',
      columns:[[
      ...pro,
      {
        text:'Total Sold Cost: '+this.currency + this.BestRetailerDistributorProductDetails.BestProductBySoldRate[0].TotalSoldCost.toFixed(2),
        alignment:'right',
        bold:true,
        fontSize:10
      }
      ]]

    }
  }
  getTransactionProductDetailsObject() {
    const pro = [];
    const pro1=[];

    this.ReportDetails.TransactionProductDetails.forEach((data, i) => {
      pro.push(
        [
          {
            text: i + 1,
            style: 'smallText',
            margin:[0,0,0,0],
            fontSize:7

          },
          {
            text: data.TransactionId,
            style: 'smallText',
            margin:[0,0,0,0]

          },
          {
            text: this.datePipe.transform(data.Date, "medium"),
            style: 'smallText',
            fontSize:7

          },
          {


            text: data.ProductName,
            style: 'smallText'

          },
          {
            text: data.HSNCODE,
            style: 'smallText'
          },
          {
            text: data.GSTPercentage + '%',
            style: 'smallText'
          },

          // {
          //   text: data.AvailableStockPackedQty+':'+data.AvailableStockLooseQty,
          //   style: 'smallText'
          // },
          ...(this.IsIndTypeJewellery ? [{ text: data.Net_weight+","+data.Gross_weight , style: 'smallText' }] : []),
          {
            text: data.PackedQty+':'+data.LooseQty +' '+data.MetricUnitShortName,
            style: 'smallText'
          },
         
          {
            text:this.currency +data.PackedRate.toFixed(2),
            style: 'smallText'
          },

          {
            text:this.currency +data.Discount_Amount.toFixed(2),
            style: 'smallText',
          },
          {
            text:this.currency + data.TotalAmount.toFixed(2),
            style: 'smallText',
            alignment: 'right',
          }

        ],



      );
    });
    this.ReportDetails.TransactionProductDetailsByHSNCode.forEach(data1=>{
      pro1.push(
        [{ text: data1.HSNCODE, style: 'smallText', },

         {
          style: 'smallText',
          columns: [
            {
              text:data1.CGSTPercentage +'%',
              alignment: 'left',

            },
            {
              text:this.currency + data1.CGST_Amount.toFixed(2),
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
              text:this.currency +data1.SGST_Amount.toFixed(2),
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
              text:this.currency + data1.IGST_Amount.toFixed(2),
              alignment: 'right'

            }
          ]
        },
        {
          text: this.currency +  data1.GST_Amount.toFixed(2),
          alignment: 'right',
          style: 'smallText',
        },
        ],
      )
    });
    if (pro.length > 0) {
      return [
        {
          text:'Transaction by Product ',
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,10,0,5]
        },
        {

          margin: [0, 5, 0, 0],

          table: {
            headerRows: 1,
            style: 'table',
            widths: this.colArrInvcByPrdt(),   
            body: [
              [
               {text:'Sr',style:'tableHeader',margin:[0,0,0,0]},
               {text:'Transaction Id',style:'tableHeader',margin:[0,0,0,0],fontSize:7},
               { text: 'Transaction Date', style: 'tableHeader',  },
               { text: 'Items', style: 'tableHeader' },
                { text: 'HSN', style: 'tableHeader' }, { text: 'Gst', style: 'tableHeader' },
                // { text: 'Current stock', style: 'tableHeader' },
                ...(this.IsIndTypeJewellery ? [{ text: 'Nt Wt/Gr Wt', style: 'tableHeader' }] : []),
                 { text: 'Quantity', style: 'tableHeader'},
             
                { text: 'Rate', style: 'tableHeader', },
                { text: 'Discount', style: 'tableHeader'},
                { text: 'Amount', style: 'tableHeader', alignment: 'right' }],
              ...pro,
             
              ['', '', '', '', '', '', { text: 'Taxable: ', style: 'subheader', colSpan: 3, margin: [0, 10, 0, 0], alignment: 'right' }, '', '',
              { text:this.currency+this.ReportDetails.FinalBillDetails.TotalTaxableAmt.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
              // ['', '', '', '', '', '', { text: 'Cash Discount: ', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              // '', { text: '- ' + this.currency+ ' ' +this.ReportDetails.FinalBillDetails.Discount_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '', { text: 'SGST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '', '',
              { text: this.currency +  this.ReportDetails.FinalBillDetails.SGST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '', { text: 'CGST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text: this.currency + this.ReportDetails.FinalBillDetails.CGST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '', { text: 'IGST:', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text: this.currency + this.ReportDetails.FinalBillDetails.IGST_Amount.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '', { text: (this.ReportDetails.FinalBillDetails.Cess_Amount)?'CESS:':'', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text:(this.ReportDetails.FinalBillDetails.Cess_Amount)?(this.currency + this.ReportDetails.FinalBillDetails.Cess_Amount.toFixed(2)):'', style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '', { text:(this.ReportDetails.FinalBillDetails.Tax_Amount)? 'NON-GST TAX:':'', style: 'subheader', colSpan: 3, alignment: 'right' }, '',
              '', { text:(this.ReportDetails.FinalBillDetails.Tax_Amount)?(this.currency + this.ReportDetails.FinalBillDetails.Tax_Amount.toFixed(2)):'', style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '', { text: 'Round off:', style: 'subheader', colSpan: 3, alignment: 'right' },'',
              '', { text: this.currency +this.ReportDetails.FinalBillDetails.Round_Off.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
              ['', '', '', '', '', '',{ text: 'Total:', style: 'subheader', colSpan: 3, alignment: 'right', margin: [0, 10, 0, 0] },'',
              '', { text: this.currency +this.ReportDetails.FinalBillDetails.Total.toFixed(2), style: 'smallText', colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
              [ { text:'( In Words: '+ this.ReportDetails.FinalBillDetails.TotalInWords +' )', style: 'smallText', colSpan: 11, alignment: 'right' ,fontSize:8,bold:true,},'', '', '', '', '', '', '', '',
              '','',],
               
            
               /*
                 
            
               [ { text: 'Total in Words:', style: 'subheader', colSpan: 11,  margin: [0, 0, 0, 0] },'','', '', '', '', '', '',
               '', '', ''],
               */

            ]
          },
          layout: 'headerLineOnly'

        },
        /*
        {
          text:'Amount Chargeable(in word)',
          margin:[0,0,0,20]
        },
      */
        {
          text:'Transaction  by HSNCODE',
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,20,0,5]
        },
        {
          margin: [0, 5, 0, 50],
          table: {
            style: 'table',
            headerRows: 1,
            widths: [60,  100, 100, 100, '*'],
            body: [
              [

                { text: 'HSN/SAC', style: 'tableHeader' },
                /*
                {
                  text: 'Taxable Value',
                  style: 'tableHeader'
                },
                */
                {
                  columns: [[{ text: 'CGST Tax', style: 'tableHeader', alignment: 'center' },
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
                  columns: [[{ text: 'SGST Tax', style: 'tableHeader', alignment: 'center' },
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
                  columns: [[{ text: 'IGST Tax', style: 'tableHeader', alignment: 'center' },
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
                { text: 'Total Tax', style: 'tableHeader', alignment: 'right' },
              ],
             ...pro1,
              [{ text: 'Total', style: 'subheader', margin: [0, 10, 0, 0] },

              {
                text: this.currency +this.ReportDetails.HsnFinal.CGST_Amount.toFixed(2),
                alignment: 'right',
                style: 'subheader',
                margin: [0, 10, 0, 0]
              },
              {
                text: this.currency +this.ReportDetails.HsnFinal.SGST_Amount.toFixed(2),
                alignment: 'right',
                style: 'subheader',
                margin: [0, 10, 0, 0]
              },
              {
                text: this.currency +  this.ReportDetails.HsnFinal.IGST_Amount.toFixed(2),
                alignment: 'right',
                style: 'subheader',
                margin: [0, 10, 0, 0]
              },
              {
                text: this.currency + this.ReportDetails.HsnFinal.GST_Amount.toFixed(2),
                alignment: 'right',
                style: 'subheader',
                margin: [0, 10, 0, 0]
              },
              ],
              [ { text: 'Total Tax in Words:', style: 'subheader', colSpan: 5,  margin: [0, 0, 0, 0] },'', '', '', '',],
               [ { text: this.ReportDetails.HsnFinal.GstInWords, style: 'subheader', colSpan: 5, margin: [0, 0, 10, 0] },'', '', '', '',],
            ],


          },
          layout: 'headerLineOnly'
        },
        /*
        {
          text:'Tax Amount(in word)',
          margin:[0,0,0,20]
        },

      */


      ]
    } else {
      return {

        text: ''
      }
    }

  }
   generatePdf() {
    this.IsDocumenentLoading=true;
  // const documentDefinition = await this.getChartImg();
    //pdfMake.createPdf(this.docDefinition).download('report.pdf');
    if(this.docDefinition != null ){
      this.IsDocumenentLoading=false;
      pdfMake.createPdf(this.docDefinition).download('Sales-Ledger.pdf');
     // pdfMake.createPdf(this.docDefinition).open();
      return true;
      }else{
        this.getPdfDocumentDefinition();
        return false;
      }

  }


}
