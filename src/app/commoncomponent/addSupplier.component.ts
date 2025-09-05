import { Component, OnInit, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { Common, Suppliers, Countries, States, Cities, Districts, Address, SuppliersDetails, GstRegUnregType} from 'app/_models';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService, DataService } from 'app/_services';
import { FormValidator } from 'app/validators/validators';
import { throwError } from 'rxjs';
import { AddressN, CountryN, Key_Name } from 'app/constants/AllConstrants';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';

@Component({
    moduleId: module.id,
    templateUrl: 'addSupplier.component.html',
    selector:'add-supplier'
  })



  export class AddSupplierComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @ViewChild('supplierDetails', { static: true }) supplierDetail: ElementRef;
    @Output() onSupplierSelect = new EventEmitter();
    @Output() updateSupplierList = new EventEmitter();


    public selectUndefinedOptionValue: any;
    common: Common[];
    form: FormGroup;
    stringUtility = new StringUtility();
    supplierModel = new Suppliers();
    existSupplierModel = new Suppliers();
    country: Countries[];
    state: States[];
    city: Cities[];
    district: Districts[];
    GstRegUnreg: GstRegUnregType[]=[];
    getGstRegUnreg =[];
    alertUtility = new AlertUtility();
    isLoading: boolean;
    showState: boolean;
    showDist: boolean;
    showCiti: boolean;
    showPin: boolean;
    DefaultDist: boolean;
    stateName: string;
    distName: string;
    pinName: string;
    SelectedCountryname: string;
    selectedStateName: string;

    constructor(
        private allService: AllService,
        private formBuilder: FormBuilder,
        private logService: LogService,
        private functionUtil: FunctionUtils,
        private Formvalidate: FormValidator,
        public dataserve: DataService,
    ){}
    buildForm() {
        this.form = this.formBuilder.group({
          SupplierName: ['', Validators.required, this.Formvalidate.OrganisationNameValidation()],
          ContactNo: ['', Validators.required, this.SupplerMobileExistValidator()],
          GSTNo: ['',],// Validators.required, this.Formvalidate.gstValidation()
          PanNo: ['', ],//Validators.required, this.Formvalidate.panortanValidation()
          EmailId: ['', ],//Validators.required, this.SupplierEmailExistValidation()
          ContactPersonName: [''],
          GSTTypeID: [],
          Address: this.formBuilder.group({
            Address1: [''],
            Address2: [''],
            CountryId: [0, Validators.required, this.Formvalidate.selectTagValidation()],
            StateId: [0, Validators.required, this.Formvalidate.selectTagValidation()],
            City: [0],
            District: [0],
            Pin: [''],
          }),
        });
      }

      get address() {
        return this.form.controls.Address as FormGroup;
      }

    ngOnInit(){
        this.buildForm();
        this.getCountries();
        this.setDefaultValues();
        this.getGstTypeAddGst();
        this.hideAddressSections();
        this.defaultAddressName();
    }

    getCountries(): void {
        this.allService.getCountries().subscribe(
          data => {
            this.country = data;
            // this.getStates();
          });
      }


      AddSupplier() {
        this.isLoading = true;
        this.supplierModel.Address.Pin = +this.supplierModel.Address.Pin;
        this.logService.log('AddSupplierComponent', 'AddSupplier()', 'model data', this.supplierModel)
        this.allService.addSuppliers(this.supplierModel).subscribe(
          data => {
            this.logService.log('AddSupplierComponent', '  AddSupplier()', 'onSuccess-', data)
            this.GetSupplierById(data);
            this.closeModal();
            this.isLoading = false;
            this.alertUtility.successAlert(Key_Name.SUCCESS);
            return true;
          },
          error => {
            this.logService.error('AddSupplierComponent', '  AddSupplier()', 'onError-', error)
            if ((error.status) || error.status === 0) {
              this.alertUtility.errorAlert(error.status);
            }
            this.isLoading = false;
            return throwError(error);
          });
      }

      getStates() {

        // if (this.supplierModel.Address.CountryId !== 0) {

        //   this.allService.getStates(this.country[0].Id).subscribe(data => {
        //     this.state = data
        //   });
        // }

        if (this.supplierModel.Address.CountryId !== 0) {

          this.allService.getStates(this.supplierModel.Address.CountryId).subscribe(data => {
              this.state = data
          });
      }

      }

      getDistricts() {
        if (this.supplierModel.Address.StateId !== 0) {

          this.allService.getDistricts(this.supplierModel.Address.StateId).subscribe(data => {
            this.district = data
          });
        }
      }
     
       getGstTypeAddGst() {
        this.GstRegUnreg = this.getGstRegUnreg = [];
        this.allService.getGstTypeAddGst().subscribe(
          data => {         
            this.logService.log('AddSupplierComponent', ' getGstTypeAddGst()', 'on Success-', data);         
              this.GstRegUnreg = data;
              this.getGstRegUnreg = this.GstRegUnreg ;
          });
      }
      getGstRegUnRegType(){
        this.getGstTypeAddGst();
          this.logService.log('AddSupplierComponent', ' getGstRegUnRegType()', 'GstType details-', this.GstRegUnreg);
          this.supplierModel.GSTTypeID = 2;
          
      }

      getCity() {
        if (this.supplierModel.Address.DistrictId !== 0) {

          this.allService.getCities(this.supplierModel.Address.DistrictId).subscribe(data => {
            this.city = data
          });
        }
      }
      getCityByState() {
        if (this.supplierModel.Address.StateId !== 0) {

            this.allService.getCitiesByState(this.supplierModel.Address.StateId).subscribe(data => {
                this.city = data
            });
        }
    }

      hideAddressSections() {
        this.showState = false;
        this.showDist = false;
        this.showCiti = false;
        this.showPin = false;
        this.DefaultDist = false;
    }
    defaultAddressName(){
        this.stateName = AddressN.State
        this.distName = AddressN.District
        this.pinName = AddressN.Pin
    }
    getCountryNameById(id: number): string {
        if (!this.country) {
            return ''; 
        }
        const selectedCountry = this.country.find(c => c.Id === id);
        return selectedCountry ? selectedCountry.Name : '';
    }
    
    getStateNameById(id: number): string {
        if (!this.state) {
            return ''; 
        }
        const selectedState = this.state.find(s => s.Id === id);
        return selectedState ? selectedState.Name : '';
    }
    
    getCitiNameById(id: number): string {
        if (!this.city) {
            return ''; 
        }
        const selectedCiti = this.city.find(s => s.Id === id);
        return selectedCiti ? selectedCiti.Name : '';
    }

      onChangeCountry() {

        if (this.supplierModel.Address.CountryId !== 0) {
          this.supplierModel.Address.StateId = null;
          this.supplierModel.Address.DistrictId = null;
          this.supplierModel.Address.City = null;
          this.supplierModel.Address.Pin = null;
          this.state = [];
          this.district = [];
          this.city = [];
          this.getStates();
          this.hideAddressSections();
          this.defaultAddressName();
          this.form.get('Address.StateId')?.reset();
          this.SelectedCountryname = this.getCountryNameById(this.supplierModel.Address.CountryId);
          this.showState = true;
          switch (this.SelectedCountryname) {
              case CountryN.UAE:
                  this.stateName = AddressN.Emirates;
                  break;
              case CountryN.Australia:
                  this.stateName = AddressN.Regions;
                  break;
              default:
                  this.stateName = AddressN.State;
            }
        }
      }

      onChangeState() {
        if (this.supplierModel.Address.StateId !== 0) {
          this.supplierModel.Address.DistrictId = null;
          this.supplierModel.Address.City = null;
          this.supplierModel.Address.Pin = null;
          this.district = [];
          this.city = [];
          this.showDist = false;
          this.showCiti = false;
          this.showPin = false;
          this.DefaultDist = false;
          this.form.get('Address.District')?.reset();
          this.form.get('Address.City')?.reset();
          this.form.get('Address.Pin')?.reset();
          this.selectedStateName = this.getStateNameById(this.supplierModel.Address.StateId);
          switch (this.SelectedCountryname) {
              case CountryN.India:
                  this.showDist = true;
                  this.distName = AddressN.District;
                  break;
              case CountryN.US:
                  this.showDist = true;
                  this.distName = AddressN.County;
                  break;
              case CountryN.UAE:
                  if (this.selectedStateName === CountryN.AbuDhabi) {
                      this.showDist = true;
                      this.distName = AddressN.Regions;
                  } else {
                      this.showCiti = true;
                      this.DefaultDist = true;
                      this.getCityByState();
                  }
                  break;
              default:
                  this.showCiti = true;
                  this.DefaultDist = true;
                  this.getCityByState();
          }
          
          this.getDistricts();
        }
      }

      onChangeDistrict() {
        if (this.supplierModel.Address.DistrictId !== 0) {
          this.supplierModel.Address.City = null;
          this.supplierModel.Address.Pin = null;
          this.city = [];
          this.getCity();
          this.form.get('Address.City')?.reset();
          this.form.get('Address.Pin')?.reset();
          this.showCiti = false;
          this.showPin = false;
          if (this.SelectedCountryname === CountryN.India || this.SelectedCountryname === CountryN.US || this.selectedStateName === CountryN.AbuDhabi) {
              this.showCiti = true;
          } 
        }
      }
      onChangeGstNo(){
        this.form.get('GSTNo').clearValidators();
        this.form.get('GSTNo').clearAsyncValidators();
        if(this.supplierModel.GSTNo){
            this.form.get('GSTNo').setValidators([Validators.required]);
            // this.form.get('GSTNo').setAsyncValidators(this.Formvalidate.gstValidation());
            this.supplierModel.GSTTypeID = 1;
          
            const newArray =this.form.controls.GSTNo.hasError('invalidGst') ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");
            this.getGstRegUnreg = newArray;      
          }else{
            this.supplierModel.GSTTypeID = 2;
          }
        this.form.get('GSTNo').updateValueAndValidity(); 
      
      }
      onChangePanNo(){
        this.form.get('PanNo').clearValidators();
        this.form.get('PanNo').clearAsyncValidators();
        if(this.supplierModel.TinNo){
            this.form.get('PanNo').setValidators([Validators.required]);
            this.form.get('PanNo').setAsyncValidators(this.Formvalidate.panortanValidation());
        }
        this.form.get('PanNo').updateValueAndValidity(); 
      }
      onChangeEmailId(){
        this.form.get('EmailId').clearValidators();
        this.form.get('EmailId').clearAsyncValidators();
        if(this.supplierModel.EmailId){
            this.form.get('EmailId').setValidators([Validators.required]);
            this.form.get('EmailId').setAsyncValidators(this.SupplierEmailExistValidation());
        }
        this.form.get('EmailId').updateValueAndValidity(); 
      }
      onChangeCity() {
        if (this.supplierModel.Address.City !== 0) {
          this.supplierModel.Address.Pin = null;
          this.form.get('Address.Pin')?.reset();
          this.showPin = !(this.SelectedCountryname === CountryN.UAE) ? true : false;
          if (this.DefaultDist) {
            this.supplierModel.Address.DistrictId = null;
            this.form.get('Address.District')?.reset();
            const citiName = this.getCitiNameById(this.supplierModel.Address.City);
            const selectedDist = this.district.find(s => s.Name === citiName);
            this.supplierModel.Address.DistrictId = selectedDist ? selectedDist.Id : 1;
      
          }
          switch (this.SelectedCountryname) {
            case CountryN.Australia:
              this.pinName = AddressN.PostCode;
              break;
            case CountryN.US:
              this.pinName = AddressN.Zip;
              break;
            default:
              this.pinName = AddressN.Pin;
          }
        }
      }

      OpenSuplier() {
        this.setDefaultValues();
      }

      setDefaultValues() {
        this.supplierModel = new Suppliers();
        this.supplierModel.Address = new Address();
        this.existSupplierModel = new Suppliers();


      }

      GetSupplierById(SupplierId: string) {
        this.allService.GetSupplierById(SupplierId).subscribe(
          data => {
            this.logService.log('AddSupplierComponent', 'GetSupplierById()', 'onSuccess ', 'supplier data-', data);
            const proarry = new SuppliersDetails(data);
            proarry.IsNewSupplier = true;
       //     this.supplierDetails = [proarry, ...this.supplierDetails];
             this.updateSupplierList.emit(proarry);
            this.onSupplierSelect.emit(proarry)
            this.logService.log('AddSupplierComponent', 'GetSupplierById()', 'supplier data in local array-', proarry);
            return true;

          },
          error => {
            this.logService.error('AddSupplierComponent', 'GetSupplierById()', 'onError()', 'error-', error)
            return throwError(error);
          });
      }

      EditSupplier(data) {
        this.hideAddressSections();
        this.defaultAddressName();
        const supplier = {...data}
        this.supplierModel = supplier;
        this.getGstRegUnreg = this.supplierModel.GSTTypeID == 2 ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");        
        this.supplierModel.Address = {...supplier.Address};
        this.supplierModel.Address.Address2 = (this.supplierModel.Address.Address2) ? this.supplierModel.Address.Address2:'';

        this.existSupplierModel = {...this.supplierModel};
        this.getStates();
        this.getDistricts();
        this.defaultAddressFieldShow();

    }


      closeModal() {
        this.closeBtn.nativeElement.click();
      }

      closeAddSupplierModal() {
        this.buildForm();
        this.setDefaultValues();
        this.hideAddressSections();
        this.defaultAddressName();
        this.state = [];
        this.district = [];
        this.city = [];
      }

      SupplerMobileExistValidator(): AsyncValidatorFn {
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
                if (control.value !== this.existSupplierModel.ContactNo) {
                  this.allService.checkSupplierMobileExist(control.value)
                    .subscribe(response => {
                      if (response === true) {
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
      defaultAddressFieldShow() {
        this.showState = true;
        this.showCiti = true;
        this.showPin = true;
        this.DefaultDist = false;
    
        this.SelectedCountryname = this.getCountryNameById(this.supplierModel.Address.CountryId);
        this.selectedStateName = this.getStateNameById(this.supplierModel.Address.StateId);
    
        switch (this.SelectedCountryname) {
            case CountryN.India:
                this.getCity();
                this.showDist = true;
                this.stateName = AddressN.State;
                this.distName = AddressN.District;
                this.pinName = AddressN.Pin;
                break;
                
            case CountryN.US:
                this.getCity();
                this.showDist = true;
                this.stateName = AddressN.State;
                this.distName = AddressN.County;
                this.pinName = AddressN.Zip;
                break;
                
            case CountryN.Australia:
                this.stateName = AddressN.Regions;
                this.pinName = AddressN.PostCode;
                this.DefaultDist = true;
                this.getCityByState();
                break;
            case CountryN.UAE:
                this.showPin = false;
                this.stateName = AddressN.Emirates;
                if (this.selectedStateName === CountryN.AbuDhabi) {
                    this.getDistricts();
                    this.getCity();
                    this.showDist = true;
                    this.distName = AddressN.Regions;
                }else {
                    this.getCityByState();
                    this.DefaultDist = true;
                }
                break;
                
            default:
                this.showState = false;
                this.showDist = false;
                this.showCiti = false;
                this.showPin = false;
                break;
        }
      }
      SupplierEmailExistValidation(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              const emailRegexp = /^[_a-zA-Z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
              if (control.value === '') {
                resolve(null);
              } else if (!emailRegexp.test(control.value)) {
                resolve({ invalidEmail: true });
              } else{
                resolve(null);
              }
              // commented because of Req. change
              // else {
              //   if (control.value !== this.existSupplierModel.EmailId) {
              //     this.allService.checkSupplierEmailExist(control.value)
              //       .subscribe(response => {
              //         if (response === true) {
              //           resolve({ emailexist: true });
              //         } else {
              //           resolve(null);
              //         }
              //       });
              //   } else
              //     resolve(null);
              // }
            });
          return reqProm;
        }
      }

      ngOnDestroy(){
          this.functionUtil.closeModal(this.closeBtn)
      }

  }
