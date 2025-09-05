import { Component, OnInit, ViewChildren, QueryList, ElementRef, ViewChild } from '@angular/core';
import { AllService, PagerService, LogService } from 'app/_services';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { Common, InventoryDetails,  InventoryDetailsWithTotal,  InventoryJewelleryDetails,  InventoryWarehouseDetails,  MultiIndustryTypes,  OpeningStBatchNumberDetails,  OpeningStock,  OrganisationDetails, Warehouse } from 'app/_models';
import { map } from 'underscore';
import { ROW_COUNT, PageNo, currency, PageOrientation, Key_Name, Inventory_Status_Code } from 'app/constants/AllConstrants';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';
import { Subscription, throwError } from 'rxjs';
import { SortPipe } from 'app/pipes';
import { BatchNumber_Details} from 'app/_models/poInvoice';
import { FormBuilder } from '@angular/forms';

@Component({
    moduleId: module.id,
    templateUrl: 'inventorymanagement.component.html',
    providers:[DatePipe]
})

export class InventoryManagementComponent implements OnInit {
    @ViewChild('auditCloseBtn', { static: true }) auditCloseBtn: ElementRef; 
    @ViewChildren('inventoryCloseBtn') inventoryCloseBtn: QueryList<ElementRef>;
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    @ViewChild('stockupdateModalCloseBtn', { static: true }) stockupdateModalCloseBtn: ElementRef; 
    @ViewChild('BatchIdInput', { static: false }) BatchIdInput: ElementRef;
    @ViewChild('BatchIdMfgDate', { static: false }) BatchIdMfgDate: ElementRef;
    @ViewChild('BatchIdExpDate', { static: false }) BatchIdExpDate: ElementRef;
    isLoading:boolean;
    hideMe: {};
    private stringUtility = new StringUtility();
    private alertUtility = new AlertUtility();
    message: string;
    inventoryDetails: InventoryDetails[] = [];
    inventoryDetailsWithTotal: InventoryDetailsWithTotal[] = [];
    SelectedInventoryDetails: InventoryDetails[] = [];
    pager: any = {};
    pagedItems: InventoryDetails[];
    filterInventoryItems: InventoryDetails[] = [];
    mPageNo: number;
    IsUpdate: boolean;
    IsSearchInventory: boolean;
    currency: currency;
    searchTerm:string;
    orgDetails: OrganisationDetails = null;
    openingStockModel = new OpeningStock();
    IsStockAdd: boolean;
    getInventorySubscription:  Subscription;
    Flag_longPressInventory:boolean = false;
    productBatchNoObj = new OpeningStBatchNumberDetails();

    // 
    totalStockValue : number =0;
    stockValue : number =0;
    outOfStockValue : number =0;
    flagHint : boolean = false;
    IsIndTypeJewellery : boolean;
    IsLenthWidthColShow : boolean;
    JewelleryData:InventoryJewelleryDetails[]=[] 
    SelectedprodbatchDetails: BatchNumber_Details[] = [];
    IsShowBatchIdDetails: boolean;
    productSelectedStock: number;
    showModalReduceStock: boolean;
    IsRestrictMode:boolean;
    common:Common[];
    BrandNameData: MultiIndustryTypes[];
    filterBrandNamData: MultiIndustryTypes[];
    SelectedBrandName: string[];
    IsSelectBrandNameSearch: boolean;
    brandnamefilterInventoryItems: InventoryDetails[] = [];
    brandnamesearchTerm:string;
    
    constructor(
        private AllService: AllService,
        private pagerService: PagerService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private datePipe: DatePipe,
        private sortPipe: SortPipe,
    ) {
    }


