import { Component, OnInit, ViewChild } from "@angular/core";
import { StringUtility, FunctionUtils, AlertUtility } from 'app/Utils';
import { AllService, LogService, PagerService, DataService } from 'app/_services';
import { map } from 'underscore';
import { ReturnCreditNote, ReturnCreditNoteDetails } from 'app/_models';
import { DatePipe } from '@angular/common';
import { throwError } from 'rxjs';
import { Key_Name, PageSize, ThermalPrinterPageSize, PageOrientation, currency, ROW_COUNT, PageNo, NoteRetunType, Messsage } from 'app/constants/AllConstrants';
import pdfMake from 'pdfmake/build/pdfmake';
import { AddCreditDebitNoteComponent } from ".";


@Component({
  moduleId: module.id,
  templateUrl: 'creditNoteDetails.component.html',
  providers: [DatePipe]
})
export class CreditNoteDetailsComponent implements OnInit {
  @ViewChild('creditDeditNoteEleRef', { static: true }) creditDeditNoteEleRef: AddCreditDebitNoteComponent;
  returnTransactionDetailsObj: ReturnCreditNote[];
  returnTransactionDetails: ReturnCreditNoteDetails[] = [];
  filterReturnTransactions: ReturnCreditNoteDetails[] = [];
  stringUtility = new StringUtility();
  message: string;
  alertUtility = new AlertUtility();
  pager: any = {};
  pagedItems: ReturnCreditNoteDetails[] = [];
  returnTransactionObj: ReturnCreditNoteDetails;
  IsReturnInvoice: boolean;
  IsSearchReturnTransaction: any;
  isLoading: boolean;
  currency: currency;
  pageSize: any;
  mPageNo: number;
  NoteReturnType: any;
  IsUpdateData: boolean;
  setInterVar: any;
  constructor(
    private allServices: AllService,
    private logService: LogService,
    private pagerService: PagerService,
    private datePipe: DatePipe,
    private dataService: DataService,
    private functionUtils: FunctionUtils,
  ) { }

  ngOnInit() {
    this.NoteReturnType = NoteRetunType.Sales;
    this.mPageNo = PageNo;
    this.currency = FunctionUtils.getCurrency();
    this.pageSize = PageSize;
    this.IsReturnInvoice = false;
    this.returnTransactionObj = null;
    //    this.dataService.CreditNoteId = 'CN8636000045';
    if (this.dataService.CreditNoteId) {
      this.IsReturnInvoice = true;
      this.getReturnCreditNote(this.dataService.CreditNoteId);
    } else {
      this.IsReturnInvoice = false;
      this.getReturnCreditNote();
    }

  }
  openAddCreditModel() {
    this.IsUpdateData = false;
    this.creditDeditNoteEleRef.openModal();
  }

