import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, Params, NavigationEnd } from '@angular/router';
import {  LoginData} from '../_models/index'
import { AllService, DataService, LogService } from '../_services/index';
import { FormBuilder} from '@angular/forms';
import { Key_Name, Messsage } from 'app/constants/AllConstrants';
import { FunctionUtils, AlertUtility, StringUtility } from 'app/Utils';
import { throwError } from 'rxjs';
import { OnlinePaymentComponent } from 'app/paymentGatway/onlinePayment.component';

@Component({
    moduleId: module.id,
    templateUrl: 'homeuser.component.html'
})

export class HomeUser implements OnInit {
    @ViewChild('onlinePaymentEleRef', { static: false }) onlinePaymentEleRef: OnlinePaymentComponent;
    public IsOrgValid = false;
    public IsNotValid = false;
    private OrgUnqToken = '';
    private NewUserToken = '';
    CompletionState:number;
     OrgName = '';
    logdata = new LoginData();
    alertUtility = new AlertUtility();
    stringUtility = new StringUtility();
    message:any;
    url='';
    IsUserValid: boolean;
    compStateMessage:string;
    compStateBtnText:string;
    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private allservice: AllService,
        public formBuilder: FormBuilder,
        private dataservice: DataService,
        private logService: LogService,
    ) {
        this.router.events.subscribe((val) => {
            if (val instanceof NavigationEnd) {
              //     console.log(val.url);
              this.url = val.url;
            }
        });
     }

    ngOnInit() {
        this.message = this.stringUtility.loadingMessage;
        this.logService.log('HomeUser','ngOnInit()','url-',this.url);
        let validateOrgUrlRegExp = /homeuser/gi; 
        let validateNewUserUrlRegExp = /ValidateNewUser/gi; 
        this.alertUtility = new AlertUtility();
        if (this.url.search(validateOrgUrlRegExp) != -1 ) { 
            this.message = this.stringUtility.waitingMessage;
            this.logService.log('HomeUser','ngOnInit()',"contain homeuser route" );
            this.route.queryParams.subscribe((params: Params) => {
                this.OrgUnqToken = params['id'];
            });
            this.logService.log('HomeUser','ngOnInit()','inside homeuser route','get org unique token','token id-',this.OrgUnqToken)
            if (this.OrgUnqToken) {
                this.subscriptionCompanyValidation()
            } 
         } else if(this.url.search(validateNewUserUrlRegExp) != -1){ 
            this.message = this.stringUtility.waitingMessage;
            this.logService.log('HomeUser','ngOnInit()',"contain ValidateNewUser route" );
            this.route.queryParams.subscribe((params: Params) => {
                this.NewUserToken = params['id'];
            });
            this.logService.log('HomeUser','ngOnInit()','inside ValidateNewUser route','get new user unique token','token id-',this.NewUserToken)
            if (this.NewUserToken) {
                this.subscriptionUserValidation();
            } 

         }else{
             this.message = this.stringUtility.errorMessage;
         } 
       
        //#endregion
        //#region get user unique token from url
        // this.route.queryParams.subscribe((params: Params) => {
        //     this.NewUserToken = params['id'];
        //     console.log(this.NewUserToken);
        // });
        // if (this.NewUserToken) {
        //     this.subscriptionUserValidation();
        // }
        // #endregion
    }
    subscriptionCompanyValidation() {
        this.allservice.SubscriptionCompanyValidation(this.OrgUnqToken).subscribe(
            data => {
                if(data != null){
                    this.dataservice.data = data;
                    this.CompletionState = data.CompletionState;
                    this.getCompStateDetails();
                    this.logService.log('HomeUser','subscriptionCompanyValidation()','onSuccess-','data-',data);
                    this.IsOrgValid = true;
                    this.getOrganizationName(data.OrgId);
                    const encryptedData = FunctionUtils.encryptData({ data });
                    this.logService.log('HomeUser','subscriptionCompanyValidation()','tokenvalidate data after encrypt-', encryptedData)
                    localStorage.setItem(Key_Name.ValidateTokenData, encryptedData);
                    if(localStorage.getItem(Key_Name.SuperAdminUserData))                  
                    localStorage.removeItem(Key_Name.SuperAdminUserData);
                }else{
                    this.message = this.stringUtility.errorMessage;
                }
                
                return true;
            },
            error => {
                this.logService.error('HomeUser','subscriptionCompanyValidation()','onError-','data-',error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsOrgValid = false;
                this.message = this.stringUtility.errorMessage;
                return throwError(error);
            });
    }


    subscriptionUserValidation() {

        this.allservice.subscriptionUserValidation(this.NewUserToken).subscribe(
            data => {
                /*
                this.dataservice.returnData.NewUserId = data;
                this.dataservice.returnData.CompState = 1;
                this.router.navigateByUrl('/register');
                */
                 if(data != null){
                    this.dataservice.data = data;
                    this.CompletionState = data.CompletionState;
                    this.getCompStateDetails();
                    this.logService.log('HomeUser','subscriptionUserValidation()','onSuccess-','data-',data);
                    this.IsUserValid = true;
                    this.getOrganizationName(data.OrgId);
                    const encryptedData = FunctionUtils.encryptData({ data });
                    this.logService.log('HomeUser','subscriptionUserValidation()','tokenvalidate data after encrypt-', encryptedData)
                    localStorage.setItem(Key_Name.ValidateTokenData, encryptedData);
                    if(localStorage.getItem(Key_Name.SuperAdminUserData))               
                    localStorage.removeItem(Key_Name.SuperAdminUserData);
                 }else{
                     this.message = this.stringUtility.errorMessage;
                 }
                 return true;

            },
            error => {
                this.logService.error('HomeUser','subscriptionUserValidation()','onError-','data-',error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsUserValid = false;
                this.message = this.stringUtility.errorMessage;
                return throwError(error);
            });
    }


    getOrganizationName(Id: number) {
        this.allservice.getorganizationName(Id).subscribe(
            data => {
                this.logService.log('HomeUser','getOrganizationName()','onSuccess-','org name-',data);
                this.OrgName = data;
                this.message = '';
                return true;
            },
            error=>{
                this.OrgName = null;
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.logService.log('HomeUser','getOrganizationName()','onError-',error);
                this.message = this.stringUtility.errorMessage;
                return throwError(error);  
            });
    }


    redirectToRegister() {
        this.router.navigateByUrl('/register');
    }

    getCompStateDetails(){
        switch(this.CompletionState){
            case 0:{
                this.compStateMessage=Messsage.CompStateMessage0;
                this.compStateBtnText=Key_Name.CREATE_USER_BTN_TEXT;
                break;
            }
            case 1:{
                this.compStateMessage=Messsage.CompStateMessage1;
                this.compStateBtnText=Key_Name.UPDATE_USER_BTN_TEXT;
                break;
            }
            case 2:{
                this.compStateMessage=Messsage.CompStateMessage2;
                this.compStateBtnText='';
                break;
            }
            default:{
                this.compStateMessage=Messsage.CompStateMessage0;
                this.compStateBtnText=Key_Name.CREATE_USER_BTN_TEXT;
                break;
            }
        }
    }
    
}
