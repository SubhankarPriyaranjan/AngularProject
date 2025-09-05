import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BillingEditModel } from 'app/_models';
import { DataService } from 'app/_services/all.service';
import { Key_Name, PageOrientation, PageSize, ThermalPrinter80PageSize, ThermalPrinterPageSize, currency } from 'app/constants/AllConstrants';
import pdfMake from 'pdfmake/build/pdfmake';

@Component({
    moduleId: module.id,
    templateUrl: 'salesDraft.component.html',
    providers: [DatePipe]
  })
  export class SalesDraftComponent implements OnInit {
    saleDataArray : any = [];
    currency: currency;
    pageSize: any;

    constructor(
        private router: Router,
        private activedRouter: ActivatedRoute,
        private dataService: DataService,
        private datePipe: DatePipe,
      ) {
    
      }

    ngOnInit() {
        this.getDraftData();
        this.currency = currency.INR;
        this.pageSize = PageSize;
    }
    onClickEdit(index){
        this.dataService.salesDraftIndex = index;
        this.router.navigate(['../Billing'], { relativeTo: this.activedRouter });
    }
    onClickDelete(index){        
        this.saleDataArray.splice(index, 1);
        localStorage.setItem(Key_Name.SaleInvoiceArray, JSON.stringify(this.saleDataArray));
    }
    getDraftData(){
      this.saleDataArray =  localStorage.getItem(Key_Name.SaleInvoiceArray) ? JSON.parse(localStorage.getItem(Key_Name.SaleInvoiceArray)) : [];
          console.log("data cjheck  23423 344 213 2345",this.saleDataArray);
          // console.log("data cjheck  23423 344 213 2346",this.saleDataArray[1].CustmerId);
 
    }
    onClickPrint(index){
    if(this.saleDataArray[index].itemNumber == 0){
      alert("No items to print");
      }
    }
    getPrintContent(pageSize : string , index){

      if (pageSize === PageSize.Size58) {
        return {
          pageSize: ThermalPrinterPageSize,
          pageOrientation: PageOrientation.portrait,
          pageMargins: [2, 10, 2, 10],
          content: [
            {
              text: 'Order',
              bold: true,
              fontSize: 14,
              alignment: 'center',
              decoration: 'underline',
              margin: [0, 0, 0, 10]
            },
            {
              margin: [0, 0, 0, 10],
              alignment: 'left',
              columns: [
  
                [
                  {
                    text: (this.saleDataArray[index].OrderNo == undefined || this.saleDataArray[index].OrderNo == '')  ? '' : ('Order/Table No: ' + this.saleDataArray[index].OrderNo) ,
                    style: 'smallText',
                    bold: true,
                  },
                  {
                    text: (this.saleDataArray[index].OrderDate == null || this.saleDataArray[index].OrderDate == '')  ? '' : ('Order Date: ' + this.datePipe.transform(new Date(this.saleDataArray[index].OrderDate), "mediumDate")) ,
                    style: 'smallText',
                    bold: true,
                  },
                  {
                    text: 'Date: ' + this.datePipe.transform(this.saleDataArray[index].draftDate, "medium"),
                    style: 'smallText',
                    bold: true,
                  },
                  {
                    text: 'Total Items: ' + this.saleDataArray[index].itemNumber,
                    style: 'smallText',
                    bold: true,
                  },
                ]
              ]
              },
              {
                style: 'smallText',
                bold: true,
                margin: [0, 10, 0, 0],
                columns: [
                  {
                    width: 20,
                    text: 'S.NO',
                    alignment: 'center',
    
                  },
                  {
                    width: '*',
                    text: 'ITEMS',
                    alignment: 'center',
                  },
                  {
                    width: 20,
                    text: 'QTY',
                    alignment: 'center',
    
                  },
                ]
                },
              this.getProductDetailsObject(pageSize , index),
          ],
          info: {
            title: 'smaket solutions',
            subject: 'Order',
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
            },
            tableA4Header: {
              bold: true,
              fontSize: 11,
              decoration: 'underline',
              // color:'#e0a848'
              margin: [3, 3],
              fillColor: '#f2dfd0',
              //  background:'#0f0'
            },
            rowTopMargin: {
              margin: [0, 5, 0, 0]
            },
            rowBottomMargin: {
              margin: [0, 0, 0, 5]
            }
  
          }
        }
      }else{
        return {
          // pageSize: ThermalPrinter80PageSize,
          pageMargins: [ 0, 0, 0, 0 ],
          pageOrientation: PageOrientation.portrait,
          // pageMargins: [2, 3, 2, 3],
          content: [
            {
              text: 'Order',
              bold: true,
              fontSize: 14,
              alignment: 'left',
              decoration: 'underline',
              margin: [80, 10, 0, 10]
            },
            {
              margin: [0, 0, 0, 0],
              alignment: 'left',
              columns: [
  
                [
                  {
                    text:  (this.saleDataArray[index].OrderNo == undefined || this.saleDataArray[index].OrderNo == '')  ? '' : ('Order/Table No: ' + this.saleDataArray[index].OrderNo) ,
                    fontSize: 10,
                    bold: true,
                    alignment: 'left',
                    margin: [5, 1, 0, 1],
                  },
                  {
                    text: (this.saleDataArray[index].OrderDate == null || this.saleDataArray[index].OrderDate == '')  ? '' : ('Order Date: ' + this.datePipe.transform(new Date(this.saleDataArray[index].OrderDate), "mediumDate")) ,
                    fontSize: 10,
                    bold: true,
                    alignment: 'left',
                    margin: [5, 1, 0, 1],
                  },
                  {
                    text: 'Date: ' + this.datePipe.transform(this.saleDataArray[index].draftDate, "medium"),
                    fontSize: 10,
                    bold: true,
                    alignment: 'left',
                    margin: [5, 1, 0, 1],
                  },
                  {
                    text: 'Total Items: ' + this.saleDataArray[index].itemNumber,
                    fontSize: 10,
                    bold: true,
                    alignment: 'left',
                    margin: [5, 1, 0, 1],
                  },
                ]
              ]
              },
              {
                style: 'smallText',
                bold: true,
                margin: [5, 10, 0, 0],
                columns: [
                  {
                    text: 'S.NO',
                    width: 25,
                    alignment: 'left',
                    bold: true,
                    
                  },
                  {
                    text: 'ITEMS',
                    width: 140,
                    alignment: 'center',
                    bold: true,
                  },
                  {
                    text: 'QTY',
                    width: 25,
                    alignment: 'right',
                    bold: true,
    
                  },
                ]
                },
              this.getProductDetailsObject(pageSize , index),
          ],
          info: {
            title: 'smaket solutions',
            subject: 'Order',
  
          },
          styles: {
            header: {
              fontSize: 12,
              bold: true,
              decoration: 'underline',
              alignment: 'center',
              margin: [1, 0, 0, 5],
            },
            smallHeader: {
              fontSize: 9,
              bold: true,
              margin: [1, 0, 0, 3],
  
            },
            smallText: {
              fontSize: 7,
            },
            amountText: {
              fontSize: 6,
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
  
              fontSize: 8,
              alignment: 'right',
              bold: true,
              margin: [0, 0, 1, 0]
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
            },
            tableA4Header: {
              bold: true,
              fontSize: 11,
             // decoration: 'underline',
              // color:'#e0a848'
              margin: [2, 2],
              fillColor: '#f2dfd0',
              //  background:'#0f0'
            },
            rowTopMargin: {
              margin: [0, 5, 0, 0]
            },
            rowBottomMargin: {
              margin: [0, 0, 0, 5]
            }
  
          }
        }
      }
    }
    getProductDetailsObject(pageSize: string , index) {
      const pro = [];
      if (pageSize === PageSize.Size58) {
        this.saleDataArray[index].productDetails.forEach((data, i) => {
          pro.push(


            {
              style: 'smallText',
  
              margin: [0, 5, 0, 0],
              columns: [
                {
                  width: 20,
                  alignment: 'center',
                  text:  i+1
                },
                {
                  width: '*',
                  alignment: 'center',
                  text: data.ProductName,
                },
                {
                  width: 20,
                  text: data.Quantity,
                  alignment: 'center',
                },
              
              ]}
          )
        });
        return {
          columns: [[
            ...pro
          ]]
        }
      } else{
        this.saleDataArray[index].productDetails.forEach((data, i) => {
          pro.push(


            {
              style: 'smallText',
  
              margin: [10, 5, 5, 0],
              columns: [
                {
                  width: 25,
                  alignment: 'left',
                  bold: true,
                   fontSize: 8,
                  text:  i+1
                },
                {
                  width: 140,
                    alignment: 'center',
                    bold: true,
                     fontSize: 8,
                  text: data.ProductName,
                },
                {
                  width: 25,
                  alignment: 'right',
                  bold: true,
                   fontSize: 8,
                  text: data.Quantity,
                },
              
              ]}
          )
        });
        return {
          columns: [[
            ...pro
          ]]
        }
      }
     
  
    }
    async printInvoice(pageSize: string, method: string, index) {
      const documentDefinition = await this.getPrintContent(pageSize , index);
      const pdfName:string = 'Order'+'.pdf';
  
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
    
  }