  getReturnCreditNote(CreditNoteId = '', pageNumber = PageNo, rowCount = ROW_COUNT) {
    if (pageNumber === 1 && !this.IsUpdateData) {
      this.isLoading = true;
      this.returnTransactionDetails = [];
      this.filterReturnTransactions = [];
      if (!this.IsReturnInvoice && !this.IsUpdateData)
        this.message = this.stringUtility.loadingMessage;
    }
   
    this.allServices.GetReturn_Creditnote(CreditNoteId, pageNumber, rowCount).subscribe(
      data => {
        if (data.length) {
          this.message = (pageNumber === 1 && !this.IsUpdateData) ? this.stringUtility.waitingMessage : '';
          this.logService.log('CreditNoteDetailsComponent', 'getReturnCreditNote()', 'onSuccess-', 'data-', data);
          const proarry = [];
          map(data, (item) => {
            if (item) {
              proarry.push(new ReturnCreditNote(item));
            }
          });
          this.returnTransactionDetailsObj = proarry;

          const totalCreditNote = this.returnTransactionDetailsObj[0].AllreturnCredits;
          if (this.returnTransactionDetailsObj[0].AllreturnCredits.length) {
            if (this.IsUpdateData)
              this.returnTransactionDetailsObj[0].AllreturnCredits[0].IsNewData = true;


            this.returnTransactionDetails = [...this.returnTransactionDetails, ...totalCreditNote]
            this.returnTransactionDetails.sort(this.functionUtils.sortCreditNoteByReturnDate);
            this.filterReturnTransactions = [...this.returnTransactionDetails];
            if (this.IsUpdateData) {
              this.setInterVar = setTimeout(() => {
                this.returnTransactionDetails.map(data => {
                  data.IsNewData = false;
                });
                this.filterReturnTransactions = [...this.returnTransactionDetails];
                const pageNo = this.pager.currentPage || 1;
                this.setPage(pageNo);
                clearInterval(this.setInterVar)
              }, 60000);
            }
            if (!this.IsSearchReturnTransaction) {
              this.filterReturnTransactions = [...this.returnTransactionDetails];
              const pageNo = this.pager.currentPage || 1;
              this.setPage(pageNo);
            }

            if (this.dataService.CreditNoteId && this.returnTransactionDetails.length) {
              this.onClickTransactionDetails(this.returnTransactionDetails[0]);
              this.dataService.CreditNoteId = null;
              this.mPageNo = 1;
              this.message = '';
              this.getReturnCreditNote();
              return true;
            }
            const totalRowCount = this.returnTransactionDetailsObj[0].Totalrowcount;
            let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
            if ((totalRowCount % ROW_COUNT) > 0) {
              ++totalPageCount;
            }
            if (++this.mPageNo <= totalPageCount) {
              this.getReturnCreditNote(CreditNoteId, this.mPageNo, ROW_COUNT);
            } else {
              //Reset to 1 once fetched
              this.mPageNo = 1;
            }

            this.logService.log('CreditNoteDetailsComponent', 'getReturnCreditNote()', 'onSuccess-', 'data in local array', this.returnTransactionDetails);
            this.message = '';
          } else {
            this.message = (pageNumber === 1 && !this.IsUpdateData) ? this.stringUtility.unAvailableMessage : '';
            this.logService.warn('CreditNoteDetailsComponent', 'getReturnCreditNote()', 'onSuccess-', 'data is empty');
          }
        } else {
          this.message = (pageNumber === 1 && !this.IsUpdateData) ? this.stringUtility.unAvailableMessage : '';
          this.logService.warn('CreditNoteDetailsComponent', 'getReturnCreditNote()', 'onSuccess-', 'data is empty')
        }
        this.isLoading = false;

        return true;
      },
      error => {
        this.logService.error('CreditNoteDetailsComponent', 'getReturnCreditNote()', 'onError-', 'error-', error);
        if((pageNumber === 1 && !this.IsUpdateData && !this.IsReturnInvoice)){
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.message = this.stringUtility.errorMessage ;
        }else
        this.message='';
       
        this.isLoading = false;

        return throwError(error);
      });
  }

  setPage(page: number) {
    this.pager = this.pagerService.getPager(this.filterReturnTransactions.length, page);
    this.pagedItems = this.filterReturnTransactions.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }
  onUpdateData(event) {
    this.IsUpdateData = true;
    if (event)
      this.getReturnCreditNote(event);
  }
  SearchReturnTransaction(value: string) {
    if (!value) {
      this.IsSearchReturnTransaction = false;
      this.filterReturnTransactions = [...this.returnTransactionDetails];
    } else {
      this.IsSearchReturnTransaction = true;
      this.filterReturnTransactions = [];
      this.filterReturnTransactions = this.returnTransactionDetails.filter((item) => {
        return ((new RegExp(value, 'i').test(item.TransactionId + '')) || (new RegExp(value, 'i').test(item.CreditNoteId))
          || (new RegExp(value, 'i').test(item.objRetailerPresonalDetails.RetailerName))
          || (new RegExp(value, 'i').test(item.objRetailerPresonalDetails.MobileNo)))

      });
    }
    this.setPage(1);
    if (!this.filterReturnTransactions.length) {
      this.message = this.stringUtility.unAvailableMessage;
    } else
      this.message = '';


  }

  onClickTransactionDetails(data: any) {
    this.returnTransactionObj = null;
    this.returnTransactionObj = {...data};
    this.IsReturnInvoice = true;
    this.logService.log('CreditNoteDetailsComponent', 'onClickTransactionDetails()', 'transaction details', this.returnTransactionObj);
  }

  closeReturnTransactionDetails() {
    this.IsReturnInvoice = false;
    this.returnTransactionObj = null;
    if (this.IsSearchReturnTransaction) {
      this.filterReturnTransactions = [...this.returnTransactionDetails];
      this.setPage(1);
      this.IsSearchReturnTransaction = false;
    }
  }

