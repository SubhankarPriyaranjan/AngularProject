import { OnInit, Component, HostListener} from '@angular/core';
import { AlertUtility, FunctionUtils, StringUtility } from 'app/Utils';
import { throwError} from 'rxjs';
import { AllService, DataService, LogService} from 'app/_services';
import { Key_Name,  ROW_COUNT, PageNo, currency, PageOrientation, LabelPrinterPageSize, BarcodeType, GenerateBarcodeType } from 'app/constants/AllConstrants';
import { GenerateBarCodeFinalData, OrganisationDetails, ProductDetails } from 'app/_models';
import { map } from 'underscore';
import { SortPipe } from 'app/pipes';
import pdfMake from 'pdfmake/build/pdfmake';
import { POInvoice, PoInvoiceAllData, POInvoiceAllDetails, POInvoiceDetails, PurchaseInvoiceProductDetails } from 'app/_models/poInvoice';

@Component({
    moduleId: module.id,
    templateUrl: 'generateBarCode.component.html'
})
export class GenerateBarCodeComponent implements OnInit {
    flagProductBox : boolean;
    flagLine1 : boolean;
    flagLine2 : boolean;
    flagLine3 : boolean;
    flagLine4 : boolean;
    flagLine5 : boolean;
    flagInvoiceSrch : boolean;
    prodDetails: ProductDetails[] = [];
    prodFilterData: ProductDetails[] = [];
    IsSearchProduct: boolean;
    pager: any = {};
    mPageNo: number;
    mPageNoInv: number;
    alertUtility = new AlertUtility();
    pagedItems: ProductDetails[];
    searchTerm:string;
    orgDetails: any;
    line1InputData:string;
    line2InputData:string;
    line3InputData:string;
    line4InputData:string;
    line5InputData:string;
    line4InputDataLeft : string;
    line4InputDataRight : string;
    line5InputDataLeft : string;
    line5InputDataRight : string;
    searchInvoice:string;
    currency: currency;
    orgName:string;
    prodName:string;
    prodCode:string;
    mrp:string;
    sellPrice:string;
    ourPrice:string;
    MfgAndExp:string;
    Mfg:string;
    Exp:string;
    NetwtorPSize:string;
    Netwt:string;
    PSize:string;
    noOfLabels:number;
    totalNoOfPages:number;
    noOfPages:number;
    flagPrinterSetting:boolean;
    finalData:GenerateBarCodeFinalData[] = [];
    finalDataObj=new GenerateBarCodeFinalData();
    barcodeType : boolean;
    isProductName : boolean;
    batchID : string;
    purchaseInvoiceDetails:PoInvoiceAllData[];
    filterPOInvoice: any[];
    POInvoiceData: any[];
    POInvoiceDetails: POInvoiceAllDetails;
    POInvoiceDetailsByInvoice: POInvoiceDetails;
    invoiceProductDetails: POInvoice;
    isEdit:boolean;
    editIndex:number = 0;
    IsIndTypeJewellery: boolean;
    NoofLines:number;
    SelectedInvoiceDate:any
    SelectedInvoiceTotalAmt:number
    IsSelected:boolean
    MfgDatepdf:string;
    ExpDatepdf:string;
    constructor(
        private allservice: AllService,
        private logService: LogService,
        private sortPipe: SortPipe,
        private functionUtil: FunctionUtils,
        private dataService: DataService,
      ){          
      }

    ngOnInit() {
        this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtil.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
        this.searchInvoice = '';
        this.flagProductBox = false;
        this.flagLine1 = false;
        this.flagLine2 = false;
        this.flagLine3 = false;
        this.flagLine4 = false;
        this.flagLine5 = false;
        this.flagInvoiceSrch = false;
        this.IsSearchProduct = false;
        this.mPageNo = PageNo;
        this.currency = FunctionUtils.getCurrency();
        this.mPageNoInv = PageNo;
        this.GetproductbyOrgid();
        this.getOrgDetails();
        this.setDefaultLineInputData();
        this.finalData = [];
        this.isEdit = false;
        this.barcodeType = this.isProductName = BarcodeType.productName;
        this.getPurchaseInvoiceDetails();
        this.NoofLines = 3;
        this.IsSelected = false;

        }
      
