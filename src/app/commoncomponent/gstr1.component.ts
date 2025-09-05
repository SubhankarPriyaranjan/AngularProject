import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { currency, File_Prefix, Key_Name } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { CDNRReportDetails, GSTCDNRReportDetails, GstR1ExemptedReportdetails, GSTR1Details, GstR1HsnReportdetails, GSTR1JSON, GstR1DocReportdetails } from "app/_models";
import { AllService, DownloadService, LogService } from "app/_services";
import { Workbook } from "exceljs";
import { map } from "underscore";
import * as fs from 'file-saver';

@Component({
  moduleId: module.id,
  templateUrl: 'gstr1.component.html',
  providers: [DatePipe]
})

export class GSTR1Component implements OnInit {

  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  message: string;
  isLoading: boolean;
  GSTR1Details: GSTR1Details;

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
  GSTCDNRReportDetails: CDNRReportDetails;
  GstExemptedReportDetails: GstR1ExemptedReportdetails;
  GstDocReportDetails: GstR1DocReportdetails;
  GstHsnDetailsReport: GstR1HsnReportdetails;
  selectDateValue:string;

  ngOnInit(): void {
    this.today = new Date();
    this.currency = FunctionUtils.getCurrency();
    this.selectDateValue = Key_Name.SelectDateFromCalender;
    this.onChangeDate(Key_Name.SelectDateFromCalender);
    const body = document.body;
    const html = document.documentElement;
    /*
    const HtmlDomHeight = Math.max( body.scrollHeight, body.offsetHeight,
                           html.clientHeight, html.scrollHeight, html.offsetHeight );
              console.log('height-',height)
    */
  }
  constructor(
    private AllServices: AllService,
    //private pagerService: PagerService,
    private functionUtil: FunctionUtils,
    private logService: LogService,
    private datePipe: DatePipe,
    private downloadService: DownloadService
  ) { }


  getGSTR1(startDate?: Date, endDate?: Date) {
    this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetGSTReturnReportByDate(startDate, endDate).subscribe(
      data => {

        this.logService.log('GSTR1Component', 'getGSTR1()', 'gstr1 details-', data);
        if (data.length > 0) {

          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new GSTR1Details(item));
            }
          });
          this.message = ''
          this.GSTR1Details = proarry[0];
          /*
             const box:any = document.querySelector('.box-content');
              const height = box.offsetHeight;
            */



