import { DatePipe } from "@angular/common";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { currency, Key_Name, PageOrientation } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { CashBankAllDetails, CashBankDetails, CurrentBalance, Deposite, OrganisationDetails, Withdraw } from "app/_models";
import { AllService, LogService } from "app/_services";
import { throwError } from "rxjs";
import pdfMake from 'pdfmake/build/pdfmake';
import { Console } from "console";

@Component({
    selector: 'cash-bank',
    templateUrl: 'cashBankBook.component.html',
    styleUrls: ['cashBankBook.component.scss'],
    providers:[DatePipe]
})
export class CashBankBookComponent {
    @ViewChild('withdrawmodalBtn', { static: false }) withdrawmodalBtn: ElementRef;
    @ViewChild('depositemodalBtn', { static: false }) depositemodalBtn: ElementRef;
    withdrawModel = new Withdraw();
    depositeModel = new Deposite();
    currentBalance: number;
    currency: currency;
    newBalance: number;
    alertUtility = new AlertUtility();
    stringUtility= new StringUtility();
    IsLoading: boolean;
    currentBalanceDetails: CurrentBalance[];
    cashBankAllDetils:CashBankAllDetails;
    message:string;
    cashDetails:CashBankDetails[]=[];
    bankDetails:CashBankDetails[]=[];
    IsUserSelectDate: boolean;
    fromDate: Date;
    toDate: Date;
    minToDate: Date;
    maxFromDate: Date;
    today: Date;
    selectedOption: string;
    startDate: Date;
    endDate: Date;
    IsPostLoading: boolean;
    IsCurrentBalanceLoading: boolean;
    maxDate:string;
    orgDetails: any;
    selectDateValue:any;
    constructor(
        private allService: AllService,
        private logService: LogService,
        private datePipe: DatePipe,
        private functionUtil:FunctionUtils,
    ) { }
    ngOnInit() {
        this.currency =FunctionUtils.getCurrency();
     //   this.currentBalance = 3000;
        this.today=new Date();
        this.selectDateValue=Key_Name.YTD;
        this.onChangeDate(Key_Name.YTD);
        this.maxDate=this.today.toISOString().split('T')[0];
        this.getOrgDetails();
    }

    getCurrentBalance(paymentMode: number) {
        this.IsCurrentBalanceLoading=true;
        this.allService.GetCurrentBalance(paymentMode).subscribe(data => {
            this.IsCurrentBalanceLoading=false;
            this.logService.log('CashBankBookComponent', 'getCurrentBalance()', 'onSuccess , data-', data)
            if(data.length){
            this.currentBalanceDetails = data;
            this.currentBalance=this.currentBalanceDetails[0].CurrentBalance;
            }else
            this.currentBalance=0;
            return true;
        },
            error => {
                this.IsCurrentBalanceLoading=false;
                this.currentBalance=0;
                this.logService.error('CashBankBookComponent', 'getCurrentBalance()', 'onError , error-', error);
                return throwError(error);
            })
    }
    openWithdrawModal() {
        this.withdrawModel = new Withdraw();
        this.withdrawModel.Payment_Mode = 1;
        this.newBalance = this.currentBalance;
        this.getCurrentBalance(1);
    }
    onClickWithdrawCash() {
        this.withdrawModel.Payment_Mode = 1;
        this.getCurrentBalance(1);
    }
    onClickWithdrawBank() {
        this.withdrawModel.Payment_Mode = 2;
        this.getCurrentBalance(2);
    }
    onChangePaidAmount() {
        this.newBalance = this.currentBalance - this.withdrawModel.Paid;
    }
    onClickWithdraw() {
        this.IsPostLoading = true;
        this.logService.log('CashBankBookComponent', 'onClickWithdraw()', 'model details', this.withdrawModel);
        if (this.withdrawModel.Date == null) {
            this.IsPostLoading = false;
            return alert("please enter Withdraw Date");
        } else if (this.withdrawModel.Paid <= 0) {
            this.IsPostLoading = false;
            return alert("Please enter Withdraw Amount");
        }
        this.withdrawModel.Balance = this.newBalance;
        const cTime = new Date();
        const currentTimeStamp = ((new Date(cTime+ "UTC")).toISOString().split('T')[1]);
        this.withdrawModel.Date = new Date((this.withdrawModel.Date+'T' +currentTimeStamp));
        this.allService.AddWithdraw(this.withdrawModel).subscribe(data => {
            this.logService.log('CashBankBookComponent', 'onClickWithdraw()', 'on Success data-', data);
            this.IsPostLoading = false;
            this.onChangeDate(this.selectDateValue);
            this.withdrawmodalBtn.nativeElement.click();
            this.alertUtility.successAlert(Key_Name.SUBMIT);
            return true;
        },
            error => {
                this.logService.error('CashBankBookComponent', 'onClickWithdraw()', 'on Error data-', error);
                this.IsPostLoading = false;
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                return throwError(error);
            })
    }
    resetWithdrawModel() {
        this.withdrawModel = new Withdraw();
    }

