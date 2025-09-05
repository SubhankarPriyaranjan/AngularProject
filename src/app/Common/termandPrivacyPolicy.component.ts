import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AllService } from 'app/_services';
import LoginTypes from 'app/constants/LoginConstants';
import { Router } from '@angular/router';
import { LoginData } from 'app/_models';
import { throwError } from 'rxjs';
import { FormCompState, Key_Name, ServerBaseUrl } from 'app/constants/AllConstrants';
import { FunctionUtils } from 'app/Utils';
import { outerTemp } from './CommonSchema';
import { LoaderService } from 'app/services/loader.service';

@Component({
    moduleId: module.id,
    templateUrl: 'termandPrivacyPolicy.component.html'
})
export class TermPrivacyPolicyComponent implements OnInit{
    termConditionContent:string;
    IsTermConditionChecked: boolean;
    logdata = new LoginData();
    termConditionHeader:string;
    IsOuter:boolean;
    header:string;
    content:string;
    constructor(
        private allservice: AllService,
        private router: Router,
        private loaderService:LoaderService,
    ){}

    ngOnInit(){
        window.scrollTo(0, 0);
        this.loaderService.loaderShowAndHide(false)
        this.termConditionHeader = outerTemp.termandPrivacyHeader;
        this.termConditionContent = outerTemp.termContent;
        this.IsOuter = false;
        this.header = outerTemp.termHeader;
        this.content =outerTemp.termContent;
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
        }else{
            this.router.navigateByUrl('/home');
        }
    }

    onCheckTermCondition(event){
        this.IsTermConditionChecked=event.target.checked;
}
redirectOrgDetailsForm(){
    
    this.router.navigateByUrl('outer/orgDetailsForm');
}
redirectAdminModule(){
    this.loaderService.loaderShowAndHide(true)  
    switch (+this.logdata.UserType) {
        case LoginTypes.SuperAdmin:
            this.router.navigateByUrl('admin/superadmin');
            break;
        case LoginTypes.MarketAdmin:
            this.router.navigateByUrl('admin/marketadmin');
            break;
        case LoginTypes.EmployeeAdmin:
            this.router.navigateByUrl('admin/distributoradmin');
            break;
        case LoginTypes.RetailorAdmin:
            this.router.navigateByUrl('admin/retailoradmin');
            break;
        case LoginTypes.SmaketUser:
            this.router.navigateByUrl('admin/empadmin');
            break;
        default:
            this.loaderService.loaderShowAndHide(false)
            this.router.navigateByUrl('/login');
    }
}
onClickAgree(){ 
    this.allservice.IsTermAndCondition(this.IsTermConditionChecked).subscribe(data =>{
        if((this.logdata.CompState == FormCompState.SecondForm) && (this.logdata.UserType == ''+LoginTypes.SuperAdmin)){
            this.router.navigateByUrl('outer/orgDetailsForm');
        }else{
            this.redirectAdminModule();
       }
        return true;
    },
    error =>{
        return throwError(error)
    }
    
    )
   

}
onBack(){
    this.IsTermConditionChecked = false;
    
    if (localStorage.getItem(Key_Name.CurrentUser)) {
        localStorage.removeItem(Key_Name.CurrentUser);
        if(localStorage.getItem(Key_Name.ImageUploadFlag))
      localStorage.removeItem(Key_Name.ImageUploadFlag)
    }
    this.router.navigateByUrl('/login');
}
onNavigate(){
      const url = ServerBaseUrl.WebUrl+'/privacyPolicy';
      window.open(url, '_blank');
}
    
}