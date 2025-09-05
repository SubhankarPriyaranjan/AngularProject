import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {  FormGroup, } from '@angular/forms';
import { map} from 'underscore';
import { AllService, DataService, PagerService, LogService } from '../_services/index';
import { ProductDetails
    , LoginData,  OrganisationDetails
} from '../_models/index';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { HttpEventType } from '@angular/common/http';
import { Key_Name,  ROW_COUNT, PageNo, currency, ThermalPrinterPageSize, PageOrientation, LabelPrinterPageSize } from 'app/constants/AllConstrants';
import { SortPipe } from 'app/pipes';
import pdfMake from 'pdfmake/build/pdfmake';
import { DatePipe } from '@angular/common';
import { AddProductComponent } from './addProduct.component';
import { throwError } from 'rxjs';
@Component({
    moduleId: module.id,
    templateUrl: 'product.component.html',
    providers:[DatePipe],
})

export class ProductComponent implements OnInit {
    @ViewChild('productCloseBtn', { static: false }) productCloseBtn: ElementRef;
    @ViewChildren('uploadImgCloseBtn') uploadImgCloseBtn: QueryList<ElementRef>;
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    @ViewChild('addProductChildComRef', { static: true }) addProductChildComRef: AddProductComponent;
   
    public IsEdit = false;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    pager: any = {};
    // paged items
    prodDetails: ProductDetails[] = [];

    prodFilterData: ProductDetails[] = [];
    pagedItems: ProductDetails[];
    form: FormGroup;
    form1: FormGroup;
    logdata = new LoginData();
    message: any;
    fileUploadProgress: any
    pagerForPendingProd: any = {};
    pagedItemsForPendingProd: ProductDetails[];
    isLoading: boolean;
    mPageNo: number;
    setInterVar: any;
    IsSearchProduct: boolean;
    currency: currency;
    productDetailObj: ProductDetails = null;
    IsProgress: boolean;
    searchTerm:string;
    orgDetails: any;
    IsHsnCodeExist: boolean;
    IsProductDataAvailable:boolean;
    ProductCodeforDelete: string;
    IsGlobalProduct: boolean;
    ProducNameforDelete: string;
    constructor(
        private allservice: AllService,
        public dataserve: DataService,
        public rout: ActivatedRoute,
        private router: Router,
        private pagerService: PagerService,
        private logService: LogService,
        private functionUtil: FunctionUtils,
        private sortPipe: SortPipe,
        private datePipe: DatePipe,
    ) {

    }

  

    ngOnInit(): void {
        this.mPageNo = PageNo;
      this.IsProductDataAvailable = true;
        this.IsSearchProduct = false;
        this.GetproductbyOrgid();
        this.getOrgDetails();
        this.currency = FunctionUtils.getCurrency();
        //  this.model.ProductCode = '';
    }

   