        searchProductName(){
           
            this.flagProductBox =  !this.flagProductBox;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagInvoiceSrch = false;
           
        }
        setDefaultLineInputData(){
            if(!this.isEdit){
        this.searchInvoice = '';
        this.prodCode = 'product code';
        this.batchID = 'Batch ID';
        this.line1InputData = 'Line 1';
        this.line2InputData = 'Line 2';
        this.line3InputData = 'Line 3';
        this.line4InputData = 'Line 4';
        this.line5InputData = 'Line 5';
        this.noOfLabels = 1;
        this.searchTerm = ''; 
        this.filterPOInvoice = [];
            }
          
        }
        printerSetting(){
            this.flagPrinterSetting = true;
        }
        printerSettingClose(){
            this.flagPrinterSetting = false;
        }
        //org details
           getOrgDetails() {
             this.allservice.getOrgDetails().subscribe(
                data => {
                    if (data != null) {
                        this.logService.log('GenerateBarCodeComponent', 'getOrgDetails()', 'onSuccess', data)
                        const orgDetails = Object.assign(new OrganisationDetails(data));
                       this.orgDetails = orgDetails;
                        if (this.dataService.productDetailObj) {
                            this.onSelectProductName(this.dataService.productDetailObj);
                        }
                        if (this.dataService.purchaseInvoiceDetailsObj) {
                            this.flagInvoiceSrch = true;
                            this.barcodeType = this.isProductName = BarcodeType.poOrder;
                            this.onSelectInvoiceNo(this.dataService.purchaseInvoiceDetailsObj.InvoiceNo);
                            }
              
                    }else{
                        this.logService.warn('GenerateBarCodeComponent', 'getOrgDetails()', 'onSuccess', data)   
                    }
                    return true;
                },
                error => {
                    this.logService.error('GenerateBarCodeComponent', 'getOrgDetails()', 'onError', error);
                    return throwError(error);
                });
        }
        // 