          this.logService.log('GSTR1Component', 'getGSTR1()', 'data in local ', this.GSTR1Details);
        } else {
          this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('GSTR1Component', 'getGSTR1()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.isLoading = false;
        this.message = this.stringUtility.errorMessage;
        this.logService.error('GSTR1Component', 'getGSTR1()', 'error details-', error);
      }
    )
  }

  getCDNRReportDetailsByDate(startDate?: Date, endDate?: Date) {
    //  this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetCDNRReportDetailsByDate(startDate, endDate).subscribe(
      data => {

        this.logService.log('GSTR1Component', 'getCDNRReportDetailsByDate()', 'gstr1 details-', data);
        if (data.length > 0) {

          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new CDNRReportDetails(item));
            }
          });
          //   this.message = ''
          this.GSTCDNRReportDetails = proarry[0];

          this.logService.log('GSTR1Component', 'getCDNRReportDetailsByDate()', 'data in local ', this.GSTCDNRReportDetails);
        } else {
          this.GSTCDNRReportDetails = null;
          //     this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('GSTR1Component', 'getCDNRReportDetailsByDate()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.GSTCDNRReportDetails = null;
        this.isLoading = false;
        //this.message = this.stringUtility.errorMessage;
        this.logService.error('GSTR1Component', 'getCDNRReportDetailsByDate()', 'error details-', error);
      }
    )
  }

  getGSTHSNDataByOrganization(startDate?: Date, endDate?: Date) {
    //  this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetGSTHSNDataByOrganization(startDate, endDate).subscribe(
      data => {
        this.logService.log('GSTR1Component', 'getGSTHSNDataByOrganization()', 'gstr1 details-', data);
        if (data.length > 0) {

          const proarry = [];
          map(data, item => {
            if (item) {
              proarry.push(new GstR1HsnReportdetails(item));
            }
          });
          //   this.message = ''
          this.GstHsnDetailsReport = proarry[0];

          this.logService.log('GSTR1Component', 'getGSTHSNDataByOrganization()', 'data in local ', this.GstHsnDetailsReport);

        } else {
          this.GstHsnDetailsReport = null;
          //     this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('GSTR1Component', 'getGSTHSNDataByOrganization()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
       this.GstHsnDetailsReport = null;
        this.isLoading = false;
        //this.message = this.stringUtility.errorMessage;
        this.logService.error('GSTR1Component', 'getGSTHSNDataByOrganization()', 'error details-', error);
      }
    )
  }
  getGSTR1DocReport(startDate?: Date, endDate?: Date){
    this.isLoading = true;
    this.AllServices.GetGstR1DocReportdetails(startDate, endDate).subscribe(
      data => {
        this.logService.log('GSTR1Component', 'getGSTR1DocReport()', 'gstr1 Doc details-', data);
        if (data) {
          const proarry = new GstR1DocReportdetails(data);
          this.GstDocReportDetails = proarry;
          this.logService.log('GSTR1Component', 'getGSTR1DocReport()', 'data in local ', this.GstDocReportDetails);

        } else {
          this.GstDocReportDetails = null;
          this.logService.warn('GSTR1Component', 'getGSTR1DocReport()', 'no data available-', data);
        }
        this.isLoading = false;
      },
      error => {
        this.GstDocReportDetails = null;
        this.isLoading = false;
        this.logService.error('GSTR1Component', 'getGSTR1DocReport()', 'error details-', error);
      }
    )
  }


  getGSTExemptedReportDetailsByOrgId(startDate?: Date, endDate?: Date) {
    //  this.message = this.stringUtility.loadingMessage;
    this.isLoading = true;
    this.AllServices.GetGSTExemptedReportDetailsByOrgId(startDate, endDate).subscribe(
      data => {
        this.logService.log('GSTR1Component', 'getGSTExemptedReportDetailsByOrgId()', 'gstr1 details-', data);
        if (data) {
          const proarry = new GstR1ExemptedReportdetails(data);
       
          //   this.message = ''
          this.GstExemptedReportDetails = proarry;

          this.logService.log('GSTR1Component', 'getGSTExemptedReportDetailsByOrgId()', 'data in local ', this.GstExemptedReportDetails);

        } else {
          this.GstExemptedReportDetails = null;
          //     this.message = this.stringUtility.unAvailableMessage;
          this.logService.warn('GSTR1Component', 'getGSTExemptedReportDetailsByOrgId()', 'no data available-', data);
        }
        this.isLoading = false;

      },
      error => {
        this.GstExemptedReportDetails = null;
        this.isLoading = false;
        //this.message = this.stringUtility.errorMessage;
        this.logService.error('GSTR1Component', 'getGSTExemptedReportDetailsByOrgId()', 'error details-', error);
      }
    )
  }

  onChangeDate(value: any) {

    this.IsUserSelectDate = false;
    this.fromDate = null;
    this.toDate = null;
    this.minToDate = this.today;
    this.maxFromDate = this.today;
    this.isLoading = true;
    this.GSTR1Details = null;
    this.GSTCDNRReportDetails = null;


    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'dd-MMM-YY'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);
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
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);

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
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);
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
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);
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
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);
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
         this.getGSTR1(date1, date2);
         this.getCDNRReportDetailsByDate(date1, date2);
         this.getGSTHSNDataByOrganization(date1,date2);
         this.getGSTR1DocReport(date1,date2);
         this.getGSTExemptedReportDetailsByOrgId(date1,date2);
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
        this.getGSTR1();
        this.getCDNRReportDetailsByDate();
        this.getGSTHSNDataByOrganization();
        this.getGSTR1DocReport();
        this.getGSTExemptedReportDetailsByOrgId();
        break;
      }
    }

  }

  onChooseDate(date, data) {
    this.GSTR1Details = null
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
        this.getGSTR1(date1, date2);
        this.getCDNRReportDetailsByDate(date1, date2);
        this.getGSTHSNDataByOrganization(date1,date2);
        this.getGSTR1DocReport(date1,date2);
        this.getGSTExemptedReportDetailsByOrgId(date1,date2);
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }


  exportExcel() {

    const workbook = new Workbook();
    // New Format Changes GSTR1 
    // const worksheet1 = workbook.addWorksheet('b2b,sez,de');
    const worksheet1 = workbook.addWorksheet('b2b');
    // New Format Changes GSTR1 
    // const worksheet2 = workbook.addWorksheet('b2ba');
    const worksheet3 = workbook.addWorksheet('b2cl');
    // New Format Changes GSTR1 
    // const worksheet4 = workbook.addWorksheet('b2cla');
    const worksheet5 = workbook.addWorksheet('b2cs');
    // New Format Changes GSTR1 
    // const worksheet6 = workbook.addWorksheet('b2csa');
    const worksheet7 = workbook.addWorksheet('cdnr');
    // New Format Changes GSTR1 
    // const worksheet8 = workbook.addWorksheet('cdnra');
    const worksheet9 = workbook.addWorksheet('cdnur');
    // New Format Changes GSTR1 
    // const worksheet10 = workbook.addWorksheet('cdnura');
    const worksheet11 = workbook.addWorksheet('exp');
    // New Format Changes GSTR1 
    // const worksheet12 = workbook.addWorksheet('expa');
    const worksheet13 = workbook.addWorksheet('at');
    // New Format Changes GSTR1 
    // const worksheet14 = workbook.addWorksheet('ata');
    const worksheet15 = workbook.addWorksheet('atadj');
    // New Format Changes GSTR1 
    // const worksheet16 = workbook.addWorksheet('atadja');
    const worksheet17 = workbook.addWorksheet('exemp');
    const worksheet18 = workbook.addWorksheet('hsn');
    const worksheet19 = workbook.addWorksheet('docs');
    // New Format Changes GSTR1 
    // const worksheet20 = workbook.addWorksheet('master');


    /*
    workbook.csv.writeBuffer().then((data) => {
      let blob = new Blob([data], { type: 'text/csv' });
      fs.saveAs(blob, 'ProductData.csv');
    });
    */
    if (this.GSTR1Details) {
      // New Format Changes GSTR1 
      // worksheet1.getCell('A1').value = 'Summary For B2B,SEZ,DE(4A,4B,6B,6C)';
      worksheet1.getCell('A1').value = 'Summary For B2B';
      worksheet1.getCell('A2').value = 'No. of Recipients'
      worksheet1.getCell('C2').value = 'No. of Invoices';
      worksheet1.getCell('E2').value = 'Total Invoice Value';
      worksheet1.getCell('L2').value = 'Total Taxable Value';
      worksheet1.getCell('M2').value = 'Total Cess';
      worksheet1.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet1.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet1.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet1.getRow(4).values = ['GSTIN/UIN of Recipient', 'Receiver Name', 'Invoice Number',
        'Invoice date', 'Invoice Value', 'Place Of Supply', 'Reverse Charge', 'Applicable % of Tax Rate',
        'Invoice Type', 'E-Commerce GSTIN', 'Rate', 'Taxable Value', 'Cess Amount'
      ]
      worksheet1.columns = [

        { key: 'GSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'ReceiverName', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'InvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'InvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'ReverseCharge', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'ECommerceGSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },

      ];


      if (this.GSTR1Details.objGSTReportDetailsB2B.length) {
        worksheet1.getCell('A3').value = this.GSTR1Details.objGSTReportDetailsB2B[0].objGSTFinalBillDetail.NoofRecipients;


        worksheet1.getCell('C3').value = this.GSTR1Details.objGSTReportDetailsB2B[0].objGSTFinalBillDetail.NoOfInvoices;


        worksheet1.getCell('E3').value = this.GSTR1Details.objGSTReportDetailsB2B[0].objGSTFinalBillDetail.TotalInvoiceValue.toFixed(2);

        worksheet1.getCell('L3').value = this.GSTR1Details.objGSTReportDetailsB2B[0].objGSTFinalBillDetail.TotalTaxableValue.toFixed(2);

        worksheet1.getCell('M3').value = this.GSTR1Details.objGSTReportDetailsB2B[0].objGSTFinalBillDetail.Total_Cess_Amount.toFixed(2);




        this.GSTR1Details.objGSTReportDetailsB2B[0].lstGSTReturnDetails.forEach((e, i) => {
          worksheet1.addRow({
            GSTIN: e.GSTNO, ReceiverName: e.ReceiverName.toUpperCase(),
            InvoiceNumber: e.InvoiceNO, InvoiceDate: this.datePipe.transform(new Date(e.InvoiceDate), "dd-MMM-YY"),
            InvoiceValue: e.InvoiceValue.toFixed(2), Place: e.place, ReverseCharge: e.Reversecharge,
            ApplicableTax: '', InvoiceType: e.InvoiceType, ECommerceGSTIN: '',
            Rate: e.Rate.toFixed(2), TaxableValue: e.TaxableValue.toFixed(2), CessAmount: e.Cess_Amount.toFixed(2),
          }, "n");
        });

      } else
        worksheet1.addRow("n");

      // New Format Changes GSTR1 487-521
      // worksheet2.getCell('A1').value = 'Summary For B2BA';
      // worksheet2.getCell('B1').value = 'Original details';
      // worksheet2.getCell('I1').value = 'Revised Details';
      // worksheet2.getCell('A2').value = 'No. of Recipients'
      // worksheet2.getCell('C2').value = 'No. of Invoices';
      // worksheet2.getCell('G2').value = 'Total Invoice Value';
      // worksheet2.getCell('N2').value = 'Total Taxable Value';
      // worksheet2.getCell('O2').value = 'Total Cess';
      // worksheet2.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet2.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet2.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet2.getRow(4).values = ['GSTIN/UIN of Recipient', 'Receiver Name', 'Original Invoice Number',
      //   'Original Invoice date', 'Revised Invoice Number',
      //   'Revised Invoice date', 'Invoice Value', 'Place Of Supply', 'Reverse Charge', 'Applicable % of Tax Rate',
      //   'Invoice Type', 'E-Commerce GSTIN', 'Rate', 'Taxable Value', 'Cess Amount'
      // ]
      // worksheet2.columns = [

      //   { key: 'GSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ReceiverName', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalInvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalInvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedInvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedInvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'InvoiceValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ReverseCharge', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'InvoiceType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ECommerceGSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      // ];


      worksheet3.getCell('A1').value = 'Summary For B2CL(5)';
      worksheet3.getCell('A2').value = 'No. of Invoices';
      //  worksheet3.getCell('C2').value = 'Total Inv Value';
      //  worksheet3.getCell('G2').value = 'Total Taxable Value';
      //   worksheet3.getCell('H2').value = 'Cess Amount';
      worksheet3.getRow(4).values = ['Invoice Number',
        'Invoice date', 'Invoice Value', 'Place Of Supply', 'Applicable % of Tax Rate',
        'Rate', 'Taxable Value', 'Cess Amount', 'E-Commerce GSTIN'
      ]
      worksheet3.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet3.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet3.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet3.columns = [


        { key: 'InvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ECommerceGSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      ];



      if (this.GSTR1Details.objGSTReportDetailsB2CL.length) {

        worksheet3.getCell('A3').value = this.GSTR1Details.objGSTReportDetailsB2CL[0].objGSTFinalBillDetail.NoOfInvoices;


        worksheet3.getCell('C3').value = this.GSTR1Details.objGSTReportDetailsB2CL[0].objGSTFinalBillDetail.TotalInvoiceValue.toFixed(2);

        worksheet3.getCell('G3').value = this.GSTR1Details.objGSTReportDetailsB2CL[0].objGSTFinalBillDetail.TotalTaxableValue.toFixed(2);

        worksheet3.getCell('H3').value = this.GSTR1Details.objGSTReportDetailsB2CL[0].objGSTFinalBillDetail.Total_Cess_Amount.toFixed(2);

        this.GSTR1Details.objGSTReportDetailsB2CL[0].lstGSTReturnDetails.forEach((e, i) => {
          worksheet3.addRow({
            InvoiceNumber: e.InvoiceNO, InvoiceDate: this.datePipe.transform(new Date(e.InvoiceDate), "dd-MMM-YY"),
            InvoiceValue: e.InvoiceValue.toFixed(2), Place: e.place,
            ApplicableTax: '',
            Rate: e.Rate.toFixed(2), TaxableValue: e.TaxableValue.toFixed(2), CessAmount: e.Cess_Amount.toFixed(2), ECommerceGSTIN: '',
          }, "n");
        });



      } else
        worksheet3.addRow("n");

     // New Format Changes GSTR1 581-609
      // worksheet4.getCell('A1').value = 'Summary For B2CLA';
      // worksheet4.getCell('B1').value = 'Original Details';
      // worksheet4.getCell('G1').value = 'Revised Details';
      // worksheet4.getCell('A2').value = 'No. of Invoices';
      // worksheet4.getCell('F2').value = 'Total Inv Value';
      // worksheet4.getCell('I2').value = 'Total Taxable Value';
      // worksheet4.getCell('J2').value = 'Total Cess';
      // worksheet4.getRow(4).values = ['Original Invoice Number',
      //   'Original Invoice date', 'Original Place Of Supply',
      //   'Revised Invoice Number', 'Revised Invoice date',
      //   'Invoice Value', 'Applicable % of Tax Rate',
      //   'Rate', 'Taxable Value', 'Cess Amount', 'E-Commerce GSTIN'
      // ]
      // worksheet4.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet4.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet4.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet4.columns = [
      //   { key: 'OriginalInvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalInvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedInvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedInvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'InvoiceValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ECommerceGSTIN', width: 45, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      // ];



      worksheet5.getCell('A1').value = 'Summary For B2CS(7)';

      worksheet5.getCell('E2').value = 'Total Taxable Value';
      worksheet5.getCell('F2').value = 'Total Cess';
      worksheet5.getRow(4).values = ['Type',
        'Place Of Supply', 'Applicable % of Tax Rate',
        'Rate', 'Taxable Value', 'Cess Amount', 'E-Commerce GSTIN'
      ]
      worksheet5.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet5.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet5.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet5.columns = [
        { key: 'Type', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ECommerceGSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      ];



      if (this.GSTR1Details.objGSTReportDetailsB2CS.length) {

        worksheet5.getCell('E3').value = this.GSTR1Details.objGSTReportDetailsB2CS[0].objGSTFinalBillDetail.TotalTaxableValue.toFixed(2);

        worksheet5.getCell('F3').value = this.GSTR1Details.objGSTReportDetailsB2CS[0].objGSTFinalBillDetail.Total_Cess_Amount.toFixed(2);

        this.GSTR1Details.objGSTReportDetailsB2CS[0].lstGSTReturnDetails.forEach((e, i) => {
          worksheet5.addRow({
            Type: e.Type,
            Place: e.place,
            ApplicableTax: '',
            Rate: e.Rate.toFixed(2), TaxableValue: e.TaxableValue.toFixed(2), CessAmount: e.Cess_Amount.toFixed(2), ECommerceGSTIN: '',
          }, "n");
        });



      } else
        worksheet5.addRow("n");

        // New Format Changes GSTR1 660-684
      // worksheet6.getCell('A1').value = 'Summary For B2CSA';
      // worksheet6.getCell('B1').value = 'Original Details';
      // worksheet6.getCell('E1').value = 'Revised Details';

      // worksheet6.getCell('G2').value = 'Total Taxable Value';
      // worksheet6.getCell('H2').value = 'Total Cess';
      // worksheet6.getRow(4).values = ['Financial Year', 'Original Month',
      //   'Place Of Supply', 'Type', 'Applicable % of Tax Rate',
      //   'Rate', 'Taxable Value', 'Cess Amount', 'E-Commerce GSTIN'
      // ]
      // worksheet6.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet6.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet6.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet6.columns = [
      //   { key: 'FinancialYear', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalMonth', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Type', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ECommerceGSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      
      // ];

      worksheet7.getCell('A1').value = 'Summary For CDNR(9B)';
      worksheet7.getCell('A2').value = 'No. of Recipients';
      worksheet7.getCell('C2').value = 'No. of Notes';
      worksheet7.getCell('I2').value = 'Total Note Value';
      worksheet7.getCell('L2').value = 'Total Taxable Value';
      worksheet7.getCell('M2').value = 'Total Cess';

      worksheet7.getRow(4).values = ['GSTIN/UIN of Recipient',
        'Receiver Name', 'Note Number', 'Note Date', 'Note Type',
        'Place Of Supply', 'Reverse Charge', 'Note Supply Type', 'Note Value',
        'Applicable % of Tax Rate',
        'Rate', 'Taxable Value', 'Cess Amount'
      ]
      worksheet7.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet7.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet7.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet7.columns = [
        { key: 'GSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ReciverName', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ReverseCharge', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteSupplyType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      ];


      if (this.GSTCDNRReportDetails && this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg.length) {


        worksheet7.getCell('A3').value = this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg[0].objGSTFinalBillDetail.NoofRecipients;
        worksheet7.getCell('C3').value = this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg[0].objGSTFinalBillDetail.NoOfNotes;
        worksheet7.getCell('I3').value = this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg[0].objGSTFinalBillDetail.TotalNoteValue.toFixed(2);
        worksheet7.getCell('L3').value = this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg[0].objGSTFinalBillDetail.TotalTaxableValue.toFixed(2);
        worksheet7.getCell('M3').value = ' ';

        this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg[0].lstGSTReturnDetails.forEach((e, i) => {
          worksheet7.addRow({
            GSTIN: e.GSTNO,
            ReciverName: e.ReceiverName.toUpperCase(),
            NoteNumber: e.NoteNO,
            NoteDate: this.datePipe.transform(new Date(e.NoteDate), "dd-MMM-YY"), NoteType: e.NoteType, Place: e.place, ReverseCharge: e.Reversecharge,
            NoteSupplyType: e.Note_Supply_Type, NoteValue: e.NoteValue, ApplicableTax: ' ', Rate: e.Rate.toFixed(2), TaxableValue: e.TaxableValue.toFixed(2), CessAmount: ' '
          }, "n");
        });



      } else
        worksheet7.addRow("n");

        // New Format Changes GSTR1 749-790
      // worksheet8.getCell('A1').value = 'Summary For CDNRA';
      // worksheet8.getCell('C1').value = 'Original details';
      // worksheet8.getCell('I1').value = 'Revised details';
      // worksheet8.getCell('A2').value = 'No. of Recipients';
      // worksheet8.getCell('C2').value = 'No. of Notes/Vouchers';
      // worksheet8.getCell('K2').value = 'Total Note Value';
      // worksheet8.getCell('N2').value = 'Total Taxable Value';
      // worksheet8.getCell('O2').value = 'Total Cess';

      // worksheet8.getRow(4).values = ['GSTIN/UIN of Recipient',
      //   'Receiver Name', 'Original Note Number', 'Original Note Date',
      //   'Revised Note Number', 'Revised Note Date',
      //   'Note Type',
      //   'Place Of Supply', 'Reverse Charge', 'Note Supply Type', 'Note Value',
      //   'Applicable % of Tax Rate',
      //   'Rate', 'Taxable Value', 'Cess Amount'
      // ]
      // worksheet8.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet8.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet8.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet8.columns = [
      //   { key: 'GSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ReciverName', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalNoteNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalNoteDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedNoteNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedNoteDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'NoteType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ReverseCharge', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'NoteSupplyType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'NoteValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      // ];



      worksheet9.getCell('A1').value = 'Summary For CDNUR(9B)';

      worksheet9.getCell('B2').value = 'No. of Notes/Vouchers';

      worksheet9.getCell('F2').value = 'Total Note Value';
      worksheet9.getCell('I2').value = 'Total Taxable Value';
      worksheet9.getCell('J2').value = 'Total Cess';

      worksheet9.getRow(4).values = ['UR Type',
        'Note Number', 'Note Date', 'Note Type',
        'Place Of Supply', 'Note Value',
        'Applicable % of Tax Rate',
        'Rate', 'Taxable Value', 'Cess Amount'
      ]
      worksheet9.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet9.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet9.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet9.columns = [
        { key: 'UrType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

        { key: 'NoteNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NoteValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      ];
      if (this.GSTCDNRReportDetails && this.GSTCDNRReportDetails.objGSTReportDetailsUnReg.length) {

        worksheet9.getCell('B3').value = this.GSTCDNRReportDetails.objGSTReportDetailsUnReg[0].objGSTFinalBillDetail.NoOfNotes;
        worksheet9.getCell('F3').value = this.GSTCDNRReportDetails.objGSTReportDetailsUnReg[0].objGSTFinalBillDetail.TotalNoteValue.toFixed(2);
        worksheet9.getCell('I3').value = this.GSTCDNRReportDetails.objGSTReportDetailsUnReg[0].objGSTFinalBillDetail.TotalTaxableValue.toFixed(2);
        worksheet9.getCell('J3').value = ' ';

        this.GSTCDNRReportDetails.objGSTReportDetailsUnReg[0].lstGSTReturnDetails.forEach((e, i) => {
          worksheet9.addRow({
            UrType: ' ',

            NoteNumber: e.NoteNO,
            NoteDate: this.datePipe.transform(new Date(e.NoteDate), "dd-MMM-YY"), NoteType: e.NoteType, Place: e.place,
            NoteValue: e.NoteValue.toFixed(2), ApplicableTax: ' ', Rate: e.Rate.toFixed(2), TaxableValue: e.TaxableValue.toFixed(2), CessAmount: ' '
          }, "n");
        });

      } else
        worksheet9.addRow("n");

// New Format Changes GSTR1 850-889
      // worksheet10.getCell('A1').value = 'Summary For CDNURA';
      // worksheet10.getCell('C1').value = 'Original Details';
      // worksheet10.getCell('F1').value = 'Revised Details';

      // worksheet10.getCell('B2').value = 'No. of Notes/Vouchers';

      // worksheet10.getCell('H2').value = 'Total Note Value';
      // worksheet10.getCell('K2').value = 'Total Taxable Value';
      // worksheet10.getCell('L2').value = 'Total Cess';

      // worksheet10.getRow(4).values = ['UR Type',
      //   'Original Note Number', 'Original Note Date',
      //   'Revised Note Number', 'Revised Note Date', 'Note Type',
      //   'Place Of Supply', 'Note Value',
      //   'Applicable % of Tax Rate',
      //   'Rate', 'Taxable Value', 'Cess Amount'
      // ]
      // worksheet10.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet10.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet10.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet10.columns = [
      //   { key: 'UrType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      //   { key: 'OriginalNoteNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalNoteDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedNoteNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedNoteDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'NoteType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'NoteValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      // ];

      worksheet11.getCell('A1').value = 'Summary For EXP(6)';

      worksheet11.getCell('B2').value = 'No. of Invoices';
      worksheet11.getCell('D2').value = 'Total Invoice Value';
      worksheet11.getCell('F2').value = 'No. of Shipping Bill';
      worksheet11.getCell('J2').value = 'Total Taxable Value';



      worksheet11.getRow(4).values = ['Export Type',
        'Invoice Number', 'Invoice date', 'Invoice Value', 'Port Code',
        'Shipping Bill Number', 'Shipping Bill Date',
        'Rate', 'Taxable Value', 'Cess Amount'
      ]
      worksheet11.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet11.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet11.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet11.columns = [
        { key: 'ExportType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'InvoiceValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'PortCode', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ShippingBillNo', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ShippingBillDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      ];
      worksheet11.addRow("n");

      // New Format Changes GSTR1 924-957
      // worksheet12.getCell('A1').value = 'Summary For EXPA';
      // worksheet12.getCell('B1').value = 'Original details';
      // worksheet12.getCell('F1').value = 'Revised details';

      // worksheet12.getCell('B2').value = 'No. of Invoices';
      // worksheet12.getCell('F2').value = 'Total Invoice Value';
      // worksheet12.getCell('H2').value = 'No. of Shipping Bill';
      // worksheet12.getCell('L2').value = 'Total Taxable Value';

      // worksheet12.getRow(4).values = ['Export Type',
      //   'Original Invoice Number', 'Original Invoice date',
      //   'Revised Invoice Number', 'Revised Invoice date',
      //   'Invoice Value', 'Port Code',
      //   'Shipping Bill Number', 'Shipping Bill Date',
      //   'Rate', 'Taxable Value', 'Cess Amount'
      // ]
      // worksheet12.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet12.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet12.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet12.columns = [
      //   { key: 'ExportType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalInvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalInvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedInvoiceNumber', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'RevisedInvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'InvoiceValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'PortCode', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ShippingBillNo', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ShippingBillDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'TaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      // ];


      worksheet13.getCell('A1').value = 'Summary For Advance Received(11B)';

      worksheet13.getCell('D2').value = 'Total Advance Received';
      worksheet13.getCell('E2').value = 'Total Cess';


      worksheet13.getRow(4).values = [
        'Place of Supply',
        'Applicable % of Tax Rate',
        'Rate', 'Gross Advance Received', 'Cess Amount'
      ]
      worksheet13.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet13.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet13.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet13.columns = [

        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'GrossAdvanceReceived', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      ];
      worksheet13.addRow("n");

      // New Format Changes GSTR1 989-1018
      // worksheet14.getCell('A1').value = 'Summary For Amended Tax Liability(Advance Received)';
      // worksheet14.getCell('C1').value = 'Original details';
      // worksheet14.getCell('E1').value = 'Revised details';
      // worksheet14.getCell('F2').value = 'Total Advance Received';
      // worksheet14.getCell('G2').value = 'Total Cess';


      // worksheet14.getRow(4).values = [
      //   'Financial Year', 'Original Month',
      //   'Original Place of Supply',
      //   'Applicable % of Tax Rate',
      //   'Rate', 'Gross Advance Received', 'Cess Amount'
      // ]
      // worksheet14.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet14.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet14.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet14.columns = [
      //   { key: 'FinancialYear', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalMonth', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'GrossAdvanceReceived', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      // ];
      // worksheet14.addRow("n");


      worksheet15.getCell('A1').value = 'Summary For Advance Adjusted (11B)';

      worksheet15.getCell('D2').value = 'Total Advance Adjusted';
      worksheet15.getCell('E2').value = 'Total Cess';


      worksheet15.getRow(4).values = [
        'Place Of Supply',
        'Applicable % of Tax Rate',
        'Rate', 'Gross Advance Adjusted', 'Cess Amount'
      ]
      worksheet15.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet15.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet15.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet15.columns = [

        { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'GrossAdvanceReceived', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      ];
      worksheet15.addRow("n");

      // New Format Changes GSTR1 1047- 1073
      // worksheet16.getCell('A1').value = 'Summary For Amendement Of Adjustment Advances';
      // worksheet16.getCell('C1').value = 'Original details';
      // worksheet16.getCell('E1').value = 'Revised details';
      // worksheet16.getCell('F2').value = 'Total Advance Adjusted';
      // worksheet16.getCell('G2').value = 'Total Cess';


      // worksheet16.getRow(4).values = [
      //   'Financial Year', 'Original Month',
      //   'Original Place of Supply',
      //   'Applicable % Of Tax Rate',
      //   'Rate', 'Gross Advance Adjusted', 'Cess Amount'
      // ]
      // worksheet16.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet16.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet16.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet16.columns = [
      //   { key: 'FinancialYear', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'OriginalMonth', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Place', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'ApplicableTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'GrossAdvanceReceived', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
      //   { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      // ];
      // worksheet16.addRow("n");

      worksheet17.getCell('A1').value = 'Summary For Nil rated, exempted and non GST outward supplies(8)';
      worksheet17.getCell('B2').value = 'Total Nil Rated Supplies';
      worksheet17.getCell('C2').value = 'Total Exempted Supplies';
      worksheet17.getCell('D2').value = 'Total Non-GST Supplies';


      worksheet17.getRow(4).values = [
        'Description',
        'Nil Rated Supplies',
        'Exempted (other than nil rated/non GST supply )', 'Non-GST Supplies'
      ]
      worksheet17.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet17.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet17.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet17.columns = [

        { key: 'Description', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

        { key: 'NilRatedSupplies', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


        { key: 'Exempted', width: 45, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'NonGstSupplies', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },


      ];
      if (this.GstExemptedReportDetails && this.GstExemptedReportDetails.lstGSTExempted.length) {
        worksheet17.getCell('B3').value = this.GstExemptedReportDetails.exemptedSummries.TotalNilRatedSupply;
        worksheet17.getCell('C3').value =  this.GstExemptedReportDetails.exemptedSummries.TotalExemptedSupply;
        worksheet17.getCell('D3').value =  this.GstExemptedReportDetails.exemptedSummries.TotalNonGstSupply;
      
        this.GstExemptedReportDetails.lstGSTExempted.forEach((e, i) => {
          worksheet17.addRow({
            Description: e.Description,
            NilRatedSupplies: e.TotalNilRated,
            Exempted: e.TotalExempted,
            NonGstSupplies: e.TotalNonGst

          }, "n");
        });
      }
      worksheet17.addRow("n");

      worksheet18.getCell('A1').value = 'Summary For HSN(12)';
      worksheet18.getCell('A2').value = 'No. of HSN';
      worksheet18.getCell('E2').value = 'Total Value';
      worksheet18.getCell('G2').value = 'Total Taxable Value';
      worksheet18.getCell('H2').value = 'Total Integrated Tax';
      worksheet18.getCell('I2').value = 'Total Central Tax';
      worksheet18.getCell('J2').value = 'Total State/UT Tax';
      worksheet18.getCell('K2').value = 'Total Cess';


      worksheet18.getRow(4).values = [
        'HSN', 'Description', 'UQC', 'Total Quantity', 'Total Value', 'Rate', 'Taxable Value', 'Integrated Tax Amount',
        'Central Tax Amount', 'State/UT Tax Amount', 'Cess Amount',
      ]
      worksheet18.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet18.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet18.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet18.columns = [
        { key: 'hsn', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'description', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'uqc', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'totalqty', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'totalValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'Rate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'taxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'igst', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'cgst', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
        { key: 'sgst', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

      ];

      if (this.GstHsnDetailsReport && this.GstHsnDetailsReport.lstGSTHsndata &&  this.GstHsnDetailsReport.lstGSTHsndata.length) {
        worksheet18.getCell('A3').value = this.GstHsnDetailsReport.objGSTHSN.NoofHSN;
        worksheet18.getCell('E3').value = this.GstHsnDetailsReport.objGSTHSN.TotalValue.toFixed(2);
        worksheet18.getCell('G3').value = this.GstHsnDetailsReport.objGSTHSN.TotalTaxableValue.toFixed(2);
        worksheet18.getCell('H3').value = this.GstHsnDetailsReport.objGSTHSN.Total_IGST_Amount.toFixed(2);
        worksheet18.getCell('I3').value = this.GstHsnDetailsReport.objGSTHSN.Total_CGST_Amount.toFixed(2);
        worksheet18.getCell('J3').value = this.GstHsnDetailsReport.objGSTHSN.Total_SGST_Amount.toFixed(2);
        worksheet18.getCell('K3').value = this.GstHsnDetailsReport.objGSTHSN.Total_CESS_Amount.toFixed(2);
        this.GstHsnDetailsReport.lstGSTHsndata.forEach((e, i) => {
          worksheet18.addRow({
            hsn: e.HSNCode,
            description: e.Description,
            uqc: e.UQC ? e.UQC.trimEnd().toUpperCase() : "",
            totalqty: e.TotalQuantity,
            totalValue: e.TotalValue.toFixed(2),
            Rate:e.Rate,
            taxableValue:e.TaxableValue.toFixed(2),
            igst:e.Total_IGST.toFixed(2),
            cgst:e.Total_CGST.toFixed(2),
            sgst:e.Total_SGST.toFixed(2),
            CessAmount:e.Total_CESS.toFixed(2)
          }, "n");
        });
      }

      worksheet18.addRow("n");

      worksheet19.getCell('A1').value = (this.GstDocReportDetails && this.GstDocReportDetails.Summry) ? this.GstDocReportDetails.Summry : '';
      worksheet19.getCell('D2').value = 'Total Number';
      worksheet19.getCell('E2').value = 'Total Cancelled';



      worksheet19.getRow(4).values = [
        'Nature of Document', 'Sr. No. From', 'Sr. No. To', 'Total Number', 'Cancelled',

      ]
      worksheet19.getRow(2).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet19.getRow(3).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet19.getRow(4).alignment = { vertical: 'middle', horizontal: 'center' };
      worksheet19.columns = [

        { key: 'NatureOfDocument', width: 72, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },

        { key: 'SrNoFrom', width: 20, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },


        { key: 'SrNoTo', width: 20, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'TotalNumber', width: 20, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'Cancelled', width: 20, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },


      ];
      if (this.GstDocReportDetails && this.GstDocReportDetails.lstInvoiceOutwardSupply &&  this.GstDocReportDetails.lstInvoiceOutwardSupply.length) {
        worksheet19.getCell('D3').value = this.GstDocReportDetails.TotalAmount;
        worksheet19.getCell('E3').value = this.GstDocReportDetails.TotalCanceled;
        
        this.GstDocReportDetails.lstInvoiceOutwardSupply.forEach((data) => {
          worksheet19.addRow({
            NatureOfDocument : data.NatureOfDocument,
            SrNoFrom : data.SrNoFrom,
            SrNoTo : data.SrNoTo, 
            TotalNumber : data.TotalNumber,
            Cancelled : data.Canceled
          }, "n");
        });
      }

      worksheet19.addRow("n");

      // New Format Changes GSTR1 1207-1562
      // worksheet20.getRow(1).values = [
      //   'UQC', 'Export Type', 'Reverse Charges/Provisinal Assessment', 'Note Type', 'Type', ' Tax Rate',
      //   'POS', 'Invoice Type', 'Nature Of Document', 'UR Type', 'Supply Type', 'Month',
      //   'Financial Year', 'Differencial Percentage', 'POS96',

      // ]
      // worksheet20.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };
      // worksheet20.columns = [

      //   { key: 'UQC', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'ExportType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'ReverseCharges', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'NoteType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'Type', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'TaxRate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'POS', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'InvoiceType', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'NatureOfDocument', width: 60, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'UrType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'SupplyType', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'Month', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'FinancialYear', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'DifferentialPercentage', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      //   { key: 'pos96', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
      // ];


      // worksheet20.addRow({
      //   UQC: 'BAG-BAGS', ExportType: 'WOPAY', ReverseCharges: 'N', NoteType: 'C', Type: 'OE',
      //   TaxRate: 0.00, POS: '01-Jammu & Kasmir', InvoiceType: 'Regular', NatureOfDocument: 'Invoices for outward Supply',
      //   UrType: 'B2CL', SupplyType: 'Inter State', Month: 'JANUARY', FinancialYear: '2017-18',
      //   DifferentialPercentage: '', pos96: '01-Jammu & Kasmir'

      // }, "n");
      // worksheet20.addRow({
      //   UQC: 'BAL-BALE', ExportType: 'WPAY', ReverseCharges: 'Y', NoteType: 'D', Type: 'E',
      //   TaxRate: 0.10, POS: '02-Himachal Pardesh', InvoiceType: 'SEZ Supplies with payment', NatureOfDocument: 'Invoice for inward supply from unregistered person',
      //   UrType: 'EXPWP', SupplyType: 'Intra State', Month: 'FEBRUARY', FinancialYear: '2018-19',
      //   DifferentialPercentage: 65.00, pos96: '02-Himachal Pardesh'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'BDL-BUNDLES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 0.25, POS: '03-Panjab', InvoiceType: 'SEZ Supplies without payment', NatureOfDocument: 'Revised Invoice',
      //   UrType: 'EXPWOP', SupplyType: '', Month: 'MARCH', FinancialYear: '2019-20',
      //   DifferentialPercentage: '', pos96: '03-Panjab'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'BKL-BUCKLES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 1.00, POS: '04-Chandigarh', InvoiceType: 'Deemed Exp', NatureOfDocument: 'Debit Note',
      //   UrType: '', SupplyType: '', Month: 'APRIL', FinancialYear: '2020-21',
      //   DifferentialPercentage: '', pos96: '04-Chandigarh'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'BOU-BILLLION OF  UUNITS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 1.50, POS: '05-Uttarakhand', InvoiceType: 'Intra State Supplies attracting IGST', NatureOfDocument: 'Credit Note',
      //   UrType: '', SupplyType: '', Month: 'MAY', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '05-Uttarakhand'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'BOX-BOX', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 3.00, POS: '06-Haryana', InvoiceType: '', NatureOfDocument: 'Recipt Vocher',
      //   UrType: '', SupplyType: '', Month: 'JUNE', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '06-Haryana'

      // }, "n");
      // worksheet20.addRow({
      //   UQC: 'BTL-BOTTLES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 5.00, POS: '07-Delhi', InvoiceType: '', NatureOfDocument: 'Payment Voucher',
      //   UrType: '', SupplyType: '', Month: 'JULY', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '07-Delhi'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'BUN-BUNCHES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 7.50, POS: '08-Rajasthan', InvoiceType: '', NatureOfDocument: 'Refund Voucher',
      //   UrType: '', SupplyType: '', Month: 'AUGUST', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '08-Rajasthan'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'CAN-CANS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 12.00, POS: '09-Uttar Pradesh', InvoiceType: '', NatureOfDocument: 'Delivery Challan for job work',
      //   UrType: '', SupplyType: '', Month: 'SEPTEMBER', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '09-Uttar Pradesh'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'CBM-CUBIC METERS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 18.00, POS: '10-Bihar', InvoiceType: '', NatureOfDocument: 'Delivery Challan for supply on approval',
      //   UrType: '', SupplyType: '', Month: 'OCTOBER', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '10-Bihar'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'CCM-CUBIC CENTIMETERS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: 28.00, POS: '11-Sikkim', InvoiceType: '', NatureOfDocument: 'Delivery Challan in case of liquid gas',
      //   UrType: '', SupplyType: '', Month: 'NOVEMBER', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '11-Sikkim'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'CMS-CENTIMETERS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '12-Arunachal Pradesh', InvoiceType: '', NatureOfDocument: 'Delivery Challan in case other than by way of supply (excluding at S no. 9 to 11)',
      //   UrType: '', SupplyType: '', Month: 'DECEMBER', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '12-Arunachal Pradesh'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'CTN-CARTONS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '13-Nagaland', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '13-Nagaland'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'DOZ-DOZENS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '14-Manipur', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '14-Manipur'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'DRM-DRUMS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '15-Mizoram', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '15-Mizoram'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'GGK-GREAT GROSS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '16-Tripura', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '16-Tripura'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'GMS-GRAMMES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '17-Meghalaya', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '17-Meghalaya'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'GRS-GROSS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '18-Assam', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '18-Assam'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'GYD-GROSS YARDS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '19-West Bengal', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '19-West Bengal'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'KGS-KILOGRAMS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '20-Jharkhand', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '20-Jharkhand'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'KLR-KILOLITRE', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '21-Odisha', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '21-Odisha'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'KME-KILOMETRE', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '22-Chhattisgarh', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '22-Chhattisgarh'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'LTR-LITRES	', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '23-Madhya Pradesh', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '23-Madhya Pradesh'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'MLT-MILILITRE	', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '24-Gujarat', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '24-Gujarat'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'MTR-METERS	', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '25-Daman & Diu', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '25-Daman & Diu'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'MTS-METRIC TON', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '26-Dadra & Nagar Haveli & Daman & Diu', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '26-Dadra & Nagar Haveli & Daman & Diu'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'NOS-NUMBERS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '27-Maharashtra', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '27-Maharashtra'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'PAC-PACKS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '29-Karnataka', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '29-Karnataka'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'PCS-PIECES	', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '30-Goa', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '30-Goa'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'PRS-PAIRS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '31-Lakshdweep', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '31-Lakshdweep'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'QTL-QUINTAL', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '32-Kerala', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '32-Kerala'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'ROL-ROLLS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '33-Tamil Nadu', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '33-Tamil Nadu'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'SET-SETS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '34-Puducherry', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '34-Puducherry'

      // }, "n")

      // worksheet20.addRow({
      //   UQC: 'SQF-SQUARE FEET', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '35-Andaman & Nicobar Islands', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '35-Andaman & Nicobar Islands'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'SQY-SQUARE YARDS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '36-Telangana', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '36-Telangana'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'SQY-SQUARE YARDS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '37-Andhra Pradesh', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '37-Andhra Pradesh'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'TBS-TABLETS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '38-Ladakh', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '38-Ladakh'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'TGM-TEN GROSS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '97-Other Territory', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '96-Foreign Country'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'TON-TONNES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: '97-Other Territory'

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'THD-THOUSANDS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: ''

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'TUB-TUBES', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: ''

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'UGS-US GALLONS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: ''

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'UNT-UNITS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: ''

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'YDS-YARDS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: ''

      // }, "n")
      // worksheet20.addRow({
      //   UQC: 'OTH-OTHERS', ExportType: '', ReverseCharges: '', NoteType: '', Type: '',
      //   TaxRate: '', POS: '', InvoiceType: '', NatureOfDocument: '',
      //   UrType: '', SupplyType: '', Month: '', FinancialYear: '',
      //   DifferentialPercentage: '', pos96: ''

      // }, "n")



    }
    const name = this.functionUtil.getSheetName(this.startDate, this.endDate, File_Prefix.GSTR1_RETURN_);
    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      fs.saveAs(blob, name);
    });

  }

  exportJson() {
    const name = this.functionUtil.getSheetName(this.startDate, this.endDate, File_Prefix.GSTR1_RETURN_);
    this.downloadService.dynamicDownloadJson(name + '.json', new GSTR1JSON())
  }
  exportCSV() {
    const b2b = ['GSTNO','ReceiverName','InvoiceNO','InvoiceDate','InvoiceType','InvoiceValue','place','Reversecharge','Rate','TaxableValue','Cess_Amount'];
    const b2cl = ['InvoiceNO','InvoiceDate','InvoiceValue','place','Rate','TaxableValue','Cess_Amount'];
    const b2cs = ['Type','place','Rate','TaxableValue','Cess_Amount'];
    const cdnr = ['GSTNO','ReceiverName','NoteNO','NoteDate','NoteType','place','Reversecharge','Note_Supply_Type','NoteValue','Rate','TaxableValue'];
    const cdnur = ['NoteNO','NoteDate','NoteType','place','NoteValue','Rate','TaxableValue'];
    const exemp = ['Description','TotalNilRated','TotalExempted','TotalNonGst'];
    const hsn = ['HSNCode','Description','UQC','TotalQuantity','TotalValue','Rate','TaxableValue','Total_IGST','Total_CGST','Total_SGST','Total_CESS'];
    const b2ba = ['GSTIN/UIN', 'ReceiverName','OriginalInvoiceNo','OriginalInvoiceDate','RevisedInvoiceNo','RevisedInvoiceDate','InvoiceValue','place','ReverseCharge','Applicable%TaxRate','InvoiceType','EcommerceGSTIN','Rate','TaxableValue','CessAmount'];
    const b2cla = ['OriginalInvoiceNo', 'OriginalInvoiceDate','OriginalPlaceSupply','RevisedInvoiceNo','RevisedInvoiceDate','RevisedInvoiceDate','InvoiceValue','Applicable%TaxRate','Rate','TaxableValue','CessAmount','EcommerceGSTIN'];
    const b2csa = ['FinancialYear','OriginalMonth','PlaceSupply','Type','Applicable%TaxRate','Rate','TaxableValue','CessAmount','EcommerceGSTIN'];
    const cdnra = ['GSTIN/UIN','ReceiverName','OriginalNoteNo','OriginalNoteDate','RevisedNoteNo','RevisedNoteDate','NoteType','PlaceSupply','ReverseCharge','NoteSupplyType','NoteValue','Applicable%TaxRate','Rate','TaxableValue','CessAmount'];
    const cdnura = ['URType','OriginalNoteNo','OriginalNoteDate','RevisedNoteNo','RevisedNoteDate','NoteType','PlaceSupply','NoteValue','Applicable%TaxRate','Rate','TaxableValue','CessAmount'];
    const exp = ['ExportType','InvoiceNo','InvoiceDate','InvoiceValue','Port Code','ShippingBillNo','ShippingBillDate','Rate','TaxableValue','CessAmount'];
    const expa = ['ExportType','OriginalInvoiceNo', 'OriginalInvoiceDate','RevisedInvoiceNo','RevisedInvoiceDate','InvoiceValue','Port Code','ShippingBillNo','ShippingBillDate','Rate','TaxableValue','CessAmount'];
    const at = ['PlaceSupply','Rate','GrossAdvanceReceived','CessAmount'];
    const ata = ['FinancialYear','OriginalMonth','OriginalPlaceOfSupply','Applicable%TaxRate','Rate','GrossAdvanceReceived','CessAmount'];
    const atadj = ['PlaceSupply','Applicable%TaxRate','Rate','GrossAdvanceAdjusted','CessAmount'];
    const atadja = ['FinancialYear','OriginalMonth','OriginalPlaceOfSupply','Applicable%TaxRate','Rate','GrossAdvanceAdjusted','CessAmount'];
    const docs = ['NatureOfDoc','SrNo From','SrNo To','TotalNo','Cancelled'];
    const name = this.functionUtil.getSheetName(this.startDate, this.endDate, File_Prefix.GSTR1_RETURN_);
    const csvDataArr = [];
   // this.downloadService.downloadCSVFile(name, this.GSTR1Details);
  
  // this.downloadService.downloadCSVFile(this.GSTR1Details.objGSTReportDetailsB2B[0].lstGSTReturnDetails, "b2b_"+name, b2b);
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GSTR1Details.objGSTReportDetailsB2B[0].lstGSTReturnDetails, b2b));
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GSTR1Details.objGSTReportDetailsB2CL[0].lstGSTReturnDetails, b2cl));
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GSTR1Details.objGSTReportDetailsB2CS[0].lstGSTReturnDetails, b2cs));
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GSTCDNRReportDetails.objGSTCDNRReportDetailsReg[0].lstGSTReturnDetails, cdnr));
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GSTCDNRReportDetails.objGSTReportDetailsUnReg[0].lstGSTReturnDetails, cdnur));
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GstExemptedReportDetails.lstGSTExempted, exemp));
  csvDataArr.push(this.downloadService.ConvertToCSV(this.GstHsnDetailsReport.lstGSTHsndata, hsn));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, b2ba));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, b2cla));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, b2csa));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, cdnra));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, cdnura));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, exp));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, expa));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, at));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, ata));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, atadj));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, atadja));
  csvDataArr.push(this.downloadService.ConvertToCSV({}, docs));
  
   this.downloadService.downloadZIPFile(csvDataArr,name,true);
  }

}