  async printInvoice(pageSize: string, method: string) {
    if (!(this.returnTransactionObj)) return false;

    const documentDefinition = await this.getInvoiceContent(pageSize);
    const pdfName:string = 'Credit_Note_Invoice_'+this.returnTransactionObj.CreditNoteId+'.pdf';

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


  async getInvoiceContent(pageSize: string) {
    if (pageSize === PageSize.Size58) {
      return {
        pageSize: ThermalPrinterPageSize,
        pageOrientation: PageOrientation.portrait,

        // [left, top, right, bottom] or [horizontal, vertical] or just a number
        // for equal margins
        pageMargins: [2, 10, 2, 10],
        content: [
          {
            text: 'Credit Note Invoice',
            bold: true,
            fontSize: 14,
            alignment: 'center',
            decoration: 'underline',
            margin: [0, 0, 0, 20]
          },
          {
            margin: [0, 0, 0, 10],
            alignment: 'left',
            columns: [
              [
                {
                  text: this.returnTransactionObj.objOrganisationPresonalDetails.OrganizationName,
                  style: 'header',

                },
                {
                  text: (this.returnTransactionObj.objOrganisationPresonalDetails.OrganizationGSTno && this.returnTransactionObj.finalBillDetails.IsTaxable) ? ('GST NO: ' + this.returnTransactionObj.objOrganisationPresonalDetails.OrganizationGSTno) : '',
                  style: 'smallText',

                },
                {
                  text: this.returnTransactionObj.objOrganisationPresonalDetails.Address1 ? this.returnTransactionObj.objOrganisationPresonalDetails.Address1 + ',' : '',
                  style: 'smallText',
                },
                {
                  text: (this.returnTransactionObj.objOrganisationPresonalDetails.City ? this.returnTransactionObj.objOrganisationPresonalDetails.City + ',' : '') + 
                  (this.returnTransactionObj.objOrganisationPresonalDetails.Dist ? this.returnTransactionObj.objOrganisationPresonalDetails.Dist + ',' : ''),
                  style: 'smallText',
                },
      
                {
                  text: (this.returnTransactionObj.objOrganisationPresonalDetails.State ? this.returnTransactionObj.objOrganisationPresonalDetails.State + ',' : '') + 
                  (this.returnTransactionObj.objOrganisationPresonalDetails.Pin != '0' ? ','+this.returnTransactionObj.objOrganisationPresonalDetails.Pin : ''),
                  style: 'smallText',
                },

                {
                  text: this.returnTransactionObj.objOrganisationPresonalDetails.MobileNo,
                  style: 'smallText',
                },
                {
                  text: this.returnTransactionObj.objOrganisationPresonalDetails.Email,
                  style: 'smallText',
                },



              ],

            ]

          },
          {
            text: 'Issue To : ',
            bold: 'true',
            decoration: 'underline'
          },
          {
            margin: [0, 0, 0, 10],

            columns: [
              this.getRetailerDetails(pageSize)
            ]

          },
          {
            text: 'CreditNote Id : ' + this.returnTransactionObj.CreditNoteId,
            style: 'smallText',
            bold: true,
          },
          /*
          {
              text: 'Transaction Id: ' + this.returnTransactionObj.TransactionId,
              style: 'smallText',
              bold: true,
            },
            */
          {

            text: 'Issue Amount : ' + this.currency + this.returnTransactionObj.TotalReturnCredit.toFixed(2),
            style: 'smallText',
            bold: true,

          },
          {
            text: 'Issue Date : ' + this.datePipe.transform(new Date(this.returnTransactionObj.Return_date), "medium"),
            style: 'smallText',
            fontSize: 7,
            bold: true,
            margin: [0, 0, 0, 30],
          },
          /*
                    {
                      margin: [0, 0, 0, 0],
                      bold: true,
                      text: 'Sr.  ' + 'Items    ' + 'Qty   ' + 'GST   '  + 'Amount',
                      style: 'amountText',
                      decoration: 'underline',
                      alignment: 'left',
          
          
          
                    },
          
                    this.getProductDetailsObject(pageSize),
                     {
          
                      text: '==============',
                      alignment: 'right',
                      bold: true,
                      fontSize: 10,
                      margin: [5, 10, 5, 5]
          
          
                    },
          
          */

          {
            columns: [
              {
                qr: this.returnTransactionObj.CreditNoteId,
                fit: 100,
                alignment: 'center'
              },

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


              {

                text: 'Powered by',

              },
              {

                text: 'Smaket Solutions pvt ltd.',

              },
              {

                text: 'https://smaketsolutions.com',

              },

            ]]
          },
          {
            image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
            width: 100,
            margin: [0, 5, 0, 5],
            //  fit:100,
            alignment: 'center',
          },
          {

            text: 'eMail: info@smaketsolutions.com',
            style: 'smallfooter',
            decoration: 'underline'

          },
          {
            text:Messsage.ComputerGeneratedMsg,
            alignment:'center',
            margin:[0,10,0,0],
            fontSize:10
          }
        ],
        info: {
          title: 'smaket solutions',

          subject: 'Credit Note INVOICE',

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
          }

        }
      }
    } else {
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

        footer: {
          style: 'footerStyle',
          bold: true,
          columns: [


            {
              width: 20 + '%',
              image: await this.functionUtils.getBase64FromUrl('assets/images/smaket-logo-png.png'),
              margin: [15, 0, 0, 0],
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
                  text: 'https://smaketsolutions.com'
                },

              ]]
            },
            {
              alignment: 'right',
              width: 30 + '%',
              margin: [0, 0, 10, 0],
              text: 'eMail: info@smaketsolutions.com'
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
          text: 'Credit Note Invoice',
          bold: true,
          fontSize: 16,
          alignment: 'center',
          decoration: 'underline',
          margin: [0, 0, 0, 30]
        },

