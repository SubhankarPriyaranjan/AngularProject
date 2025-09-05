import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { Key_Name, Messsage, Status_Code } from "app/constants/AllConstrants";
import LoginTypes from "app/constants/LoginConstants";
import { LoaderService } from "app/services/loader.service";
import { AlertUtility, FunctionUtils } from "app/Utils";
import { FormValidator } from "app/validators/validators";
import { Login, LoginData } from "app/_models";
import { AllService, DataService, LogService } from "app/_services";
import { throwError } from "rxjs";

@Component({
    selector:'sign-up',
    templateUrl:'signUp.component.html',
    styleUrls:['signUp.component.scss']
})
export class SignUpComponent{
    IsLogin:boolean;
    model = new Login();
    logdata = new LoginData();
    isLoading = false;
    returnUrl: string;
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
    ngOnInit(){
      //  this.IsLogin=true;
        this.buildForm();
        this.isLoading = false;
        this.IsSessionExpire = this.dataserve.IsSessonExpire;
    }

    // toggleSignUp(){
    //     this.IsLogin=!this.IsLogin;
    // }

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

        //  this.allservice.loginUser(this.model)
        this.allservice.loginUserFromJWT(this.model)
            .subscribe(
                data => {
                    if (data != null) {
                        this.dataserve.IsLogOut = false;
                        this.loaderService.loaderShowAndHide(true)
                        this.logService.log('LoginComponent','loginUser()','onSuccess','data-',data);
                        this.logdata = data;
                    //    this.logService.log('LoginComponent','loginUser()','logdata-', this.logdata)
                      //  if (localStorage.getItem(Key_Name.CurrentUser))
                       //     localStorage.removeItem(Key_Name.CurrentUser);
                            if(localStorage.getItem(Key_Name.ImageUploadFlag))
                          localStorage.removeItem(Key_Name.ImageUploadFlag)

                        const encryptedData = FunctionUtils.encryptData({ data });
                        this.logService.log('LoginComponent','loginUser()','logdata after encrypt-', encryptedData)
                        localStorage.setItem(Key_Name.CurrentUser, encryptedData);
                        this.dataserve.logindata = this.logdata;
                   //     this.idbService.addDataByKey('LoginStore', this.logdata,'loginData').then(() => {
                    //      this.idbService.backgroundSync('LoginStore');
                     //   });;
                        if(!this.logdata.IsTermCondition){
                            this.router.navigateByUrl('outer/termPrivacyPolicy');
                        }else{
                            this.redirectAdminModule();
                       }
                    } else {
                        this.logService.warn('LoginComponent','loginUser()','no data available')
                        alert(data);
                    }
                //    this.isLoading = false;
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