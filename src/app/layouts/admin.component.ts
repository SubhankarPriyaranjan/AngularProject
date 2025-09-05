import { Component, OnInit, ViewEncapsulation, ElementRef, ViewChild } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { IDeactivateComponent } from 'app/_guards';
import { filter } from 'rxjs/operators';
import { Event as NavigationEvent } from "@angular/router";
import { JewelleryId, Key_Name, Messsage, SCREEN_SIZE, SMAKET_VERSION, TimeoutTime } from 'app/constants/AllConstrants';
// import { Idle, DEFAULT_INTERRUPTSOURCES } from '@ng-idle/core';
// import { Keepalive } from '@ng-idle/keepalive';
import {  AllService, DataService, LogService } from 'app/_services';
import { FunctionUtils } from 'app/Utils';
import { LoaderService } from 'app/services/loader.service';
import { UserIdleService } from 'angular-user-idle';
import { ConfigKeyValueDetails, LoginData, OrganisationDetails, UserDetails } from 'app/_models';
import { map } from 'underscore';
import { ResizeService } from 'app/_services/resize.service';
import { throwError } from 'rxjs';
@Component({

  templateUrl: './admin.component.html',
  styleUrls: [
    '../../assets/css/superadmin.scss',
  ],
  encapsulation: ViewEncapsulation.None
})
export class AdminComponent implements OnInit, IDeactivateComponent {
  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  @ViewChild('childModal', { static: false }) childModal: ElementRef;
  @ViewChild('menuBtn', { static: false }) menuBtn: ElementRef;
  IsPopstate: boolean = false;
  IsLoggedUser: boolean = false;
  // previousRoutePath = new BehaviorSubject<string>('');
  idleState:string;
  timedOut = false;
  lastPing?: Date = null;
  IsModalView: boolean;
  size: SCREEN_SIZE;
  VERSION:string;
  logdata = new LoginData();
  UserTypeName='';
  noOfPdfColumnSelected : number = 0;
  setnoOfPdfColumnSelected : string ='';
  noOfUIColumnSelected : number = 0;
  setnoOfUIColumnSelected : string ='';
  orgDetails: OrganisationDetails = null;
  Configresponse:ConfigKeyValueDetails[]=[];
  currentYear: number;
  constructor(
    private router: Router,
  //  private idle: Idle,
  //  private keepalive: Keepalive,
    private dataService: DataService,
    private logService: LogService,
    private funcionUtil: FunctionUtils,
    private loadService: LoaderService,
    private userIdle: UserIdleService,
    private resizeSvc: ResizeService,
    private allServices: AllService
  ) {

    router.events
      .pipe(
        // The "events" stream contains all the navigation events.
        //  I use only the NavigationStart event as it contains
        // information about what initiated the navigation sequence.
        filter(
          (event: NavigationEvent) => {

            return (event instanceof NavigationStart);

          }
        )
      )
      .subscribe(
        (event: NavigationStart) => {
          if (event.url !== '/login')
            this.dataService.IsSessonExpire = false;
          // --

          // - imperative (ie, user clicked a link).

          // - popstate (ie, browser controlled change such as Back button).

          // - hashchange
          //  "restoredState" property is defined when the navigation

          // event is triggered by a "popstate" event (ex, back / forward

          // buttons,or manully change router url). It will contain the ID of the earlier navigation event

          // to which the browser is returning.

          // --

          // CAUTION: This ID may not be part of the current page rendering.

          // This value is pulled out of the browser; and, may exist across

          // page refreshes.

          if (event.navigationTrigger === 'popstate') {
         //       if (event.restoredState)   
            this.IsPopstate = true;
          }

        }
      );
      this.resizeSvc.onResize$.subscribe(x => {
        this.size = x;
        this.onChangeScreenSize();
        this.logService.warn('AdminComponent', 'onScreenResize()', 'screen size', this.size)
      });

  }

