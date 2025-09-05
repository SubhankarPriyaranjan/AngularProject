import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { dashboardSchema } from './dashboard/dashboardScema';
import { HttpEventType } from '@angular/common/http';
import { AllService, DataService, LogService } from 'app/_services';
import { currency, Key_Name, PageNo, ROW_COUNT } from 'app/constants/AllConstrants';
import { AlertUtility, FunctionUtils, StringUtility } from 'app/Utils';
import { throwError } from 'rxjs';
import { Common, ExpiryAlertProductDetails, InventoryDetails, InventoryDetailsWithTotal, LoginData, MultiIndustryTypes } from 'app/_models';
import { BestRetailerDistributorProductDetails, CollectionAndCreditDetails } from 'app/_models/report';
import {  map } from 'underscore';
import { LoaderService } from 'app/services/loader.service'
import { DatePipe } from '@angular/common';
import { Router } from "@angular/router";
import LoginTypes from 'app/constants/LoginConstants';
@Component({
  moduleId: module.id,
  templateUrl: 'dashboard.component.html',
  providers: [DatePipe]
})

export class DashboardComponent implements OnInit, AfterViewInit {
  @ViewChild('openUploadBtn', { static: false }) openUploadBtn: ElementRef;
  @ViewChild('openUpdateOrgBtn', { static: false }) openUpdateOrgBtn: ElementRef;
  @ViewChild('closeUploadImgBtn', { static: false }) closeUploadImgBtn: ElementRef;
  @ViewChild('closeopenUpdateOrgBtn', { static: false }) closeopenUpdateOrgBtn: ElementRef;
  @ViewChild('inventoryDetailsBtn', { static: false }) inventoryDetailsBtn: ElementRef;
  @ViewChild('inventoryCloseBtn', { static: false }) inventoryCloseBtn: ElementRef;


  dashboardScema: any;
  fileUploadProgress: any;
  alertUtility = new AlertUtility();
  stringUtility = new StringUtility();
  logdata = new LoginData();
  isImageUpload: boolean;
  IsProgress: boolean;
  isLoading: boolean;
  message: string;
  BestRetailerDistributorProductDetails: BestRetailerDistributorProductDetails = null;
  bestProductDetails: string[] = [];
  bestProductPercentage: number[] = [];
  bestRetailerDetails: string[] = [];
  bestRetailerPercentage: number[] = [];
  bestDistributorDetails: string[] = [];
  bestDistributorPercentage: number[] = [];
  bestProductsSoldCost: number[] = [];
  bestRetailersSoldCost: number[] = [];
  bestDistributorsSoldCost: number[] = [];

  barChartLabel: any[] = []

  today: Date;
  barChartProductData: any[] = [];
  barChartRetailerData: any[] = [];
  barChartDistributorData: any[] = [];
  IsUserSelectDate: boolean;
  minToDate: Date;
  maxFromDate: Date;
  startDate: Date;
  endDate: Date;
  selectedOption: string;
  fromDate: Date;
  toDate: Date;
  retailerBodyText: string;
  productBodyText: string;
  distributorBodyText: string;
  retailerHeadingText: string;
  productHeadingText: string;
  distributorHeadingText: string;
  collectionAndCreditDetails: CollectionAndCreditDetails;
  inventoryDetails: InventoryDetails[];
  mPageNo: number;
  inventoryDetailObj: InventoryDetails = null;
  currency: currency;
  expiryAlertMessaage: string;
  expiryAlertProductDetails: ExpiryAlertProductDetails[];
  updateOrgData: string;
  flagOnConfirmUpdateOrg : boolean;
  filterExpItems: ExpiryAlertProductDetails[];
  searchTerm:string;
  expmessage: string;

