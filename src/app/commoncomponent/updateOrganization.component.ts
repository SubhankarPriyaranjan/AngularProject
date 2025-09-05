import { Component, OnInit, ViewChild, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import {  Cities, Districts, LoginData, States, Common, Countries, GstRegUnregType, OrgDetails, MultiIndustryTypes, OrganisationDetails } from 'app/_models';
import { currency,  PageNo, Messsage } from 'app/constants/AllConstrants';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, PagerService, LogService, DataService } from 'app/_services';
import { FormValidator } from 'app/validators/validators';
import { throwError } from 'rxjs';
import { Router } from "@angular/router";

@Component({
    moduleId: module.id,
    templateUrl: 'updateOrganization.component.html',
    selector:'update-organization',
    styleUrls:['updateOrganization.component.scss']
  })

  export class UpdateOrganizationComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @Input() UserType:number;
    @Output() searchRetailer = new EventEmitter();
    @Output() updateUserList = new EventEmitter();
    @Output() updateNotAssociateUsers = new EventEmitter();
    @Input() IsUserDataAvailable:boolean;
    @ViewChild('addProductModalBtn', { static: false }) addProductModalBtn: ElementRef;
    @Output() updateOrgList = new EventEmitter();
    

    selectUndefinedOptionValue: any;
    model = new OrgDetails();
    common: Common[];
    country: Countries[];
    state: States[];
    city: Cities[];
    district: Districts[];
    isLoading: boolean;
    form: FormGroup;
    message: any;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    openDetails: boolean; 
    IsSelectIndustryType: boolean;
    industryTypes: MultiIndustryTypes[];
    IsDemoOtherIndustry: boolean;
    selectedIndType: number[];
    IsSelectedIndustry: boolean;
    IsOrgOtherIndustry = false; 
    currency:currency;
    IsGSTInvalid: boolean;
    IsPinInvalid: boolean;  
    mPageNo: number;   
    logdata= new LoginData();
    InvalidCIN:boolean;
    GstRegUnreg: GstRegUnregType[]=[];
    getGstRegUnreg =[];
    countryId : number;

    constructor(
        private allservice: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        public formBuilder1: FormBuilder,
        // public dataserve: DataService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private router:Router,
    ) {
    }

    buildForm() {
        this.form = this.formBuilder.group({
            Name: ['', Validators.required, this.Formvalidate.OrganisationNameValidation()],
            ShortName: ['', Validators.required, this.Formvalidate.ShortNameValidation()],
            GSTNo:[''],
            CIN: [''],
            PanOrTan: [''],
            GSTTypeID: [],
            ContactPerson: ['',Validators.required,this.Formvalidate.nameValidator()],
            Mobile: ['', Validators.required, this.Formvalidate.mobileValidator()],
            EmailId:  ['', Validators.required, this.Formvalidate.emailValidation()],
            Address1: [''],
            Address2: [''],
            CountryId: [101],
            StateId: [0],
            City: [0],
            District: [0],
            Pin: [''],
            OtherIndustryName: [''],
                
            // OrgId: [0, Validators.required],         
        });
    }
  
    get address() {
        return this.form.controls.Address as FormGroup;
    }

    ngOnInit(){
        this.mPageNo = PageNo;
        this.currency = FunctionUtils.getCurrency();
        this.setDefaultValues();
        this.buildForm();
        this.getCountries();
        // this.industryTypes = [];
    
        this.getGstTypeAddGst();
        this.countryId = 101;
        this.getStates();
        this.IsSelectedIndustry = false;
        this.IsSelectIndustryType = false;
    }
    getIndustryTpe(orgData: OrganisationDetails) {
        this.allservice.getIndustryType().subscribe(
            async data => {
                this.common = await data;
                const proarry = [];
                this.industryTypes = [];
                this.common.map((data1) => {
                    proarry.push(new MultiIndustryTypes(data1));

                });
                this.industryTypes = [...proarry];
                this.organizationSetData(orgData);
                this.logService.log('UpdateOrganizationComponent','getIndustryTpe()','data in this.industryTypes-',this.industryTypes);
            });

    }
    organizationSetData(data : OrganisationDetails){
        
        this.IsSelectIndustryType = false;
        this.logService.log('UpdateOrganizationComponent','openUpdateOrgModal()','data-',data);
        this.logService.log('UpdateOrganizationComponent','openUpdateOrgModal()','data in this.industryTypes-',this.industryTypes);
        // this.industryTypes = [...data1]; this.getGstRegUnRegType();
        if(data){
            const orgdata = new OrganisationDetails(data);
            this.model.CountryId = 101;
            this.model.EmailId = orgdata.EmailId;
            this.model.Name = orgdata.Name;
            this.model.ShortName = orgdata.ShortName.trim();
            this.model.GSTNo = orgdata.GSTNo;
            this.model.GSTType = orgdata.GSTType;
            this.model.GSTTypeID = orgdata.GSTTypeID;
            this.model.StateId = orgdata.Address.StateId;
            this.model.Phone = +orgdata.Phone;
            this.model.ContactPerson = orgdata.ContactPerson;
            this.model.Pin = orgdata.Address.Pin;
            this.model.City = orgdata.Address.City;
            this.model.DistrictId = orgdata.Address.DistrictId;
            this.model.CountryId = orgdata.Address.CountryId;
            this.model.Address1 = orgdata.Address.Address1;
            this.model.Address2 = orgdata.Address.Address2;
            this.getDistricts();
            this.getCity();
            // this.selectedIndType = [...
            this.selectedIndType = [];
                orgdata.lstIndustryDetails.forEach((data) => {
                    this.selectedIndType.push(data.Id)
            });
        // ]
        this.logService.log('UpdateOrganizationComponent','openUpdateOrgModal()','data in model-',this.model);
        if(orgdata.lstIndustryDetails.length && this.industryTypes.length){
            orgdata.lstIndustryDetails.forEach((data, index) => {
                const selectedIndex = this.industryTypes.findIndex((ind => ind.Id === data.Id));
                this.industryTypes[selectedIndex].IsSelected = true;
                if(data.Name.trim().toLowerCase() == 'other')
                this.model.OtherIndustryName = data.Description;
            });}
            this.IsSelectedIndustry = true;
            const existIndexOfOtherInd = this.industryTypes.findIndex(ind => (ind.Id === 4 && ind.IsSelected));
            this.IsOrgOtherIndustry = existIndexOfOtherInd > -1;
            if (this.IsOrgOtherIndustry) {
                this.form.get('OtherIndustryName').setValidators([Validators.required]);
            } 
            this.IsSelectedIndustry = (orgdata.lstIndustryDetails.length > 0) ? true:false;
           
            this.addProductModalBtn.nativeElement.click(); 
        }
    }
    openAddUser(){
        this.setDefaultValues();
        this.getGstRegUnRegType();
      
    }

    getCountries(): void {
        this.allservice.getCountries().subscribe(
            data => {
                this.country = data;
            });
            this.model.CountryId = 101;
            this.getStates();
    }
  

     openUpdateOrgModal(data : OrganisationDetails) {

        this.industryTypes = [];   
         this.getIndustryTpe(data);
        // this.addProductModalBtn.nativeElement.click(); 
    }

    toggleMultiSelectIndustryBox() {
        this.IsSelectIndustryType = !this.IsSelectIndustryType
    }
    onSelectDemoIndustryType(data: MultiIndustryTypes, event: any, index: number) {
        this.selectedIndType = [];
        data.IsSelected = event.target.checked;
        this.industryTypes.splice(index, 1, data);
        const existIndexOfOtherInd = this.industryTypes.findIndex(ind => (ind.Id === 4 && ind.IsSelected));
        this.IsOrgOtherIndustry = existIndexOfOtherInd > -1;
        if (this.IsOrgOtherIndustry) {
            this.form.get('OtherIndustryName').setValidators([Validators.required]);
        } else {
            this.form.get('OtherIndustryName').clearValidators();
            this.form.get('OtherIndustryName').reset();
        }
        this.form.get('OtherIndustryName').updateValueAndValidity();

        this.industryTypes.forEach(data => {
            if (data.IsSelected)
                this.selectedIndType = [...this.selectedIndType, data.Id]
        }
        );
        this.IsSelectedIndustry = (this.selectedIndType.length > 0) ? true:false;
        this.getBorderColor();
    }


    PostAddOrg() {
        this.model.IndTypeId = [...this.selectedIndType];
        this.logService.log('UpdateOrganizationComponent','PostAddOrg()','data in model-',this.model);
        this.allservice.updateOrganizationData(this.model).subscribe(
            _data => {
              this.logService.log('OrgDetailsForm', 'submitOrgDetails()', 'onSucess()', 'data= ', _data);
              //  this.closeModal();
              alert(Messsage.SUBMIT);
              this.closeBtn.nativeElement.click();
              this.updateOrgList.emit();
            //   this.router.navigateByUrl("/admin/superadmin/saProfile");
              return true;
            },
            error => {
              this.logService.error('OrgDetailsForm', 'submitOrgDetails()', 'onError()', 'error details-', error);
              if ((error.status) || error.status === 0) {
                   this.alertUtility.errorAlert(error.status);
                 }
             
              return throwError(error);
            });
       
    }
   

    getStates() {

        if (this.model.CountryId !== 0) {

            this.allservice.getStates(this.model.CountryId).subscribe(data => {
                this.state = data
            });
        }
        // this.model.StateId = 3;
        this.getDistricts();
    }

    getDistricts() {
        if (this.model.StateId && this.model.StateId !== 0) {

            this.allservice.getDistricts(this.model.StateId).subscribe(data => {
                this.district = data
            });
        }
        this.getCity();
        // this.model.DistrictId = null;
    }

    getCity() {
        if (this.model.DistrictId && this.model.DistrictId !== 0) {

            this.allservice.getCities(this.model.DistrictId).subscribe(data => {
                this.city = data
            });
        }

    }

    onChangeCountry() {

        if (this.model.CountryId !== 0) {
            this.countryId = this.model.CountryId;
            this.model.StateId = null;
            this.model.DistrictId = null;
            this.model.City = null;
            this.model.Pin = null;
            this.state = [];
            this.district = [];
            this.city = [];
           this.getStates();
        }
    }

    onChangeState() {
        if (this.model.StateId !== 0) {
            this.model.DistrictId = null;
            this.model.City = null;
            this.model.Pin = null;
            this.district = [];
            this.city = [];
           this.getDistricts();
        }
    }

    onChangeDistrict() {
        if (this.model.DistrictId !== 0) {
            this.model.City = null;
            this.model.Pin = null;
            this.city = [];
           this.getCity();
        }
    }
    onChangeCity(){
        if (this.model.City !== 0)
        this.model.Pin = null;
    }
    onChangePin(){
        this.IsPinInvalid = (this.model.Pin && !this.functionUtil.checkPinFormat(this.countryId,this.model.Pin))? true:false;
        }

    onChangeEmailId(){
        this.form.get('EmailId').clearValidators();
        this.form.get('EmailId').clearAsyncValidators();         
            if(this.model.EmailId){
                this.form.get('EmailId').setValidators([Validators.required]);
                this.form.get('EmailId').setAsyncValidators(this.Formvalidate.emailValidation());
            }
 
    }
    onChangeMobileNo(){
        this.form.get('Mobile').clearValidators();
            this.form.get('Mobile').clearAsyncValidators();
            this.form.get('Mobile').setValidators([Validators.required]);
       
           if(this.model.Phone){
                
                this.form.get('Mobile').setAsyncValidators(this.Formvalidate.mobileValidator());
         //   }
           
        }else{
          //  this.form.get('Mobile').setValidators([Validators.required]);
            // this.form.get('Mobile').setAsyncValidators(this.UserMobileExistValidator());
        }
        this.form.get('Mobile').updateValueAndValidity();
    }
    onChangePanOrTan() {   
        this.form.get('PanOrTan').clearValidators();
        this.form.get('PanOrTan').clearAsyncValidators();
        if(this.model.PanOrTan){
            this.form.get('PanOrTan').setValidators([Validators.required]);
            this.form.get('PanOrTan').setAsyncValidators(this.Formvalidate.panortanValidation());
        }
        this.form.get('PanOrTan').updateValueAndValidity();
    }
   onChangeCIN(){
      this.InvalidCIN = (this.model.CINNumber && !this.functionUtil.checkCINFormat(this.model.CINNumber))? true:false;;
    }
    onChangeGST(){
        this.IsGSTInvalid = false;
        if(!this.IsGSTInvalid && this.model.GSTNo && (this.model.GSTNo.length == 15)){
            this.model.GSTTypeID = 1;
              
                const newArray =this.form.controls.GSTNo.hasError('invalidGst') ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");
                this.getGstRegUnreg = newArray;      
              }else{
                this.model.GSTTypeID = 2;
              }
    }
    getGstTypeAddGst() {
        this.GstRegUnreg = this.getGstRegUnreg = [];
        this.allservice.getGstTypeAddGst().subscribe(
          data => {         
            this.logService.log('UpdateOrganizationComponent', ' getGstTypeAddGst()', 'on Success-', data);         
              this.GstRegUnreg = data;
              this.GstRegUnreg = this.GstRegUnreg.filter(data => data.GSTType !=="Un-Register") ;
              this.getGstRegUnreg = this.GstRegUnreg ;
              
          });
      }
      getGstRegUnRegType(){
        this.getGstTypeAddGst();
          this.logService.log('UpdateOrganizationComponent', ' getGstRegUnRegType()', 'GstType details-', this.GstRegUnreg);
          this.model.GSTTypeID = 2;
          
      }

 
      closeModal() {
        this.closeBtn.nativeElement.click();
    }
    setDefaultValues() {
        this.model = new OrgDetails();
        this.IsSelectedIndustry = false;
        this.IsGSTInvalid = false;
        this.IsPinInvalid = false;
       
        this.isLoading = false;
        this.selectedIndType = null;
        // this.industryTypes.map(data =>{
        //     data.IsSelected = false;
        // });
        this.getBorderColor();
    }
    getBorderColor(){
        if(!this.selectedIndType) return '1px solid yellow';
        return (this.selectedIndType.length > 0) ? '1px solid green':'1px solid red';
    }
    resetForm() {
       
        this.buildForm();
        this.model = new OrgDetails();
   
    }

    ngOnDestroy(){
        this.functionUtil.closeModal(this.closeBtn);
    }

  }
