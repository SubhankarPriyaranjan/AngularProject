import { OnInit, Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { AllService, LogService } from 'app/_services';
import { AlertUtility } from 'app/Utils';
import { throwError } from 'rxjs';
import { Params, ActivatedRoute } from '@angular/router';
import { Status_Code } from 'app/constants/AllConstrants';

@Component({
    moduleId: module.id,
    templateUrl: 'resetPassword.component.html'
})
export class resetPasswordComponent implements OnInit{
    form: FormGroup;
    newPass:string;
    confirmPass:string;
    showPassword:boolean;
    IsValid:boolean;
    IsLoading:boolean;
    Token:string;
constructor(
    private formBuilder: FormBuilder,
    private Formvalidate: FormValidator,
    private allService: AllService,
    private logService:LogService,
    private alertUtility:AlertUtility,
    private route: ActivatedRoute,
){

}

buildForm() {
    this.form = this.formBuilder.group({
        NewPassword: ['', Validators.compose([Validators.required, null, (control) => this.Formvalidate.passwordValidate(control)])],
        Confirmpassword: ['', Validators.required],
    },
        { validator: this.Formvalidate.matchingPasswords('NewPassword', 'Confirmpassword') }
    );
}
    ngOnInit(){
        this.buildForm();
        this.newPass='';
        this.confirmPass='';
        this.showPassword = false;
        this.IsValid = false;
        this.IsLoading = false;
        this.route.queryParams.subscribe((params: Params) => {
            this.Token = params['Token'];
        });
    }
    onClickPassword() {
        this.showPassword = !this.showPassword;
    }
 

    onSubmit(){
        this,this.IsLoading = true;
        this.allService.UpdatePassword(this.Token,this.newPass).subscribe(data =>{
            this.logService.log('resetPasswordComponent', 'onSubmit()', 'onSuccess-', data);
            this.IsLoading = false;
            this.IsValid = true;
            return true;
        },
        error =>{
            this.IsLoading = false;
            this.logService.error('resetPasswordComponent', ' onSubmit()', 'onError-', error);
            if (error.status === Status_Code.NOT_FOUND || error.status === Status_Code.BAD_PARAM) {
                this.alertUtility.errorAlert(error.error.Message);
            }else{ 
                this.alertUtility.errorAlert(error.status);
            }
            return throwError(error);
        })
       
    }   
       
    
}