    getOrgDetails() {
        this.isLoading= true;
        this.allservice.getOrgDetails().subscribe(
            data => {
                if (data != null) {
                    this.logService.log('ProductComponent', 'getOrgDetails()', 'onSuccess', data)
                    const orgDetails = Object.assign(new OrganisationDetails(data));
                    this.orgDetails = orgDetails;
                }else{
                    this.logService.warn('ProductComponent', 'getOrgDetails()', 'onSuccess', data)   
                }
                this.isLoading= false;
                return true;
            },
            error => {
                this.logService.error('ProductComponent', 'getOrgDetails()', 'onError', error);
                this.isLoading= false;
                return throwError(error);
            });
    }
   

 
  
 
    searchProduct() {

        if (!this.searchTerm) {
            this.IsSearchProduct = false;
            this.prodFilterData = this.prodDetails;
            //    this.filterApproveProducts = this.approvProdDetails;
            //      this.filterPendingProducts = this.pendingProdDetails;
        } else {
            let searchTerms = this.functionUtil.splitStringSearch(this.searchTerm).searchText;
            this.IsSearchProduct = true;
            this.prodFilterData = [];
            //    this.filterApproveProducts = [];
            //   this.filterPendingProducts = [];
            this.prodFilterData = this.prodDetails.filter((item) => {
                return (new RegExp(searchTerms, 'i').test(item.ProductCode) || new RegExp(searchTerms, 'i').test(item.Name) ||
                new RegExp(searchTerms, 'i').test(item.Product_CategoryName) 
                || new RegExp(searchTerms, 'i').test(String(item.ProductId)));
            });
            /*
            this.filterPendingProducts = this.pendingProdDetails.filter((item) => {
                return new RegExp(value, 'i').test(item.ProductCode) || new RegExp(value, 'i').test(item.Name);
            });
            */
        }
        if (!this.prodFilterData.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';
        this.setPage(1);
        //    this.setPageForPendingProd(1);
    }
    updateProdctList(){
        this.prodDetails = [...this.addProductChildComRef.prodDetails]
        this.prodFilterData = [...this.prodDetails];
        this.setPage(1);
        this.setInterVar = setTimeout(() => {
            this.prodDetails.map(data => {
                data.IsNewProduct = false;
            });
            this.prodDetails = this.sortPipe.transform(this.prodDetails, "asc", "Name");
            this.prodFilterData = [...this.prodDetails];
            this.logService.log('ProductComponent', 'getOrgProductDetailsById()', 'after sorting productFilter data in local array-', this.prodFilterData);
            const pageNo = this.pager.currentPage || 1;
            this.setPage(pageNo);
            clearInterval(this.setInterVar);
        }, 60000);

    }
 
    GetproductbyOrgid(pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1) {
            this.isLoading = true;
            this.prodDetails = this.prodFilterData = [];
            this.message = this.stringUtility.loadingMessage;
        }
        this.allservice.GetproductbyOrgid(pageNumber, rowCount).subscribe(
            data => {
                if (data.length > 0) {
                    this.logService.log('ProductComponent', 'GetproductbyOrgid()', 'onSuccess', ' product data-', data)
                    const proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new ProductDetails(item));
                        }
                    });
                    this.prodDetails = [...this.prodDetails, ...proarry];
                    this.message = '';
                         this.prodDetails = this.sortPipe.transform(this.prodDetails, "asc", "Name");
                         this.addProductChildComRef.prodDetails = [...this.prodDetails];
                    if (!this.IsSearchProduct) {
                        this.prodFilterData = [...this.prodDetails];
                        const pageNo = this.pager.currentPage || 1;
                        this.setPage(pageNo);
                    }
                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.GetproductbyOrgid(this.mPageNo, ROW_COUNT);
                    } else {
                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }
                    //  this.onChangeProductCode();

                } else {
                    this.logService.warn('ProductComponent', 'GetproductbyOrgid()', 'onSuccess product data is empty')
                    this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.error('ProductComponent', 'GetproductbyOrgid()', 'onError()', 'error-details-', error);
                if (pageNumber === 1) {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.message= this.stringUtility.errorMessage;
                  }else
                  this.message = '';
                this.isLoading = false;
                return throwError(error);
            });
    }

    setPage(page: number) {
        if (this.prodFilterData.length) {
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.prodFilterData.length, page);
        this.pagedItems = this.prodFilterData.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }
    /*
    setPageForPendingProd(page: number) {
        this.pagerForPendingProd = this.pagerService.getPager(this.filterPendingProducts.length, page, 3);
        this.pagedItemsForPendingProd = this.filterPendingProducts.slice(this.pagerForPendingProd.startIndex, this.pagerForPendingProd.endIndex + 1);

    }
    */
    OpenProdEdit(data) {
        data.IsVisible = true;
    }

    CloseEdit(data) {
        data.IsVisible = false;
    }
    onSelectProduct(data){
        this.addProductChildComRef.onSelectProduct(data);
    }
    onAddStock(data){
        this.addProductChildComRef.onAddStock(data);
    }


    SetupSearchProductModel() {
    //    this.addProductChildComRef.SetupSearchProductModel(true);
       this.addProductChildComRef.openAddProductModal(); // changes done to temp hide LookUp
    }
   

    onUploadImage(fileData: File, productId: string) {
        this.IsProgress = true;
        this.allservice.UploadProductImage(fileData, productId)
            .subscribe(events => {

                switch (events.type) {
                    case HttpEventType.UploadProgress: {
                        this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
                        break;
                    }
                    case HttpEventType.Response: {
                        this.IsProgress = false;
                        this.fileUploadProgress = '';
                        // alert('SUCCESS !!');
                        this.uploadImgCloseBtn.forEach(ele => {
                            if (ele && ele.nativeElement)
                                ele.nativeElement.click();
                        })

                        this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
                        this.IsSearchProduct = false;
                        this.GetproductbyOrgid();
                        break;
                    }

                }
            },
                error => {
                    this.fileUploadProgress = this.stringUtility.errorMessage;
                    this.IsProgress = false;
                    this.logService.error('ProductComponent', 'onUploadImage', 'error inside upload image', error, error.status)
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.error.error);
                    }
                    return throwError(error);

                });
    }
    onLongPressProductImage(index) {
        if(!this.pagedItems[index].IsVerified)
        this.pagedItems[index].IsDbClick = !this.pagedItems[index].IsDbClick;
        else
        alert('Global Product is not editable');
    }  

    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
    }
    openProductDetailModal(data: ProductDetails) {
        this.productDetailObj = null;
        this.productDetailObj = {...data};
    }

    printQrCode(data: string) {
        alert('Printing QR Code is not supported.');
        // const documentDefinition = this.getQrCodeContent(data);
        // pdfMake.createPdf(documentDefinition).print();
    }
    getQrCodeContent(qrContent: string) {
        return {
            pageSize: ThermalPrinterPageSize,
            pageOrientation: PageOrientation.portrait,
            content: [

                {
                    qr: qrContent,
                    fit: 100,
                    alignment: 'center',
                },
                {
                    alignment: 'center',
                    text: qrContent,
                    fontSize: 10,
                    bold: true,
                    margin: [0, 8, 0, 0]

                }


            ]
        }
    }
    printBarCode(data) {
        this.dataserve.productDetailObj = data;
        this.router.navigate(['../saGenerateBarCode'], { relativeTo: this.rout });
    }


    // single level

    // printBarCode(data) {
    //     const documentDefination = {
    //         pageSize: LabelPrinterPageSize,
    //         pageOrientation: PageOrientation.portrait,
    //         content: [
    //             {
    //                 text: this.orgDetails.Name,
    //                 fontSize: 5,
    //                 alignment: 'center',
                 
    //                 // margin: [0, 0, 0, 0],
    //             },
    //             {
    //                 text: data.Name,
    //                 fontSize: 5,
    //                 alignment: 'center',
                 
    //                 // margin: [0, 0, 0, 0],
    //             },
    //             {
    //                 image: this.functionUtil.textToBase64Barcode(data.ProductCode),
    //                 fontSize: 5,
    //                 alignment: 'center',
    //                 // width: 120,
    //                 width: 40,
    //                 // margin: [0, 0, 0, 0],
    //             },
    //             {
    //                 text: 'MRP: '+ this.currency + data.SellPrice.toFixed(2),
    //                 fontSize: 5,
    //                 alignment: 'center',
    //                 // width: 120,
    //                 // margin: [0, 0, 0, 0],
    //             }
    //         ]
    //     };
    //     pdfMake.createPdf(documentDefination).print();
    // }
    getProductDetailsObject(data){
        let pro = []
        if(data === 'qrCode'){
        this.prodDetails.forEach((prod,i)=>{
            pro.push({
          columns:[
              [
                  {
                    text:i+1+'. '+prod.Name,
                    
                  },
              {
                  columns:[
                     
             
              {
                  width:100+'%',
                  alignment: 'center',
                  columns:[
                    [
                        {
                            qr: prod.ProductCode,
                          //  fit: 100,
                            alignment: 'center',
                        },
                        {
                            alignment: 'center',
                            text: prod.ProductCode,
                            fontSize: 10,
                            bold: true,
                            margin: [0, 8, 0, 10]
        
                        }
                    ]
                ]
    
               
              },
            ]},
          ] ]     
            });
        });
    }else{
        this.prodDetails.forEach((prod,i)=>{
            pro.push({
          columns:[
              [
                  {
                    text:i+1+'. '+prod.Name,
                    
                  },
              {
                  columns:[
                      {
                  width:100+'%',
                  alignment: 'center',
                  columns:[
                      {
                    
                         image: this.functionUtil.textToBase64Barcode(prod.ProductCode),
                         fontSize: 12,
                         alignment: 'center',  
                      }

                  ],
               
              },
             
             
            ]},
          ] ]     
            });
        });  
    }
return{
    columns:[[
            ...pro
    ]
    ]
    
}
    }

