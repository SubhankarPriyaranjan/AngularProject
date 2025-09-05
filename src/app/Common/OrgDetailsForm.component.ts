import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AllService, LogService } from 'app/_services';
import LoginTypes from 'app/constants/LoginConstants';
import { Router } from '@angular/router';
import { Common, Countries, GstRegUnregType, LoginData, MultiIndustryTypes, OrgDetails, States } from 'app/_models';
import { throwError } from 'rxjs';
import { Country, Key_Name, Messsage, ServerBaseUrl, UserType } from 'app/constants/AllConstrants';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { LoaderService } from 'app/services/loader.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';

@Component({
    moduleId: module.id,
    templateUrl: 'OrgDetailsForm.component.html',
    styleUrls:['OrgDetailsForm.component.scss']
})
export class OrgDetailsForm implements OnInit{
   
    logdata = new LoginData();
   
    IsOuter:boolean;
    header:string;
    content:string;
    form: FormGroup;
    model = new OrgDetails();
    common: Common[];
    industryTypes: MultiIndustryTypes[];
    indTypeCheckBox: number;
    selectedIndType: number[];
    selectedInds:MultiIndustryTypes[]= [];
    IsSelectIndustryType: boolean;
    IsSelectedIndustry: boolean;
    IsLoading: boolean;
    IsDemoOtherIndustry = false;
    // country: Countries[];
    state: States[];
    country = 'India';
    IsGSTFlag :boolean = false;
    InvalideGst: boolean;
    getGstRegUnreg =[];
    GstRegUnreg: GstRegUnregType[]=[];
    
    alertUtility = new AlertUtility();
    constructor(
        private allservice: AllService,
        private router: Router,
        private loaderService:LoaderService,
        private formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private logService: LogService,
        private commonService: AllService,
        private FunctionUtil: FunctionUtils,
    ){}
    buildForm() {
        this.form = this.formBuilder.group({
            GSTNo: [''],
            OtherIndustryName: [''],
            CountryId: [''],
            StateId: ['', Validators.required],
            GSTTypeID: [2],
        },
        );

    }

    ngOnInit(){
        window.scrollTo(0, 0);
        this.loaderService.loaderShowAndHide(false);
        this.buildForm();
        console.log("data check 3244 1", this.model)
        this.industryTypes = [];
        this.IsSelectIndustryType = false;
        this.getIndustryTpe();
        this.IsSelectedIndustry = false;
        this.IsLoading = false;
        // this.getCountries();
        this.getStates();
        this.IsGSTFlag = false;
        this.InvalideGst = false;
        this.getGstTypeAddGst();
        window.scrollTo(0, 0);
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
            if((localStorage.getItem('updateOrg2ndFormFlag')=='true') && (this.logdata.UserType == ''+UserType.SuperAdmin)){
                this.redirectAdminModule();                
              }
        }else{
            this.router.navigateByUrl('/home');
        }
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



setDefaultValue() {
    this.model = new OrgDetails();
    this.selectedIndType = null;
    this.industryTypes.map(data => {
        data.IsSelected = false;
    });
    // this.getBorderColor();
    this.buildForm();
    this.selectedInds = [];
    // this.IsDemoOtherIndustry = false;
}
// getCountries(): void {

//     this.allservice.getCountries().subscribe(
//         data => {
//             this.country = data;
//         });
// }
getStates() {

        this.allservice.getStates(Country.India).subscribe(data => {
            this.state = data
        });
    
}
onCheckgst(){
    this.logService.log('OrgDetailsForm', ' onCheckgst()', 'on Success-', this.IsGSTFlag); 
    this.model.GSTNo = '';
    this.model.GSTTypeID = 2;
    // this.IsGSTFlag = false;
    this.InvalideGst = false;

}
    onChangeGST() {
        this.InvalideGst =  false;
        if (!this.InvalideGst && this.model.GSTNo && (this.model.GSTNo.length == 15)) {
            this.model.GSTTypeID = 1;

            const newArray = this.form.controls.GSTNo.hasError('invalidGst') ? this.GstRegUnreg.filter(data => data.GSTType === "Un-Register") : this.GstRegUnreg.filter(data => data.GSTType !== "Un-Register");
            this.getGstRegUnreg = newArray;
            this.checkState(this.model.GSTNo);
        } else {
            this.model.GSTTypeID = 2;
        }
    }
    checkState(gstNo : string){
       const stateCode:string = gstNo.slice(0, 2);
       this.model.StateId=this.state.find(state => {
     
        if(state.StateCode == stateCode){
          return state.Id;
        }
  }).Id;
    //    this.state.find(state => {
    //         state.StateCode = stateCode;
    //    })
    }

getGstTypeAddGst() {
    this.GstRegUnreg = this.getGstRegUnreg = [];
    this.allservice.getGstTypeAddGst().subscribe(
      data => {        
        this.logService.log('OrgDetailsForm', ' getGstTypeAddGst()', 'on Success-', data);         
          this.GstRegUnreg = data;
          this.getGstRegUnreg = this.GstRegUnreg ;
        //   this.model.GSTTypeID = 2;
      });
  }
getIndustryTpe() {
    this.commonService.getIndustryType().subscribe(
        data => {
            this.common = data;
            const proarry = [];
            this.industryTypes = [];
            this.common.map((data1) => {

                proarry.push(new MultiIndustryTypes(data1));

            });
            this.industryTypes = [...proarry];

        });
}
toggleMultiSelectIndustryBox() {
    this.IsSelectIndustryType = !this.IsSelectIndustryType
}

onSelectDemoIndustryType(data: MultiIndustryTypes, event: any, index: number) {
    this.selectedInds = [];
    this.selectedIndType = [];
    data.IsSelected = event.target.checked;
    this.industryTypes.splice(index, 1, data);
    const existIndexOfOtherInd = this.industryTypes.findIndex(ind => (ind.Id === 4 && ind.IsSelected));
    this.IsDemoOtherIndustry = existIndexOfOtherInd > -1;
    
    if (this.IsDemoOtherIndustry) {
        this.form.get('OtherIndustryName').setValidators([Validators.required]);
    } else {
        this.form.get('OtherIndustryName').clearValidators();
        this.form.get('OtherIndustryName').reset();
    }
    this.form.get('OtherIndustryName').updateValueAndValidity();
    this.industryTypes.forEach(data => {
        if (data.IsSelected)
            this.selectedIndType = [...this.selectedIndType, data.Id];
            this.selectedInds = [...this.selectedInds,data];
    }
    );
    this.IsSelectedIndustry = (this.selectedIndType.length > 0) ? true : false;
    // this.getBorderColor()
}
submitOrgDetails(){
    
    // this.model.Industryid = (this.selectedIndType) ?([...this.selectedIndType]): [] ;
    this.model.IndTypeId = [...this.selectedIndType];
    this.model.CountryId = Country.India;
    this.allservice.updateOrganizationData(this.model).subscribe(
        _data => {
          this.logService.log('OrgDetailsForm', 'submitOrgDetails()', 'onSucess()', 'data= ', _data)
          //  this.closeModal();
          localStorage.setItem('updateOrg2ndFormFlag','true')
          alert(Messsage.SUBMIT);
          this.redirectAdminModule();
        //   this.IsLoading = true;
          return true;
        },
        error => {
          this.logService.error('OrgDetailsForm', 'submitOrgDetails()', 'onError()', 'error details-', error)
          //  console.log(error);
          if ((error.status) || error.status === 0) {
               this.alertUtility.errorAlert(error.status);
             }
          this.IsLoading = false;
          return throwError(error);
        });
}
    
}