    openDepositeModal() {
        this.depositeModel = new Deposite();
        this.depositeModel.Payment_Mode = 1;
        this.newBalance = this.currentBalance;
        this.getCurrentBalance(1);
    }
    resetDepositeModel() {
        this.depositeModel = new Deposite();
    }
    onClickDepositeInCash() {
        this.depositeModel.Payment_Mode = 1;
        this.getCurrentBalance(1);
    }
    onClickDepositeInBank() {
        this.depositeModel.Payment_Mode = 2;
        this.getCurrentBalance(2);
    }
    onChangeReceiveAmount() {
        this.newBalance = this.currentBalance + this.depositeModel.Received;
    }
    onClickDeposite() {
        this.IsPostLoading = true;
        this.logService.log('CashBankBookComponent', 'onClickDeposite()', 'model details', this.depositeModel);
        if (this.depositeModel.Date == null) {
            this.IsPostLoading = false;
            return alert("please enter deposite Date");
        } else if (this.depositeModel.Received <= 0) {
            this.IsPostLoading = false;
            return alert("Please enter deposite Amount");
        }
        this.depositeModel.Balance = this.newBalance;
        const cTime = new Date();
        const currentTimeStamp = ((new Date(cTime+ "UTC")).toISOString().split('T')[1]);
        this.depositeModel.Date = new Date((this.depositeModel.Date+'T' +currentTimeStamp));
        this.allService.AddDeposite(this.depositeModel).subscribe(data => {
            this.logService.log('CashBankBookComponent', 'onClickDeposite()', 'on Success data-', data);
            this.IsPostLoading = false;
            this.onChangeDate(this.selectDateValue);
            this.depositemodalBtn.nativeElement.click();
            this.alertUtility.successAlert(Key_Name.SUBMIT);
            return true;

        },
            error => {
                this.logService.error('CashBankBookComponent', 'onClickDeposite()', 'on Error data-', error);
                this.IsPostLoading = false;
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                return throwError(error);
            })
    }