        // get product start
        GetproductbyOrgid(pageNumber = PageNo, rowCount = ROW_COUNT) {
            if (pageNumber === 1) {
                this.prodDetails = this.prodFilterData = [];
            }
            this.allservice.GetproductbyOrgid(pageNumber, rowCount).subscribe(
                data => {
                    if (data.length > 0) {
                        this.logService.log('GenerateBarCodeComponent', 'GetproductbyOrgid()', 'onSuccess', ' product data-', data)
                        const proarry = [];
                        map(data, (item, i) => {
                            if (item) {
                                proarry.push(new ProductDetails(item));
                            }
                        });
                        
                        this.prodDetails = [...this.prodDetails, ...proarry];
                             this.prodDetails = this.sortPipe.transform(this.prodDetails, "asc", "Name");
                           
                        if (!this.IsSearchProduct) {
                            this.prodFilterData = [...this.prodDetails];
                            const pageNo = this.pager.currentPage || 1;
                        }
                        const totalRowCount = proarry[0].totalRowCount;
                        let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                        if ((totalRowCount % ROW_COUNT) > 0) {
                            ++totalPageCount;
                        }
                        if (++this.mPageNo <= totalPageCount) {
                            this.GetproductbyOrgid(this.mPageNo, ROW_COUNT);
                        } else {
                            this.mPageNo = 1;
                        }
    
                    } else {
                        this.logService.warn('GenerateBarCodeComponent', 'GetproductbyOrgid()', 'onSuccess product data is empty')
                    }
                    return true;
                },
                error => {
                    this.logService.error('GenerateBarCodeComponent', 'GetproductbyOrgid()', 'onError()', 'error-details-', error);
                    if (pageNumber === 1) {
                        if ((error.status) || error.status === 0) {
                            this.alertUtility.errorAlert(error.status);
                        }
                       
                      }else
                     
                
                    return throwError(error);
                });
        }
         // get product end
        //  All Purchase Invoice
        getPurchaseInvoiceDetails(pageNumber: number = PageNo, rowCount: number = ROW_COUNT) {
            if (pageNumber === 1) {
                this.purchaseInvoiceDetails = this.POInvoiceData= [];
            }
            this.allservice.GetPurchaseInvoiceAllDetails(pageNumber, rowCount).subscribe(
                data => {
                    if (data.length > 0) {
                        this.logService.log('GenerateBarCodeComponent', 'getPurchaseInvoiceDetails()', 'onSuccess', data)
                        const proarry = [];
                        map(data, (item, i) => {
                            if (item) {
                                proarry.push(new PoInvoiceAllData(item));
                            }
                        });                  
                        this.purchaseInvoiceDetails = [...this.purchaseInvoiceDetails, ...proarry];
                        this.logService.log('GenerateBarCodeComponent', 'getPurchaseInvoiceDetails()', ' data in local array-', this.purchaseInvoiceDetails)
                        // if (!this.searchInvoice) {
                            this.POInvoiceData = [...this.purchaseInvoiceDetails];      
                        //     const pageNo = this.pager.currentPage || 1;
                        // }
                        const totalRowCount = proarry[0].totalRowCount;
                        let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                        if ((totalRowCount % ROW_COUNT) > 0) {
                            ++totalPageCount;
                        }
                        if (++this.mPageNoInv <= totalPageCount) {
                            this.getPurchaseInvoiceDetails(this.mPageNoInv, ROW_COUNT);
                        } else {
                            this.mPageNoInv = 1;
                        }
        
                    } else {
                  
                        this.logService.warn('GenerateBarCodeComponent', 'getPurchaseInvoiceDetails()', 'onSuccess', data)
                      }
                      return true;
                },
                error => {
                    this.logService.error('GenerateBarCodeComponent', 'getPurchaseInvoiceDetails()', 'onError', error);             
                    return throwError(error);
                  });
          
          }
        //  END
        //  search product name
        searchProduct() {
            if (!this.searchTerm) {
                this.IsSearchProduct = false;
                this.prodFilterData = this.prodDetails;
                
            } else {
            this.flagProductBox =  true;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagInvoiceSrch = false;
                this.searchTerm = this.functionUtil.splitString(this.searchTerm).searchText;
                this.IsSearchProduct = true;
                this.prodFilterData = [];
                
                this.prodFilterData = this.prodDetails.filter((item) => {
                    return (new RegExp(this.searchTerm, 'i').test(item.ProductCode) || new RegExp(this.searchTerm, 'i').test(item.Name) ||
                        new RegExp(this.searchTerm, 'i').test(item.Product_CategoryName) 
                        || new RegExp(this.searchTerm, 'i').test(String(item.ProductId)));
                });               
            }         
        }
        // search product name end
        //  search Invoice No
        searchInvoiceNo() {
            if (!this.searchInvoice) {
                this.filterPOInvoice = this.POInvoiceData;     
            } else {
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagLine4 = false;
            this.flagLine5 = false;
            this.flagInvoiceSrch = true;
                this.searchInvoice = this.functionUtil.splitString(this.searchInvoice).searchText;
                this.IsSearchProduct = true;
                this.filterPOInvoice = [];
                
                this.filterPOInvoice = this.POInvoiceData.filter((item) => {
                    return (new RegExp(this.searchInvoice, 'i').test(''+item.InvoiceNo));
                });               
            }                    
        }
        // search Invoice No end
     onSelectProductName(data){
        this.setDefaultLineInputData();
            if(data){
            this.searchTerm = data.Name;
            this.flagProductBox = false;
            this.orgName = this.orgDetails.Name;
            this.prodName = data.Name;
            this.prodCode = data.ProductCode;
            this.mrp = 'MRP: '+this.currency+data.MRP;
            this.sellPrice = 'Sell Price:'+this.currency+data.SellPrice;
            this.ourPrice = 'Our Price: '+this.currency+0;
            this.PSize=(data.ProductSize)?'Size:'+ data.ProductSize:'';
            }
        }
        onSelectOrg(lineType){
            if(lineType === 'line1'){
            this.line1InputData = this.orgName;
            this.flagLine1 = false;
            }else if(lineType === 'line2'){
             this.line2InputData = this.orgName;
             this.flagLine2 = false;
            }else{
             this.line3InputData = this.orgName;
             this.flagLine3 = false;
            }
        }
        onSelectPName(lineType){
            if(lineType === 'line1'){
                this.line1InputData = this.prodName;
                this.flagLine1 = false;
                }else if(lineType === 'line2'){
                 this.line2InputData = this.prodName;
                 this.flagLine2 = false;
                }else{
                 this.line3InputData = this.prodName;
                 this.flagLine3 = false;
                }
        }
        onSelectMRP(lineType){         
            if(lineType === 'line1'){
                this.line1InputData = this.mrp;
                this.flagLine1 = false;
                }else if(lineType === 'line2'){
                 this.line2InputData = this.mrp;
                 this.flagLine2 = false;
                }else{
                 this.line3InputData = this.mrp;
                 this.flagLine3 = false;
                }
        }
        onSelectSell(lineType){           
            if(lineType === 'line1'){
                this.line1InputData = this.sellPrice;
                this.flagLine1 = false;
                }else if(lineType === 'line2'){
                 this.line2InputData = this.sellPrice;
                 this.flagLine2 = false;
                }else{
                 this.line3InputData = this.sellPrice;
                 this.flagLine3 = false;
                }
        }
        onSelectOurPrice(lineType){           
            if(lineType === 'line1'){
                this.line1InputData = this.ourPrice;
                this.flagLine1 = false;
                }else if(lineType === 'line2'){
                 this.line2InputData = this.ourPrice;
                 this.flagLine2 = false;
                }else{
                 this.line3InputData = this.ourPrice;
                 this.flagLine3 = false;
                }
        }
        onSelectMfgandExp(lineType){           
            if(lineType === 'line4'){
                if(this.isProductName){
                    this.line4InputData = 'Mfg Date:  Exp Date:';
                }else{
                    this.line4InputData = (this.MfgAndExp)?this.MfgAndExp:'Mfg Date:  Exp Date:';                
                }
                this.line4InputDataLeft = this.Mfg;        
                this.line4InputDataRight = this.Exp;                
                this.flagLine4 = false;
            }else if(lineType === 'line5'){
                if(this.isProductName){
                    this.line5InputData = 'Mfg Date:  Exp Date:';
                }else{
                    this.line5InputData = (this.MfgAndExp)?this.MfgAndExp:'Mfg Date:  Exp Date:';
                }
                this.line5InputDataLeft = this.Mfg;        
                this.line5InputDataRight = this.Exp;  
                 this.flagLine5 = false;
            }
        }
        onSelectProductSizeandNetWt(lineType){           
            if(lineType === 'line4'){
                if(this.isProductName){
                    this.line4InputData = (this.PSize)?this.PSize:'Size:';
                }else{
                    this.line4InputData = (this.NetwtorPSize)?this.NetwtorPSize:'Size:';
                }
                this.line4InputDataLeft = this.PSize;        
                this.line4InputDataRight = this.Netwt;      
                this.flagLine4 = false;
            }else if(lineType === 'line5'){
                if(this.isProductName){
                    this.line5InputData = (this.PSize)?this.PSize:'Size:';
                }else{
                    this.line5InputData =(this.NetwtorPSize)?this.NetwtorPSize:'Size:';
                }
                this.line5InputDataLeft = this.PSize;        
                this.line5InputDataRight = this.Netwt; 
                 this.flagLine5 = false;
            }
        }
        onSelectCustom(lineType){           
            if(lineType === 'line4'){
                this.line4InputData = "";     
                this.flagLine4 = false;
            }else if(lineType === 'line5'){
                this.line5InputData = '';
                 this.flagLine5 = false;
            }
        }
        line1Input(){
            this.flagProductBox = false;
            this.flagLine1 = !this.flagLine1;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagLine4 = false;
            this.flagLine5 = false;
            this.flagInvoiceSrch = false;
        }
        InvoiceInput(){
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagLine4 = false;
            this.flagLine5 = false;
            this.flagInvoiceSrch = !this.flagInvoiceSrch;
        }
        line2Input(){
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = !this.flagLine2;
            this.flagLine3 = false;
            this.flagLine4 = false;
            this.flagLine5 = false;
            this.flagInvoiceSrch = false;
        }
        line3Input(){
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine4 = false;
            this.flagLine5 = false;
            this.flagInvoiceSrch = false;
            this.flagLine3 = !this.flagLine3;
        }
        line4Input(){
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagLine4 = !this.flagLine4;
            this.flagLine5 = false;
            this.flagInvoiceSrch = false;
        }
        line5Input(){
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagLine4 = false;
            this.flagLine5 = !this.flagLine5;
            this.flagInvoiceSrch = false;
        }
        onClickGenerateBarCode(){
            if(this.prodDetails.find( ({ Name }) => Name.toLowerCase().trim() === this.searchTerm.toLowerCase().trim())){
                
                // const data=  this.prodDetails.find( ({ Name }) => Name.toLowerCase().trim() === this.searchTerm.toLowerCase().trim());
            this.noOfPages =    (this.noOfLabels % 2) == 0 ? this.noOfLabels/2 : (this.noOfLabels+1)/2;
            this.finalDataObj.productCode = this.prodCode;
            this.finalDataObj.productName = this.prodName;
            this.finalDataObj.line1InputData = this.line1InputData;
            this.finalDataObj.line2InputData = this.line2InputData;
            this.finalDataObj.line3InputData = this.line3InputData;
            this.finalDataObj.line4InputData = this.line4InputData;
            this.finalDataObj.line5InputData = this.line5InputData;
            this.finalDataObj.noOfLabels = this.noOfLabels  ? this.noOfLabels : 1;
            this.finalDataObj.noOfPages = this.noOfPages  ? this.noOfPages : 1;
            this.finalData.push(this.finalDataObj);
            this.finalDataObj = new GenerateBarCodeFinalData();          
         }else
        {
         window.alert("Please select a product from the list")
        }
        this.setDefaultLineInputData();
        this.flagProductBox =  false;
        this.flagLine1 = false;
        this.flagLine2 = false;
        this.flagLine3 = false;
        this.flagInvoiceSrch = false;
    }
        onSelectNoOfLabels(){
            if(this.noOfLabels){
            this.noOfLabels = this.noOfLabels  ? this.noOfLabels : 1;
            
         }else
         window.alert("No of Labels Should be greater than 0")
        }
        deletePrintingItem(index){
            this.logService.log('GenerateBarCodeComponent', 'deletePrintingItem()', 'index-', index);
            if (index != null) {
                this.finalData.splice(index, 1);
            }
        }
        onSaveGenerateBarCode(){
            this.finalData[this.editIndex].line1InputData = this.line1InputData;
            this.finalData[this.editIndex].line2InputData = this.line2InputData;
            this.finalData[this.editIndex].line3InputData = this.line3InputData;
            this.finalData[this.editIndex].line4InputData = this.line4InputData;
            this.finalData[this.editIndex].line4InputDataLeft = this.line4InputDataLeft;
            this.finalData[this.editIndex].line4InputDataRight = this.line4InputDataRight;
            this.finalData[this.editIndex].line5InputData = this.line5InputData;
            this.finalData[this.editIndex].line5InputDataLeft = this.line5InputDataLeft;
            this.finalData[this.editIndex].line5InputDataRight = this.line5InputDataRight;
            this.finalData[this.editIndex].BatchBarcode =( this.batchID)?this.batchID:'';
            this.noOfLabels = this.noOfLabels ? this.noOfLabels : 1;
            this.finalData[this.editIndex].noOfLabels = this.noOfLabels;
            this.noOfPages = (this.noOfLabels % 2) == 0 ? this.noOfLabels/2 : (this.noOfLabels+1)/2;
            this.finalData[this.editIndex].noOfPages  = this.noOfPages  ? this.noOfPages : 1;
            this.isEdit = false;
            this.line1InputData = 'Line 1';
            this.line2InputData = 'Line 2';
            this.line3InputData = 'Line 3';
            this.line4InputData = 'Line 4';
            this.line5InputData = 'Line 5';
            this.noOfLabels = 1;
            this.searchTerm = ''; 
            this.prodName = '';
            this.mrp = 'MRP: '+this.currency+0;
            this.sellPrice = 'Sell Price:'+this.currency+0;
            this.ourPrice = 'Our Price: '+this.currency+0;
        }
        editPrintingItem(index){
            this.logService.log('GenerateBarCodeComponent', 'editPrintingItem()', 'index-', index);   
            this.isEdit = true;   
            this.editIndex = index;
            // this.searchInvoice = ''+this.finalData[index].InvoiceNo;
            this.searchTerm = this.finalData[index].productName;
            this.line1InputData = this.finalData[index].line1InputData;
            this.line2InputData = this.finalData[index].line2InputData;
            this.line3InputData = this.finalData[index].line3InputData;
            this.line4InputData = (this.finalData[index].line4InputData != " ")?this.finalData[index].line4InputData:'';
            this.line5InputData = (this.finalData[index].line5InputData != " ")?this.finalData[index].line5InputData:'';
            this.batchID = this.finalData[index].BatchBarcode;
            this.noOfLabels = this.finalData[index].noOfLabels;
            this.orgName = this.orgDetails.Name;
            this.prodName = this.finalData[index].productName;
            this.mrp = 'MRP: '+this.currency+this.finalData[index].MRP;
            this.sellPrice = 'Sell Price:'+this.currency+this.finalData[index].SalePrice;
            this.ourPrice = 'Our Price: '+this.currency+0;
            this.Mfg= (this.finalData[index].MFGDATE)?'Mfg Date:'+this.finalData[index].MFGDATE : '' ;
            this.Exp= (this.finalData[index].EXPDATE)? '  Exp Date:'+this.finalData[index].EXPDATE:'' ;
            this.PSize= (this.finalData[index].ProductSize)?'Size:'+this.finalData[index].ProductSize:'';
            this.Netwt= (this.IsIndTypeJewellery)?((this.finalData[index].Net_weight)?'NetWt :'+this.finalData[index].Net_weight:''):'';
            this.MfgAndExp = this.Mfg+ '' +this.Exp;
            this.NetwtorPSize = this.PSize+'' +this.Netwt;

        }
        onChangeSearchBarcodeType(event) {
            const id = event.currentTarget.id;
            this.flagProductBox = false;
            this.flagLine1 = false;
            this.flagLine2 = false;
            this.flagLine3 = false;
            this.flagLine4 = false;
            this.flagLine5 = false;
            this.flagInvoiceSrch = false;
            this.searchInvoice = '';
            this.searchTerm = '';
            this.filterPOInvoice = [];
            this.finalData = [];
            this.IsSelected = false;
            switch (id) {
              case GenerateBarcodeType.ProductName : {
                this.isProductName = BarcodeType.productName;
                this.isEdit = false;
                break;
              }
              case GenerateBarcodeType.POOrder: {
                this.isProductName = BarcodeType.poOrder;
                break;
              }
           
              default: {
                this.isProductName = BarcodeType.productName;
                this.isEdit = false;
                break;
              }
            }      
            this.setDefaultLineInputData();
          }
    onSelectInvoiceNo(invNo: number) {
        this.setDefaultLineInputData();
        this.searchInvoice = ''+invNo;
        this.flagInvoiceSrch = false;
        this.filterPOInvoice = [];
        this.finalData = [];
        this.isEdit = false;
        this.noOfLabels = 1;
        this.logService.log('GenerateBarCodeComponent', 'onSelectInvoiceNo()', 'get method parameter', invNo)
        this.allservice.GetPurchaseInvoiceByInvoice(invNo).subscribe(
            data => {
                this.logService.log('GenerateBarCodeComponent', 'onSelectInvoiceNo()', 'onSuccess', data)
                if (data && data.lstPurchaseInvoiceDataByInvoice && data.lstPurchaseInvoiceDataByInvoice.length) {
                    this.POInvoiceDetailsByInvoice = new POInvoiceDetails(data)
                    this.invoiceProductDetails = { ...this.POInvoiceDetailsByInvoice.lstPurchaseInvoiceDataByInvoice[0] };
                    this.setDataFinalPrint(this.invoiceProductDetails.lstPurchaseInvoiceDetails);
                    const datePipe = new Intl.DateTimeFormat("en-GB");
                    const date = new Date( this.invoiceProductDetails.Billdate);
                    this.SelectedInvoiceDate =  datePipe.format(date);
                    this.SelectedInvoiceTotalAmt = this.invoiceProductDetails.purchaseInvoiceSubTotal.TotalAmount;
                    this.IsSelected = true;
                } else {           
                    this.logService.warn('GenerateBarCodeComponent', 'onSelectInvoiceNo()', 'onSuccess', data)
                }        
                return true;
            },
            error => {          
                this.logService.error('GenerateBarCodeComponent', 'onSelectInvoiceNo()', 'onError', error);
                return throwError(error);
            });
        this.logService.log('GenerateBarCodeComponent', 'onSelectInvoiceNo()', 'transaction details', this.invoiceProductDetails)
    }
    calculateBasePrice(salePrice: number, gstPercentage: number): number {
    if (!salePrice) return 0;
    if (!gstPercentage) return +salePrice.toFixed(2);
    return +(salePrice / (1 + gstPercentage / 100)).toFixed(2);
    }