  constructor(private AllServices: AllService,
    private functionUtil: FunctionUtils,
    private logService: LogService,
    private loaderService: LoaderService,
    private datePipe: DatePipe,
    private router:Router,
  //  private idbService: IdbService
  ) { }
  ngOnInit() {
    this.mPageNo = PageNo;
    this.currency = FunctionUtils.getCurrency();
    this.today = new Date();
    this.isImageUpload = false
    this.dashboardScema = dashboardSchema;
    this.updateOrgData = localStorage.getItem('updateOrgFlag');
    this.flagOnConfirmUpdateOrg = false;
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      const decryptedData = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
      if (decryptedData != null) {
        this.logdata = decryptedData;
      }
    }
    this.onChangeDate(Key_Name.YTD);
    this.loaderService.loaderShowAndHide(false);
    // if (this.logdata) {
    //   if (+this.logdata.CompState === 2) {
    //     if (localStorage.getItem(Key_Name.ImageUploadFlag)) {
    //       const value = +FunctionUtils.decryptData(localStorage.getItem(Key_Name.ImageUploadFlag));
    //       if (value != null && value > 0) {
    //         this.isImageUpload = false;
    //       } else {
    //         // this.isImageUpload = true;
    //       }
    //     } else {
    //       // this.isImageUpload = true;
    //     }
    //   }
    // }
    this.getInventory();

    // console.log('isImage upload value-',this.isImageUpload)
  }

  ngAfterViewInit(): void {
    if ((this.updateOrgData == 'true') && (this.logdata.UserType == ''+LoginTypes.SuperAdmin)) {
      this.openUpdateOrgBtn.nativeElement.click();
    }
  }
  /*
  pieChartOptions: ChartOptions;
  pieChartLabels: Label[];
  pieChartData: SingleDataSet;
  pieChartType: ChartType;
  pieChartLegend: boolean;
  pieChartPlugins: PluginServiceGlobalRegistrationAndOptions[];
  */

