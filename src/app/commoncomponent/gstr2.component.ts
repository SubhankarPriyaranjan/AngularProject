import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { currency, File_Prefix, Key_Name } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { GSTR2Details } from "app/_models";
import { AllService, DownloadService, LogService } from "app/_services";
import { Workbook } from "exceljs";
import * as fs from 'file-saver';

@Component({
    moduleId: module.id,
    templateUrl: 'gstr2.component.html',
    providers: [DatePipe]
  })

  export class GSTR2Component implements OnInit {
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    message: string;
    isLoading: boolean;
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
   GSTR2Details: GSTR2Details;
   selectDateValue:string;

    constructor(
        private AllServices: AllService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private datePipe: DatePipe,
        private downloadService: DownloadService
      ) { }

      ngOnInit(): void {
        this.today = new Date();
    this.currency = FunctionUtils.getCurrency();
    this.selectDateValue = Key_Name.SelectDateFromCalender;
    this.onChangeDate(Key_Name.SelectDateFromCalender);
    }



    getGSTR2(startDate?: Date, endDate?: Date) {
      this.message = this.stringUtility.loadingMessage;
      this.isLoading = true;
      this.AllServices.GetGSTR2ByOrganization(startDate, endDate).subscribe(
        data => {

          this.logService.log('GSTR2Component', 'getGSTR2()', 'gstr2 details-', data);
          if (data && data.lstGSTR2Details && data.lstGSTR2Details.length) {

            const proarry = new GSTR2Details(data)
            this.message = ''
            this.GSTR2Details = proarry;

            this.logService.log('GSTR2Component', 'getGSTR2()', 'data in local ', this.GSTR2Details);
          } else {
            this.GSTR2Details = null;
            this.message = this.stringUtility.unAvailableMessage;
            this.logService.warn('GSTR2Component', 'getGSTR2()', 'no data available-', data);
          }
          this.isLoading = false;

        },
        error => {
          this.GSTR2Details =null;
          this.isLoading = false;
          this.message = this.stringUtility.errorMessage;
          this.logService.error('GSTR2Component', 'getGSTR2()', 'error details-', error);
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
      this.GSTR2Details = null;


      switch (value) {
        case Key_Name.YTD: {
          const currentYear = this.today.getFullYear();
          const date2 = (new Date('1/1/' + currentYear))
          const date1 = this.today;
          this.selectedOption = 'Year To Date'
          this.startDate = date2;
          this.endDate = date1;
          this.getGSTR2(date1, date2);

          break;
        }
        case Key_Name.Today: {
          const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
          const date1 = this.today;
          this.selectedOption = 'Today'
          this.startDate = date2;
          this.endDate = date1;
          this.getGSTR2(date1, date2);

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
          this.getGSTR2(date1, date2);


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
          this.getGSTR2(date1, date2);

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
          this.getGSTR2(date1, date2);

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
          this.getGSTR2(date1, date2);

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
           this.getGSTR2(date1, date2);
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
          this.getGSTR2();
        break;
        }
      }

    }

    onChooseDate(date, data) {
    //  this.GSTR1Details = null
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
           this.getGSTR2(date1, date2);

          return true;
        }
      } else {
        this.isLoading = false;
        return false;
      }
    }


    exportExcel() {


  if(this.GSTR2Details && this.GSTR2Details.lstGSTR2Details ){
    const workbook = new Workbook();
    const worksheet1 = workbook.addWorksheet('GSTR-2  -  Voucher Register');
    worksheet1.getCell('A1').value = this.GSTR2Details.Name.toUpperCase();
      worksheet1.getCell('A2').value = this.GSTR2Details.Address1
      worksheet1.getCell('A3').value = this.GSTR2Details.Address2;
      worksheet1.getCell('A4').value = 'CIN: ' + ((this.GSTR2Details.CINNumber)?this.GSTR2Details.CINNumber:'');
      worksheet1.getCell('A5').value = 'GSTR-2  -  Voucher Register';
      worksheet1.getCell('A6').value = this.datePipe.transform(new Date(this.startDate), "dd-MMM-YY")  + '  to  '+ this.datePipe.transform(new Date(this.endDate), "dd-MMM-YY");
      worksheet1.getCell('A7').value = 'Vouchers of :';
      worksheet1.getCell('B7').value = 'B2B Invoices - 3, 4A'
      worksheet1.getCell('E7').value = this.datePipe.transform(new Date(this.startDate), "dd-MMM-YY");
      worksheet1.getCell('F7').value = 'to ';
      worksheet1.getCell('G7').value = this.datePipe.transform(new Date(this.endDate), "dd-MMM-YY");

      worksheet1.getCell('A1').font={bold:true,size:16};
      worksheet1.getCell('A5').font = {bold:true,size:16};
      worksheet1.getCell('B7 ').font = {bold:true,size:14};
      worksheet1.getRow(8).alignment = { vertical: 'middle', horizontal: 'right'  };

      worksheet1.getRow(9).alignment = { vertical: 'middle', horizontal: 'right' };

      worksheet1.getRow(8).values = ['Supplier Name','Supplier', 'Invoice No',
        'Invoice Date', 'Total Invoice', 'Place Of', 'Status', 'Total Taxable',
        'Integrated Tax', 'ITC Available', 'Central Tax', 'ITC Available', 'State Tax',
        'ITC Available','Cess','ITC Available'
      ]
      worksheet1.getRow(9).values = ['','GSTIN/UIN', '', '',
      'Value', ' Supply', '', 'Amount',
      'Amount','Integrated Tax', 'Amount','Central Tax', 'Amount', 'State Tax',
      'Amount','Cess'
    ]
    const headerRow1 = worksheet1.getRow(8);
    const headerRow2 = worksheet1.getRow(9);
    headerRow1.eachCell((cell, number) => {
     this.functionUtil.getExcelRowHeaderStyle(cell);
     if(number === 1 || number ===2){
       cell.alignment ={ vertical: 'middle', horizontal: 'left'  }
     }
  });
  headerRow2.eachCell((cell, number) => {
    this.functionUtil.getExcelRowHeaderStyle(cell);
    if(number === 1 || number ===2 ){
      cell.alignment ={ vertical: 'middle', horizontal: 'left'  }
    }
 });

      worksheet1.columns = [

        { key: 'SupplierName', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'GSTIN', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
        { key: 'InvoiceNo', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'InvoiceDate', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'TotalInvoice', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'Place', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'Status', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'TotalTaxable', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'IntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'ItcIntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'CentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'ItcCentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'StateTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'ItcStateTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'CessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
        { key: 'ItcCessAmount', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },

      ];


      if (this.GSTR2Details.lstGSTR2Details.length) {
        this.GSTR2Details.lstGSTR2Details.forEach((e, i) => {
          worksheet1.addRow({
            SupplierName: e.SupplierName,GSTIN:e.GSTNo, InvoiceNo: e.BillNo,
            InvoiceDate:this.datePipe.transform(new Date(e.BillDate), "dd-MMM-YY"),
            TotalInvoice:e.TotalInvoiceValue.toFixed(2),
            Place: e.PlaceOfSupply, Status: e.Status,
            TotalTaxable:e.TotalTaxableAmount.toFixed(2),
            IntegratedTax:e.IntegreatedTaxAmount.toFixed(2), ItcIntegratedTax:e.ITCAvailableIntegreatedTax.toFixed(2),
            CentralTax:e.CentralTaxAmount.toFixed(2), ItcCentralTax:e.ITCAvailableCentralTax.toFixed(2),
            StateTax:e.StateTaxAmount.toFixed(2),ItcStateTax:e.ITCAvailableStatetax.toFixed(2),
             CessAmount: e.Cess.toFixed(2),ItcCessAmount: e.ITCAvailableCessAmount.toFixed(2),
          }, "n");
        });

      } else
        worksheet1.addRow("n");

        const name = this.functionUtil.getSheetName(this.startDate,this.endDate,File_Prefix.GSTR2_RETURN_);
        workbook.xlsx.writeBuffer().then((data) => {
          let blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
          fs.saveAs(blob, name);
        });

    }else
    return false;



    }


    exportCSV(){
      const gstr2 = ['SupplierName','GSTNo','BillNo','BillDate','TotalInvoiceValue','PlaceOfSupply','Status','TotalTaxableAmount','IntegreatedTaxAmount','ITCAvailableIntegreatedTax','CentralTaxAmount','ITCAvailableCentralTax','StateTaxAmount','ITCAvailableStatetax','Cess','ITCAvailableCessAmount'];
      const name = this.functionUtil.getSheetName(this.startDate,this.endDate,File_Prefix.GSTR2_RETURN_);
      const csvDataArr = [];
      csvDataArr.push(this.downloadService.ConvertToCSV(this.GSTR2Details.lstGSTR2Details, gstr2));
      this.downloadService.downloadZIPFile(csvDataArr,name,false);
    }
    exportJson(){

    }


}