    getCashBankDetails(transactionStartDate:Date,transactionEndDate:Date,AccountType=0,PaymentMode=0,Transaction_Id=0){
        this.message=this.stringUtility.loadingMessage;
        this.IsLoading=true;
        this.allService.GetCashBankDetails(transactionStartDate,transactionEndDate,AccountType,PaymentMode,Transaction_Id).subscribe(data => {
            this.IsLoading=false;
            this.logService.log('CashBankBookComponent', 'getCashBankDetails()', 'onSuccess , data-', data)
            this.cashBankAllDetils = new CashBankAllDetails(data);
            if(this.cashBankAllDetils.TotalCashBank && this.cashBankAllDetils.TotalCashBank.length){
                this.cashDetails=this.cashBankAllDetils.CashDetails;
                // this.cashDetails=this.cashBankAllDetils.CashBankDetails.filter(data1=>data1.PaymentMode === 1);
                this.logService.log('CashBankBookComponent', 'getCashBankDetails()', 'cash data -',  this.cashDetails);
                // this.bankDetails=this.cashBankAllDetils.CashBankDetails.filter(data1=>data1.PaymentMode === 2);
                this.bankDetails=this.cashBankAllDetils.BankDetails;
                this.logService.log('CashBankBookComponent', 'getCashBankDetails()', 'bank data -',  this.bankDetails);
                this.message='';
              }else{
              this.message=this.stringUtility.unAvailableMessage;
            }
           
            return true;
        },
            error => {
                this.IsLoading=false;
                this.logService.error('CashBankBookComponent', 'getCashBankDetails()', 'onError , error-', error);
                this.message=this.stringUtility.errorMessage;
                if ((error.status) || error.status === 0) 
                    this.alertUtility.errorAlert(error.status);

                return throwError(error);
            })
    }
    onChangeDate(value: any) {
        this.IsUserSelectDate = false;
        this.fromDate = null;
        this.toDate = null;
        this.minToDate = this.today;
        this.maxFromDate = this.today;
        this.IsLoading = true;
        this.message = this.stringUtility.loadingMessage;
        this.cashBankAllDetils = null;
        this.cashDetails=[];
        this.bankDetails=[];
    
        switch (value) {
          case Key_Name.YTD: {
            const currentYear = this.today.getFullYear();
            const date2 = (new Date('1/1/' + currentYear))
            const date1 = this.today;
            this.selectedOption = 'Year To Date'
            this.startDate = date2;
            this.endDate = date1;
            this.getCashBankDetails(date1, date2);
            break;
          }
          case Key_Name.Today: {
            const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
            const date1 = this.today;
            this.selectedOption = 'Today'
            this.startDate = date2;
            this.endDate = date1;
            this.getCashBankDetails(date1, date2);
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
            this.getCashBankDetails(date1, date2);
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
            this.getCashBankDetails(date1, date2);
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
            this.getCashBankDetails(date1, date2);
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
            this.getCashBankDetails(date1, date2);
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
             this.getCashBankDetails(date1, date2);
            break;
          }
    
          case Key_Name.SelectDateFromCalender: {
            this.IsLoading = false;
            this.message = '';
            this.IsUserSelectDate = true;
            break;
          }
          default: {
            this.selectedOption = 'All';
            this.startDate = null;
            this.endDate = this.today;
            this.getCashBankDetails(this.today,this.today)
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
        this.IsLoading = true;
        if (this.fromDate != null && this.toDate != null) {
          if (this.fromDate > this.toDate) {
            this.IsLoading = false;
            return false;
          } else {
            const date2 = this.fromDate;
            const date1 = this.toDate;
            this.selectedOption = ''
            this.startDate = date2;
            this.endDate = date1;
            this.getCashBankDetails(date1, date2)
            return true;
          }
        } else {
          this.IsLoading = false;
          return false;
        }
      }

      getOrgDetails() {
        this.allService.getOrgDetails().subscribe(
          data => {
            if (data != null) {
              this.logService.log('CashBankBookComponent', 'getOrgDetails()', 'onSuccess', data)
              const orgDetails = Object.assign(new OrganisationDetails(data));
              this.orgDetails = orgDetails;
            } else {
              this.logService.warn('CashBankBookComponent', 'getOrgDetails()', 'onSuccess', data)
            }
            return true;
          },
          error => {
            this.logService.error('CashBankBookComponent', 'getOrgDetails()', 'onError', error)
            return throwError(error);
          });
      }
      getTransactionDetailsObject() {
        let pro = [];
        this.cashBankAllDetils.TotalCashBank.forEach((data, i) => {
          pro.push(
            [
              {
                text: i + 1,
                style: 'tableBody'
              },
              
              {
                text: this.datePipe.transform(new Date(data.Date), "mediumDate"),
                style: 'tableBody',
    
              },
              {
                text: data.AccountName,
                style: 'tableBody'
              },
              {
                text:  data.Transaction_Id,
                style: 'tableBody'
              },
              {
                text: data.Party,
                style: 'tableBody'
              },
              {
                text: data.Narration,
                style: 'tableBody'
              },
              {
                text:  data.Payment_Mode_Name,
                style: 'tableBody'
              },
              {
                text: this.currency + data.Paid.toFixed(2),
                style: 'tableBody'
              },
              {
                text: this.currency + data.Received.toFixed(2),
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
            { text: 'Sr.', style: 'tableHeader', fontSize: 11, },
            { text: 'Date', style: 'tableHeader' }, { text: 'Txn Type', style: 'tableHeader', fontSize: 10 },
            { text: 'Txn No', style: 'tableHeader', fontSize: 10 },{ text: 'Party', style: 'tableHeader' },
             { text: 'Note', style: 'tableHeader' },
            { text: 'Txn Mode', style: 'tableHeader' }, { text: 'Paid Amt', style: 'tableHeader' },
            { text: 'Received Amt', style: 'tableHeader' },
             { text: 'Balance Amt', style: 'tableHeader' },],
          ...pro,
         
    
        ]
      }
     
     
      getFinalTransactionDetailsObject() {
        return [
    
          
            
          [ '', '', '', '', '',{ text: 'CASH IN HAND : ', colSpan: 2, margin: [0, 10, 0, 0], alignment: 'right' }, '', 
          { text:this.currency+this.cashBankAllDetils.TotalDetails.Cash.toFixed(2), style: 'smallText',bold:true, colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
          [ '', '', '', '', '', { text: 'BANK : ',  colSpan: 2, alignment: 'right' }, 
          '', { text:  this.currency +this.cashBankAllDetils.TotalDetails.Bank.toFixed(2),bold:true, style: 'smallText', colSpan: 2, alignment: 'right' }, ''],
         
          [ '', '', '', '', '', { text: 'TOTAL:',  colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] },
           '', { text: this.currency +this.cashBankAllDetils.TotalDetails.Total.toFixed(2), style: 'smallText', bold:true,colSpan: 2, alignment: 'right', margin: [0, 10, 0, 0] }, ''],
          
    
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
            text: 'Cash & Bank',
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
                      text: (this.orgDetails.Address.Address1 ?this.orgDetails.Address.Address1 + ',' : '') +
                      (this.orgDetails.Address.Address2 ? this.orgDetails.Address.Address2 + ',' : '') +
                      (this.orgDetails.Address.CityName ? this.orgDetails.Address.CityName + ',' : '') +
                      (this.orgDetails.Address.DistrictName ? this.orgDetails.Address.DistrictNamest + ',' : '') +
                      (this.orgDetails.Address.StateName ? this.orgDetails.Address.StateName : '') +
                      (this.orgDetails.Address.Pin ? ','+this.orgDetails.Address.Pin : '') ,
                      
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
                            text: 'CASH IN HAND : '
                          },
                          {
                            width:50+'%',
                            bold:true,
                            alignment:'right',
                            text:this.currency + this.cashBankAllDetils.TotalDetails.Cash.toFixed(2),
                          }
                        ]
                      },
                     
                      {
                        columns:[
                          {
                            width:50+'%',
                            alignment:'right',
                            text: 'BANK : '
                          },
                          {
                            width:50+'%',
                            bold:true,
                            alignment:'right',
                            text: this.currency + this.cashBankAllDetils.TotalDetails.Bank.toFixed(2),
                          }
                        ]
                      },
                      {
                        columns:[
                          {
                            width:50+'%',
                            alignment:'right',
                            text: 'TOTAL : ' ,
                          },
                          {
                            width:50+'%',
                            bold:true,
                            alignment:'right',
                            text:this.currency + this.cashBankAllDetils.TotalDetails.Total.toFixed(2),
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
            text:(this.cashBankAllDetils.TotalCashBank
              && this.cashBankAllDetils.TotalCashBank.length)?'Cash & Bank Details':null,
            bold:true,
            decoration:'underline',
            fontSize:16,
            margin:[0,20,0,5]
          },
          {
            table: {
              style: 'table',
    
              widths:(this.cashBankAllDetils.TotalCashBank
                && this.cashBankAllDetils.TotalCashBank.length)?
                 [4 + '%', 12 + '%', 9 + '%', 8 + '%', 10 + '%', 10 + '%',8 + '%', 13 + '%', 13 + '%', 13 + '%']:[1],
              body:(this.cashBankAllDetils.TotalCashBank
                &&this.cashBankAllDetils.TotalCashBank.length)? this.getTransactionDetailsObject():[''],
    
            },
    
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
            subject: 'cASH AND BANK',
    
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
    
    
      async  exportCashBankReport( method: string) {
        if(!(this.orgDetails && this.cashBankAllDetils)) return false;
        const documentDefinition = await this.getReportContent();
    
        switch (method) {
          case Key_Name.Print: {
            pdfMake.createPdf(documentDefinition).print();
            break;
          }
          case Key_Name.Download: {
            pdfMake.createPdf(documentDefinition).download('CashBankDetails.pdf');
            break;
          }
          default: {
            pdfMake.createPdf(documentDefinition).open();
            break;
          }
        }
    
      }
}