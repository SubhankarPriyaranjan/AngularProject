import { Component, OnInit, ViewChild, ElementRef, Output, EventEmitter, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AsyncValidatorFn, AbstractControl, } from '@angular/forms';
import { Common,  Countries, States, Cities, Districts,  Customer, CustomerDetails, GstRegUnregType } from 'app/_models';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService, DataService } from 'app/_services';
import { FormValidator } from 'app/validators/validators';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';


@Component({
    moduleId: module.id,
    templateUrl: 'addCustomer.component.html',
    selector:'add-customer'
  })



  export class AddCustomerComponent implements OnInit {
    @ViewChild('closeCustomerModal', { static: false }) closeCustomerModal: ElementRef;
    @Input() customerSearchTerm?:string;
    @Output() updateCustomerDetails = new EventEmitter();
    public selectUndefinedOptionValue: any;
    common: Common[];
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    country: Countries[];
    state: States[];
    city: Cities[];
    district: Districts[];
    isLoading: boolean;
    Customerform:FormGroup;
    customerModel = new Customer();
    IsGSTInvalid: boolean;
    IsEmailInvalid: boolean;
    IsPanInvalid: boolean;
    selectedCustomer:CustomerDetails
    IsUpdateCustomer: boolean;
    GstRegUnreg: GstRegUnregType[]=[];
    getGstRegUnreg =[];
    
    constructor(
        private allService: AllService,
        private formBuilder: FormBuilder,
        private logService: LogService,
        private functionUtil: FunctionUtils,
        private formvalidate: FormValidator,
        public dataserve: DataService,
    ){}
    buildForm() {
        this.Customerform = this.formBuilder.group({
          FirstName:['',Validators.required, this.formvalidate.nameValidator()],
          LastName:['',Validators.required, this.formvalidate.nameValidator()],
          Mobile_No: ['', Validators.required, this.CustomerMobileExistValidator()],
          PAN_No: ['',],
          GSTNo: ['',],
          EMail: ['',],
          GSTTypeID: [],
        });
    }

    

    ngOnInit(){
        this.buildForm();
     //   this.getCountries();
        this.setDefaultValues();
        this.getGstTypeAddGst();
    }

    getCountries(): void {
        this.allService.getCountries().subscribe(
          data => {
            this.country = data;
          });
      }
      
      onChangePanNo(){
        this.IsPanInvalid =(this.customerModel.PAN_No && !this.functionUtil.checkPanNoFormat(this.customerModel.PAN_No))? true:false;
      }
    onChangeGSTno(){
      this.IsGSTInvalid = false;
      if(!this.IsGSTInvalid && this.customerModel.GSTNo && (this.customerModel.GSTNo.length == 15)){
        this.customerModel.GSTTypeID = 1;
          
            const newArray =this.Customerform.controls.GSTNo.hasError('invalidGst') ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");
            this.getGstRegUnreg = newArray;      
          }else{
            this.customerModel.GSTTypeID = 2;
          }
    }
    getGstTypeAddGst() {
      this.GstRegUnreg = this.getGstRegUnreg = [];
      this.allService.getGstTypeAddGst().subscribe(
        data => {         
          this.logService.log('AddCustomerComponent', ' getGstTypeAddGst()', 'on Success-', data);         
            this.GstRegUnreg = data;
            this.getGstRegUnreg = this.GstRegUnreg ;
        });
    }
    getGstRegUnRegType(){
      this.getGstTypeAddGst();
        this.logService.log('AddCustomerComponent', ' getGstRegUnRegType()', 'GstType details-', this.GstRegUnreg);
        this.customerModel.GSTTypeID = 2;
        
    }
    onClickSubmit(){
      this.customerModel.GSTType =this.functionUtil.getGstType(this.customerModel.GSTTypeID);
      
    }
    
      onChangeCustomerMail(){
        this.IsEmailInvalid =(this.customerModel.EMail && !this.functionUtil.checkEmailFormat(this.customerModel.EMail))? true:false;
      }

      AddCustomer(){
        this.isLoading = true;
        this.logService.log('AddCustomerComponent', '  AddCustomer()', 'model details',this.customerModel);
        this.allService.AddCustomer(this.customerModel).subscribe(data =>{
          this.logService.log('AddCustomerComponent', '  AddCustomer()', 'onSuccess', data);
          this.isLoading = false;
          this.customerModel.Id = data;
          this.customerModel.IsNewData = true;
          const customer = {...this.customerModel};
            this.updateCustomerDetails.emit(customer);
         // 
          this.closeModal();
       //   this.searchCustomer();
    
          return true;
         },
         error => {
          this.logService.error('AddCustomerComponent', '  AddCustomer()', 'onError', error);
          this.isLoading = false;
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
          }
          return false;
         })
      }

      openCustomerModel(){
        this.setDefaultValues();
        this.getGstRegUnRegType();
        if(this.customerSearchTerm){
            if(this.functionUtil.checkEmailFormat(this.customerSearchTerm)){
                this.customerModel.EMail = this.customerSearchTerm;
              }else if(this.functionUtil.checkCustMobileFormat(this.customerSearchTerm)){
                this.customerModel.Mobile_No = this.customerSearchTerm;
              }else if(this.functionUtil.checkPanNoFormat(this.customerSearchTerm)){
                this.customerModel.PAN_No = this.customerSearchTerm;
              }
              // else if(this.functionUtil.checkGstFormat(this.customerSearchTerm)){
              //   this.customerModel.GSTNo = this.customerSearchTerm;
              // }
              else if(this.functionUtil.checkNameFormat(this.customerSearchTerm)){
                this.customerModel.FirstName = this.customerSearchTerm;
              }
        }
       
      }

      closeModal() {
        this.functionUtil.closeModal(this.closeCustomerModal)
      }

    
      resetCustomerModel(){
        this.Customerform.reset();
        this.IsPanInvalid = false;
        this.IsEmailInvalid = false;
        this.IsGSTInvalid = false;
        this.IsUpdateCustomer = false;
        this.customerModel = new Customer();
      }
      EditCustomer(data){
        this.IsUpdateCustomer = true;
          this.customerModel = new Customer();
          this.customerModel= {...data};
          this.getGstRegUnreg = this.customerModel.GSTTypeID == 2 ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");  
          
          this.customerModel.custAddress = null;
          this.selectedCustomer = this.customerModel;
      }
      setDefaultValues() {
        this.customerModel = new Customer();
        this.selectedCustomer = {...this.customerModel};
        this.IsEmailInvalid = false;
        this.IsPanInvalid = false;
        this.IsGSTInvalid = false;
        this.IsUpdateCustomer = false;
      }
      getStates() {

        if (this.customerModel.custAddress.CountryId !== 0) {
          this.allService.getStates(this.customerModel.custAddress.CountryId).subscribe(data => {
            this.state = data
          });
        }
      }

      getDistricts() {
        if (this.customerModel.custAddress.StateId !== 0) {

          this.allService.getDistricts(this.customerModel.custAddress.StateId).subscribe(data => {
            this.district = data
          });
        }
      }

      getCity() {
        if (this.customerModel.custAddress.DistrictId !== 0) {

          this.allService.getCities(this.customerModel.custAddress.DistrictId).subscribe(data => {
            this.city = data
          });
        }
      }


      onChangeCountry() {

        if (this.customerModel.custAddress.CountryId !== 0) {
          this.customerModel.custAddress.StateId = null;
          this.customerModel.custAddress.DistrictId = null;
          this.customerModel.custAddress.City = null;
          this.customerModel.custAddress.Pin = null;
          this.state = [];
          this.district = [];
          this.city = [];
          this.getStates();
        }
      }

      onChangeState() {
        if (this.customerModel.custAddress.StateId !== 0) {
          this.customerModel.custAddress.DistrictId = null;
          this.customerModel.custAddress.City = null;
          this.customerModel.custAddress.Pin = null;
          this.district = [];
          this.city = [];
          this.getDistricts();
        }
      }

      onChangeDistrict() {
        if (this.customerModel.custAddress.DistrictId !== 0) {
          this.customerModel.custAddress.City = null;
          this.customerModel.custAddress.Pin = null;
          this.city = [];
          this.getCity();
        }
      }
      onChangeCity() {
        if (this.customerModel.custAddress.City !== 0)
          this.customerModel.custAddress.Pin = null;
      }

    

     
      CustomerMobileExistValidator(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              // const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{6,12}$/;
              const mobileexp = /^(\+\d{1,3}[- ]?)?\d{7,13}$/;
              if (control.value === '') {
                resolve(null);
              } else if (!mobileexp.test(control.value)) {
                resolve({ invalidNumber: true });
              } else {
                if (control.value !== this.selectedCustomer.Mobile_No) {
                    this.allService.SearchCustomerUserMgnt(control.value)
                    .subscribe(response => {
                      if (response && response.length) {
                        resolve({ notexist: true });
                      } else {
                        resolve(null);
                      }
                    });
                } else
                  resolve(null);
              }
            });
          return reqProm;
        }
      }
     
      ngOnDestroy(){
         this.closeModal();
      }

  }
