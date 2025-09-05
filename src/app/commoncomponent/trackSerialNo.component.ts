import { OnInit, Component, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { FunctionUtils, StringUtility } from 'app/Utils';
import { Subscription, throwError } from 'rxjs';
import { AllService, LogService} from 'app/_services';
import { SerialNumberSearchProductDetails } from 'app/_models';
import { map} from 'underscore';
import { currency, PageOrientation } from 'app/constants/AllConstrants';
import pdfMake from 'pdfmake/build/pdfmake';

// import { DatePipe } from '@angular/common';

@Component({
    moduleId: module.id,
    templateUrl: 'trackSerialNo.component.html'
})
export class TrackSerialNoComponent implements OnInit {
    searchSerialNoSubscription:  Subscription;
    searchTerm: string;
    searchSLNOMessage: string;
    stringUtility = new StringUtility();
    serialNoSearchProductList: SerialNumberSearchProductDetails[] = [];
    currency: currency;
    today = new Date();
    constructor(
        private AllServices: AllService,       
        private functionUtil: FunctionUtils,       
        private logService: LogService,  
        
          
   //     private datePipe: DatePipe,
      ){          
      }

    ngOnInit() {
      this.searchSLNOMessage = '';
      // this.dataSlNoList.data = SerialNumberSearchProductDetails[] = [];
    }

    searchSerialNumberProducts() {
        if(this.searchSerialNoSubscription)
        this.searchSerialNoSubscription.unsubscribe();
        this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
        this.searchSLNOMessage = this.stringUtility.loadingMessage;
        this.searchSerialNoSubscription=  this.AllServices.Search_SerialNumber(this.searchTerm).subscribe(
          data => {
            this.serialNoSearchProductList = [];
            if (data.length > 0) {
              this.logService.log('TrackSerialNoComponent', '  searchSerialNumberProducts()', 'onSuccess', data)
              const proarry = [];
              map(data, function (item, i) {
                if (item) {
                  proarry.push(new SerialNumberSearchProductDetails(item));
                }
              });
              this.serialNoSearchProductList = proarry;
              // this.dataSlNoList.data = this.serialNoSearchProductList;

              this.logService.log('TrackSerialNoComponent', '  searchSerialNumberProducts()', 'serch Serial No details', this.serialNoSearchProductList)
              this.searchSLNOMessage = '';
            } else {
              this.serialNoSearchProductList = [];
              this.logService.warn('TrackSerialNoComponent', '  searchSerialNumberProducts()', 'no items found', data)
              this.searchSLNOMessage = this.stringUtility.unAvailableMessage;
      
            }
            return true;
          },
          error => {
            this.logService.error('TrackSerialNoComponent', '  searchSerialNumberProducts()', 'onError', error);
         
            this.searchSLNOMessage = this.stringUtility.errorMessage;
            return throwError(error);
          });
      }

      onClickSlNo(index){
        this.serialNoSearchProductList.forEach((data, arrIndex) => {
          data.IsHide =  arrIndex == index ?  !data.IsHide : false;
        })
        
      }
      getTransactionDetailsBySerialNoObject(j){

        let pro = [];
        this.serialNoSearchProductList[j].ProductSerialNoDetails.forEach((data, i) => {
          pro.push(
            [
              {
                text: i + 1,
                style: 'tableBody'
              },
              {
                text: data.Type,
                style: 'tableBody'
              },
              {
                text: data.TransactionDate,
                style: 'tableBody',
    
              },
              {
                text: data.TransactionId,
                style: 'tableBody'
              },
              {
                text: data.TransactionValue.toFixed(2),
                style: 'tableBody'
              },
             
            ]
          )
        });
        return [
    
          [
            { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Transaction Type', style: 'tableHeader', fontSize: 10 },
            { text: 'Transaction Date', style: 'tableHeader' }, { text: 'Transaction ID', style: 'tableHeader' },
            { text: 'Transaction Value', style: 'tableHeader' },],
          ...pro,
            
        ]

      }
      // print pdf
      async getSlNoContent(i) {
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
            text: 'Serial Number Details',
            bold: true,
            fontSize: 16,
            alignment: 'center',
            decoration: 'underline',
            margin: [0, 0, 0, 10]
          },
          // {
          //   bold: true,
          //   fontSize: 14,
          //   alignment: 'center',
          //   decoration: 'underline',
          //   margin: [0, 0, 0, 10]
          // },
    
          {
            columns: [
              {
                alignment: 'left',
                columns: [
                  {
                    columns: [[
                   
                      {
                        columns:[
                          {
                            width:25+'%',
                            alignment:'left',
                            text: 'Product Code : '
                          },
                          {
                            width:75+'%',
                            bold:true,
                            alignment:'left',
                            text:this.serialNoSearchProductList[i].ProductCode,
                          }
                        ]
                      },
                      {
                        columns:[
                          {
                            width:25+'%',
                            alignment:'left',
                            text: 'Product Name : '
                          },
                          {
                            width:75+'%',
                            bold:true,
                            alignment:'left',
                            text:this.serialNoSearchProductList[i].ProductName,
                          }
                        ]
                      },
                      {
                        columns:[
                          {
                            width:25+'%',
                            alignment:'left',
                            text: 'Product Serial No. : '
                          },
                          {
                            width:75+'%',
                            bold:true,
                            alignment:'left',
                            text:this.serialNoSearchProductList[i].ProdutSerialNo,
                            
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
            text:(this.serialNoSearchProductList
              && this.serialNoSearchProductList.length)?'Transaction Details of Serial Number':null,
            bold:true,
            decoration:'underline',
            fontSize:16,
            margin:[0,20,0,5]
          },
          {
            table: {
              style: 'table',
    
              widths:(this.serialNoSearchProductList
                && this.serialNoSearchProductList.length)?
                 [12 + '%', 22 + '%', 22 + '%', 22 + '%', 22 + '%',]:[1],
              body:(this.serialNoSearchProductList
                && this.serialNoSearchProductList.length)? this.getTransactionDetailsBySerialNoObject(i):[''],
    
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
              // {
              //   margin: [0, 0, 0, 15],
    
              //   text: this.today,
    
    
    
              // },
    
          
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
      async   exportSlnoReport(i) {
      if(!(this.serialNoSearchProductList)) return false;
    const documentDefinition = await this.getSlNoContent(i);
    //pdfMake.createPdf(documentDefinition).open();
    pdfMake.createPdf(documentDefinition).download('SerialNumberDetails.pdf');
      }
}