async getProductPdfContent(data) {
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
            text: 'Products Code',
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
                    margin:[0,0,10,0],
                    columns: [[
                       // await this.getOrgLogoImage(printType),
                       {
                        text:this.orgDetails.Name,
                        bold: true,
                        fontSize:14,
                        decoration:'underline',
                       },
                        {
                            columns: [{
                                text: (this.orgDetails.Address.Address1 ? this.orgDetails.Address.Address1 + ', ' : '')
                                + (this.orgDetails.Address.Address2 ? this.orgDetails.Address.Address2 + ', ' : '')
                                + (this.orgDetails.Address.CityName ? this.orgDetails.Address.CityName + ', ' : '')
                                + (this.orgDetails.Address.DistrictName ? this.orgDetails.Address.DistrictName + ', ' : '')
                                + (this.orgDetails.Address.StateName ? this.orgDetails.Address.StateName + ', ' : '')
                                + (this.orgDetails.Address.Pin ? this.orgDetails.Address.Pin + ', ' : ''),
                                // + this.orgDetails.Address.Address2 + ', ' + this.orgDetails.Address.CityName + ', ' + this.orgDetails.Address.DistrictName + ', ' + this.orgDetails.Address.StateName + ', ' + this.orgDetails.Address.Pin,
                                width: 250,
                            },],
                        },
                        {
                            text: 'Contact: '+this.orgDetails.Phone,
                        },
                        {
                            columns: [
                                {
                                    text: 'eMail: '+this.orgDetails.EmailId,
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
                            
                               
                            ]]
                        },


                    ]
                }

            ]
        },
        this.getProductDetailsObject(data),


       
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
            smallText:{
                fontSize:10,
            },
            footerStyle:{
                fontSize: 8,
                bold:true,
              },
           
        }
    }

}