    setDataFinalPrint(prodDetails : PurchaseInvoiceProductDetails[]){
        prodDetails.forEach((data, i) => {
            data.batchLotNos.forEach((databatch, j) => {
            let MFGDATE:any 
            let EXPDATE:any
            const datePipe = new Intl.DateTimeFormat("en-GB");
            if(databatch.Mfg_Date){
                const MFGdate = new Date(databatch.Mfg_Date);
                MFGDATE = datePipe.format(MFGdate);
                MFGDATE = ''+MFGDATE;
            }else{
                MFGDATE = '';
            }
            if(databatch.Exp_Date){
                
                const EXPdate = new Date(databatch.Exp_Date);
                EXPDATE = datePipe.format(EXPdate);
                EXPDATE = ''+EXPDATE;
            }else {
                EXPDATE = '';

            }
            this.noOfLabels =  databatch.PurchaseDetail_Quantity ? databatch.PurchaseDetail_Quantity : 1;
            this.noOfPages =    (this.noOfLabels % 2) == 0 ? this.noOfLabels/2 : (this.noOfLabels+1)/2;
           
            this.finalDataObj.BatchBarcode = (databatch.BatchnoLotNo)?databatch.BatchnoLotNo:' LOT_23092023_2B3C2';
            this.finalDataObj.productName = data.ProductName;
            this.finalDataObj.MRP = data.MRP;
            const sellbaseprice = this.calculateBasePrice(data.SalePrice, data.GSTPercentage);
            this.finalDataObj.SalePrice = sellbaseprice;
            this.finalDataObj.line1InputData = this.orgDetails.Name;
            this.finalDataObj.line2InputData = data.ProductName;
            this.finalDataObj.MFGDATE = MFGDATE
            this.finalDataObj.EXPDATE = EXPDATE;
            this.finalDataObj.ProductSize = data.ProductSize;
            this.finalDataObj.Net_weight = ''+data.Net_weight;
            this.finalDataObj.line3InputData = 'Sell Price:'+this.currency+sellbaseprice;
            this.finalDataObj.line4InputDataLeft = (MFGDATE)?'Mfg Date:'+MFGDATE : '' ;
            this.finalDataObj.line4InputDataRight = (EXPDATE)? '  Exp Date:'+EXPDATE:'' ;
            this.finalDataObj.line5InputDataLeft = (data.ProductSize)?'Size:'+data.ProductSize:'';
            this.finalDataObj.line5InputDataRight =(this.IsIndTypeJewellery)?((data.Net_weight)?'NetWt :'+data.Net_weight:''):'';
            this.finalDataObj.line4InputData = ""+this.finalDataObj.line4InputDataLeft +" "+ this.finalDataObj.line4InputDataRight;
            this.finalDataObj.line5InputData = ""+this.finalDataObj.line5InputDataLeft +" "+ this.finalDataObj.line5InputDataRight;
            this.finalDataObj.noOfLabels = this.noOfLabels;
            this.finalDataObj.noOfPages = this.noOfPages  ? this.noOfPages : 1;
            this.finalData.push(this.finalDataObj);
            this.noOfLabels = 1;
            this.finalDataObj = new GenerateBarCodeFinalData(); 
          });  
          });  
    }