onConfirmUpdateOrg(){
  this.flagOnConfirmUpdateOrg = true;
  this.onClickAgree();
}
onCancelUpdateOrg(){
  this.flagOnConfirmUpdateOrg = false;
  localStorage.setItem('updateOrgFlag','false')
  this.onClickAgree();
}
onClickAgree(){ 
  this.AllServices.IsUpdateOrg(true).subscribe(data =>{
    this.closeopenUpdateOrgBtn.nativeElement.click();
    if(this.flagOnConfirmUpdateOrg){
    this.router.navigateByUrl("/admin/superadmin/saProfile");
  }
      return true;
  },
  error =>{
      return throwError(error)
  } 
  )
}


  getBestRetailerDistributorProduct(date1?, date2?) {
    this.isLoading = true;
    this.message = this.stringUtility.loadingMessage;


    this.AllServices.GetBestRetailerDistributorProduct(date1, date2).subscribe(
      data => {
        this.logService.log('DashboardComponent', 'getBestRetailerDistributorProduct()', 'onSuccess', 'data-', data)
        this.message = this.stringUtility.waitingMessage;
        if (data.length > 0) {
          const proarry = [];
          this.collectionAndCreditDetails = null;
          map(data, item => {
            if (item) {
              proarry.push(new BestRetailerDistributorProductDetails(item));
            }
          });
          this.getExpiryAlertProducts();
          this.BestRetailerDistributorProductDetails = proarry[0];

          this.bestProductDetails = [];
          this.bestProductPercentage = [];
          this.bestProductsSoldCost = []
          this.bestRetailerDetails = [];
          this.bestRetailerPercentage = [];
          this.bestRetailersSoldCost = [];
          this.bestDistributorDetails = [];
          this.bestDistributorPercentage = [];
          this.bestDistributorsSoldCost = [];
          this.barChartProductData = [];
          this.barChartRetailerData = [];
          this.barChartDistributorData = [];
          this.collectionAndCreditDetails = this.BestRetailerDistributorProductDetails.CollectionAndCreditDetails;


          this.BestRetailerDistributorProductDetails.BestProductBySoldRate.forEach((data2, i) => {
            if (i < 11) {

              const proDataObj = {
                data: [data2.ProductSoldPercentageByRate], label: data2.ProductName
              };
              this.barChartProductData.push(proDataObj);
              this.bestProductDetails.push(data2.ProductName);
              this.bestProductPercentage.push(data2.ProductSoldPercentageByRate);
              this.bestProductsSoldCost.push(data2.SoldCost);


            }
          });

          if (this.BestRetailerDistributorProductDetails.BestProductBySoldRate.length > 11) {
            const productName = 'Others';

            let productPer = 0;
            let soldCost = 0;
            this.BestRetailerDistributorProductDetails.BestProductBySoldRate.forEach((d, i) => {
              if (i > 11) {
                productPer += d.ProductSoldPercentageByRate;
                soldCost += d.SoldCost;
              }
            });
            const proDataObj = {
              data: [FunctionUtils.roundDecimal(productPer, 2)], label: productName
            };
            this.barChartProductData.push(proDataObj);
            this.bestProductDetails.push(productName);
            this.bestProductPercentage.push(FunctionUtils.roundDecimal(productPer, 2));
            this.bestProductsSoldCost.push(FunctionUtils.roundDecimal(soldCost, 2));

          }




          this.BestRetailerDistributorProductDetails.BestRetailers.forEach((data3, i) => {
            if (i < 11) {

              const retailerDataObj = {
                data: [data3.RetaileSoldPercentage], label: data3.RetailerName
              };
              this.barChartRetailerData.push(retailerDataObj);
              this.bestRetailerDetails.push(data3.RetailerName);
              this.bestRetailerPercentage.push(data3.RetaileSoldPercentage);
              this.bestRetailersSoldCost.push(data3.RetaileSoldCost);

            }
          });
          if (this.BestRetailerDistributorProductDetails.BestRetailers.length > 11) {
            const retailerName = 'Others';

            let soldPer = 0;
            let soldCost = 0;
            this.BestRetailerDistributorProductDetails.BestRetailers.forEach((d, i) => {
              if (i > 11) {
                soldPer += d.RetaileSoldPercentage;
                soldCost += d.RetaileSoldCost;
              }
            });
            const proDataObj = {
              data: [FunctionUtils.roundDecimal(soldPer, 2)], label: retailerName
            };
            this.barChartRetailerData.push(proDataObj);
            this.bestRetailerDetails.push(retailerName);
            this.bestRetailerPercentage.push(FunctionUtils.roundDecimal(soldPer, 2));
            this.bestRetailersSoldCost.push(FunctionUtils.roundDecimal(soldCost, 2));

          }

          this.BestRetailerDistributorProductDetails.BestDistributors.forEach((data4, i) => {
            if (i < 11) {

              const distributorDataObj = {
                data: [data4.DistributorPercentage], label: data4.DistributorName
              };
              this.barChartDistributorData.push(distributorDataObj);
              this.bestDistributorDetails.push(data4.DistributorName);
              this.bestDistributorPercentage.push(data4.DistributorPercentage);
              this.bestDistributorsSoldCost.push(data4.DistributorSoldCost);

            }
          });

          if (this.BestRetailerDistributorProductDetails.BestDistributors.length > 11) {
            const distributorName = 'Others';

            let soldPer = 0;
            let soldCost = 0;
            this.BestRetailerDistributorProductDetails.BestDistributors.forEach((d, i) => {
              if (i > 11) {
                soldPer += d.DistributorPercentage;
                soldCost += d.DistributorSoldCost;
              }
            });
            const proDataObj = {
              data: [FunctionUtils.roundDecimal(soldPer, 2)], label: distributorName
            };
            this.barChartDistributorData.push(proDataObj);
            this.bestDistributorDetails.push(distributorName);
            this.bestDistributorPercentage.push(FunctionUtils.roundDecimal(soldPer, 2));
            this.bestDistributorsSoldCost.push(FunctionUtils.roundDecimal(soldCost, 2));

          }




          // this.doughtnutChart();

          this.logService.log('DashboardComponent', 'getBestRetailerDistributorProduct()', 'Report Details in local obj-', this.BestRetailerDistributorProductDetails)


          this.message = '';
        } else {
          this.logService.warn('DashboardComponent', 'getBestRetailerDistributorProduct()', 'onSuccess', 'Report details is empty')
          this.message = this.stringUtility.unAvailableMessage;
        }
        this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('DashboardComponent', 'getBestRetailerDistributorProduct()', 'onError', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.message = this.stringUtility.errorMessage;
        this.isLoading = false;
        return throwError(error);
      });

  }
  async getInventory(pageNumber = PageNo, rowCount = ROW_COUNT, sortOrder = 'desc') {
    this.isLoading = true;
    if (pageNumber === 1) {
      this.inventoryDetails = [];
      this.message = this.stringUtility.loadingMessage;
    }
  //  let origResults = await this.idbService.getAllData('InventoryStore');
    this.AllServices.GetInventory(pageNumber, rowCount, sortOrder).subscribe(
      async data => {
        this.logService.log('InventoryManagementComponent', 'getInventory()', 'onSuccess', data)
        if (data.length > 0) {
          let proarry = [];
          const proar = [];
          map(data, function (item, i) {
            if (item) {
              proar.push(new InventoryDetailsWithTotal(item));
             }
          });
          if(proar[0].InventoryDetails.length > 0){
          proarry = proar[0].InventoryDetails;
          proarry.map(prod => {
            const noOfUnitPerPacket = prod.NoOfUnitPerPacket;
            prod.WarehouseDetails.map(warehousePro => {
              warehousePro.PackedSalePrice = warehousePro.Sale_Price * noOfUnitPerPacket;
              warehousePro.PackedSalePrice = FunctionUtils.roundDecimal(warehousePro.PackedSalePrice, 2);
              warehousePro.BatchLotNos.map(batchwarehousePro =>{
                if( batchwarehousePro.Batch_WarehouseId == 0){
                 warehousePro.IsShowBar = true;
                }
             }) 
            })
          })
        //  await this.syncDown(proarry, origResults);
          this.inventoryDetails = [...this.inventoryDetails, ...proarry];
          this.inventoryDetails.map(data1 => {
            data1.StatusCode = this.functionUtil.getInventoryStatusCode(data1.TotalQuantity_Available, data1.TotalQuantity_inTransit);
          });
          //  this.inventoryDetails.sort(this.functionUtil.sortProductByStatusAndName);
          this.logService.log('InventoryManagementComponent', 'getInventory()', 'inventory details in local array-', this.inventoryDetails)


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
      //    this.idbService.addDataByKey('InventoryStore', this.inventoryDetails, "inventoryData")
        } else {
          this.logService.warn('InventoryManagementComponent', 'getInventory()', 'inventory data is empty ')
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
        this.logService.error('InventoryManagementComponent', 'getInventory()', 'onError()', error)
        if (pageNumber === 1) {
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          this.message = this.stringUtility.errorMessage;
        } else
          this.message = '';
        return throwError(error);
      });


  }
/*
  async syncDown(remoteData, localResults) {
    for (const remoteItem of remoteData) {
      let origData = null;
      if (localResults) {
        let updateData = find(localResults, (item) => item.ProductCode == remoteItem.ProductCode);
        if (updateData) {
          if (!isEqual(updateData, remoteItem)) {
            await this.idbService.addDataByKey('InventoryStore', updateData, updateData.ProductCode)
          }
        }
        else {
          await this.idbService.addDataByKey('InventoryStore', remoteItem, remoteItem.ProductCode)
        }
      }
      else {
        await this.idbService.addDataByKey('InventoryStore', remoteItem, remoteItem.ProductCode)
      }
    }
  }
*/

  onClickExpiryProduct(data) {
    this.inventoryDetailObj = null;
    const productDetails: ExpiryAlertProductDetails = {...data};

    this.inventoryDetails.forEach(pro => {
      if (pro.ProductCode === productDetails.ProductCode)
        this.inventoryDetailObj = pro;
    });

    this.inventoryDetailsBtn.nativeElement.click();
  }
  closeExpiryDetailsModal(){
    this.inventoryDetailObj=null;
  }

  getStatusClasses(status: string) {
    return this.functionUtil.getExpiryStatus(status);

  }

  onUploadImage(fileData) {
    this.IsProgress = true;
    this.AllServices.UploadUserProfileImage(fileData, this.logdata.Id)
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
            //   console.log('events',events.body);
            this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
            this.closeUploadImgModal();
            this.isImageUpload = false;
            localStorage.setItem(Key_Name.ImageUploadFlag, FunctionUtils.encryptData(1));
            break;
          }
        }

      },
        error => {
          this.IsProgress = false;
          this.fileUploadProgress = this.stringUtility.errorMessage;
          //  console.error('error onSubmit(): ', error);
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          return throwError(error);

        });
  }
  onChangeDate(value: any) {
    this.IsUserSelectDate = false;
    this.fromDate = null;
    this.toDate = null;

    this.minToDate = this.today;
    this.maxFromDate = this.today;
    this.isLoading = true;
    this.retailerBodyText = dashboardSchema.Retailer.StatusCardBody1;
    this.productBodyText = dashboardSchema.Product.StatusCardBody1;
    this.distributorBodyText = dashboardSchema.Distributor.StatusCardBody1;
    this.retailerHeadingText = dashboardSchema.Retailer.StatusCardHeading1;
    this.productHeadingText = dashboardSchema.Product.StatusCardHeading1;
    this.distributorHeadingText = dashboardSchema.Distributor.StatusCardHeading1;

    switch (value) {
      case Key_Name.YTD: {
        const currentYear = this.today.getFullYear();
        const date2 = (new Date('1/1/' + currentYear))
        const date1 = this.today;
        this.selectedOption = 'Year To Date'
        this.startDate = date2;
        this.endDate = date1;
        this.getBestRetailerDistributorProduct(date1, date2);
        break;
      }
      case Key_Name.Today: {
        const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
        const date1 = this.today;
        this.selectedOption = 'Today'
        this.startDate = date2;
        this.endDate = date1;
        this.retailerBodyText = dashboardSchema.Retailer.StatusCardBody;
        this.productBodyText = dashboardSchema.Product.StatusCardBody;
        this.distributorBodyText = dashboardSchema.Distributor.StatusCardBody;
        this.retailerHeadingText = dashboardSchema.Retailer.StatusCardHeading;
        this.productHeadingText = dashboardSchema.Product.StatusCardHeading;
        this.distributorHeadingText = dashboardSchema.Distributor.StatusCardHeading;
        this.getBestRetailerDistributorProduct(date1, date2);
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
        this.getBestRetailerDistributorProduct(date1, date2);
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
        this.getBestRetailerDistributorProduct(date1, date2);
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
        this.getBestRetailerDistributorProduct(date1, date2);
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
        this.getBestRetailerDistributorProduct(date1, date2);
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
         this.getBestRetailerDistributorProduct(date1, date2);
        break;
      }
      case Key_Name.SelectDateFromCalender: {
        this.isLoading = false;
        this.IsUserSelectDate = true;
        break;
      }
      default: {
        this.selectedOption = 'All'
        this.startDate = null;
        this.endDate = this.today;
        this.getBestRetailerDistributorProduct()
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
        this.getBestRetailerDistributorProduct(date1, date2)
        return true;
      }
    } else {
      this.isLoading = false;
      return false;
    }
  }

  getExpiryAlertProducts() {
    this.expiryAlertMessaage = this.stringUtility.loadingMessage;
    this.expiryAlertProductDetails = [];
    this.filterExpItems = [];
    this.AllServices.GetExpiryAlertProducts().subscribe(data => {
      if (data.length > 0) {
        this.expiryAlertMessaage = this.stringUtility.waitingMessage;
        this.logService.log('DashboardComponent', ' getExpiryAlertProducts()', 'onSuccess', data)
        const proarry = [];
        map(data, (item, i) => {
          if (item) {
            proarry.push(new ExpiryAlertProductDetails(item));
          }
        });
        this.expiryAlertProductDetails = proarry;
        this.filterExpItems = [...this.expiryAlertProductDetails];
        this.expiryAlertMessaage = '';
        this.logService.log('DashboardComponent', ' getExpiryAlertProducts()', 'data in local array', this.expiryAlertProductDetails)


      } else {

        this.expiryAlertMessaage = '';
        this.logService.warn('DashboardComponent', ' getExpiryAlertProducts()', 'onSuccess', data)
      }
    },
      error => {
        this.expiryAlertMessaage = this.stringUtility.errorMessage;
        this.logService.error('DashboardComponent', ' getExpiryAlertProducts()', 'onError', error);
        return throwError(error);
      }
    )
  }
  searchProductForExpiry() {

    const inventoryData = [...this.expiryAlertProductDetails];

    if (!this.searchTerm) {
      this.filterExpItems = inventoryData;
      this.expmessage = '';
      return;
    }

    let searchTerms = this.functionUtil.splitStringSearch(this.searchTerm).searchText;
    const searchRegex = new RegExp(searchTerms, 'i');

    this.filterExpItems = inventoryData.filter(item => 
        searchRegex.test(item.Name) || 
        searchRegex.test(item.ProductCode) || 
        searchRegex.test(item.ManufacturerName)
    );

    this.expmessage = this.filterExpItems.length ? '' : this.stringUtility.unAvailableMessage;
  
  }

  closeUploadImgModal() {
    this.closeUploadImgBtn.nativeElement.click();
  }
  openUploadImageModal() {
    // console.log('native element data-',this.openUploadBtn)
    this.openUploadBtn.nativeElement.click();
  }


  ngOnDestroy() {
    this.functionUtil.closeModal(this.closeUploadImgBtn);
    this.functionUtil.closeModal(this.inventoryCloseBtn);

  }
}
