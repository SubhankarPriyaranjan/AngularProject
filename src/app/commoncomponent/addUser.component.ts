import { Component, OnInit, ViewChild, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { CreditScore, Cities, Districts, UserDetails, LoginData, States, Users, Common, Countries, IUserType, Address, GstRegUnregType } from 'app/_models';
import { currency, UserType, PageNo, Messsage, ROW_COUNT, Key_Name, CountryN, AddressN } from 'app/constants/AllConstrants';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { AllService, PagerService, LogService } from 'app/_services';
import { FormValidator } from 'app/validators/validators';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';

@Component({
    moduleId: module.id,
    templateUrl: 'addUser.component.html',
    selector:'add-user'
  })



  export class AddUserComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @Input() UserType:number;
    @Output() searchRetailer = new EventEmitter();
    @Output() updateUserList = new EventEmitter();
    @Output() updateNotAssociateUsers = new EventEmitter();
    @Input() IsUserDataAvailable:boolean;


    selectUndefinedOptionValue: any;
    model = new Users();
    common: Common[];
    country: Countries[];
    userType: IUserType[] = [];
    state: States[];
    city: Cities[];
    district: Districts[];
    isLoading: boolean;
    form: FormGroup;
    message: any;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    UsersData: any[] = [];
    updatUser: boolean;
    openDetails: boolean;
    IsAddUser: boolean;
    form1: FormGroup;
    creditLimitModel = new CreditScore();
    IsCreditScoreForm:boolean;
    retailerId: number;
    IsUpdateCreditLimit: boolean;
    currency:currency;
    IsGSTInvalid: boolean;
    IsPinInvalid: boolean;
    newUserId:string;
    isUserExist: boolean;
    availableUsers: UserDetails[] = [];
    notAvailableUsers: UserDetails[] = [];
    mPageNo: number;
    loginUserType: number;
    logdata= new LoginData();
    selectedUser= new Users;
    allUserType: Common[] = [];
    SelectedUserDetails: UserDetails;
    GstRegUnreg: GstRegUnregType[]=[];
    getGstRegUnreg =[];
    countryId : number;
    IsUserTypeClient: boolean;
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
        private allservice: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        public formBuilder1: FormBuilder,
        private pagerService: PagerService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
    ) {
    }

    buildForm() {
        this.form = this.formBuilder.group({
            UserId: [''],
            FirstName: ['', Validators.required, this.Formvalidate.nameValidator()],
            MiddleName: [''],
            LastName: ['', Validators.required, this.Formvalidate.nameValidator()],
            UserType: [null, Validators.required, this.Formvalidate.selectTagValidation()],
            Mobile: ['', Validators.required, this.UserMobileExistValidator()],
            EmailId: ['', Validators.required,this.UserEmailExistValidation()],
            GSTNo:[''],
            GSTTypeID: [],
            CompanyName:[''],
            OpeningBalance:[''],
            // OrgId: [0, Validators.required],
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
    buildForm1() {
        this.form1 = this.formBuilder.group({
            CreditLimit: [0, Validators.required,this.CreditLimitValidation()],
            AdditionalCreditLimit: [0],
        });
    }
    get address() {
        return this.form.controls.Address as FormGroup;
    }

    ngOnInit(){
        this.hideAddressSections();
        this.defaultAddressName();
        this.mPageNo = PageNo;
        this.retailerId = UserType.Retailer;
        this.currency = FunctionUtils.getCurrency();
        this.setDefaultValues();
        this.buildForm();
        this.buildForm1();
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
        }
        this.loginUserType = +this.logdata.UserType;
        if(!this.IsUserDataAvailable)
        this.GetUsers();
        this.getCountries();
        this.getUserType();
        this.getGstTypeAddGst();
        this.countryId = 101;
    }
    openAddUser(){
        this.setDefaultValues();
        this.getGstRegUnRegType();
        this.IsAddUser = true;
        this.IsCreditScoreForm = false;
        this.newUserId= null;
        this.IsUpdateCreditLimit =false;
        this.form.get('UserId').enable();
        if(this.UserType){
            (this.UserType == UserType.Retailer)?this.getUserTypeClient():this.getUserTypeOther()
        }else{
            this.model.UserType = null;
            this.form.get('UserType').enable();
        }
    }
    getUserTypeClient(){
        this.IsUserTypeClient = true;
        this.model.UserType = UserType.Retailer;
        this.form.get('UserType').disable();
        this.onChangeUserType();
    }
    getUserTypeOther(){
        this.IsUserTypeClient = false;
        this.model.UserType = UserType.Admin;
        this.form.get('UserType').enable();
        this.userType = this.userType.filter(user => ((user.Id !== UserType.Retailer)));
    }

    getCountries(): void {
        this.allservice.getCountries().subscribe(
            data => {
                this.country = data;
            });
    }
    // getUserType() {
    //     this.allservice.getUserType().subscribe(
    //         data => {
    //             this.allUserType = data;
    //             this.userType = this.allUserType;
    //             if(this.model.UserType &&  !this.IsAddUser){
    //                 switch(this.model.UserType){
    //                     case UserType.SuperAdmin:{
    //                         this.userType = this.userType.filter(user => ((user.Id === UserType.SuperAdmin)));
    //                         break;
    //                     }
    //                  default:{

    //                         this.userType = this.userType.filter(user => ((user.Id !== UserType.SuperAdmin) && (user.Id !== UserType.SmaketUser) && (user.Id !== UserType.Others) ));
    //                         break;
    //                     }
    //                 }
    //             }else{
    //                 this.userType = this.userType.filter(user => ((user.Id !== UserType.SuperAdmin) && (user.Id !== UserType.SmaketUser) && (user.Id !== UserType.Others) && (user.Id >= +this.logdata.UserType)));

    //             }

    //         });
    // }
    getUserType() {
        this.allservice.getUserType().subscribe(
            data => {
                this.allUserType = data;
                this.userType = this.allUserType;
                if(this.model.UserType &&  !this.IsAddUser){
                    switch(this.model.UserType){
                        case UserType.SuperAdmin:{
                            this.userType = this.userType.filter(user => ((user.Id === UserType.SuperAdmin)));
                            break;
                        }
                     default:{

                            this.userType = this.userType.filter(user => ((user.Id !== UserType.SuperAdmin) && (user.Id !== UserType.SmaketUser) && (user.Id !== UserType.Others) ));
                            break;
                        }
                    }
                }else{
                // Apply business rules based on logged-in user type
                if(this.loginUserType === UserType.SuperAdmin) {
                    // Super Admin can add both Admin and Employee
                    this.userType = this.userType.filter(user => (
                        (user.Id === UserType.Admin) || (user.Id === UserType.Employee)
                    ));
                } else if(this.loginUserType === UserType.Admin) {
                    // Admin can only add Employee
                    this.userType = this.userType.filter(user => (
                        user.Id === UserType.Employee
                    ));
                } else if(this.loginUserType === UserType.Employee) {
                    // Employee cannot add any user types (empty array)
                    this.userType = [];
                } else {
                    // Default filtering for other user types (like Retailer, etc.)
                    this.userType = this.userType.filter(user => (
                        (user.Id !== UserType.SuperAdmin) && 
                        (user.Id !== UserType.SmaketUser) && 
                        (user.Id !== UserType.Others) && 
                        (user.Id >= +this.logdata.UserType)
                    ));
                }
            }
        });
}
    getIndustryTpe() {

        this.allservice.getIndustryType().subscribe(
            data => {
                this.common = data;
            });
    }


    PostAddUser() {
        this.logService.log('AddUserComponent','PostAddUser()','data in model-',this.model)
        this.allservice.addUsers(this.model).subscribe(
            data => {
                this.logService.log('AddUserComponent','PostAddUser()','on Success-',data)  
                this.newUserId = data.NewUserId;
                if(this.newUserId)
                this.alertUtility.successAlert(Messsage.UserFirstStepCompletion_Msg);
                else
               return  this.alertUtility.errorAlert(Messsage.SERVER_ERROR);
                this.model.UserId = this.newUserId;
                const existUserIndex = this.notAvailableUsers.findIndex(data1 => (!StringUtility.isEmpty(data1.UserId))? (data1.UserId.trim() === this.newUserId) :false);
                if (existUserIndex > -1) {
                    this.notAvailableUsers.splice(existUserIndex, 1);
                    this.updateNotAssociateUsers.emit(this.newUserId);
                }

               if(this.model.UserType === UserType.Retailer){

                   this.IsUpdateCreditLimit = false;
                   this.creditLimitModel.UserID = this.newUserId;
                   this.creditLimitModel.Name = (this.model.MiddleName)?(this.model.FirstName +' '+ this.model.MiddleName +' '+ this.model.LastName):(this.model.FirstName +' '+ this.model.LastName);
                   this.IsCreditScoreForm = true;
               }else{
                this.searchRetailer.emit(this.newUserId)
                this.closeModal();
               }

                this.isLoading = false;

                return true;
            },
            error => {
                this.logService.error('AddUserComponent','PostAddUser()','on Error-',error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.isLoading = false;
                return throwError(error);
            });
    }
    UpdateUser() {
        this.allservice.updateUsers(this.model).subscribe(
            data => {
                this.logService.log('AddUserComponent','UpdateUser()','onSuccess-',data)
                this.alertUtility.successAlert(Messsage.UPDATED);
                this.newUserId = data;
                this.model.UserId = this.newUserId;
                if(this.notAvailableUsers && this.notAvailableUsers.length){
                const existUserIndex = this.notAvailableUsers.findIndex(data1 => (!StringUtility.isEmpty(data1.UserId))? (data1.UserId.trim() === this.newUserId) :false);
                if (existUserIndex > -1) {
                    this.notAvailableUsers.splice(existUserIndex, 1);
                    this.updateNotAssociateUsers.emit(this.newUserId);
                }
            }
            this.searchRetailer.emit(this.newUserId)
            this.closeModal();
            this.isLoading = false;

                return true;
            },
            error => {
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.isLoading = false;
                return throwError(error);
            });
    }

    AddCreditScore(){
        this.logService.log('AddUserComponent','AddCreditScore()','model details-',this.creditLimitModel);
        this.isLoading = true;
        this.allservice.AddCreditScore(this.creditLimitModel).subscribe(
            data => {
                this.logService.log('AddUserComponent','AddCreditScore()','onSuccess-',data);
                this.newUserId = this.creditLimitModel.UserID;
                if(this.IsUpdateCreditLimit)
                this.searchRetailer.emit(this.model.UserId);
                this.closeModal();
                this.alertUtility.successAlert(Messsage.ADDED);
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.error('AddUserComponent','AddCreditScore()','onError',error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.isLoading = false;
                return throwError(error);
            });


    }



    AddUser() {
        this.isLoading = true;
        this.model.GSTType =this.functionUtil.getGstType(this.model.GSTTypeID);
        this.model.Address.Pin = +this.model.Address.Pin;
        this.model.EmailId = this.model.EmailId ? this.model.EmailId : '';
        if(this.IsAddUser){
        this.PostAddUser();
        }else{
        this.UpdateUser();
    }

    }

    getStates() {

        if (this.model.Address.CountryId !== 0) {

            this.allservice.getStates(this.model.Address.CountryId).subscribe(data => {
                this.state = data
            });
        }
    }

    getDistricts() {
        if (this.model.Address.StateId !== 0) {

            this.allservice.getDistricts(this.model.Address.StateId).subscribe(data => {
                this.district = data
            });
        }
    }

    getCity() {
        if (this.model.Address.DistrictId !== 0) {

            this.allservice.getCities(this.model.Address.DistrictId).subscribe(data => {
                this.city = data
            });
        }
    }
    getCityByState() {
        if (this.model.Address.StateId !== 0) {

            this.allservice.getCitiesByState(this.model.Address.StateId).subscribe(data => {
                this.city = data
            });
        }
    }

    GetUsers(pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1) {
            this.availableUsers = this.notAvailableUsers  = [];
        }

        this.allservice.GetUsers(pageNumber, rowCount).subscribe(
            data => {
                if (data.length > 0) {
                    const proarry = [];
                    let arr1 = [];
                    const arr0 = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new UserDetails(item));
                        }
                    });
                    proarry.forEach((item) => {
                        if (item.UserStatus) {
                            arr1.push(item);

                        } else {
                            arr0.push(item);
                        }
                    });
                    this.availableUsers = [...this.availableUsers, ...arr1];
                    if(arr1.length){
                  //  this.availableUsers = this.availableUsers.sort(FunctionUtils.sortUsersBynameAndUserType);
                  this.availableUsers = this.availableUsers.filter(user => (user.UserType && user.FirstName));
                    }
                    this.notAvailableUsers = [...this.notAvailableUsers, ...arr0]


                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.GetUsers(this.mPageNo, ROW_COUNT);
                    } else {

                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }

                }
                return true;
            },
            error => {
                return throwError(error);
            });
    }

    GetUserById(userId: string) {
        this.allservice.GetUserById(userId).subscribe(
            data => {
                if (data.length) {
                    let proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new UserDetails(item));
                        }
                    });
                    const newUserDetails = proarry[0];
                    newUserDetails.IsNewUser = true;
                    newUserDetails.IsUpdateUser = (this.IsUpdateCreditLimit || !this.IsAddUser)
                    if(this.availableUsers && this.availableUsers.length){
                    const existUserIndex = this.availableUsers.findIndex(data1 => (!StringUtility.isEmpty(data1.UserId))? (data1.UserId.trim() === userId.trim()) :false);
                    if (existUserIndex > -1) {
                        this.availableUsers.splice(existUserIndex, 1,newUserDetails);
                    }else{
                        this.availableUsers = [newUserDetails,...this.availableUsers];
                    }
                }
                this.updateUserList.emit(newUserDetails);

            }

            },
            error => {
                return throwError(error);
            })
    }

    onChangeUserId() {

        if (this.availableUsers.length && this.model.UserId) {
            let userId = this.model.UserId
            if (!StringUtility.isEmpty(this.model.UserId)) {
                userId = userId.toUpperCase().trim();
            } else {
                userId = '';
            }

            const existAssociateUserIndex = this.availableUsers.findIndex(item => {
                let existUserId = item.UserId;
                if (!StringUtility.isEmpty(existUserId)) {
                    existUserId = existUserId.toUpperCase().trim();
                    return (existUserId === userId);
                } else {
                    return false;
                }

            });
            const existNotAssociateUserIndex = this.notAvailableUsers.findIndex(item => {
                let existUserId = item.UserId;
                if (!StringUtility.isEmpty(existUserId)) {
                    existUserId = existUserId.toUpperCase().trim();
                    return (existUserId === userId);
                } else {
                    return false;
                }

            });
            if (existAssociateUserIndex >= 0 || existNotAssociateUserIndex < 0) {
                this.isUserExist = true
            } else {
                this.isUserExist = false;
            }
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

        if (this.model.Address.CountryId !== 0) {
            this.countryId = this.model.Address.CountryId;
            this.model.Address.StateId = null;
            this.model.Address.DistrictId = null;
            this.model.Address.City = null;
            this.model.Address.Pin = null;
            this.state = [];
            this.district = [];
            this.city = [];
            this.getStates(); 
            this.hideAddressSections();
            this.defaultAddressName();
            this.form.get('Address.StateId')?.reset();
            this.SelectedCountryname = this.getCountryNameById(this.model.Address.CountryId);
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
        if (this.model.Address.StateId !== 0) {
            this.model.Address.DistrictId = null;
            this.model.Address.City = null;
            this.model.Address.Pin = null;
            this.district = [];
            this.city = [];
            this.showDist = false;
            this.showCiti = false;
            this.showPin = false;
            this.DefaultDist = false;
            this.form.get('Address.District')?.reset();
            this.form.get('Address.City')?.reset();
            this.form.get('Address.Pin')?.reset();
            this.selectedStateName = this.getStateNameById(this.model.Address.StateId);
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
        if (this.model.Address.DistrictId !== 0) {
            this.model.Address.City = null;
            this.model.Address.Pin = null;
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
    onChangeCity(){
        if (this.model.Address.City !== 0){
            this.model.Address.Pin = null;
            this.form.get('Address.Pin')?.reset();
            this.showPin = !(this.SelectedCountryname === CountryN.UAE) ? true : false;
            if(this.DefaultDist){
                this.model.Address.DistrictId = null;
                this.form.get('Address.District')?.reset();
                const citiName = this.getCitiNameById(this.model.Address.City);
                const selectedDist = this.district.find(s => s.Name === citiName);
                this.model.Address.DistrictId = selectedDist ? selectedDist.Id : 1;
                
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
    onChangePin(){
        this.IsPinInvalid = (this.model.Address.Pin && !this.functionUtil.checkPinFormat(this.countryId,this.model.Address.Pin))? true:false;
        }



    onChangeUserType(){
        
        // this.form.get('EmailId').clearValidators();
        // this.form.get('EmailId').clearAsyncValidators();
        // if(this.model.UserType !== UserType.Retailer){
        //     this.form.get('EmailId').setValidators([Validators.required]);
        //     this.form.get('EmailId').setAsyncValidators(this.Formvalidate.emailValidation());
        // }
        // this.form.get('EmailId').updateValueAndValidity();
        this.onChangeEmailId();
        this.onChangeMobileNo();
        
    }
    onChangeEmailId(){
        this.form.get('EmailId').clearValidators();
        this.form.get('EmailId').clearAsyncValidators();
        if(this.model.UserType === UserType.Retailer){
           
            if(this.model.EmailId){
                this.form.get('EmailId').setValidators([Validators.required]);
                this.form.get('EmailId').setAsyncValidators(this.Formvalidate.emailValidation());
            }
          
        }else{
            this.form.get('EmailId').setValidators([Validators.required]);
            this.form.get('EmailId').setAsyncValidators(this.UserEmailExistValidation());
        }
        this.form.get('EmailId').updateValueAndValidity();
    }
    onChangeMobileNo(){
        this.form.get('Mobile').clearValidators();
            this.form.get('Mobile').clearAsyncValidators();
            this.form.get('Mobile').setValidators([Validators.required]);
        if(this.model.UserType === UserType.Retailer){   
        //    if(this.model.Mobile){
                
                this.form.get('Mobile').setAsyncValidators(this.Formvalidate.mobileValidator());
         //   }
           
        }else{
          //  this.form.get('Mobile').setValidators([Validators.required]);
            this.form.get('Mobile').setAsyncValidators(this.UserMobileExistValidator());
        }
        this.form.get('Mobile').updateValueAndValidity();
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
            this.logService.log('AddUserComponent', ' getGstTypeAddGst()', 'on Success-', data);         
              this.GstRegUnreg = data;
              this.getGstRegUnreg = this.GstRegUnreg ;
          });
      }
      getGstRegUnRegType(){
        this.getGstTypeAddGst();
          this.logService.log('AddUserComponent', ' getGstRegUnRegType()', 'GstType details-', this.GstRegUnreg);
          this.model.GSTTypeID = 2;
          
      }

    EditUser(data) {
        const user:UserDetails = {...data}
        this.SelectedUserDetails = user;
        this.model = user;
        this.logService.log('AddUserComponent','EditUser()','model details-',this.model);
        this.model.Address = {...user.Address};
        this.model.Address.Address2 = (this.model.Address.Address2) ? this.model.Address.Address2:'';
         this.getStates();
        this.getDistricts();
        this.defaultAddressFieldShow();
        this.IsGSTInvalid = false;
        this.IsPinInvalid = false;
        this.selectedUser = {...this.model};
        this.creditLimitModel = new CreditScore();
        this.IsCreditScoreForm = false;
        this.isLoading = false;
        this.IsUpdateCreditLimit =false;
        this.newUserId = null;
        this.model.Address.Pin = this.model.Address.Pin == 0 ? null :  this.model.Address.Pin;
        this.onChangeUserType();
        if(this.model.UserStatus){
            this.IsAddUser = false;
        //  this.setCreditScoreModel(user);
            this.form.get('UserId').disable();
            this.form.get('UserType').disable();
            if(this.model.GSTNo){
            this.form.get('GSTNo').setValidators(Validators.required);
            this.form.get('GSTNo').updateValueAndValidity();
            }
            this.getUserType()
        }else{
            this.IsAddUser = true;
            this.form.get('UserType').enable();
            this.form.get('UserId').enable();
        }

        this.getGstRegUnreg = this.model.GSTTypeID == 2 ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");    
    }
    setCreditScoreModel(data){
    const user:UserDetails = {...data};
    this.creditLimitModel = new CreditScore();
    this.creditLimitModel.UserID = user.UserId;
    this.creditLimitModel.Name = (user.MiddleName)?(user.FirstName +' '+ user.MiddleName +' '+ user.LastName):(user.FirstName +' '+ user.LastName);
    this.creditLimitModel.CreditLimit = user.CreditLimit;
    this.creditLimitModel.AdditionalCreditLimit = user.Additional_CreditLimit;
    this.creditLimitModel.BalanceAvailable = user.Balance_Available;
    this.creditLimitModel.BalanceUsed = user.Balance_Used;
}
    EditCreditScore(data){
      this.setCreditScoreModel(data);
        this.IsUpdateCreditLimit = true;
        this.IsCreditScoreForm = true;
        this.newUserId = null;
      //  if(user.Balance_Used > user.CreditLimit){
       //     alert('Credit Limit Update not Required.');

       //         this.functionUtil.closeModal(this.closeBtn);

       // }

    }


    CreditLimitValidation(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              if (control.value === '') {
                resolve(null);
              } else if ( (isNaN(control.value) || !(FunctionUtils.number_test(control.value) > 0) )) { //

                    resolve({ invalidPositiveNumeric: true });

              }else if(control.value < this.creditLimitModel.BalanceUsed){
                  resolve({invalidCredit:true});
              }
              else {
                resolve(null);
              }
            });
          return reqProm;
        }
      }
      closeModal() {
        this.closeBtn.nativeElement.click();
    }
    setDefaultValues() {
        this.model = new Users();
        this.model.Address = new Address();
        this.IsGSTInvalid = false;
        this.IsPinInvalid = false;
        this.selectedUser = {...this.model};
        this.creditLimitModel = new CreditScore();
        this.IsAddUser = true;
        this.IsCreditScoreForm = false;
        this.isLoading = false;
        this.IsUpdateCreditLimit =false;
        this.newUserId = null;
    }
    resetForm() {
        if(this.newUserId != null){
            this.searchRetailer.emit(this.model.UserId)
            this.GetUserById(this.newUserId);
            this.newUserId = null;
        }
        this.buildForm();
        this.buildForm1();
        this.model = new Users();
        this.model.Address = new Address();
        this.creditLimitModel = new CreditScore();
        this.selectedUser = {...this.model};
        this.userType = this.allUserType;
        this.userType = this.userType.filter(user => ((user.Id !== UserType.SuperAdmin) && (user.Id !== UserType.SmaketUser) && (user.Id !== UserType.Others) && (user.Id >= +this.logdata.UserType)));
        this.hideAddressSections();
        this.defaultAddressName();
        this.state = [];
        this.district = [];
        this.city = [];
    }

    UserMobileExistValidator(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
            //   const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{6,12}$/;
            const mobileexp = /^(\+\d{1,3}[- ]?)?\d{7,13}$/;
              if (control.value === '') {
                resolve(null);
              } else if (!mobileexp.test(control.value)) {
                resolve({ invalidNumber: true });
              } else {
                if (control.value !== this.selectedUser.Mobile) {
                  this.allservice.checkUserMobileExist(control.value)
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

      UserEmailExistValidation(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              const emailRegexp = /^[_a-zA-Z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
              if (control.value === '') {
                resolve(null);
              } else if (!emailRegexp.test(control.value)) {
                resolve({ invalidEmail: true });
              } else {
                if (control.value !== this.selectedUser.EmailId) {
                  this.allservice.checkEmailExist(control.value)
                    .subscribe(response => {
                      if (response === true) {
                        resolve({ emailexist: true });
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
    
        this.SelectedCountryname = this.getCountryNameById(this.model.Address.CountryId);
        this.selectedStateName = this.getStateNameById(this.model.Address.StateId);
    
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
    

    ngOnDestroy(){
        this.functionUtil.closeModal(this.closeBtn);
    }

  }