        {
          columns: [
            {
              alignment: 'left',
              margin: [0, 0, 10, 0],
              columns: [
                [
                  // await this.getOrgLogoImage(printType),
                  {
                    text: this.returnTransactionObj.objOrganisationPresonalDetails.OrganizationName,
                    bold: true,
                    fontSize: 14,
                    decoration: 'underline',
                  },
                  {
                    text: (this.returnTransactionObj.objOrganisationPresonalDetails.OrganizationGSTno && this.returnTransactionObj.finalBillDetails.IsTaxable) ? ('GST NO: ' + this.returnTransactionObj.objOrganisationPresonalDetails.OrganizationGSTno) : '',
                    fontSize: 11,
                  },
                  {
                    columns: [{
                      text: (this.returnTransactionObj.objOrganisationPresonalDetails.Address1 ? this.returnTransactionObj.objOrganisationPresonalDetails.Address1 + ',' : '') +
                      (this.returnTransactionObj.objOrganisationPresonalDetails.City ? this.returnTransactionObj.objOrganisationPresonalDetails.City + ',' : '') +
                      (this.returnTransactionObj.objOrganisationPresonalDetails.Dist ? this.returnTransactionObj.objOrganisationPresonalDetails.Dist + ',' : '') +
                      (this.returnTransactionObj.objOrganisationPresonalDetails.State ? this.returnTransactionObj.objOrganisationPresonalDetails.State : '') +
                      (this.returnTransactionObj.objOrganisationPresonalDetails.Pin != '0' ? ','+this.returnTransactionObj.objOrganisationPresonalDetails.Pin : '') ,
                      width: 250,
                    },],
                  },
                  {
                    text: (this.returnTransactionObj.objOrganisationPresonalDetails.MobileNo)?'Contact: ' + this.returnTransactionObj.objOrganisationPresonalDetails.MobileNo:'',
                  },
                  {
                    text: (this.returnTransactionObj.objOrganisationPresonalDetails.Email)?'eMail: ' + this.returnTransactionObj.objOrganisationPresonalDetails.Email:'',
                  },




                ]
              ],


            },

            {
              alignment: 'right',
              margin: [0, 0, 0, 20],
              columns: [
                [
                  {
                    alignment: 'left',
                    text: 'Issued To: ',
                    fontSize: 15,
                    bold: 'true',
                    decoration: 'underline'
                  },
                  {
                    margin: [5, 0, 0, 10],
                    columns: [
                      this.getRetailerDetails(pageSize)
                    ]
                  },
                  {

                    text: 'CreditNote Id: ' + this.returnTransactionObj.CreditNoteId,
                    bold: true,
                    alignment: 'left',

                  },
                  /*
                                {
                  
                                  text: 'Transaction Id: ' + this.returnTransactionObj.TransactionId,
                                  bold: true,
                  
                                },
                                */
                  {

                    text: 'Issue Amount:' + this.currency + this.returnTransactionObj.TotalReturnCredit.toFixed(2),
                    fontSize: 12,
                    bold: true,
                    alignment: 'left',

                  },
                  {

                    text: 'Issue Date:' + this.datePipe.transform(new Date(this.returnTransactionObj.Return_date), "medium"),
                    fontSize: 12,
                    bold: true,
                    alignment: 'left',

                  },
                ]


              ]
            }

          ]
        },
        /*
        {

          margin: [0, 20],
          table: {
            style: 'table',

            widths: [13, '*', 30, 60, 75, 100],
            body: this.getProductDetailsObject(pageSize),

          },

        },
*/