  ngOnInit() {
    this.currentYear = new Date().getFullYear();
    this.checkAppVersion();
    // this.getOrgDetails();
    this.IsPopstate = false;
    this.VERSION=SMAKET_VERSION;
    this.getOrgConfigDetails()
    this.loadService.loaderShowAndHide(false);
     //Start watching for user inactivity.
    this.startWatching()
    // Ping Interval
   // this.userIdle.ping$.subscribe(() => console.log("PING"));
     // Start watching when user idle is starting.
     this.userIdle.onTimerStart().subscribe(count =>{ 
   //   this.idleState = Messsage.IdleStartMessage;
   if(count){
      this.idleState = Messsage.IdleTimoutWarningMessage + (TimeoutTime - count) + ' seconds!'
      this.logService.log('AdminComponent','inside ngOnInit()','onIdleStart',this.idleState);
      if(!this.IsModalView && count < 10){
      this.showChildModal();
      }
  
    }
      });
     
     // Start watch when time is up.
     this.userIdle.onTimeout().subscribe(() =>{ 
       this.idleState = Messsage.IdleTimeoutMessage;
      this.timedOut = true;
      this.dataService.IsSessonExpire = true;
      this.logService.log('AdminComponent','inside ngOnInit()','onTimeout',this.idleState);
      this.hideChildModal();
      this.dataService.IsLogOut = true;
      this.stopWatching();
      this.reset();
      this.router.navigateByUrl('/login');
    });

    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data; 
      this.UserTypeName=FunctionUtils.userTypeCheck(+this.logdata.UserType)
  }
  }

  canExit(): boolean {
    const IsLogOut = this.dataService.IsLogOut;
    const returnValue: boolean = this.funcionUtil.canLogOut(this.IsPopstate,IsLogOut);
    this.IsPopstate = this.IsPopstate ? false : this.IsPopstate;
    this.dataService.IsLogOut = returnValue;
    return returnValue;
  }
  stop() {
    this.userIdle.stopTimer();
  }

  stopWatching() {
    this.userIdle.stopWatching();
  }

  startWatching() {
    this.userIdle.startWatching();
    this.IsModalView = false;
  }

  reset() {
   // this.idle.watch();
   this.IsModalView = false;
    this.timedOut = false;
    this.stop();
  }
  hideChildModal(): void {
    this.closeBtn.nativeElement.click();
    this.IsModalView = false;
  }
  
  onClickMenu(){
   const e1=document.getElementById("rightContentBox1");
   switch(this.size){
    case SCREEN_SIZE.XS:{
      e1.style.marginLeft ='0px';
      break;
    }
    case SCREEN_SIZE.SM:{
      e1.style.marginLeft ='0px';
      break;
    }
    case SCREEN_SIZE.MD:{
      e1.style.marginLeft ='0px';
      break;
    }
    case SCREEN_SIZE.LG:{
      e1.style.marginLeft = (e1.style.marginLeft === '250px')?'75px':'250px';
      break;
    }
    case SCREEN_SIZE.XL:{
      e1.style.marginLeft = (e1.style.marginLeft === '250px')?'75px':'250px';
      break;
    }
  }
  
  }
  onChangeScreenSize(){
    switch(this.size){
      case SCREEN_SIZE.XS:{
        this.logService.info('AdminComponent', 'onChangeScreenSize()', 'screen size', 'XS');
        break;
      }
      case SCREEN_SIZE.SM:{
        this.logService.info('AdminComponent', 'onChangeScreenSize()', 'screen size', 'SM');
        break;
      }
      case SCREEN_SIZE.MD:{
        this.logService.info('AdminComponent', 'onChangeScreenSize()', 'screen size', 'MD');
        break;
      }
      case SCREEN_SIZE.LG:{
        this.logService.info('AdminComponent', 'onChangeScreenSize()', 'screen size', 'LG');
        break;
      }
      case SCREEN_SIZE.XL:{
        this.logService.info('AdminComponent', 'onChangeScreenSize()', 'screen size', 'XL');
        break;
      }
      default:{
       
        break;
      }
    }
  }
  stay() {
    this.hideChildModal();
    this.reset();
    this.startWatching();
  }
  getOrgConfigDetails(){
    this.allServices.GetCreateOrganisationConfigKeysValues().subscribe(
      data=>{
      this.logService.log('AdminComponent', 'getOrgConfigDetails()', 'on Success', data);
      if(data.length){
      const response:ConfigKeyValueDetails[]=[];
      map(data, item => {
        if (item) {
          response.push(new ConfigKeyValueDetails(item));
          this.Configresponse.push(new ConfigKeyValueDetails(item));
        }
      });
      const IsShowOrgLogo =response.find(config => config.Key === Key_Name.IsShowOrgLogo);
      if(IsShowOrgLogo){
        localStorage.setItem(Key_Name.IsShowOrgLogo,IsShowOrgLogo.Values);
      }
     const isStrictDetails=response.find(config => config.Key === Key_Name.IS_STRICT_MODE);
     if(isStrictDetails){
      localStorage.setItem(Key_Name.IS_STRICT_MODE,isStrictDetails.Values);
 //     localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(isStrictDetails.OrgId));
     }
     const isBillingModeDetails=response.find(config => config.Key === Key_Name.DEFAULT_BILLING_MODE);
     if(isBillingModeDetails){
      localStorage.setItem(Key_Name.DEFAULT_BILLING_MODE,isBillingModeDetails.Values);
      localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(isBillingModeDetails.OrgId));
     }
     const IshideSmaketLogo=response.find(config => config.Key === Key_Name.IshideSmaketLogo);
     if(IshideSmaketLogo){
      localStorage.setItem(Key_Name.IshideSmaketLogo,IshideSmaketLogo.Values);
     }
     const IsShippingAddress=response.find(config => config.Key === Key_Name.IsShippingAddress);
     if(IsShippingAddress){
      localStorage.setItem(Key_Name.IsShippingAddress,IsShippingAddress.Values);
     }
     const IsBankDetails=response.find(config => config.Key === Key_Name.IsBankDetails);
     if(IsBankDetails){
      localStorage.setItem(Key_Name.IsBankDetails,IsBankDetails.Values);
     }
     const IsUPIQR=response.find(config => config.Key === Key_Name.IsUPIQR);
     if(IsUPIQR){
      localStorage.setItem(Key_Name.IsUPIQR,IsUPIQR.Values);
     }
     const IsDetailsQR=response.find(config => config.Key === Key_Name.IsDetailsQR);
     if(IsDetailsQR){
      localStorage.setItem(Key_Name.IsDetailsQR,IsDetailsQR.Values);
     }
     const IsAuthorizedSignature=response.find(config => config.Key === Key_Name.IsAuthorizedSignature);
     if(IsAuthorizedSignature){
      localStorage.setItem(Key_Name.IsAuthorizedSignature,IsAuthorizedSignature.Values);
     }
     const IsBalanceSheet=response.find(config => config.Key === Key_Name.IsBalanceSheet);
     if(IsBalanceSheet){
      localStorage.setItem(Key_Name.IsBalanceSheet,IsBalanceSheet.Values);
     }
     const IsPaymentDetails=response.find(config => config.Key === Key_Name.IsPaymentDetails);
     if(IsPaymentDetails){
      localStorage.setItem(Key_Name.IsPaymentDetails,IsPaymentDetails.Values);
     }
     const IsHsnGrouping=response.find(config => config.Key === Key_Name.IsHsnGrouping);
     if(IsHsnGrouping){
      localStorage.setItem(Key_Name.IsHsnGrouping,IsHsnGrouping.Values);
     }
     const IsMRP=response.find(config => config.Key === Key_Name.IsMRP);
     if(IsMRP){
      localStorage.setItem(Key_Name.IsMRP,IsMRP.Values);
      (IsMRP.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductSize=response.find(config => config.Key === Key_Name.IsProductSize);
     if(IsProductSize){
      localStorage.setItem(Key_Name.IsProductSize,IsProductSize.Values);
      (IsProductSize.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductModelNumber=response.find(config => config.Key === Key_Name.IsProductModelNumber);
     if(IsProductModelNumber){
      localStorage.setItem(Key_Name.IsProductModelNumber,IsProductModelNumber.Values);
      (IsProductModelNumber.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductColor=response.find(config => config.Key === Key_Name.IsProductColor);
     if(IsProductColor){
      localStorage.setItem(Key_Name.IsProductColor,IsProductColor.Values);
      (IsProductColor.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductBrandName=response.find(config => config.Key === Key_Name.IsProductBrandName);
     if(IsProductBrandName){
      localStorage.setItem(Key_Name.IsProductBrandName,IsProductBrandName.Values);
      (IsProductBrandName.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductExpiryDate=response.find(config => config.Key === Key_Name.IsProductExpiryDate);
     if(IsProductExpiryDate){
      localStorage.setItem(Key_Name.IsProductExpiryDate,IsProductExpiryDate.Values);
      (IsProductExpiryDate.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductManufactureDate=response.find(config => config.Key === Key_Name.IsProductManufactureDate);
     if(IsProductManufactureDate){
      localStorage.setItem(Key_Name.IsProductManufactureDate,IsProductManufactureDate.Values);
      (IsProductManufactureDate.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     this.setnoOfPdfColumnSelected = this.noOfPdfColumnSelected+''
     localStorage.setItem(Key_Name.noOfPdfColumnSelected,this.setnoOfPdfColumnSelected);

     const isMrpUI=response.find(config => config.Key === Key_Name.isMrpUI);
     if(isMrpUI){
      localStorage.setItem(Key_Name.isMrpUI,isMrpUI.Values);
      (isMrpUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isSizeUI=response.find(config => config.Key === Key_Name.isSizeUI);
     if(isSizeUI){
      localStorage.setItem(Key_Name.isSizeUI,isSizeUI.Values);
      (isSizeUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isBrandUI=response.find(config => config.Key === Key_Name.isBrandUI);
     if(isBrandUI){
      localStorage.setItem(Key_Name.isBrandUI,isBrandUI.Values);
      (isBrandUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isModelNoUI=response.find(config => config.Key === Key_Name.isModelNoUI);
     if(isModelNoUI){
      localStorage.setItem(Key_Name.isModelNoUI,isModelNoUI.Values);
      (isModelNoUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isColorUI=response.find(config => config.Key === Key_Name.isColorUI);
     if(isColorUI){
      localStorage.setItem(Key_Name.isColorUI,isColorUI.Values);
      (isColorUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isMfgDateUI=response.find(config => config.Key === Key_Name.isMfgDateUI);
     if(isMfgDateUI){
      localStorage.setItem(Key_Name.isMfgDateUI,isMfgDateUI.Values);
      (isMfgDateUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isExpDateUI=response.find(config => config.Key === Key_Name.isExpDateUI);
     if(isExpDateUI){
      localStorage.setItem(Key_Name.isExpDateUI,isExpDateUI.Values);
      (isExpDateUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const IsLenthWidthColShow=response.find(config => config.Key === Key_Name.IsLenthWidthColShow);
     if(IsLenthWidthColShow){
      localStorage.setItem(Key_Name.IsLenthWidthColShow,IsLenthWidthColShow.Values);
      (IsLenthWidthColShow.Values === 'true')?this.noOfUIColumnSelected+=3:this.noOfUIColumnSelected+=0;
      (IsLenthWidthColShow.Values === 'true')?this.noOfPdfColumnSelected+=3:this.noOfPdfColumnSelected+=0;
     }
     this.setnoOfPdfColumnSelected = this.noOfPdfColumnSelected+''
     localStorage.setItem(Key_Name.noOfPdfColumnSelected,this.setnoOfPdfColumnSelected);

    //  const IsIndTypeJewellery=response.find(config => config.Key === Key_Name.IsIndTypeJewellery);
    //  if(IsIndTypeJewellery){
    //   localStorage.setItem(Key_Name.IsIndTypeJewellery,IsIndTypeJewellery.Values);
    //  }else{
    //   this.getOrgDetails();
    //  }
      this.getOrgDetails();
     this.setnoOfUIColumnSelected = this.noOfUIColumnSelected+''
     localStorage.setItem(Key_Name.noOfUIColumnSelected,this.setnoOfUIColumnSelected);
    
    
     const currency =response.find(config => config.Key === Key_Name.Currency);
     if(currency){
      localStorage.setItem(Key_Name.Currency,currency.Values);
      localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(currency.OrgId));
   
     const IsOrgShortName=response.find(config => config.Key === Key_Name.IsOrgShortName);
     if(IsOrgShortName){
      localStorage.setItem(Key_Name.IsOrgShortName,IsOrgShortName.Values);
     }
     
    }
  }else{
    localStorage.setItem(Key_Name.IsHsnGrouping,'true');
    this.getOrgDetails();
  }
    },
    
    error=>this.logService.error('AdminComponent', 'getOrgConfigDetails()', 'on Error', error)
    )
}
  getOrgDetails() {
    this.allServices.getOrgDetails().subscribe(
        data => {
            if (data != null) {
                this.logService.log('AdminComponent', 'getOrgDetails()', 'onSuccess', data)
                const orgDetails = Object.assign(new OrganisationDetails(data));
                this.orgDetails = orgDetails;
                this.orgDetails.lstIndustryDetails.forEach(item =>{
                if(item.Id == JewelleryId){
                  const IsIndTypeJewellery=this.Configresponse.find(config => config.Key === Key_Name.IsIndTypeJewellery);
                  localStorage.setItem(Key_Name.IsIndTypeJewellery,(IsIndTypeJewellery)?IsIndTypeJewellery.Values:'true') 
                  
                  const IsGrossWeight=this.Configresponse.find(config => config.Key === Key_Name.IsGrossWeight);
                  localStorage.setItem(Key_Name.IsGrossWeight,(IsGrossWeight)?IsGrossWeight.Values:'true') 

                  const IsNetWeight=this.Configresponse.find(config => config.Key === Key_Name.IsNetWeight);
                  localStorage.setItem(Key_Name.IsNetWeight,(IsNetWeight)?IsNetWeight.Values:'true') 
                
                  const IsMakingCharges=this.Configresponse.find(config => config.Key === Key_Name.IsMakingCharges);
                  localStorage.setItem(Key_Name.IsMakingCharges,(IsMakingCharges)?IsMakingCharges.Values:'true') 
                 

                  const IsPurity=this.Configresponse.find(config => config.Key === Key_Name.IsPurity);
                  localStorage.setItem(Key_Name.IsPurity,(IsPurity)?IsPurity.Values:'true') 
                  
                  const IsQty=this.Configresponse.find(config => config.Key === Key_Name.IsQty);
                  localStorage.setItem(Key_Name.IsQty,(IsQty)?IsQty.Values:'true')
                 
                  const IsOrnamentCatagory=this.Configresponse.find(config => config.Key === Key_Name.IsOrnamentCatagory);
                  localStorage.setItem(Key_Name.IsOrnamentCatagory,(IsOrnamentCatagory)?IsOrnamentCatagory.Values:'true') 

                  const IsAddProductSeparate=this.Configresponse.find(config => config.Key === Key_Name.IsAddProductSeparate);
                  localStorage.setItem(Key_Name.IsAddProductSeparate,(IsAddProductSeparate)?IsAddProductSeparate.Values:'true') 
                
                
                  
                }
                })
              
            }else{
                this.logService.warn('AdminComponent', 'getOrgDetails()', 'onSuccess', data)   
            }
            return true;
        },
        error => {
            this.logService.error('AdminComponent', 'getOrgDetails()', 'onError', error)
            return throwError(error);
        });
  }

  logout() {
    this.closeBtn.nativeElement.click();
    this.dataService.IsSessonExpire = true;
    this.dataService.IsLogOut = true;
    this.router.navigateByUrl('/login');
    this.reset();
    this.hideChildModal();
    this.stopWatching();
    
  }
  Logout() {
    if (confirm(Messsage.LogOutConfirmMsg)) {
  //  localStorage.removeItem('currentUser');
    this.dataService.IsLogOut = true;
    this.router.navigateByUrl('/');
    return true
    }else
    return false

}
checkAppVersion(): void {
  const currentVersion: string = SMAKET_VERSION; 
  const storedVersion: string | null = localStorage.getItem(Key_Name.appVersion);

  if (!storedVersion || storedVersion !== currentVersion) {
    localStorage.setItem(Key_Name.appVersion, currentVersion);
    location.reload();
  }
}
  showChildModal() {
    this.childModal.nativeElement.click();
    this.IsModalView = true;
  }

  ngOnDestroy(){
    this.funcionUtil.closeModal(this.closeBtn);
  }

  /*
    getBaseUrl(preUrl:string){
      const tree: UrlTree = this.router.parseUrl(this.router.url);
      const g: UrlSegmentGroup = tree.root.children[PRIMARY_OUTLET];
      const s: UrlSegment[] = g.segments;
      console.log('activated Router s-',s[1].path);
      return s[1].path;
    }
    

    
    inactivityTime() {
        let time;
        window.onload = resetTimer;
        // DOM Events
        document.onmousemove = resetTimer;
        document.onkeypress = resetTimer;
        resetTimer() {
            clearTimeout(time);
            time = setTimeout(logout, 3000)
        }
    
    
        
    }
     
    

    */
}
