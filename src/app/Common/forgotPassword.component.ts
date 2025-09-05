import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { AllService, LogService } from 'app/_services';
import {  throwError } from 'rxjs';
import { forgotPassUserDetails } from 'app/_models';
import { AlertUtility } from 'app/Utils';
import { Status_Code, Key_Name } from 'app/constants/AllConstrants';
import { Router } from '@angular/router';

@Component({
    moduleId: module.id,
    templateUrl: 'forgotPassword.component.html'
})
export class forgotPasswordComponent implements OnInit {
    username: string;
    IsUserExist: boolean;
    ans: string;
    IsForgotAns: boolean;
    registeredEmail: string;
    IsEmailSent: boolean;
    form1: FormGroup;
    form2: FormGroup;
    form3: FormGroup;
    form4: FormGroup;
    IsLoading: boolean;
    UserDetails: forgotPassUserDetails;
    IsGenerateOtp: boolean;
    otp:string;
    ansCount: number;
    constructor(
        private formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private allService: AllService,
        private logService: LogService,
        private alertUtility: AlertUtility,
        private router: Router,
    ) { }

    buildForm1() {
        this.form1 = this.formBuilder.group({
            username: ['', Validators.required]
        })
    }
    buildForm2() {
        this.form2 = this.formBuilder.group({
            ans: ['', Validators.required]
        })
    }
    buildForm3() {
        this.form3 = this.formBuilder.group({
            email: ['', Validators.required, this.Formvalidate.emailValidation()]
        })
    }
    buildForm4() {
        this.form4 = this.formBuilder.group({
            OTP: ['', Validators.required,this.Formvalidate.otpValidation()]
        })
    }

    ngOnInit() {
        this.buildForm1();
        this.buildForm2();
        this.buildForm3();
        this.buildForm4();
        this.username = '';
        this.IsUserExist = false;
        this.ans = '';
        this.IsForgotAns = false;
        this.registeredEmail = '';
        this.IsEmailSent = false;
        this.IsLoading = false;
        this.IsGenerateOtp = false;
        this.ansCount = 0;
    }
    onContinue() {
        this.IsLoading = true;
        this.allService.GetSecurityQuestionByUser(this.username).subscribe(
            data => {
                this.logService.log('forgotPasswordComponent', 'onContinue()', 'onSuccess-', data);
                this.IsUserExist = true;
                this.UserDetails = new forgotPassUserDetails(data);
                this.IsLoading = false;
                this.ansCount = 0;
                return true;
            },
            error => {
                this.IsLoading = false;
                this.logService.error('forgotPasswordComponent', 'onContinue()', 'onError-', error);
                if (error.status === Status_Code.NOT_FOUND || error.status === Status_Code.BAD_PARAM) {
                    this.alertUtility.errorAlert(error.error.Message);
                }else{ 
                    this.alertUtility.errorAlert(error.status);
                }
                  
                return throwError(error);
            }
        )
    }
    onClickForgotAns() {
       this.ans ='';
       this.ansCount = 0;
        this.IsForgotAns = true;
        this.IsGenerateOtp = false;
    }
   
    onRequestResetPassword() {
        this.IsLoading = true;
        this.allService.GenerateForgotPasswordLink(this.UserDetails.Id,Key_Name.securityAnswer,'',this.ans).subscribe(data =>{
            this.logService.log('forgotPasswordComponent', 'onSubmit()', 'onSuccess-', data);
            this.IsLoading = false;
            this.IsEmailSent = true;
            this.ansCount = 0;
            return true;
        },
        error =>{
            this.IsLoading = false;
            this.logService.error('forgotPasswordComponent', ' onSubmit()', 'onError-', error);
            if ( error.status === Status_Code.BAD_PARAM) {
                this.ansCount += 1;
                if(this.ansCount > 2){
                    this.ansCount = 0;
                    this.ans = '';
                    alert('your maximum attempt is consume,please try by generate otp');
                    this.IsForgotAns = true;
                }else
                this.alertUtility.errorAlert(error.error.Message);
                
            }else{ 
                this.alertUtility.errorAlert(error.status);
            }
            return throwError(error);
        })
       
    }
    onGenerateOtp(){
        this.IsLoading = true;
        this.allService.GenerateForgotPasswordLink(this.UserDetails.Id,Key_Name.email,this.ans).subscribe(data =>{
            this.logService.log('forgotPasswordComponent', ' onGenerateOtp()', 'onSuccess-', data);
            this.IsLoading = false;
            this.IsGenerateOtp= true;
            this.ansCount = 0;
            return true;
        },
        error =>{
            this.IsLoading = false;
            this.logService.error('forgotPasswordComponent', 'onGenerateOtp()', 'onError-', error);
            if ( error.status === Status_Code.BAD_PARAM) {
                this.ansCount += 1;
                if(this.ansCount > 2){
                    this.ansCount = 0;
                    alert('your maximum attempt is consume,please try after some times');
                    this.router.navigateByUrl('/login');
                }else
                this.alertUtility.errorAlert(error.error.Message);
                
            }else{ 
                this.alertUtility.errorAlert(error.status);
            }
            return throwError(error);
        })
       
    }
    onBack(){
        this.ans = '';
        this.ansCount = 0;
        this.IsForgotAns = false;
        this.IsGenerateOtp = false;
        this.form2.reset();
        this.form3.reset();
        this.form4.reset();
    }
    verifyOtp(){
        this.IsLoading = true;
        this.allService.ValidatePasswordResetOtp(this.otp).subscribe(data =>{
            this.logService.log('forgotPasswordComponent', ' verifyOtp()', 'onSuccess-', data);
            this.IsLoading = false;
            this.IsEmailSent = true;
            this.ansCount = 0;
            return true;
        },
        error =>{
            this.IsLoading = false;
            this.logService.error('forgotPasswordComponent', 'verifyOtp()', 'onError-', error);
            if (error.status === Status_Code.NOT_FOUND || error.status === Status_Code.BAD_PARAM) {
                this.ansCount += 1;
                if(this.ansCount > 2){
                    this.ansCount = 0;
                    alert('your maximum attempt is consume,please try after some times');
                    this.router.navigateByUrl('/login');
                }else
                this.alertUtility.errorAlert(error.error.Message);
                
            }else{ 
                this.alertUtility.errorAlert(error.status);
            }
            return throwError(error);
        })
    }
}