    ngOnInit() {
        this.SelectedBrandName = [];
        this.IsLenthWidthColShow = localStorage.getItem(Key_Name.IsLenthWidthColShow)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsLenthWidthColShow))):false;
        this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
        this.IsRestrictMode=localStorage.getItem(Key_Name.IS_STRICT_MODE)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IS_STRICT_MODE))):false;
        this.mPageNo = PageNo;
        this.hideMe = {};
        this.message = '';
        this.IsSearchInventory = false;
       this.getInventory();
       this.currency = FunctionUtils.getCurrency();
       this.getOrgDetails();
       this.showModalReduceStock = false;
       this.getIndustryTpe();
    }

    getInventory(pageNumber = PageNo, rowCount = ROW_COUNT,sortOrder='desc') {
        this.isLoading = true;
        if (pageNumber === 1) {
            this.inventoryDetails =this.filterInventoryItems = this.inventoryDetailsWithTotal =[];
            this.message = this.stringUtility.loadingMessage;
        }
        this.getInventorySubscription= this.AllService.GetInventory(pageNumber,rowCount,sortOrder).subscribe(
            data => {
                this.logService.log('InventoryManagementComponent', 'getInventory()','onSuccess',data)
                if (data.length > 0) {
                    let proarry = [];
                    const proar = [];
                    map(data, function (item, i) {
                        if (item) {
                            proar.push(new InventoryDetailsWithTotal(item));
                        }
                    });
                    this.inventoryDetailsWithTotal = proar;
                    this.stockValue = this.inventoryDetailsWithTotal[0].Total_StockValue;
                    this.outOfStockValue = this.inventoryDetailsWithTotal[0].TotalOutofStockValue;
                    this.totalStockValue = this.stockValue + this.outOfStockValue;
                     if(proar[0].InventoryDetails.length > 0){
                    proarry = proar[0].InventoryDetails;
                    proarry.map(prod =>{
                        const noOfUnitPerPacket = prod.NoOfUnitPerPacket;
                        prod.WarehouseDetails.map(warehousePro =>{
                            warehousePro.PackedSalePrice = warehousePro.Sale_Price * noOfUnitPerPacket;
                            warehousePro.PackedSalePrice = FunctionUtils.roundDecimal(warehousePro.PackedSalePrice,2);
                            warehousePro.BatchLotNos.map(batchwarehousePro =>{
                               if( batchwarehousePro.Batch_WarehouseId == 0){
                                warehousePro.IsShowBar = true;
                               }
                            })  
                        })
                    })
                    
                    this.inventoryDetails = [...this.inventoryDetails,...proarry];
                    this.inventoryDetails.map(data1 =>{
                        data1.StatusCode = this.functionUtil.getInventoryStatusCode(data1.TotalQuantity_Available,data1.TotalQuantity_inTransit);
                    });
                    if(this.Flag_longPressInventory){
                        this.totalStockValue = this.outOfStockValue = this.stockValue = 0;
                        this.SelectedInventoryDetails.forEach(data =>{
                           const index =  this.inventoryDetails.findIndex(a => a.ProductCode === data.ProductCode);
                           if(index >= 0)
                           this.inventoryDetails[index].IsSelectedCheckBox = data.IsSelectedCheckBox;
                           this.onSelectOneCheckbox(this.inventoryDetails[index]);
                        })
                    }

                  //  this.inventoryDetails.sort(this.functionUtil.sortProductByStatusAndName);
                    this.logService.log('InventoryManagementComponent', 'getInventory()','inventory details in local array-',this.inventoryDetails)
                  if(!this.IsSearchInventory){
                    this.filterInventoryItems = [...this.inventoryDetails];
                    const pageNo = this.pager.currentPage || 1;
                    this.setPage(pageNo);
                  }else
                    this.SearchInventoryItems();
                  
                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.getInventory(this.mPageNo, ROW_COUNT);
                    } else {
                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }
                   
                } else {
                    this.logService.warn('InventoryManagementComponent', 'getInventory()','inventory data is empty ')
                    this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                }}else {
                    this.logService.warn('InventoryManagementComponent', 'getInventory()','total inventory data is empty ')
                    this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.isLoading = false;
                this.logService.error('InventoryManagementComponent', 'getInventory()','onError()',error)
                if (pageNumber === 1) {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.message= this.stringUtility.errorMessage;
                  }else
                  this.message = '';
                return throwError(error);
            });


    }
    onFilterInventory(sortOrder:string,sortColumn='TotalQuantity_Available'){
        this.inventoryDetails = this.sortPipe.transform(this.inventoryDetails,sortOrder,sortColumn);
        this.filterInventoryItems = [...this.inventoryDetails];
        const pageNo = this.pager.currentPage || 1;
        this.setPage(pageNo);
      
    }
    
    SearchInventoryItems() {
        const inventoryData = (this.SelectedBrandName.length > 0) ? [...this.brandnamefilterInventoryItems] : [...this.inventoryDetails];
        if (!this.searchTerm) {
            this.IsSearchInventory = false;
            this.filterInventoryItems = inventoryData;
        } else {
            let searchTerms = this.functionUtil.splitStringSearch(this.searchTerm).searchText;
            this.IsSearchInventory = true;
            this.filterInventoryItems = [];
            this.filterInventoryItems = inventoryData.filter((item) => {
                return new RegExp(searchTerms, 'i').test(item.ProductName) || new RegExp(searchTerms, 'i').test(item.ProductCode);
            });
        }
        if(!this.filterInventoryItems.length){
            this.message = this.stringUtility.unAvailableMessage;
        }else
        this.message = '';
        if (this.SelectedBrandName.length > 0) {
            this.filterByBrandName(this.SelectedBrandName);
          }
          const pageNo = this.pager.currentPage || 1;
         this.setPage(pageNo);
    }


    setPage(page: number) {
        if(this.filterInventoryItems.length){
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.filterInventoryItems.length, page);
        this.pagedItems = this.filterInventoryItems.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }

    getStatusClasses(statusCode:number):string{
     return   (this.functionUtil.getInventoryStatusClass(statusCode)).statusClass;
    }

    readMore(index){
        this.functionUtil.readMore(index,this.readMoreDiv,this.detailDiv);
        
    }
    onUpdateInventory(){
        this.IsUpdate = true;
    }
    onClickHint(e){
        this.flagHint = !this.flagHint;
    }
    onSubmitConfirmation(){
        this.IsUpdate = false;
    }

    getOrgDetails() {
        this.AllService.getOrgDetails().subscribe(
            data => {
                if (data != null) {
                    this.logService.log('InventoryManagementComponent', 'getOrgDetails()', 'onSuccess', data)
                    const orgDetails = Object.assign(new OrganisationDetails(data));
                    this.orgDetails = orgDetails;
                }else{
                    this.logService.warn('InventoryManagementComponent', 'getOrgDetails()', 'onSuccess', data)   
                }
                return true;
            },
            error => {
                this.logService.error('InventoryManagementComponent', 'getOrgDetails()', 'onError', error)
                return throwError(error);
            });
    }
    preAddOpeningStock(){
        this.productSelectedStock = (this.productSelectedStock)?this.productSelectedStock:0;
        (this.productSelectedStock < this.openingStockModel.OpeningSt && !this.IsStockAdd )?this.showModalReduceStock = true:this.AddOpeningStock();
    }
    closeModalReduceStock(){
        this.showModalReduceStock = false;
        this.openingStockModel.OpeningSt = 0;
    }
    onChangeStockQty(){
        this.openingStockModel.OpeningSt = FunctionUtils.roundDecimal(this.openingStockModel.OpeningSt,3);
    }
    onAddStock(data:InventoryDetails,IsStockAdd=true){
        this.logService.log('InventoryManagementComponent', 'onAddStock()', 'prod detail-', data);
        this.openingStockModel=new OpeningStock;
        this.openingStockModel.ProductName=data.ProductName;
        const prodDetails = {...data};
        this.openingStockModel.ProductID=prodDetails.ProductId;
        this.productSelectedStock = prodDetails.TotalQuantity_Available;
        this.IsStockAdd = IsStockAdd;
        this.SelectedprodbatchDetails  = [];
        prodDetails.WarehouseDetails.forEach(data =>{ this.SelectedprodbatchDetails.push(...data.BatchLotNos)})       
        this.IsShowBatchIdDetails = false;
        this.showModalReduceStock = false;
      }
      OnChangeShowBatchData(){
        this.IsShowBatchIdDetails = !this.IsShowBatchIdDetails
      }
      onSelectBatchId(batch:BatchNumber_Details,index,IsStockAdd=true){
        const SelectedBatchData:BatchNumber_Details = batch
        this.IsStockAdd = IsStockAdd;
        this.IsShowBatchIdDetails = false;
        this.productSelectedStock  = batch.PurchaseDetail_Quantity;
        this.openingStockModel.OpeningSt = 0;
        this.productBatchNoObj.BatchnoLotNo = batch.BatchnoLotNo;
        this.productBatchNoObj.Id = batch.Id;
      }

      onCancelStockUpdate(){
        this.openingStockModel=new OpeningStock();
        this.productBatchNoObj = new OpeningStBatchNumberDetails();

      }
      onLongPressInventoryList(){
        this.Flag_longPressInventory = !this.Flag_longPressInventory;
        this.SelectedInventoryDetails = [];
        this.stockValue = this.Flag_longPressInventory ? 0 : this.inventoryDetailsWithTotal[0].Total_StockValue;
        this.outOfStockValue = this.Flag_longPressInventory ? 0 : this.inventoryDetailsWithTotal[0].TotalOutofStockValue;
       this.totalStockValue = this.stockValue + this.outOfStockValue;
       this.pagedItems.forEach(data =>{
        data.IsSelectedCheckBox = this.Flag_longPressInventory ? data.IsSelectedCheckBox : false;
       })
      }
      onSelectOneCheckbox(data){
        if(data.IsSelectedCheckBox){
            const index = this.SelectedInventoryDetails.findIndex(a => a.ProductCode === data.ProductCode) 
            if(index >= 0){
                this.SelectedInventoryDetails[index].Product_Stock_Value = data.Product_Stock_Value;
    }else {
        this.SelectedInventoryDetails.push(data);
    }
        data.StatusCode === Inventory_Status_Code.OutOfStock ? this.outOfStockValue += data.Product_Stock_Value : this.stockValue += data.Product_Stock_Value;
        }else{
            this.SelectedInventoryDetails.splice(this.SelectedInventoryDetails.findIndex(a => a.ProductCode === data.ProductCode) , 1);
            data.StatusCode === Inventory_Status_Code.OutOfStock ? this.outOfStockValue -= data.Product_Stock_Value : this.stockValue -= data.Product_Stock_Value;
        }
        this.totalStockValue = this.outOfStockValue + this.stockValue;
      }
    AddOpeningStock() {
        this.isLoading = true;
        this.openingStockModel.OpeningSt=(this.IsStockAdd)?this.openingStockModel.OpeningSt:(-this.openingStockModel.OpeningSt);
        this.productBatchNoObj.BatchwiseOpStQty = this.openingStockModel.OpeningSt;
        this.openingStockModel.batchLotNoProd.push(this.productBatchNoObj);
        this.logService.log('AddProductComponent', 'AddOpeningStock()', 'add opening stock model data', this.openingStockModel);
          this.AllService.addOpeningStock(this.openingStockModel).subscribe(
            data => {
              this.isLoading = false;
              this.logService.log('AddProductComponent', 'AddOpeningStock()', 'on success', 'data-', data)
           //   this.IsOpeningStockModal = false;
              this.alertUtility.successAlert(Key_Name.SUBMIT);
              this.functionUtil.closeModal(this.stockupdateModalCloseBtn);
              this.openingStockModel= new OpeningStock();              
              this.inventoryDetails=this.filterInventoryItems=[];
              const pageNo = this.pager.currentPage || 1;
              this.setPage(pageNo);
              if(this.getInventorySubscription)
              this.getInventorySubscription.unsubscribe();
              this.mPageNo=1;
              this.getInventory(1);
              this.productBatchNoObj = new OpeningStBatchNumberDetails();
              return true;
            },
            error => {
              this.isLoading = false;
              this.logService.error('AddProductComponent', 'AddOpeningStock()', 'on error-', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
              return throwError(error);
            });
        document.getElementById("closeaddStockPopUp").click();
      }

    getProductDetailsObject(inventoryDetails){
        const pro = [];
      if(inventoryDetails && inventoryDetails.length )
      inventoryDetails.forEach((data, i) => {
            const pro1 = []
            data.WarehouseDetails.forEach(Warehouse =>{
                if(Warehouse.WarehouseName && Warehouse.RackName)
                pro1.push(
                    {
                        columns:[
                            {
                                text:Warehouse.WarehouseName,
                                width:60+'%'
                            },
                            {
                                text:Warehouse.RackName,
                                width:20+'%'
                            },
                            {
                                text:Warehouse.Rack_Row,
                                width:10+'%'
                            },
                            {
                                text:Warehouse.Rack_Column,
                                width:10+'%'
                            }
                        ]
                    }
                )                 
            })
          
            pro.push(
                [

                    {
                        text: i + 1 + '.',
                        style:'smallText',

                    },
                    {

                        columns:[[
                            {
                                text: data.ProductName,
                                style:'smallText',
                            },
                            {
                                text:(data.HSNCode)?('HSNCode: '+data.HSNCode):'',
                                style:'smallText'
                            },
                            {
                                columns:[
                                    {
                                    text: ((pro1.length)?'Warehouse':''),
                                    bold:true,
                                    width:60+'%'
                                    },
                                    {
                                        text:((pro1.length)?'Rack':''),
                                        bold:true,
                                        width:20+'%'
                                    },
                                    {
                                        text:((pro1.length)?'Row':''),
                                        bold:true,
                                        width:10+'%'
                                    },
                                    {
                                        text:((pro1.length)?'Col':''),
                                        bold:true,
                                        width:10+'%'
                                    }

                                ]
                            },
                            ...pro1
                          
                        ]]
                        

                    },
                    {
                        text: data.ProductCode,
                        fontSize:8
                    },
                   
                    {
                        text: data.GSTPercentage + '%',
                        style:'smallText',
                    },
                   
                    {
                        text: data.Total_Packed_Quantity + ':' + data.Total_Loose_Quantity,
                        style:'smallText',
                    },

                    {
                        text: data.TotalIntransit_Packed_Quantity + ':' + data.TotalIntransit_Loose_Quantity,
                        style:'smallText',
                    },
                    {
                        text: this.currency + data.Product_Stock_Value.toFixed(2) ,
                        style:'smallText',
                    },
                   
                    {
                        text: (this.functionUtil.getInventoryStatusClass(data.StatusCode)).status,
                        background:(this.functionUtil.getInventoryStatusClass(data.StatusCode)).statusColor,
                        style:'smallText',
                    }

                ],
              



            )
        });
        return [

            [//{ text: 'HSNCode', style: 'tableHeader' },
                { text: 'Sr.', style: 'tableHeader', fontSize: 11, }, { text: 'Items', style: 'tableHeader' },
                { text: 'Product Code', style: 'tableHeader' }, { text: 'Gst', style: 'tableHeader' }, 
                { text: 'Stock Qty', style: 'tableHeader' }, 
                { text: 'Intransit Qty', style: 'tableHeader' }, { text: 'Stock Value', style: 'tableHeader' },
                { text: 'Status', style: 'tableHeader' }],
            ...pro

        ]
    }
   
  async getInventoryPdfContent() {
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
                text: 'Inventory Details',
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
                                    text: (this.orgDetails.Address.Address1 ? this.orgDetails.Address.Address1 + ',' : '') +
                                    (this.orgDetails.Address.Address2 ? this.orgDetails.Address.Address2 + ',' : '') +
                                    (this.orgDetails.Address.CityName ? this.orgDetails.Address.CityName+ ',' : '')+
                                    (this.orgDetails.Address.DistrictName ? this.orgDetails.Address.DistrictName + ',' : '') +
                                    (this.orgDetails.Address.StateName ? this.orgDetails.Address.StateName : '') +
                                    (this.orgDetails.Address.Pin  ? ','+this.orgDetails.Address.Pin : ''),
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
                                   
                                    {
                                        columns: [
                                            {
                                                text: 'Out Of Stock Value: '+this.currency +this.outOfStockValue,
                                                
                                            },
                                        ]
                                    },
                                    {
                                        columns: [
                                            {
                                                text: 'Stock Value: '+this.currency +this.stockValue,
                                              
                                            },
                                        ]
                                    },
                                    {
                                        columns: [
                                            {
                                                text: 'Total Stock Value: '+this.currency +this.totalStockValue,
                                              
                                            },
                                        ]
                                    },
                                   
                                ]]
                            },


                        ]
                    }

                ]
            },
            {

                margin: [0, 20],
                table: {
                    style: 'table',
                    widths: [13, '*',50,  25,  30, 40, 40, 35],
                    body: this.Flag_longPressInventory ? this.getProductDetailsObject(this.SelectedInventoryDetails) : this.getProductDetailsObject(this.inventoryDetails),

                },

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
    
    async generateInventoryPdf() {
        if (this.orgDetails != null) {
            const documentDefinition = await this.getInventoryPdfContent();

           
        pdfMake.createPdf(documentDefinition).download('inventoryReport.pdf');
                    

        } else {
            alert('Some error occurs, Please try after some time');
        }

    }
    setJewelleryData(data:InventoryJewelleryDetails[]){
        this.JewelleryData = [...data];
    }

    getIndustryTpe() {
        this.AllService.getIndustryType().subscribe(
          data => {
            this.common = data;
            if(data.length){
                this.getManufactureByIndustry(this.common[0].Id);
            }
        });
    }
    getManufactureByIndustry(id: number) {
        this.BrandNameData =[];
        this.AllService.getManufacturebyInd(id).subscribe(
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
        this.filterByBrandName(this.SelectedBrandName); 
    }
    toggleBrandNameSearchBox(){
        this.IsSelectBrandNameSearch = !this.IsSelectBrandNameSearch;
    }
    filterByBrandName(searchTerms: string[]) {
        if (searchTerms.length === 0) {
            this.IsSearchInventory = false;
            this.filterInventoryItems = [...this.inventoryDetails];
        } else {
            this.IsSearchInventory = true;
            const lowerCaseSearchTerms = searchTerms.map(term => term.toLowerCase());
    
            this.filterInventoryItems = this.inventoryDetails.filter(item => 
                lowerCaseSearchTerms.includes(item.ManufacturerName.toLowerCase())
            );
            if (this.searchTerm) {
            let sterm = this.functionUtil.splitStringSearch(this.searchTerm).searchText;
            this.filterInventoryItems = this.filterInventoryItems.filter((item) => {
                return new RegExp(sterm, 'i').test(item.ProductName) || new RegExp(sterm, 'i').test(item.ProductCode);
            });
            }
        }
        this.message = this.filterInventoryItems.length  ? '' : this.stringUtility.unAvailableMessage;
        this.brandnamefilterInventoryItems = [...this.filterInventoryItems];
    
        // Reset pagination to the first page
        const pageNo = this.pager.currentPage || 1;
        this.setPage(pageNo);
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
        this.filterBrandNamData = this.BrandNameData.map(data => ({
            ...data,
            IsSelected: false
        }));
        this.BrandNameData = [ ...this.filterBrandNamData]
        this.filterByBrandName(this.SelectedBrandName);
        this.brandnamesearchTerm = ''
    }
    ngOnDestroy() {
        this.functionUtil.closeModal(this.auditCloseBtn);
        this.functionUtil.closeModal(this.stockupdateModalCloseBtn);
        if(this.getInventorySubscription)
        this.getInventorySubscription.unsubscribe();
        this.inventoryCloseBtn.forEach(eleRef =>{
            this.functionUtil.closeModal(eleRef);
        })
    }

}