        doubleBarCodeData(){
            let pro = [];
            this.finalData.forEach((data, i) => {
                for (let j = 0; j < data.noOfPages; j++) {
      pro.push(
        [
            this.getinvocebody(data,i,j),
         
        ]
        )
    }//for loop end
      });
      return [
        ...pro,
    ]
        }
        printBarCode() {
            const documentDefination = {
                pageSize: LabelPrinterPageSize,
                pageOrientation: PageOrientation.landscape,
                pageMargins: [ 0, 1,0,0 ],
                content: this.doubleBarCodeData(),
                
            };
            pdfMake.createPdf(documentDefination).print();
            this.finalData  = [];
        }
            getinvocebody(data,i,j){
                const BatchBarcode = (data.BatchBarcode)?data.BatchBarcode:'qporg000125';
                let  obj = {}
              
                if (this.NoofLines == 4 ) {obj =  {
                    pageBreak:(i==0 && j == 0) ? 'no break' : 'before',
                    columns: [
                    {
                        alignment: 'left',
                        // alignment: 'center',
                        margin: [0, 0, 0, 0],
                        width:'50%',
                        fontSize:10,
                        bold: true,
                        columns: [[
                            {
                                fontSize:9,
                                text: data.line1InputData,                              
                                alignment: 'center',                                
                            },
                            {
                                fontSize:8,
                                text: data.line2InputData,                            
                                alignment: 'center',                              
                            },
                          
                             
                            {
                                image: this.isProductName ? this.functionUtil.textToBase64Barcode(data.productCode) : this.functionUtil.textToBase64Barcode(BatchBarcode) ,
                                alignment: 'center',
                                // fit: [100, 100]
                                width: 100,
                                height: 15,
                            },
                            {
                                fontSize:8,
                                text: this.isProductName ? data.productCode : BatchBarcode,
                                alignment: 'center',         
                            },                        
                            {
                                fontSize:8,
                                text: data.line3InputData,
                                alignment: 'center',         
                            },  
                            {
                                fontSize:6,
                                text: data.line4InputData,
                                alignment: 'center',         
                            },                
                            // {
                            //     margin: [5, 0, 5, 0],
                            //     fontSize:6,
                               
                            //     alignment: 'center',         
                            //     columns: [
                            //         {
                            //             text:  data.line4InputDataLeft,
                            //             // alignment: 'left',      
                            //         },
                            //         {
                            //             text: data.line4InputDataRight,
                            //             // alignment: 'right',      
                            //         }
                            //     ]
                            // },     
                                                  
                        ]],                               
                    },                     
                    {
                        alignment: 'left',
                        margin: [0, 0, 0, 0],
                        width:'50%',
                        fontSize:10,
                        bold: true,
                        columns: [
                        {
                            columns: [[                      
                                {
                                    fontSize:9,
                                    text: data.line1InputData,                              
                                    alignment: 'center',                                
                                },
                                {
                                    fontSize:8,
                                    text: data.line2InputData,                            
                                    alignment: 'center',                              
                                },
                               
                                {
                                    image: this.isProductName ? this.functionUtil.textToBase64Barcode(data.productCode) : this.functionUtil.textToBase64Barcode(BatchBarcode),
                                    alignment: 'center',
                                    // fit: [100, 100]
                                    width: 100,
                                    height: 15,
                                },
                                {
                                    fontSize:8,
                                    text: this.isProductName ? data.productCode : BatchBarcode,
                                    alignment: 'center',         
                                },                        
                                {
                                    fontSize:8,
                                    text: data.line3InputData,
                                    alignment: 'center',         
                                },     
                                {
                                    fontSize:6,
                                    text: data.line4InputData,
                                    alignment: 'center',         
                                },
                                // {
                                //     margin: [5, 0, 5, 0],
                                //     fontSize:6,
                                   
                                //     alignment: 'center',         
                                //     columns: [
                                //         {
                                //             text:  data.line4InputDataLeft,
                                //             // alignment: 'left',      
                                //         },
                                //         {
                                //             text: data.line4InputDataRight,
                                //             // alignment: 'right',      
                                //         }
                                //     ]
                                // },
                            ]]
                        },
                        ]
                    }
                    ]
                }}
                else if (this.NoofLines == 5){ obj =  {
                    pageBreak:(i==0 && j == 0) ? 'no break' : 'before',
                    columns: [
                    {
                        alignment: 'left',
                        // alignment: 'center',
                        margin: [0, 0, 0, 0],
                        width:'50%',
                        fontSize:10,
                        bold: true,
                        columns: [[
                            {
                                fontSize:9,
                                text: data.line1InputData,                              
                                alignment: 'center',                                
                            },
                            {
                                fontSize:7,
                                text: data.line2InputData,                            
                                alignment: 'center',                              
                            },
                             
                            {
                                image: this.isProductName ? this.functionUtil.textToBase64Barcode(data.productCode) : this.functionUtil.textToBase64Barcode(BatchBarcode) ,
                                alignment: 'center',
                                // fit: [100, 100]
                                width: 100,
                                height: 10,
                            },
                            {
                                fontSize:7,
                                text: this.isProductName ? data.productCode : BatchBarcode,
                                alignment: 'center',         
                            },                        
                            {
                                fontSize:7,
                                text: data.line3InputData,
                                alignment: 'center',         
                            },           
                            {
                                fontSize:6,
                                text: data.line4InputData,
                                alignment: 'center',         
                            },     
                            {
                                fontSize:6,
                                text: data.line5InputData,
                                alignment: 'center',         
                            },               
                            // {
                            //     // margin: [5, 0, 5, 0],
                            //     fontSize:6,
                               
                            //     alignment: 'center',         
                            //     columns: [
                            //         {
                            //             text:  data.line4InputDataLeft,
                            //             // alignment: 'left',      
                            //         },
                            //         {
                            //             text: data.line4InputDataRight,
                            //             // alignment: 'right',      
                            //         }
                            //     ]
                            // },
                            
                            // {
                            //     // margin: [5, 0, 5, 0],
                            //     fontSize:6,
                            //     // text: data.line5InputData,
                            //     alignment: 'center',         
                            //      columns: [
                            //         {
                            //             text: data.line5InputDataLeft,
                            //             // alignment: 'left',      EDCB

                            //         },
                            //         {
                            //             text: data.line5InputDataRight,
                            //             // alignment: 'right',      
                            //         }
                            //     ]
                            // },            
                        ]],                               
                    },                     
                    {
                        alignment: 'left',
                        margin: [0, 0, 0, 0],
                        width:'50%',
                        fontSize:10,
                        bold: true,
                        columns: [
                        {
                            columns: [[                      
                                {
                                    fontSize:9,
                                    text: data.line1InputData,                              
                                    alignment: 'center',                                
                                },
                                {
                                    fontSize:7,
                                    text: data.line2InputData,                            
                                    alignment: 'center',                              
                                },
                               
                                {
                                    image: this.isProductName ? this.functionUtil.textToBase64Barcode(data.productCode) : this.functionUtil.textToBase64Barcode(BatchBarcode),
                                    alignment: 'center',
                                    // fit: [100, 100]
                                    width: 100,
                                    height: 10,
                                },
                                {
                                    fontSize:7,
                                    text: this.isProductName ? data.productCode : BatchBarcode,
                                    alignment: 'center',         
                                },                        
                                {
                                    fontSize:7,
                                    text: data.line3InputData,
                                    alignment: 'center',         
                                },     
                                {
                                    fontSize:6,
                                    text: data.line4InputData,
                                    alignment: 'center',         
                                },     
                                {
                                    fontSize:6,
                                    text: data.line5InputData,
                                    alignment: 'center',         
                                },     
                                // {
                                //     // margin: [5, 0, 5, 0],
                                //     fontSize:6,
                                   
                                //     alignment: 'center',         
                                //     columns: [
                                //         {
                                //             text:  data.line4InputDataLeft,
                                //             // alignment: 'left',      
                                //         },
                                //         {
                                //             text: data.line4InputDataRight,
                                //             // alignment: 'right',      
                                //         }
                                //     ]
                                // },
                                
                                // {
                                //     // margin: [5, 0, 5, 0],
                                //     fontSize:6,
                                //     // text: data.line5InputData,
                                //     alignment: 'center',         
                                //     columns: [
                                //         {
                                //             text: data.line5InputDataLeft,
                                            
                                //         },
                                //         {
                                //             text: data.line5InputDataRight,
                                //             // alignment: 'right',      
                                //         }
                                //     ]
                                // },
                            ]]
                        },
                        ]
                    }
                    ]
                }}
                else{
                    obj =  {
                    pageBreak:(i==0 && j == 0) ? 'no break' : 'before',
                    columns: [
                      {
                        alignment: 'left',
                        // alignment: 'center',
                        margin: [0, 0, 0, 0],
                        width:'50%',
                        fontSize:10,
                        bold: true,
                        columns: [[
                            {
                                fontSize:9,
                                text: data.line1InputData,                              
                                alignment: 'center',                                
                            },
                            {
                                text: data.line2InputData,                            
                                alignment: 'center',                              
                            },
                            {
                                image: this.isProductName ? this.functionUtil.textToBase64Barcode(data.productCode) : this.functionUtil.textToBase64Barcode(BatchBarcode) ,
                                alignment: 'center',
                                // fit: [100, 100]
                                width: 100,
                                height: 20,
                            },
                            {
                                text: this.isProductName ? data.productCode : BatchBarcode,
                                alignment: 'center',         
                            },                        
                            {
                                text: data.line3InputData,
                                alignment: 'center',         
                            }                        
                        ]],                               
                      },                     
                      {
                        alignment: 'left',
                        margin: [0, 0, 0, 0],
                        width:'50%',
                        fontSize:10,
                        bold: true,
                        columns: [
                          {
                            columns: [[                      
                                {
                                    fontSize:9,
                                    text: data.line1InputData,                              
                                    alignment: 'center',                                
                                },
                                {
                                    text: data.line2InputData,                            
                                    alignment: 'center',                              
                                },
                                {
                                    image: this.isProductName ? this.functionUtil.textToBase64Barcode(data.productCode) : this.functionUtil.textToBase64Barcode(BatchBarcode),
                                    alignment: 'center',
                                    // fit: [100, 100]
                                    width: 100,
                                    height: 20,
                                },
                                {
                                    text: this.isProductName ? data.productCode : BatchBarcode,
                                    alignment: 'center',         
                                },                        
                                {
                                    text: data.line3InputData,
                                    alignment: 'center',         
                                }     
                            ]]
                          },
                        ]
                      }
                    ]
                }}
                
                return obj;
            }
            onselectNoofLines(data){
                // this.isEdit = false;
                // this.setDefaultLineInputData();
                // this.flagProductBox = false;
                // this.flagLine1 = false;
                // this.flagLine2 = false;
                // this.flagLine3 = false;
                // this.flagInvoiceSrch = false;
                // this.searchInvoice = '';
                // this.searchTerm = '';
                // this.filterPOInvoice = [];
                // this.finalData = [];
                // this.IsSelected = false;
                const value = +data
                this.NoofLines = value;
            }

        ngOnDestroy() {
            this.dataService.productDetailObj = null;
            this.dataService.purchaseInvoiceDetailsObj = null;
        }
    }
