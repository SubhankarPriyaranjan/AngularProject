import { Component, OnInit } from '@angular/core';
import { Router} from '@angular/router';
import { Login, LoginData, Countries } from '../_models/index'
import { AllService, DataService, LogService } from '../_services/index';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import LoginTypes from 'app/constants/LoginConstants';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Status_Code, Messsage, Key_Name, FormCompState } from 'app/constants/AllConstrants';
import { LoaderService } from 'app/services/loader.service';
import { throwError } from 'rxjs';
import { FormValidator } from 'app/validators/validators';

@Component({
    moduleId: module.id,
    templateUrl: 'login.component.html'
})

export class LoginComponent implements OnInit {
    model = new Login();
    logdata = new LoginData();
    isLoading = false;
    returnUrl: string;
    public country: Countries[];
    form: FormGroup;
    alertUtility = new AlertUtility();
    showPassword:boolean;
    IsSessionExpire: boolean;
    constructor(
        private router: Router,
        private allservice: AllService,
        public formBuilder: FormBuilder,
        private dataserve: DataService,
        private logService: LogService,
        private loaderService: LoaderService,
      private Formvalidate: FormValidator,
    ) { }
    ngOnInit() {
        this.buildForm();
        this.isLoading = false;
        this.IsSessionExpire = this.dataserve.IsSessonExpire;
    }
    buildForm() {
        this.form = this.formBuilder.group({
            Username: ['', Validators.required,this.Formvalidate.cannotContainSpace()],
            Password: ['', Validators.required,this.Formvalidate.cannotContainSpace()],
        });
    }
    redirectAdminModule() {
        switch (+this.logdata.UserType) {
            case LoginTypes.SuperAdmin: {
                this.router.navigateByUrl('admin/superadmin');
                break;
            }
            case LoginTypes.MarketAdmin: {
                this.router.navigateByUrl('admin/marketadmin');
                break;
            }
            case LoginTypes.EmployeeAdmin: {
                this.router.navigateByUrl('admin/distributoradmin');
                break;
            }
            case LoginTypes.RetailorAdmin: {
                this.router.navigateByUrl('admin/retailoradmin');
                break;
            }
            case LoginTypes.SmaketUser: {
                this.router.navigateByUrl('admin/empadmin');
                break;
            }
            default: {

                this.router.navigateByUrl('/login');
            }
        }
    }

    loginUser() {
        this.isLoading = true;
        this.allservice.loginUserFromJWT(this.model)
            .subscribe(
                data => {
                    if (data != null) {
                        this.dataserve.IsLogOut = false;
                        this.loaderService.loaderShowAndHide(true)
                        this.logService.log('LoginComponent','loginUser()','onSuccess','data-',data);
                        this.logdata = data;
                            if(localStorage.getItem(Key_Name.ImageUploadFlag))
                          localStorage.removeItem(Key_Name.ImageUploadFlag)
                        const encryptedData = FunctionUtils.encryptData({ data });
                        this.logService.log('LoginComponent','loginUser()','logdata after encrypt-', encryptedData)
                        localStorage.setItem(Key_Name.CurrentUser, encryptedData);
                        localStorage.setItem(Key_Name.USER_TYPE, this.logdata.UserType);
                        this.dataserve.logindata = this.logdata;
                        if(!this.logdata.IsTermCondition){
                            this.router.navigateByUrl('outer/termPrivacyPolicy');
                        }else if(this.logdata.CompState == FormCompState.SecondForm){
                            this.router.navigateByUrl('outer/orgDetailsForm');
                        }else{
                            this.redirectAdminModule();
                       }
                    } else {
                        this.logService.warn('LoginComponent','loginUser()','no data available')
                        alert(data);
                    }
                    return true;
                },
                error => {
                    this.logService.error('LoginComponent','loginUser()','onError-','error details-',error)
                    if ((error.status) || error.status === 0) {
                        if (error.status === Status_Code.UNAUTHORISED) {
                            this.alertUtility.errorAlert(Messsage.WRONG_CREDENTIAL);
                        } else
                            this.alertUtility.errorAlert(error.status);
                    }
                    this.isLoading = false;
                    return throwError(error);
                });
    }

    onClickPassword(){
        this.showPassword = !this.showPassword;
    }

}