async generateProductCodePdf(data) {
    if (this.orgDetails) {
        const documentDefinition = await this.getProductPdfContent(data);

       
    pdfMake.createPdf(documentDefinition).open();
                

    } else {
        alert('Some error occurs, Please try after some time');
    }

}
onDeleteProduct(){
    this.allservice.DeleteProduct(this.ProductCodeforDelete, this.ProducNameforDelete).subscribe(
        data => {
            this.logService.warn('ProductComponent', 'onDeleteProduct()', 'onSuccess ', data)
            this.alertUtility.successAlert(Key_Name.DELETEPRODUCT);
            this.GetproductbyOrgid();
            this.searchProduct();
            return true;
        },
        error => {
            this.logService.error('ProductComponent', 'onDeleteProduct()', 'onError()', 'error-details-', error);
            return throwError(error);
        });
}
onSetDeleteProduct(c){
    this.ProductCodeforDelete =  ''+c.ProductCode;
    this.ProducNameforDelete =  ''+c.Name;
    this.IsGlobalProduct = c.IsVerified;
}
    ngOnDestroy() {
      
        this.uploadImgCloseBtn.forEach(eleRef => {
            this.functionUtil.closeModal(eleRef)
        });
        this.functionUtil.closeModal(this.productCloseBtn);
        
    }

}
