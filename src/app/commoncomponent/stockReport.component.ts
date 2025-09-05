import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FunctionUtils, StringUtility } from 'app/Utils';
import { Common, InventoryDetails, MultiIndustryTypes, OrganisationDetails, stockProductDetails, StockReport } from 'app/_models';
import { AllService, LogService } from 'app/_services';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import pdfMake from 'pdfmake/build/pdfmake';
import {  currency, PageOrientation, Key_Name } from 'app/constants/AllConstrants';

@Component({
    moduleId: module.id,
    templateUrl: 'stockReport.component.html',
    providers: [DatePipe]
  
  })
  export class StockReportComponent implements OnInit {
    today: Date;
    searchTerm: string;
    stockReportDetails : StockReport[] = [];
    stockProductDetails : stockProductDetails[] = [];
    orgDetails: OrganisationDetails = null;
    message: string;
    stringUtility = new StringUtility();
    isLoading: boolean;
    sortOrder: string = 'ASC';
    currency: currency;
    IsIndTypeJewellery : boolean; 
    common:Common[];
    BrandNameData: MultiIndustryTypes[];
    filterBrandNamData: MultiIndustryTypes[];
    SelectedBrandName: string[];
    IsSelectBrandNameSearch: boolean;
    brandnamefilterInventoryItems: InventoryDetails[] = [];
    brandnamesearchTerm: string = '';
    SelectedBrandNameSearchTerm:string;

    constructor(
      private AllServices: AllService,
      private logService: LogService,
      private functionUtil: FunctionUtils,
      private datePipe: DatePipe,
    )
    { }
    ngOnInit() {
      this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
      this.today = new Date(); 
      this.searchTerm = '';
      this.getStockDetails();
      this.getOrgDetails();
      this.currency = FunctionUtils.getCurrency();
      this.getIndustryTpe();
      this.SelectedBrandNameSearchTerm = '';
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

    getColor(status){ 
         if(status === 'HighStock'){
          return 'green';
         }else if(status === 'LowStock'){
          return 'yellow';
         }else{
          return 'red';
         }
    }

    getStockDetails() {
      this.message = this.stringUtility.loadingMessage;
      // this.isLoading = true;
      this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
      this.SelectedBrandNameSearchTerm = this.SelectedBrandName && this.SelectedBrandName.length > 0 ? this.SelectedBrandName.join(',') : '';
      this.AllServices.getStockDetails(this.searchTerm, this.sortOrder, this.SelectedBrandNameSearchTerm).subscribe(
        data => {
          this.stockReportDetails = this.stockProductDetails = [];
            this.logService.log('StockReportComponent', '  getStockDetails()', 'onSuccess', data)
            const proarry = [];
            map(data, function (item, i) {
              if (item) {
                proarry.push(new StockReport(item));
              }
            });
            if (proarry[0].stockProductDetails.length > 0) {
            this.message = '';
            this.stockReportDetails = proarry;        
            this.stockProductDetails = proarry[0].stockProductDetails
            this.logService.log('StockReportComponent', '  getStockDetails()', 'Stock details', this.stockReportDetails)
           
          } else {
            this.stockReportDetails = [];
            this.message = this.stringUtility.unAvailableMessage;
            this.logService.warn('StockReportComponent', 'getStockDetails()', 'onSuccess', data)
          }
          this.isLoading = false;
          return true;
        },
        error => {
          this.isLoading = false;
          this.message = this.stringUtility.errorMessage;
          this.logService.error('StockReportComponent', 'StockReportComponent()', 'onError', error)
          return throwError(error);
        });
    }

    async exportStockReport(){
      if(!(this.orgDetails && this.stockProductDetails)) return false;
      
      const documentDefinition = await this.getReportContent();
      
      pdfMake.createPdf(documentDefinition).download('StockSummary-Report.pdf');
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
          text: 'Stock Summary Report',
          bold: true,
          fontSize: 16,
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
                 
                    {
                      columns:[
                        {
                          width:50+'%',
                          alignment:'right',
                          text: 'Total Stock Value : '
                        },
                        {
                          width:50+'%',
                          bold:true,
                          alignment:'right',
                          text:this.currency + this.stockReportDetails[0].totalStockValue.TotalStockValue.toFixed(2),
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
          text:(this.stockProductDetails
            && this.stockProductDetails.length)?'Stock Summary':null,
          bold:true,
          decoration:'underline',
          fontSize:16,
          margin:[0,20,0,5]
        },
        {
          table: {
            style: 'table',
  
            widths:(this.stockProductDetails
              && this.stockProductDetails.length)?
               this.colArrStockRprt() : [1],
            body:(this.stockProductDetails
              && this.stockProductDetails.length)? this.getStockProductDetailsObject():[''],
  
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
    colArrStockRprt(){
     return this.IsIndTypeJewellery ? 
       [3 + '%', 18 + '%', 18 + '%', 6 + '%', 7 + '%', 10 + '%', 18 + '%', 20 + '%', ]  : 
       [3 + '%', 20 + '%', 20 + '%', 7 + '%', 10 + '%', 20 + '%', 20 + '%', ] ;
    }

    getStockProductDetailsObject(){  
        let pro = [];
        this.stockProductDetails.forEach((data, i) => {
          pro.push(
            [
              {
                text: i + 1,
                style: 'tableBody'
              },
              {
                text: data.ProductName,
                style: 'tableBody'
              },
              {
                text: data.ProductCode,
                style: 'tableBody',
    
              },
  
              ...(this.IsIndTypeJewellery ? [{ text: data.Net_weight+","+data.Gross_weight , style: 'tableBody' }] : []),
              {
                text: data.StockQuantity,
                style: 'tableBody'
              },
              {
                text: data.LowStock_Levels,
                style: 'tableBody'
              },
              {
                text: data.LowStockStatus ? data.LowStockStatus : 'In-Stock',
                style: 'tableBody'
              },
              {
                text: this.currency + data.StockValue.toFixed(2),
                style: 'tableBody'
              },
              
            ]
          )
        });

        const headers =[
            { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Product Name', style: 'tableHeader', fontSize: 10 },
            { text: 'Product Code', style: 'tableHeader' },{ text: 'Qty', style: 'tableHeader' }, 
            { text: 'Low Stock Level', style: 'tableHeader' }, { text: 'Stock Status', style: 'tableHeader' },
            { text: 'Stock Value', style: 'tableHeader' },];
            this.IsIndTypeJewellery ? 
            headers.splice(3, 0,{ text: 'Nt Wt/Gr Wt', style: 'tableHeader' }, ) : headers;
       
            return [headers, ...pro];
      
    }
    getIndustryTpe() {
      this.AllServices.getIndustryType().subscribe(
        data => {
          this.common = data;
          if(data.length){
              this.getManufactureByIndustry(this.common[0].Id);
          }
      });
    }
    getManufactureByIndustry(id: number) {
      this.BrandNameData =[];
      this.AllServices.getManufacturebyInd(id).subscribe(
      data => {
        this.BrandNameData =[]
        this.BrandNameData  = data.map(item => new MultiIndustryTypes(item));      
        this.filterBrandNamData = [...this.BrandNameData];
      });
    }
    onSelectBrandName(data: MultiIndustryTypes, event: any) {
      this.SelectedBrandName = [];
      data.IsSelected = event.target.checked;
      this.BrandNameData.forEach(data => {
          if (data.IsSelected)
              this.SelectedBrandName = [...this.SelectedBrandName, data.Name]
      });
      this.getStockDetails();
    }
    toggleBrandNameSearchBox(){
      this.IsSelectBrandNameSearch = !this.IsSelectBrandNameSearch;
    }
    SearchBrandname(){
      if (!this.brandnamesearchTerm) {
        this.filterBrandNamData =  this.BrandNameData;
      }else {
        let searchTerms = this.functionUtil.splitStringSearch(this.brandnamesearchTerm).searchText;
        this.filterBrandNamData = [];
        this.filterBrandNamData = this.BrandNameData.filter((item) => {
            return new RegExp(searchTerms, 'i').test(item.Name)
        });
      }
    }
    clearBrandnameData(){
      this.SelectedBrandName = [];
      this.getStockDetails();
      this.brandnamesearchTerm = ''
    }
  }