        {
          alignment: 'center',
          margin: [0, 30, 0, 0],
          bold: true,
          columns: [[
            {
              qr: this.returnTransactionObj.CreditNoteId,
              fit: 100,

            },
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
        {
          text:Messsage.ComputerGeneratedMsg,
          alignment:'center',
          margin:[0,10,0,0],
          
        }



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
            fontSize: 12
          },
          header: {
            bold: true,
          },
          paymentDetails: {
            bold: true,
            margin: [0, 5, 0, 40],
            alignment: 'right',


          },
          footerStyle: {
            fontSize: 8,
            bold: true,
          },
        }
      }
    }

  }
  getRetailerDetails(pageSize: string) {
    if (pageSize === PageSize.Size58) {
      if (!(this.returnTransactionObj.usertype > 1)) {
        return [
          {
            text: this.returnTransactionObj.objRetailerPresonalDetails.RetailerName,
            style: 'header',
            /*  style: 'header', 
              alignment: 'center',
              */
          },


          {
            text: (this.returnTransactionObj.objRetailerPresonalDetails.RetailerGSTNo && this.returnTransactionObj.finalBillDetails.IsTaxable) ? ('GST NO: ' + this.returnTransactionObj.objRetailerPresonalDetails.RetailerGSTNo) : '',
            style: 'smallText',
          },

          {
            text: this.returnTransactionObj.objRetailerPresonalDetails.Address1 ? this.returnTransactionObj.objRetailerPresonalDetails.Address1 + ',' : '',
            style: 'smallText',
          },
          {
            text: (this.returnTransactionObj.objRetailerPresonalDetails.City ? this.returnTransactionObj.objRetailerPresonalDetails.City + ',' : '') + 
            (this.returnTransactionObj.objRetailerPresonalDetails.Dist ? this.returnTransactionObj.objRetailerPresonalDetails.Dist + ',' : ''),
            style: 'smallText',
          },

          {
            text: (this.returnTransactionObj.objRetailerPresonalDetails.State ? this.returnTransactionObj.objRetailerPresonalDetails.State + ',' : '') + 
            (this.returnTransactionObj.objRetailerPresonalDetails.Pin != '0' ? ','+this.returnTransactionObj.objRetailerPresonalDetails.Pin : ''),
            style: 'smallText',
          },

          {
            text: this.returnTransactionObj.objRetailerPresonalDetails.MobileNo,
            style: 'smallText',
          },
          {
            text: this.returnTransactionObj.objRetailerPresonalDetails.Email,
            style: 'smallText',
          },

        ]

      } else {

        return [
          {
            text: this.returnTransactionObj.objCustomerPresonalDetails.CustomerName,
            style: 'header',
            /*  style: 'header', 
              alignment: 'center',
              */
          },
          {
            text: this.returnTransactionObj.objCustomerPresonalDetails.MobileNo,
            style: 'smallText',
          },

          {
            text: (this.returnTransactionObj.objCustomerPresonalDetails.Email) ? (this.returnTransactionObj.objCustomerPresonalDetails.Email) : '',
            style: 'smallText',
          },
          {
            text: (this.returnTransactionObj.objCustomerPresonalDetails.GSTNo) ? ('GST No : ' + this.returnTransactionObj.objCustomerPresonalDetails.GSTNo) : '',
            style: 'smallText',
          },



        ]
      }
    } else {
      if (!(this.returnTransactionObj.usertype > 1)) {
        return [
          {
            text: this.returnTransactionObj.objRetailerPresonalDetails.RetailerName,
            alignment: 'left',

            bold: true,
            fontSize: 14,

          },

          {
            text: (this.returnTransactionObj.objRetailerPresonalDetails.RetailerGSTNo && this.returnTransactionObj.finalBillDetails.IsTaxable) ? ('GST NO: ' + this.returnTransactionObj.objRetailerPresonalDetails.RetailerGSTNo) : '',
            alignment: 'left',
            fontSize: 11
          },

          {
            text:

            (this.returnTransactionObj.objRetailerPresonalDetails.Address1 ? this.returnTransactionObj.objRetailerPresonalDetails.Address1 + ',' : '') +
                      (this.returnTransactionObj.objRetailerPresonalDetails.City ? this.returnTransactionObj.objRetailerPresonalDetails.City + ',' : '') +
                      (this.returnTransactionObj.objRetailerPresonalDetails.Dist ? this.returnTransactionObj.objRetailerPresonalDetails.Dist + ',' : '') +
                      (this.returnTransactionObj.objRetailerPresonalDetails.State ? this.returnTransactionObj.objRetailerPresonalDetails.State : '') +
                      (this.returnTransactionObj.objRetailerPresonalDetails.Pin != '0' ? ','+this.returnTransactionObj.objRetailerPresonalDetails.Pin : '') ,

            //  this.returnTransactionObj.objRetailerPresonalDetails.Address1 + ', ' +

            //   this.returnTransactionObj.objRetailerPresonalDetails.City + ', ' +this.returnTransactionObj.objRetailerPresonalDetails.Dist + ', ' +
            //   this.returnTransactionObj.objRetailerPresonalDetails.State + ', ' +
            //   this.returnTransactionObj.objRetailerPresonalDetails.Pin,
            alignment: 'left',
          },

          {
            text: (this.returnTransactionObj.objRetailerPresonalDetails.MobileNo)?'Contact: ' + this.returnTransactionObj.objRetailerPresonalDetails.MobileNo:'',
            alignment: 'left'
          },
          {
            text: (this.returnTransactionObj.objRetailerPresonalDetails.Email)?'eMail: ' + this.returnTransactionObj.objRetailerPresonalDetails.Email:'',
            alignment: 'left'
          },



        ]
      } else {
        return [


          {
            text: this.returnTransactionObj.objCustomerPresonalDetails.CustomerName,
            alignment: 'left',
            /*
             bold: true,
             fontSize: 14,
             decoration: 'underline',
             */
          },
          {
            text: (this.returnTransactionObj.objCustomerPresonalDetails.MobileNo)?'Contact: ' + this.returnTransactionObj.objCustomerPresonalDetails.MobileNo:'',
            alignment: 'left'
          },
          {
            text: (this.returnTransactionObj.objCustomerPresonalDetails.Email) ? ('Email Id: ' + this.returnTransactionObj.objCustomerPresonalDetails.Email) : '',
            alignment: 'left',
            fontSize: 11
          },
          {
            text: (this.returnTransactionObj.objCustomerPresonalDetails.GSTNo) ? ('PAN No: ' + this.returnTransactionObj.objCustomerPresonalDetails.GSTNo) : '',
            alignment: 'left',
            fontSize: 11
          },






        ]
      }
    }

  }







  getProductDetailsObject(pageSize: string) {
    const pro = [];
    if (pageSize === PageSize.Size58) {
      this.returnTransactionObj.lstTransactionReturn_ProductDetails.forEach((data, i) => {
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

              ]
            ],
          },
          {

            columns: [

              {
                text: data.Quantity + '  ' + this.currency + data.GST_Amount.toFixed(2) + ' ' + this.currency + data.TotalReturncost.toFixed(2),
                margin: [0, 0, 2, 0],
                style: 'amountText',
                alignment: 'right',
              },
            ]
          },
          {
            columns: [
              {
                text: data.Discount > 0 ? 'Discount:' + '(- ' + this.currency + ' ' + data.Discount + ')' : '',
                style: 'amountText',

                alignment: 'left'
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
    } else {
      this.returnTransactionObj.lstTransactionReturn_ProductDetails.forEach((data, i) => {
        pro.push(
          [

            {
              text: i + 1 + '.',
              fontSize: 10,

            },
            {

              columns: [
                [
                  {
                    text: data.ProductName,
                    fontSize: 10,
                  },

                ]]
            },

            {
              text: data.Quantity,
              fontSize: 10,
            },

            {
              text: this.currency + data.GST_Amount.toFixed(2),
              fontSize: 10,
            },


            {
              text: this.currency + data.Discount.toFixed(2),
              fontSize: 10,
            },
            {
              text: this.currency + data.TotalReturncost.toFixed(2),
              fontSize: 10,
            },

          ],



        )
      });
      return [

        [//{ text: 'HSNCode', style: 'tableHeader' },
          { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Items', style: 'tableHeader' },
          { text: 'Qty', style: 'tableHeader' }, { text: 'Gst', style: 'tableHeader' },
          { text: 'Discount', style: 'tableHeader' },
          { text: 'Amount', style: 'tableHeader' }],
        ...pro

      ]
    }
  }


}