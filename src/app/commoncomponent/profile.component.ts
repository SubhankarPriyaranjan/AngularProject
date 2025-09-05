import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { AllService, DataService, LogService } from '../_services/index';
import {
   Common, Countries, States, Cities, Districts, UserDetails, Address, LoginData,
    OrganisationDetails, ChangePassword, UploadFile, GovtIdTypes, UploadDocumentsDetails,
  UpdateUser,
  BankDetails,
  Bank,
  ReturnPolicyDetails,
  ConfigKeyValue,
  UpiDetails,
  Upi,
  ConfigKeyValueDetails,
} from 'app/_models';
import { map } from 'underscore';
import { throwError } from 'rxjs';
import { FormValidator } from 'app/validators/validators';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { HttpEventType } from '@angular/common/http';
import { Key_Name, Status_Code, File_Size_Limit, Messsage, UserType, ConfigKey_Id, defultValue, CurrencyArr } from 'app/constants/AllConstrants';
import { AddUserComponent } from './addUser.component';
import { AddBankComponent } from './addBank.component';
import { AddUPIComponent } from './addUPI.component';
import { UpdateOrganizationComponent } from './updateOrganization.component';

@Component({
  moduleId: module.id,
  templateUrl: 'profile.component.html',
  styleUrls:['../setting/setting.component.scss']
})

export class AdminProfileComponent implements OnInit {
  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  @ViewChild('closeBtn1', { static: false }) closeBtn1: ElementRef;
  @ViewChild('uploadImgCloseBtn', { static: false }) uploadImgCloseBtn: ElementRef;
  @ViewChild('uploadSignImgCloseBtn', { static: false }) uploadSignImgCloseBtn: ElementRef;
  @ViewChild('file', { static: false }) file: ElementRef;
  @ViewChild('addUserChildComRef', { static: true }) addUserChildComRef: AddUserComponent;
  @ViewChild('addBankComRef', { static: true }) addBankComRef: AddBankComponent;
  @ViewChild('addUpiComRef', { static: true }) addUpiComRef: AddUPIComponent;
  @ViewChild('addProductChildComRef', { static: true }) addProductChildComRef: UpdateOrganizationComponent;
  @ViewChild('uploadLogoImgCloseBtn', { static: false }) uploadLogoImgCloseBtn: ElementRef;
  

  public selectUndefinedOptionValue: any;
  model = new UpdateUser();
  changePasswordModel = new ChangePassword();
  common: Common[];
  country: Countries[];
  state: States[];
  city: Cities[];
  district: Districts[];
  public isLoading: boolean;
  public userMessage: string;
  public orgMessage: string;
  form: FormGroup;
  selectedId: string;
  logdata = new LoginData();
  logDetails: any[];
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  fileUploadProgress: any;
  fileUploadSingnatureProgress: any;
  showPassword: boolean;
  userDetailsObj: UserDetails = null;
  orgDetailsObj: OrganisationDetails = null;
  changPasswordForm: FormGroup;
  ReturnPolicyForm: FormGroup;
  uploadDocForm: FormGroup;
  confirmPassword: string;
  fileUploadPreviewText: string;
  filesData: UploadFile[] = [];
  rows: FormArray;
  govt: GovtIdTypes[] = [];
  documentTypes: GovtIdTypes[] = [];
  IsUploading: boolean;
  uploadDocumentsDetails: UploadDocumentsDetails[] = [];
  IsGetDocLoading: boolean;
  pendingDocuments: any[] = [];
  approveDocuments: any[] = [];
  docAvailableMsg: string;
  IsProgress: boolean;
  showNewPassword: boolean;
  IsOrgDetailsUpdate: boolean;
  IsVerifyEmailLoading: boolean;
  IsUserDataAvailable: boolean;
  IsDefault: boolean;
  SuperAdminType: UserType;
  loginUserType: string;
  IsSetAsDefaultLoading: boolean;
  IsSetAsDefaultLoadingUpi: boolean;
  ReturnPolicyData: ReturnPolicyDetails;
  IsStrictMode: boolean;
  IsB2BB2CMode: boolean;
  CurrencyMode: string;
  Currencydata;
  configValueModel=new ConfigKeyValue();
  IsConfigSetting: boolean;
  AdminType: UserType;
  IsShowPdfConfigureSheet:boolean;
  IsShowUIPdfConfigureSheet:boolean;
  IsShowUIConfigureSheet:boolean;
  IsshowjewelleryConfigureSheet:boolean;
  IsShippingAddress:boolean;
  IshideSmaketLogo:boolean;
  IsLenthWidthColShow:boolean;
  IsBankDetails :boolean;
  IsUPIQR :boolean;
  IsDetailsQR :boolean;
  IsAuthorizedSignature :boolean;
  IsBalanceSheet:boolean;
  IsPaymentDetails : boolean;
  IsHsnGrouping : boolean;
  IsMRP : boolean;
  IsProductSize : boolean;
  IsProductModelNumber : boolean;
  IsProductColor : boolean;
  IsProductBrandName : boolean;
	IsProductExpiryDate : boolean;
	IsProductManufactureDate : boolean;
  noOfPdfColumnSelected : number ;
  setnoOfPdfColumnSelected : string ='';
  isMrpUI : boolean;
  isSizeUI : boolean;
  isBrandUI : boolean;
  isModelNoUI : boolean;
  isColorUI : boolean;
  isMfgDateUI : boolean;
  isExpDateUI : boolean;
  noOfUIColumnSelected : number ;
  setnoOfUIColumnSelected : string ='';
  Shownumforpdf : number;
  ShownumforUI : number;
  IsOrgShortName : boolean;
  IsIndTypeJewellery : boolean;
  IsGrossWeight:boolean;
  IsNetWeight:boolean;
  IsMakingCharges:boolean;
  IsPurity:boolean;
  IsQty:boolean;
  IsOrnamentCatagory:boolean;
  IsStone:boolean;
  ConfigLandWWaiting:boolean;
  ConfigLandWWaitingmsg:string ;
  IsAddProductSeparate:boolean;
  IsShowOrgLogo:boolean;
  constructor(
    private AllServices: AllService,
    public dataserve: DataService,
    public formBuilder: FormBuilder,
    public formBuilder1: FormBuilder,
    private Formvalidate: FormValidator,
    public rout: ActivatedRoute,
    private logService: LogService,
    private router: Router,
    private functionUtils: FunctionUtils,

  ) {
  }
  buildForm() {
    this.form = this.formBuilder.group({
      FirstName: ['', Validators.required, this.Formvalidate.nameValidator()],
      MiddleName: [''],
      LastName: ['', Validators.required, this.Formvalidate.nameValidator()],
      UserType: [0, Validators.required],
      Mobile: ['', Validators.required, this.Formvalidate.mobileValidator()],
      EmailId: ['', Validators.required, this.Formvalidate.emailValidation()],
      // OrgId: [0, Validators.required],
      Address: this.formBuilder.group({
        Address1: ['', Validators.required],
        Address2: [''],
        CountryId: [0, Validators.required],
        StateId: [0, Validators.required],
        City: [0, Validators.required],
        District: [0, Validators.required],
        Pin: ['', Validators.required, this.Formvalidate.PinValidation()],
      }),
    });
  }
  buildForm1() {
    this.changPasswordForm = this.formBuilder.group({
      CurrentPassword: ['', Validators.required],
      NewPassword: ['', Validators.compose([Validators.required, null, (control) => this.Formvalidate.passwordValidate(control)])],
      Confirmpassword: ['', Validators.required],
    },
      { validator: this.Formvalidate.matchingPasswords('NewPassword', 'Confirmpassword') }
    );
  }
  buildForm2() {
    this.rows = this.formBuilder.array([]);
    this.uploadDocForm = this.formBuilder.group({
      rows: this.rows
    });
    // this.uploadDocForm.addControl('rows', this.rows);
  }


  get address() {
    return this.form.controls.Address as FormGroup;
  }

  ngOnInit() {
    this.IsStrictMode=false;
    this.IsB2BB2CMode=false;
    this.CurrencyMode=Key_Name.INR;
    this.buildForm1();
    this.buildForm2();
    this.IsStrictMode=localStorage.getItem(Key_Name.IS_STRICT_MODE)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IS_STRICT_MODE))):false;
    this.IsB2BB2CMode=localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE))):false;
    this.CurrencyMode=localStorage.getItem(Key_Name.Currency)?(localStorage.getItem(Key_Name.Currency)):Key_Name.INR;
    this.IsDefault = true;
    this.SuperAdminType = UserType.SuperAdmin;
    this.AdminType= UserType.Admin;
    this.getGovtIdTypes();
    this.showPassword = false;
    this.model.Address = new Address();
    if (localStorage.getItem(Key_Name.CurrentUser)) {
      this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data//JSON.parse(localStorage.getItem(Key_Name.CurrentUser)).data;
      this.loginUserType = this.logdata.UserType;
    }
    this.isLoading = false;
    this.buildForm();
    this.getCountries();
    this.userMessage = '';
    this.orgMessage = '';
    this.IsUserDataAvailable = true;
    this.getUserDetails();
    this.getOrgDetails();
    this.getOrgReturnPolicy();
    this.docAvailableMsg = '';
    this.fileUploadPreviewText = Messsage.File_Upload_Preview_Msg;
    this.GetUserUploadDocuments();
    this.IsShowPdfConfigureSheet = false;
    this.IsShowUIPdfConfigureSheet = false;
    this.IsShowUIConfigureSheet = false;
    this.IsshowjewelleryConfigureSheet = false;
    this.ConfigLandWWaiting = false;
    this.IsShowOrgLogo = localStorage.getItem(Key_Name.IsShowOrgLogo)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsShowOrgLogo))):false;
    this.IsAddProductSeparate = localStorage.getItem(Key_Name.IsAddProductSeparate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsAddProductSeparate))):false;
    this.IsLenthWidthColShow = localStorage.getItem(Key_Name.IsLenthWidthColShow)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsLenthWidthColShow))):false;
    this.IshideSmaketLogo = localStorage.getItem(Key_Name.IshideSmaketLogo)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IshideSmaketLogo))):false;
    this.IsShippingAddress = localStorage.getItem(Key_Name.IsShippingAddress)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsShippingAddress))):false;
    this.IsBankDetails=localStorage.getItem(Key_Name.IsBankDetails)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsBankDetails))):false;
    this.IsUPIQR=localStorage.getItem(Key_Name.IsUPIQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsUPIQR))):false;
    this.IsDetailsQR=localStorage.getItem(Key_Name.IsDetailsQR)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsDetailsQR))):false;
    this.IsAuthorizedSignature=localStorage.getItem(Key_Name.IsAuthorizedSignature)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsAuthorizedSignature))):false;
    this.IsBalanceSheet=localStorage.getItem(Key_Name.IsBalanceSheet)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsBalanceSheet))):false;
    this.Currencydata = CurrencyArr;

    this.IsPaymentDetails=localStorage.getItem(Key_Name.IsPaymentDetails)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsPaymentDetails))):false;
    this.IsHsnGrouping=localStorage.getItem(Key_Name.IsHsnGrouping)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsHsnGrouping))):false;
    this.IsMRP=localStorage.getItem(Key_Name.IsMRP)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsMRP))):false;
    this.IsProductSize=localStorage.getItem(Key_Name.IsProductSize)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductSize))):false;
    this.IsProductModelNumber=localStorage.getItem(Key_Name.IsProductModelNumber)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductModelNumber))):false;
    this.IsProductColor=localStorage.getItem(Key_Name.IsProductColor)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductColor))):false;
    this.IsProductBrandName=localStorage.getItem(Key_Name.IsProductBrandName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductBrandName))):false;
    this.IsProductExpiryDate=localStorage.getItem(Key_Name.IsProductExpiryDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductExpiryDate))):false;
    this.IsProductManufactureDate=localStorage.getItem(Key_Name.IsProductManufactureDate)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsProductManufactureDate))):false;
    this.Shownumforpdf = +localStorage.getItem(Key_Name.noOfPdfColumnSelected);
    this.noOfPdfColumnSelected = (localStorage.getItem(Key_Name.noOfPdfColumnSelected))?(this.Shownumforpdf):0;
    // ---
    this.isMrpUI=localStorage.getItem(Key_Name.isMrpUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isMrpUI))):false;
    this.isSizeUI=localStorage.getItem(Key_Name.isSizeUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isSizeUI))):false;
    this.isModelNoUI=localStorage.getItem(Key_Name.isModelNoUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isModelNoUI))):false;
    this.isColorUI=localStorage.getItem(Key_Name.isColorUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isColorUI))):false;
    this.isBrandUI=localStorage.getItem(Key_Name.isBrandUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isBrandUI))):false;
    this.isExpDateUI=localStorage.getItem(Key_Name.isExpDateUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isExpDateUI))):false;
    this.isMfgDateUI=localStorage.getItem(Key_Name.isMfgDateUI)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.isMfgDateUI))):false;
    this.ShownumforUI = +localStorage.getItem(Key_Name.noOfUIColumnSelected);
    this.noOfUIColumnSelected = (localStorage.getItem(Key_Name.noOfUIColumnSelected))?(this.ShownumforUI):0;
    this.IsOrgShortName=localStorage.getItem(Key_Name.IsOrgShortName)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsOrgShortName))):false;
    this.IsIndTypeJewellery=localStorage.getItem(Key_Name.IsIndTypeJewellery)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsIndTypeJewellery))):false;
    this.IsGrossWeight=localStorage.getItem(Key_Name.IsGrossWeight)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsGrossWeight))):false;
    this.IsNetWeight=localStorage.getItem(Key_Name.IsNetWeight)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsNetWeight))):false;
    this.IsMakingCharges=localStorage.getItem(Key_Name.IsMakingCharges)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsMakingCharges))):false;
    this.IsPurity=localStorage.getItem(Key_Name.IsPurity)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsPurity))):false;
    this.IsQty=localStorage.getItem(Key_Name.IsQty)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsQty))):false;
    this.IsOrnamentCatagory=localStorage.getItem(Key_Name.IsOrnamentCatagory)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsOrnamentCatagory))):false;
    this.IsStone=localStorage.getItem(Key_Name.IsStone)?(this.functionUtils.stringToBoolean(localStorage.getItem(Key_Name.IsStone))):false;
  }

  onAddRow() {
    if (((this.govt.length > 0) && (this.govt.length > this.rows.length))) {
      this.rows.push(this.createItemFormGroup());
      this.filesData.push(new UploadFile());
    } else {
      alert(`you can upload total ${this.govt.length} documents only`)
    }

  }

  createItemFormGroup(): FormGroup {
    return this.formBuilder.group({
      GovDocument: ['', Validators.required],
    });
  }
  onRemoveRow(rowIndex: number) {
    this.documentTypes = (this.filesData[rowIndex].GovType != null) ? [...this.documentTypes, this.filesData[rowIndex].GovType] : this.documentTypes;
    this.rows.removeAt(rowIndex);
    this.filesData.splice(rowIndex, 1);
  }
  getCountries(): void {
    this.AllServices.getCountries().subscribe(
      data => {
        this.country = data;
      });
  }
  getStates() {

    if (this.model.Address.CountryId !== 0) {

      this.AllServices.getStates(this.model.Address.CountryId).subscribe(data => {
        this.state = data
      });
    }
  }

  getDistricts() {
    if (this.model.Address.StateId !== 0) {

      this.AllServices.getDistricts(this.model.Address.StateId).subscribe(data => {
        this.district = data
      });
    }
  }

  getCity() {
    if (this.model.Address.DistrictId !== 0) {

      this.AllServices.getCities(this.model.Address.DistrictId).subscribe(data => {
        this.city = data
      });
    }
  }


  onChangeCountry() {

    if (this.model.Address.CountryId !== 0) {
      this.model.Address.StateId = null;
      this.model.Address.DistrictId = null;
      this.model.Address.City = null;
      this.model.Address.Pin = null;
      this.state = [];
      this.district = [];
      this.city = [];
      this.getStates();
    }
  }

  onChangeState() {
    if (this.model.Address.StateId !== 0) {
      this.model.Address.DistrictId = null;
      this.model.Address.City = null;
      this.model.Address.Pin = null;
      this.district = [];
      this.city = [];
      this.getDistricts();
    }
  }

  onChangeDistrict() {
    if (this.model.Address.DistrictId !== 0) {
      this.model.Address.City = null;
      this.model.Address.Pin = null;
      this.city = [];
      this.getCity();
    }
  }
  onChangeCity() {
    if (this.model.Address.City !== 0)
      this.model.Address.Pin = null;
  }

  editTopProfile(data: UserDetails) {
    const user = {...data};
    this.model.Mobile = user.Mobile;
    this.model.EmailId = user.EmailId;
    this.model.Firstname = user.FirstName;
    this.model.Middlename = user.MiddleName;
    this.model.Lastname = user.LastName;
    this.model.UserTypeId = user.UserType;
    this.model.UserTypeValue = user.UserTypeValue;
    this.model.Address = {...user.Address};
    this.model.Address.Address2 = (this.model.Address.Address2) ? this.model.Address.Address2 : '';
    //   this.model.Mobile = (!StringUtility.isEmpty(this.model.Mobile)) ? this.model.Mobile.trim(): this.model.Mobile;
    this.getStates();
    this.getDistricts();
    this.getCity();
  }
  updateTopProfile() {
    this.isLoading = true;
    this.model.Address.Pin = +this.model.Address.Pin;
    this.AllServices.UpdateUserProfile(this.model).subscribe(
      data => {
        this.logService.log('AdminProfileComponent', 'updateTopProfile()', 'onSuccess', 'data-', data)
        this.alertUtility.successAlert('update');
        this.getUserDetails();
        this.closeModal();
        this.setDefaultValues();
        this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('AdminProfileComponent', 'updateTopProfile()', 'onError', 'error-', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.isLoading = false;
        return throwError(error);
      });
  }

  onUploadLogoImage(fileData) {
    this.IsProgress = true;
    this.AllServices.UploadOrgLogoImage(fileData)
      .subscribe(events => {
        switch (events.type) {
          case HttpEventType.UploadProgress: {
            this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
            break;
          }
          case HttpEventType.Response: {
            this.IsProgress = false;
            this.fileUploadProgress = '';
            this.logService.log('AdminProfileComponent', 'onUploadLogoImage(fileData)', 'onSuccess', events.body)
            this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
            this.closeUploadLogoImgModal();
            this.getOrgDetails();
        
            break;
          }
        }

      },
        error => {
          this.IsProgress = false;
          this.fileUploadProgress = this.stringUtility.errorMessage;
          this.logService.error('AdminProfileComponent', 'onUploadLogoImage(fileData)', 'onError', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.error);
          }
          return throwError(error);

        });
  }
  closeUploadLogoImgModal() {
    this.uploadLogoImgCloseBtn.nativeElement.click();
  }


  GetUserUploadDocuments() {
    this.docAvailableMsg = this.stringUtility.loadingMessage;
    this.IsGetDocLoading = true;

    this.AllServices.GetUserUploadDocuments(this.logdata.Id).subscribe(
      data => {
        this.logService.log('AdminProfileComponent', 'GetUserUploadDocuments()', 'onSuccess', 'data-', data);
        if (data.length > 0) {
          const proarry = [];
          this.uploadDocumentsDetails = [];
          this.pendingDocuments = [];
          this.approveDocuments = [];
          map(data, (item, i) => {
            if (item) {
              proarry.push(new UploadDocumentsDetails(item));
            }
          });
          this.uploadDocumentsDetails = proarry;
          this.logService.log('AdminProfileComponent', 'GetUserUploadDocuments()', 'docs details-', this.uploadDocumentsDetails)
          this.uploadDocumentsDetails.forEach(doc => {
            if (doc.IsVerified) {
              this.approveDocuments.push(doc);
            } else {
              this.pendingDocuments.push(doc);
            }

          });
          this.docAvailableMsg = '';
          this.logService.log('AdminProfileComponent', 'GetUserUploadDocuments()', 'approve doc details-', this.approveDocuments)
          this.logService.log('AdminProfileComponent', 'GetUserUploadDocuments()', 'pending doc details-', this.pendingDocuments)
        } else {
          this.docAvailableMsg = this.stringUtility.unAvailableMessage;
          this.logService.warn('AdminProfileComponent', 'GetUserUploadDocuments()', 'upload doc details is empty')
        }
        this.IsGetDocLoading = false;

        return true;
      },
      error => {
        this.docAvailableMsg = this.stringUtility.errorMessage;
        this.logService.error('AdminProfileComponent', 'GetUserUploadDocuments()', 'onError', error);
        /*
        if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.status);
        }
        */
        this.IsGetDocLoading = false;
        return throwError(error);
      }

    )
  }
  updateUserList(data: UserDetails) {
    this.userDetailsObj = data;
    this.logService.log('AdminProfileComponent', 'getUserDetails()', 'UserDetail in local obj-', this.userDetailsObj)
    this.userMessage = '';
  }

  getUserDetails() {
    this.isLoading = true;
    this.userMessage = this.stringUtility.loadingMessage;
    this.AllServices.GetUserById(this.logdata.Id).subscribe(
      data => {
        this.logService.log('AdminProfileComponent', 'getUserDetails()', 'onSuccess', 'data-', data)
        this.userMessage = this.stringUtility.waitingMessage;
        if (data.length > 0) {
          const proarry = [];
          map(data, (item, i) => {
            if (item) {
              proarry.push(new UserDetails(item));
            }
          });
          this.userDetailsObj = proarry[0];
          this.logService.log('AdminProfileComponent', 'getUserDetails()', 'UserDetail in local obj-', this.userDetailsObj)
          this.userMessage = '';
        } else {
          this.logService.warn('AdminProfileComponent', 'getUserDetails()', 'onSuccess', 'user details is empty')
          this.userMessage = this.stringUtility.unAvailableMessage;
        }
        this.isLoading = false;
        return true;
      },
      error => {
        this.logService.error('AdminProfileComponent', 'getUserDetails()', 'onError', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.userMessage = this.stringUtility.errorMessage;
        this.isLoading = false;
        return throwError(error)
      });

  }

  getOrgDetails() {
    this.orgMessage = this.stringUtility.loadingMessage;
    if (!this.IsOrgDetailsUpdate)
      this.isLoading = true;

    this.AllServices.getOrgDetails().subscribe(
      data => {
        this.logService.log('AdminProfileComponent', 'getOrgDetails()', 'onSuccess', data)
        this.orgMessage = this.stringUtility.waitingMessage;
        if (data != null) {
          const orgDetails = Object.assign(new OrganisationDetails(data));
          this.IsDefault = true;
          this.IsSetAsDefaultLoading = false;
          this.IsSetAsDefaultLoadingUpi = false;
          this.orgDetailsObj = orgDetails; 
        
          
          if((localStorage.getItem('updateOrgFlag')=='true') && (this.loginUserType == ''+UserType.SuperAdmin)){
            localStorage.setItem('updateOrgFlag','false')
            this.addProductChildComRef.openUpdateOrgModal(this.orgDetailsObj);
          }
          

          this.orgMessage = '';
          this.IsOrgDetailsUpdate = false;
          this.logService.log('AdminProfileComponent', 'getOrgDetails()', 'org details in local obj', this.orgDetailsObj)
        } else {
          this.IsSetAsDefaultLoading = false;
          this.IsSetAsDefaultLoadingUpi = false;
          this.logService.warn('AdminProfileComponent', 'getOrgDetails()', 'onSuccess', 'org details is empty')
          this.orgMessage = this.stringUtility.unAvailableMessage;
        }
        this.isLoading = false;
        return true;
      },
      error => {
        this.orgMessage = this.stringUtility.errorMessage;
        this.IsSetAsDefaultLoading = false;
        this.IsSetAsDefaultLoadingUpi = false;
        this.logService.error('AdminProfileComponent', 'getOrgDetails()', 'onError', error)
        this.isLoading = false;
        return throwError(error);
      });
  }
  openUpdateOrgModel(){
    this.logService.log('AdminProfileComponent', 'openUpdateOrgModel()', 'org updated details to update org modal', this.orgDetailsObj)
    this.addProductChildComRef.openUpdateOrgModal(this.orgDetailsObj);
  }

  getOrgReturnPolicy() {

    this.AllServices.getOrgRetunPolicy().subscribe(data => {
      if (data) {
        this.ReturnPolicyData = new ReturnPolicyDetails(data);
        this.logService.log('AdminProfileComponent', 'getOrgReturnPolicy()', 'org return policy details in local obj', this.ReturnPolicyData)
      } else {
        this.logService.warn('AdminProfileComponent', 'getOrgReturnPolicy()', 'onSuccess', 'org details is empty')
      }

    },
      error => {
        this.logService.error('AdminProfileComponent', 'getOrgReturnPolicy()', 'onError', error)
        this.isLoading = false;
        return throwError(error);
      }
    )

  }
  updateReturnPolicy() {
    this.getOrgReturnPolicy();
  }

  getGovtIdTypes(): void {
    this.AllServices.getGovtType().subscribe(
      data => {
        this.govt = data;
        this.documentTypes = [...this.govt]
      });
  }
  VerifyUserEmailId() {
    this.IsVerifyEmailLoading = true;
    this.AllServices.VerifyUserEmailId().subscribe(
      data => {
        this.logService.log('AdminProfileComponent', 'VerifyUserEmailId()', 'onSuccess', data)
        this.alertUtility.successAlert(Key_Name.VERIFY_EMAIL)
        //  this.IsVerifyEmailLoading = false;
        return true;
      },
      error => {
        this.logService.error('AdminProfileComponent', 'VerifyUserEmailId()', 'onError', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        this.IsVerifyEmailLoading = false;
        return throwError(error)
      }
    )
  }
  onUploadSignatureImage(fileData) {
    this.IsProgress = true;
    this.AllServices.UploadOrgSignatureImage(fileData)
      .subscribe(events => {
        switch (events.type) {
          case HttpEventType.UploadProgress: {
            this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
            break;
          }
          case HttpEventType.Response: {
            this.IsProgress = false;
            this.fileUploadProgress = '';
            this.logService.log('AdminProfileComponent', 'onUploadSignatureImage(fileData)', 'onSuccess', events.body)
            this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
            this.IsOrgDetailsUpdate = true;
            this.closeUploadSignatureModal();
            this.getOrgDetails();

            break;
          }
        }

      },
        error => {
          this.IsProgress = false;
          this.fileUploadProgress = this.stringUtility.errorMessage;
          this.logService.error('AdminProfileComponent', 'onUploadSignatureImage(fileData)', 'onError', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.Message);
          }
          return throwError(error);

        });
  }
  closeUploadSignatureModal() {
    this.functionUtils.closeModal(this.uploadSignImgCloseBtn)
  }
  onUploadImage(fileData) {
    this.IsProgress = true;
    this.AllServices.UploadUserProfileImage(fileData, this.logdata.Id)
      .subscribe(events => {
        switch (events.type) {
          case HttpEventType.UploadProgress: {
            this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
            break;
          }
          case HttpEventType.Response: {
            this.IsProgress = false;
            this.fileUploadProgress = '';
            this.logService.log('AdminProfileComponent', 'onUploadImage(fileData)', 'onSuccess', events.body)
            this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
            this.closeUploadImgModal();
            this.getUserDetails();
            localStorage.setItem(Key_Name.ImageUploadFlag, FunctionUtils.encryptData(1));
            break;
          }
        }

      },
        error => {
          this.IsProgress = false;
          this.fileUploadProgress = this.stringUtility.errorMessage;
          this.logService.error('AdminProfileComponent', 'onUploadImage(fileData)', 'onError', error)
          if ((error.status) || error.status === 0) {
            this.alertUtility.errorAlert(error.error.error);
          }
          return throwError(error);

        });
  }
  onSubmitChangePassword() {
    this.AllServices.ChangePassword(this.changePasswordModel).subscribe(
      data => {
        this.logService.log('AdminProfileComponent', 'onSubmitChangePassword()', 'onSuccess body-', data);
        alert(data);
        this.dataserve.IsLogOut = true;
        this.router.navigateByUrl('/login');
        this.resetChangePassModel();
        return true;
      },
      error => {
        this.logService.error('AdminProfileComponent', 'onSubmitChangePassword()', error);
        if ((error.status) || error.status === 0) {
          if (error.status === Status_Code.BAD_PARAM) {
            this.alertUtility.errorAlert(error.error.Message);
          } else {
            this.alertUtility.errorAlert(error.status);
          }
        }
        return throwError(error)
      }
    )
  }

  onSubmitBankDetails(data: BankDetails) {
    this.IsOrgDetailsUpdate = true;
    // this.orgDetailsObj.lstBankDetails = [data,...this.orgDetailsObj.lstBankDetails]

    this.getOrgDetails();


  }
  onSubmitUpiDetails(data: UpiDetails) {
    this.IsOrgDetailsUpdate = true;
    this.getOrgDetails();

  }
  setAsDefaultBank(data: Bank) {
    //  this.updateBankDetails(data.Id)
    this.IsSetAsDefaultLoading = true;
    this.addBankComRef.setAsDefaultBank(data);
  }
  openEditBankDetails(bank) {
    this.IsSetAsDefaultLoading = false;
    this.addBankComRef.openEditBankDetails(bank);
  }
  setAsDefaultUpi(data: Upi) {
    this.IsSetAsDefaultLoadingUpi = true;
    this.addUpiComRef.setAsDefaultUpi(data);
  }
  openEditUpiDetails(upi) {
    this.IsSetAsDefaultLoadingUpi = false;
    this.addUpiComRef.openEditUpiDetails(upi);
  }


  updateBankDetails(id: number, value = false) {
    this.IsSetAsDefaultLoading = false;
    this.orgDetailsObj.lstBankDetails.forEach((data) => {
      if (data.Id === id) {
        data.IsDefault = value;
        return true;
      }
    })
  }
  updateUpiDetails(id: number, value = false) {
    this.IsSetAsDefaultLoadingUpi = false;
   this.orgDetailsObj.lstUPIdetails.forEach((data) => {
    if (data.Id === id) {
      data.IsDefault = value;
      return true;
    }
  })
  }

  clearSelectedDistAndCity() {
    this.district = [];
    this.city = [];
  }

  closeModal() {
    this.closeBtn.nativeElement.click();
  }
  closeUploadImgModal() {
    this.uploadImgCloseBtn.nativeElement.click();
  }

  setDefaultValues() {
    this.model = new UpdateUser();
    this.model.Address = new Address();
  }
  onClickPassword(data: string) {

    if (data) {
      switch (data) {
        case 'new': {
          this.showNewPassword = !this.showNewPassword;
          break;
        }
        case 'confirm': {
          this.showPassword = !this.showPassword;
          break;
        }
      }
    }

  }
  resetChangePassModel() {
    this.changePasswordModel = new ChangePassword();
    this.confirmPassword = '';
  }



  onClickProfileTab(event) {

    this.buildForm1();

  }
  openUploadDocModal() {
    if (!this.govt.length) return false;
    this.IsUploading = false;
    this.documentTypes = [...this.govt];
    this.filesData = [];
    this.buildForm2();
    this.onAddRow();
  }
  closeAddUserModal() {
    this.buildForm();
    this.setDefaultValues();
  }
  fileProgress(fileInput: any, index: number) {
    const fileData: File = <File>fileInput.target.files[0];
    if (fileData != null) {
      if ((fileData.type.match(/image\/*/) || fileData.type.match(/application\/pdf/))) {
        if (fileData.size > File_Size_Limit.ALL_IMAGE) {
          alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
          return false;
        } else {
          this.filesData.map((data, i) => {
            if (i === index) {
              data.fileData = fileData;
              data.index = index;
              data.IsUploaded = false;
            }
          })
          this.previewDocument(index);
        }
        return true;
      } else {
        alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
        return false;
      }
    }
    return false;
  }



  previewDocument(index) {
    if (this.filesData[index].fileData.type.match('image.*')) {
      const reader = new FileReader();
      reader.readAsDataURL(this.filesData[index].fileData);
      reader.onload = (_event) => {
        this.filesData[index].previewUrl = reader.result;
      }
    } else {
      this.filesData[index].previewUrl = null;
    }
  }

  onSubmitUplodDoc() {
    this.IsUploading = true;
    const Docs = this.filesData.filter(file => file.fileData != null && !file.UploadStatus);
    const DocsLength = Docs.length;
    if (DocsLength > 0) {
      for (let i = 0; i < DocsLength; i++) {
        const fileData = Docs[i].fileData;
        if (fileData != null) {
          this.IsUploading = true;
          const id = String(Docs[i].GovType.Id);
          this.AllServices.UploadDocument(fileData, id)
            .subscribe(events => {
              switch (events.type) {
                case HttpEventType.UploadProgress: {
                  this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
                  break;
                }
                case HttpEventType.Response: {
                  let docType = '';
                  this.fileUploadProgress = '';
                  this.logService.log('AdminProfileComponent', 'onSubmitUplodDoc()', 'onSuccess', events.body);
                  this.filesData.map(data1 => {
                    if (Docs[i].index === data1.index) {
                      data1.IsUploaded = true;
                      data1.UploadStatus = true;
                      docType = data1.GovType.Name;
                    }
                  });
                  this.IsUploading = false;
                  alert(`${docType} ${Messsage.Uploded_Msg}`);
                  break;
                }
              }
            },
              error => {
                let docType = '';
                this.filesData.map(data1 => {
                  if (Docs[i].index === data1.index) {
                    data1.IsUploaded = true;
                    data1.UploadStatus = false;
                    docType = data1.GovType.Name
                  }
                });
                this.logService.error('AdminProfileComponent', 'onSubmitUplodDoc()', 'onError', 'docType-' + docType, error);
                if ((error.status) || error.status === 0) {
                  alert(`Oops! ${docType} ${Messsage.Upload_Failed_Msg} status- ${error.status} `);

                }
                this.IsUploading = false;
                return throwError(error)
              })
        }
      }
    } else {
      this.IsUploading = false;
      alert(Messsage.Doc_Files_Missing_Msg);
      return false;
    }
  }

  openGovType(index: number) {
    if (this.filesData[index].UploadStatus) return false;
    this.filesData[index].IsOpenGovType = !this.filesData[index].IsOpenGovType;

  }
  onSelectGovType(index, govType) {
    this.filesData.map((data, i) => {
      if (i === index) {
        data.IsOpenGovType = false;
        if (data.GovType != null)
          this.documentTypes = [...this.documentTypes, data.GovType]
        data.GovType = govType;
      }

    });
    this.documentTypes = this.documentTypes.filter(gov => gov.Id !== govType.Id)

  }
  onClickOpenDirectory(event, index) {
    if (this.filesData[index].UploadStatus) return false;
    return (this.filesData[index].GovType ? event.click() : alert(Messsage.Empty_Doc_Type));
  }

  closeUploadDocModal() {
    this.closeBtn1.nativeElement.click();
  }
  onChangeStrictMode(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsStrictMode;
    this.configValueModel.Values=this.IsStrictMode+'';
    this.configValueModel.Defaults = defultValue.IsStrictMode;
    this.logService.log('AdminProfileComponent', 'onChangeStrictMode()', 'Strict Mode', this.IsStrictMode );
    this.logService.log('AdminProfileComponent', 'onChangeStrictMode()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeStrictMode()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IS_STRICT_MODE,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeStrictMode()', 'error Details', error); 
      }
    )
}
  onChangeB2BB2C(){
   
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.DefaultBillingMode;
    this.configValueModel.Values=this.IsB2BB2CMode+'';
    this.configValueModel.Defaults = this.IsB2BB2CMode+'' == 'true' ? 'B2B' : 'B2C';
    this.logService.log('AdminProfileComponent', 'onChangeB2BB2C()', 'B2B/B2C Mode', this.IsB2BB2CMode , this.configValueModel.Defaults );
    this.logService.log('AdminProfileComponent', 'onChangeB2BB2C()', 'OrgConfig Model', this.configValueModel );
    localStorage.setItem(Key_Name.IsMRP,this.configValueModel.Values);
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeB2BB2C()', 'onSuccess', data );
        localStorage.setItem(Key_Name.DEFAULT_BILLING_MODE,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeB2BB2C()', 'error Details', error); 
      }
    )

}
showPdfConfigureSheet(){
  this.IsShowPdfConfigureSheet = !this.IsShowPdfConfigureSheet;
}
showUIPdfConfigureSheet(){
  this.IsShowUIPdfConfigureSheet = !this.IsShowUIPdfConfigureSheet;
}
onChangeShippingAddress(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsShippingAddress;
  this.configValueModel.Values=this.IsShippingAddress+'';
  this.configValueModel.Defaults = defultValue.IsShippingAddress;
  this.logService.log('AdminProfileComponent', 'onChangeShippingAddress()', 'Shipping Address', this.IsShippingAddress );
  this.logService.log('AdminProfileComponent', 'onChangeShippingAddress()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeShippingAddress()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsShippingAddress,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeShippingAddress()', 'error Details', error); 
    }
  )
}
onChangeBankDetails(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsBankDetails;
  this.configValueModel.Values=this.IsBankDetails+'';
  this.configValueModel.Defaults = defultValue.IsBankDetails;
  this.logService.log('AdminProfileComponent', 'onChangeBankDetails()', 'Bank Details', this.IsBankDetails );
  this.logService.log('AdminProfileComponent', 'onChangeBankDetails()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeBankDetails()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsBankDetails,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeBankDetails()', 'error Details', error);
    }
  )
}
onChangeUPIQR(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsUPIQR;
  this.configValueModel.Values=this.IsUPIQR+'';
  this.configValueModel.Defaults = defultValue.IsUPIQR;
  this.logService.log('AdminProfileComponent', 'onChangeUPIQR()', 'UPI QR', this.IsUPIQR );
  this.logService.log('AdminProfileComponent', 'onChangeUPIQR()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeUPIQR()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsUPIQR,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeUPIQR()', 'error Details', error);
    }
  )
}
onChangeDetailsQR(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsDetailsQR;
  this.configValueModel.Values=this.IsDetailsQR+'';
  this.configValueModel.Defaults = defultValue.IsDetailsQR;
  this.logService.log('AdminProfileComponent', 'onChangeDetailsQR()', 'Details QR ', this.IsDetailsQR );
  this.logService.log('AdminProfileComponent', 'onChangeDetailsQR()', 'OrgConfig Model', this.configValueModel);
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeDetailsQR()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsDetailsQR,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeDetailsQR()', 'error Details', error); 
    }
  )
}
onChangeAuthorizedSignature(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsAuthorizedSignature;
  this.configValueModel.Values=this.IsAuthorizedSignature+'';
  this.configValueModel.Defaults = defultValue.IsAuthorizedSignature;
  this.logService.log('AdminProfileComponent', 'onChangeAuthorizedSignature()', 'Authorized Signatore ', this.IsAuthorizedSignature );
  this.logService.log('AdminProfileComponent', 'onChangeAuthorizedSignature()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeAuthorizedSignature()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsAuthorizedSignature,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeAuthorizedSignature()', 'error Details', error); 
    }
  )
}
onChangeBalanceSheet(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsBalanceSheet;
  this.configValueModel.Values=this.IsBalanceSheet+'';
  this.configValueModel.Defaults = defultValue.IsBalanceSheet;
  this.logService.log('AdminProfileComponent', 'onChangeBalanceSheet()', 'Balance Sheet', this.IsBalanceSheet );
  this.logService.log('AdminProfileComponent', 'onChangeBalanceSheet()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeBalanceSheet()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsBalanceSheet,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeBalanceSheet()', 'error Details', error);
    }
  )
}
onChangePaymentDetails(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsPaymentDetails;
  this.configValueModel.Values=this.IsPaymentDetails+'';
  this.configValueModel.Defaults = defultValue.IsPaymentDetails;
  this.logService.log('AdminProfileComponent', 'onChangePaymentDetails()', 'Payment Details', this.IsPaymentDetails );
  this.logService.log('AdminProfileComponent', 'onChangePaymentDetails()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangePaymentDetails()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsPaymentDetails,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangePaymentDetails()', 'error Details', error);
    }
  )
}
onChangeHsnGrouping(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsHsnGrouping;
  this.configValueModel.Values=this.IsHsnGrouping+'';
  this.configValueModel.Defaults = defultValue.IsHsnGrouping;
  this.logService.log('AdminProfileComponent', 'onChangeHsnGrouping()', 'HSN Grouping', this.IsHsnGrouping );
  this.logService.log('AdminProfileComponent', 'onChangeHsnGrouping()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeHsnGrouping()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsHsnGrouping,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeHsnGrouping()', 'error Details', error);
    }
  )
}
onChangeMRP(){
  this.IsConfigSetting=true;
  this.getRowCountForPrint(this.IsMRP);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsMRP;
  this.configValueModel.Values=this.IsMRP+'';
  this.configValueModel.Defaults = defultValue.IsMRP;
  this.logService.log('AdminProfileComponent', 'onChangeMRP()', 'MRP', this.IsMRP );
  this.logService.log('AdminProfileComponent', 'onChangeMRP()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeMRP()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsMRP,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeMRP()', 'error Details', error);
    }
  )

}
onChangeProductSize(){
  
  this.IsConfigSetting=true;
  this.getRowCountForPrint(this.IsProductSize);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsProductSize;
  this.configValueModel.Values=this.IsProductSize+'';
  this.configValueModel.Defaults = defultValue.IsProductSize;
  this.logService.log('AdminProfileComponent', 'onChangeProductSize()', 'Product Size', this.IsProductSize );
  this.logService.log('AdminProfileComponent', 'onChangeProductSize()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeProductSize()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsProductSize,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeProductSize()', 'error Details', error);
    }
  )

}
onChangeProductModelNumber(){
  
  this.IsConfigSetting=true;
   this.getRowCountForPrint(this.IsProductModelNumber);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsProductModelNumber;
  this.configValueModel.Values=this.IsProductModelNumber+'';
  this.configValueModel.Defaults = defultValue.IsProductModelNumber;
  this.logService.log('AdminProfileComponent', 'onChangeProductModelNumber()', 'Product Model Number', this.IsProductModelNumber );
  this.logService.log('AdminProfileComponent', 'onChangeProductModelNumber()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeProductModelNumber()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsProductModelNumber,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeProductModelNumber()', 'error Details', error);
    }
  )
  }
onChangeCurrency(){
  this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=8;
    this.configValueModel.Values=this.CurrencyMode;
    this.configValueModel.Defaults = this.CurrencyMode;
    this.logService.log('AdminProfileComponent', 'onChangeCurrency()', 'CurrencyMode',this.CurrencyMode, this.configValueModel.Defaults );
    this.logService.log('AdminProfileComponent', 'onChangeCurrency()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeCurrency()', 'onSuccess', data );
        localStorage.setItem(Key_Name.Currency,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeCurrency()', 'error Details', error); 
      }
    )
}
onChangeProductColor(){
  
  this.IsConfigSetting=true;
  this.getRowCountForPrint(this.IsProductColor);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsProductColor;
  this.configValueModel.Values=this.IsProductColor+'';
  this.configValueModel.Defaults = defultValue.IsProductColor;
  this.logService.log('AdminProfileComponent', 'onChangeProductColor()', 'Product Color', this.IsProductColor );
  this.logService.log('AdminProfileComponent', 'onChangeProductColor()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeProductColor()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsProductColor,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeProductColor()', 'error Details', error);
    }
  )

}
onChangeProductBrandName(){
 
  this.IsConfigSetting=true;
  this.getRowCountForPrint(this.IsProductBrandName);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsProductBrandName;
  this.configValueModel.Values=this.IsProductBrandName+'';
  this.configValueModel.Defaults = defultValue.IsProductBrandName;
  this.logService.log('AdminProfileComponent', 'onChangeProductBrandName()', 'Product Brand Name ', this.IsProductBrandName );
  this.logService.log('AdminProfileComponent', 'onChangeProductBrandName()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeProductBrandName()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsProductBrandName,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeProductBrandName()', 'error Details', error);
    }
  )

}
onChangeProductExpiryDate(){
 
    this.IsConfigSetting=true;
    this.getRowCountForPrint(this.IsProductExpiryDate);
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsProductExpiryDate;
    this.configValueModel.Values=this.IsProductExpiryDate+'';
    this.configValueModel.Defaults = defultValue.IsProductExpiryDate;
    this.logService.log('AdminProfileComponent', 'onChangeProductExpiryDate()', 'Product Expiry Date', this.IsProductExpiryDate );
    this.logService.log('AdminProfileComponent', 'onChangeProductExpiryDate()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeProductExpiryDate()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsProductExpiryDate,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeProductExpiryDate()', 'error Details', error);
      }
    )
  
}
onChangeProductManufactureDate(){
 
  this.IsConfigSetting=true;
  this.getRowCountForPrint(this.IsProductManufactureDate);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsProductManufactureDate;
  this.configValueModel.Values=this.IsProductManufactureDate+'';
  this.configValueModel.Defaults = defultValue.IsProductManufactureDate;
  this.logService.log('AdminProfileComponent', 'onChangeProductManufactureDate()', 'Product Manufacture Date', this.IsProductManufactureDate );
  this.logService.log('AdminProfileComponent', 'onChangeProductManufactureDate()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeProductManufactureDate()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsProductManufactureDate,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeProductManufactureDate()', 'error Details', error);
    }
  )

}
// ''
showUIConfigureSheet(){
  this.IsShowUIConfigureSheet = !this.IsShowUIConfigureSheet;
}
showjewelleryConfigureSheet(){
  this.IsshowjewelleryConfigureSheet = !this.IsshowjewelleryConfigureSheet;
}
onChangeMrpUI(){
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isMrpUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isMrpUI;
  this.configValueModel.Values=this.isMrpUI+'';
  this.configValueModel.Defaults = defultValue.isMrpUI;
  this.logService.log('AdminProfileComponent', 'onChangeMrpUI()', 'Product MrpUI', this.isMrpUI );
  this.logService.log('AdminProfileComponent', 'onChangeMrpUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeMrpUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isMrpUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeMrpUI()', 'error Details', error);
    }
  )

}
onChangeSizeUI(){
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isSizeUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isSizeUI;
  this.configValueModel.Values=this.isSizeUI+'';
  this.configValueModel.Defaults = defultValue.isSizeUI;
  this.logService.log('AdminProfileComponent', 'onChangeSizeUI()', 'Product SizeUI', this.isSizeUI );
  this.logService.log('AdminProfileComponent', 'onChangeSizeUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeSizeUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isSizeUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeSizeUI()', 'error Details', error);
    }
  )

}
onChangeBrandUI(){
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isBrandUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isBrandUI;
  this.configValueModel.Values=this.isBrandUI+'';
  this.configValueModel.Defaults = defultValue.isBrandUI;
  this.logService.log('AdminProfileComponent', 'onChangeBrandUI()', 'Product BrandUI', this.isBrandUI );
  this.logService.log('AdminProfileComponent', 'onChangeBrandUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeBrandUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isBrandUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeBrandUI()', 'error Details', error);
    }
  )

}
onChangeModelNoUI(){ 
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isModelNoUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isModelNoUI;
  this.configValueModel.Values=this.isModelNoUI+'';
  this.configValueModel.Defaults = defultValue.isModelNoUI;
  this.logService.log('AdminProfileComponent', 'onChangeModelNoUI()', 'Product ModelNo UI', this.isModelNoUI );
  this.logService.log('AdminProfileComponent', 'onChangeModelNoUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeModelNoUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isModelNoUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeModelNoUI()', 'error Details', error);
    }
  )

}
onChangeColorUI(){
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isColorUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isColorUI;
  this.configValueModel.Values=this.isColorUI+'';
  this.configValueModel.Defaults = defultValue.isColorUI;
  this.logService.log('AdminProfileComponent', 'onChangeColorUI()', 'Product  Color UI', this.isColorUI );
  this.logService.log('AdminProfileComponent', 'onChangeColorUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeColorUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isColorUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeColorUI()', 'error Details', error);
    }
  )

}
onChangeMfgDateUI(){
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isMfgDateUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isMfgDateUI;
  this.configValueModel.Values=this.isMfgDateUI+'';
  this.configValueModel.Defaults = defultValue.isMfgDateUI;
  this.logService.log('AdminProfileComponent', 'onChangeMfgDateUI()', 'Product  Mfg Date UI', this.isMfgDateUI );
  this.logService.log('AdminProfileComponent', 'onChangeMfgDateUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeMfgDateUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isMfgDateUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeMfgDateUI()', 'error Details', error);
    }
  )

}
onChangeExpDateUI(){
 
  this.IsConfigSetting=true;
  this.getColumnCountForUI(this.isExpDateUI);
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.isExpDateUI;
  this.configValueModel.Values=this.isExpDateUI+'';
  this.configValueModel.Defaults = defultValue.isExpDateUI;
  this.logService.log('AdminProfileComponent', 'onChangeExpDateUI()', 'Product Exp Date UI', this.isExpDateUI );
  this.logService.log('AdminProfileComponent', 'onChangeExpDateUI()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeExpDateUI()', 'onSuccess', data );
      localStorage.setItem(Key_Name.isExpDateUI,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeExpDateUI()', 'error Details', error);
    }
  )

}

getRowCountForPrint(flag:boolean){
  (flag)?(this.noOfPdfColumnSelected +=1): (this.noOfPdfColumnSelected === 0)?(this.noOfPdfColumnSelected += 0):this.noOfPdfColumnSelected -= 1;
  // this.configValueModel=new ConfigKeyValue();
  // this.configValueModel.ConfigKey_Id=ConfigKey_Id.noOfPdfColumnSelected;
  // this.configValueModel.Values=this.noOfPdfColumnSelected+'';
  // this.configValueModel.Defaults = defultValue.noOfPdfColumnSelected;
  // this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
  //   data=>{
  //     this.logService.log('AdminProfileComponent', 'getRowCountForPrint()', 'onSuccess', data );
  //     localStorage.setItem(Key_Name.noOfPdfColumnSelected,this.configValueModel.Values);
  //     this.configValueModel=new ConfigKeyValue();
  //   },
  //   error =>{
  //     this.logService.error('AdminProfileComponent', 'getRowCountForPrint()', 'error Details', error);
  //   }
  // )
    this.setnoOfPdfColumnSelected = this.noOfPdfColumnSelected+'';
     localStorage.setItem(Key_Name.noOfPdfColumnSelected,this.setnoOfPdfColumnSelected);
}
getColumnCountForUI(flag:boolean){
  (flag)?(this.noOfUIColumnSelected +=1): (this.noOfUIColumnSelected === 0)?(this.noOfUIColumnSelected += 0):this.noOfUIColumnSelected -= 1;
  this.setnoOfUIColumnSelected = this.noOfUIColumnSelected+'';
  localStorage.setItem(Key_Name.noOfUIColumnSelected,this.setnoOfUIColumnSelected);
}
onChangeOrgShortName(){
  this.IsConfigSetting=true;
  this.configValueModel=new ConfigKeyValue();
  this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsOrgShortName;
  this.configValueModel.Values=this.IsOrgShortName+'';
  this.configValueModel.Defaults = defultValue.IsOrgShortName;
  this.logService.log('AdminProfileComponent', 'onChangeOrgShortName()', 'Org Short Name', this.IsOrgShortName );
  this.logService.log('AdminProfileComponent', 'onChangeOrgShortName()', 'OrgConfig Model', this.configValueModel );
  this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
    data=>{
      this.logService.log('AdminProfileComponent', 'onChangeOrgShortName()', 'onSuccess', data );
      localStorage.setItem(Key_Name.IsOrgShortName,this.configValueModel.Values);
      this.configValueModel=new ConfigKeyValue();
      this.IsConfigSetting=false;
    },
    error =>{
      this.logService.error('AdminProfileComponent', 'onChangeOrgShortName()', 'error Details', error);
    }
  )

}

  ngOnDestroy() {
    this.functionUtils.closeModal(this.closeBtn);
    this.functionUtils.closeModal(this.closeBtn1);
    this.functionUtils.closeModal(this.uploadImgCloseBtn);
    this.functionUtils.closeModal(this.uploadSignImgCloseBtn);


  }

  onchangeIndTypeJewellery(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsIndTypeJewellery;
    this.configValueModel.Values=this.IsIndTypeJewellery+'';
    this.configValueModel.Defaults = defultValue.IsIndTypeJewellery;
    this.logService.log('AdminProfileComponent', 'onChangeMrpUI()', 'Product MrpUI', this.isMrpUI );
    this.logService.log('AdminProfileComponent', 'onChangeMrpUI()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeMrpUI()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsIndTypeJewellery,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeMrpUI()', 'error Details', error);
      }
    )
  
  }
  onChangeGrossWeight(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsGrossWeight;
    this.configValueModel.Values=this.IsGrossWeight+'';
    this.configValueModel.Defaults = defultValue.IsGrossWeight;
    this.logService.log('AdminProfileComponent', 'onChangeGrossWeight()', 'Gross Weight', this.IsGrossWeight );
    this.logService.log('AdminProfileComponent', 'onChangeGrossWeight()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeGrossWeight()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsGrossWeight,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeGrossWeight()', 'error Details', error);
      }
    )
  
  }
  onChangeNetWeight(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsNetWeight;
    this.configValueModel.Values=this.IsNetWeight+'';
    this.configValueModel.Defaults = defultValue.IsNetWeight;
    this.logService.log('AdminProfileComponent', 'onChangeNetWeight()', 'Gross Weight', this.IsNetWeight );
    this.logService.log('AdminProfileComponent', 'onChangeNetWeight()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeNetWeight()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsNetWeight,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeNetWeight()', 'error Details', error);
      }
    )
  
  }
  onChangeMakingCharges(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsMakingCharges;
    this.configValueModel.Values=this.IsMakingCharges+'';
    this.configValueModel.Defaults = defultValue.IsMakingCharges;
    this.logService.log('AdminProfileComponent', 'onChangeMakingCharges()', 'Gross Weight', this.IsMakingCharges );
    this.logService.log('AdminProfileComponent', 'onChangeMakingCharges()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeMakingCharges()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsMakingCharges,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeMakingCharges()', 'error Details', error);
      }
    )
  
  }
  onChangePurity(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsPurity;
    this.configValueModel.Values=this.IsPurity+'';
    this.configValueModel.Defaults = defultValue.IsPurity;
    this.logService.log('AdminProfileComponent', 'onChangePurity()', 'Gross Weight', this.IsPurity );
    this.logService.log('AdminProfileComponent', 'onChangePurity()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangePurity()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsPurity,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangePurity()', 'error Details', error);
      }
    )
  
  }
  onChangeQty(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsQty;
    this.configValueModel.Values=this.IsQty+'';
    this.configValueModel.Defaults = defultValue.IsQty;
    this.logService.log('AdminProfileComponent', 'onChangeQty()', 'Gross Weight', this.IsQty );
    this.logService.log('AdminProfileComponent', 'onChangeQty()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeQty()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsQty,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeQty()', 'error Details', error);
      }
    )
  
  }
  onChangeOrnamentCatagory(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsOrnamentCatagory;
    this.configValueModel.Values=this.IsOrnamentCatagory+'';
    this.configValueModel.Defaults = defultValue.IsOrnamentCatagory;
    this.logService.log('AdminProfileComponent', 'onChangeOrnamentCatagory()', 'Gross Weight', this.IsOrnamentCatagory );
    this.logService.log('AdminProfileComponent', 'onChangeOrnamentCatagory()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeOrnamentCatagory()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsOrnamentCatagory,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeOrnamentCatagory()', 'error Details', error);
      }
    )
  
  }
  onChangeStone(){
    
    const Values=this.IsStone+'';
    localStorage.setItem(Key_Name.IsStone,Values);
    this.logService.log('AdminProfileComponent', 'onChangeStone()', 'Stone', this.IsStone );
  }
  onChangeLenthWidthColShow(){
    this.IsConfigSetting=true;
    this.noOfPdfColumnSelected=0;
    this.noOfUIColumnSelected = 0;
    this.lengthandwidthEnable();
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsLenthWidthColShow;
    this.configValueModel.Values=this.IsLenthWidthColShow+'';
    this.configValueModel.Defaults = defultValue.IsLenthWidthColShow;
    this.logService.log('AdminProfileComponent', 'onChangeLenthWidthColShow()', 'Shipping Address', this.IsLenthWidthColShow );
    this.logService.log('AdminProfileComponent', 'onChangeLenthWidthColShow()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeLenthWidthColShow()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsLenthWidthColShow,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeLenthWidthColShow()', 'error Details', error); 
      }
    )
    this.getOrgConfigDetails();
  }
  onChangeHideSmaketLogo(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IshideSmaketLogo;
    this.configValueModel.Values=this.IshideSmaketLogo+'';
    this.configValueModel.Defaults = defultValue.IshideSmaketLogo;
    this.logService.log('AdminProfileComponent', 'onChangeHideSmaketLogo()', 'Change to Hide Smaket Logo', this.IshideSmaketLogo );
    this.logService.log('AdminProfileComponent', 'onChangeHideSmaketLogo()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeHideSmaketLogo()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IshideSmaketLogo,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeHideSmaketLogo()', 'error Details', error); 
      }
    )
  }
  onChangeIsAddProductSeparate(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsAddProductSeparate;
    this.configValueModel.Values=this.IsAddProductSeparate+'';
    this.configValueModel.Defaults = defultValue.IsAddProductSeparate;
    this.logService.log('AdminProfileComponent', 'onChangeIsAddProductSeparate()', 'Change to Hide Smaket Logo', this.IsAddProductSeparate );
    this.logService.log('AdminProfileComponent', 'onChangeIsAddProductSeparate()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeIsAddProductSeparate()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsAddProductSeparate,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeIsAddProductSeparate()', 'error Details', error); 
      }
    )
  }
  onChangeIsShowOrgLogo(){
    this.IsConfigSetting=true;
    this.configValueModel=new ConfigKeyValue();
    this.configValueModel.ConfigKey_Id=ConfigKey_Id.IsShowOrgLogo;
    this.configValueModel.Values=this.IsShowOrgLogo+'';
    this.configValueModel.Defaults = defultValue.IsShowOrgLogo;
    this.logService.log('AdminProfileComponent', 'onChangeIsShowOrgLogo()', 'Change to Hide Smaket Logo', this.IsShowOrgLogo );
    this.logService.log('AdminProfileComponent', 'onChangeIsShowOrgLogo()', 'OrgConfig Model', this.configValueModel );
    this.AllServices.CreateOrganisationConfigKeysValues(this.configValueModel).subscribe(
      data=>{
        this.logService.log('AdminProfileComponent', 'onChangeIsShowOrgLogo()', 'onSuccess', data );
        localStorage.setItem(Key_Name.IsShowOrgLogo,this.configValueModel.Values);
        this.configValueModel=new ConfigKeyValue();
        this.IsConfigSetting=false;
      },
      error =>{
        this.logService.error('AdminProfileComponent', 'onChangeIsShowOrgLogo()', 'error Details', error); 
      }
    )
  }
  lengthandwidthEnable(){
    this.ConfigLandWWaiting=true;
    this.ConfigLandWWaitingmsg = this.stringUtility.waitingMessage;
    this.IsMRP=false;
    this.IsProductSize=false;
    this.IsProductModelNumber=false;
    this.IsProductColor=false;
    this.IsProductBrandName=false;
    this.IsProductExpiryDate=false;
    this.IsProductManufactureDate=false;
    this.isMrpUI=false;
    this.isSizeUI=false;
    this.isModelNoUI=false;
    this.isColorUI=false;
    this.isBrandUI=false;
    this.isExpDateUI=false;
    this.isMfgDateUI=false;
    this.onChangeMRP();
    this.onChangeProductSize();
    this.onChangeProductModelNumber();
    this.onChangeProductColor();
    this.onChangeProductBrandName();
    this.onChangeProductExpiryDate();
    this.onChangeProductManufactureDate();
    this.onChangeMrpUI();
    this.onChangeSizeUI();
    this.onChangeBrandUI();
    this.onChangeModelNoUI();
    this.onChangeColorUI();
    this.onChangeMfgDateUI();
    this.onChangeExpDateUI();
    this.getRowCountForPrint(this.IsLenthWidthColShow);
    this.getRowCountForPrint(this.IsLenthWidthColShow);
    this.getRowCountForPrint(this.IsLenthWidthColShow);
    this.getColumnCountForUI(this.IsLenthWidthColShow);
    this.getColumnCountForUI(this.IsLenthWidthColShow);
    this.getColumnCountForUI(this.IsLenthWidthColShow);
  }
  getOrgConfigDetails(){
    this.noOfPdfColumnSelected=0;
    this.noOfUIColumnSelected = 0;
    this.AllServices.GetCreateOrganisationConfigKeysValues().subscribe(data=>{
      this.logService.log('AdminProfileComponent', 'getOrgConfigDetails()', 'on Success', data);
      if(data.length){
      const response:ConfigKeyValueDetails[]=[];
      map(data, item => {
        if (item) {
          response.push(new ConfigKeyValueDetails(item));
        }
      });
      const IsShowOrgLogo=response.find(config => config.Key === Key_Name.IsShowOrgLogo);
      if(IsShowOrgLogo){
       localStorage.setItem(Key_Name.IsShowOrgLogo,IsShowOrgLogo.Values);
      }
     const isStrictDetails=response.find(config => config.Key === Key_Name.IS_STRICT_MODE);
     if(isStrictDetails){
      localStorage.setItem(Key_Name.IS_STRICT_MODE,isStrictDetails.Values);
 //     localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(isStrictDetails.OrgId));
     }
     const isBillingModeDetails=response.find(config => config.Key === Key_Name.DEFAULT_BILLING_MODE);
     if(isBillingModeDetails){
      localStorage.setItem(Key_Name.DEFAULT_BILLING_MODE,isBillingModeDetails.Values);
      localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(isBillingModeDetails.OrgId));
     }
     const IsShippingAddress=response.find(config => config.Key === Key_Name.IsShippingAddress);
     if(IsShippingAddress){
      localStorage.setItem(Key_Name.IsShippingAddress,IsShippingAddress.Values);
     }
     const IsBankDetails=response.find(config => config.Key === Key_Name.IsBankDetails);
     if(IsBankDetails){
      localStorage.setItem(Key_Name.IsBankDetails,IsBankDetails.Values);
     }
     const IsUPIQR=response.find(config => config.Key === Key_Name.IsUPIQR);
     if(IsUPIQR){
      localStorage.setItem(Key_Name.IsUPIQR,IsUPIQR.Values);
     }
     const IsDetailsQR=response.find(config => config.Key === Key_Name.IsDetailsQR);
     if(IsDetailsQR){
      localStorage.setItem(Key_Name.IsDetailsQR,IsDetailsQR.Values);
     }
     const IsAuthorizedSignature=response.find(config => config.Key === Key_Name.IsAuthorizedSignature);
     if(IsAuthorizedSignature){
      localStorage.setItem(Key_Name.IsAuthorizedSignature,IsAuthorizedSignature.Values);
     }
     const IsBalanceSheet=response.find(config => config.Key === Key_Name.IsBalanceSheet);
     if(IsBalanceSheet){
      localStorage.setItem(Key_Name.IsBalanceSheet,IsBalanceSheet.Values);
     }
     const IsPaymentDetails=response.find(config => config.Key === Key_Name.IsPaymentDetails);
     if(IsPaymentDetails){
      localStorage.setItem(Key_Name.IsPaymentDetails,IsPaymentDetails.Values);
     }
     const IsHsnGrouping=response.find(config => config.Key === Key_Name.IsHsnGrouping);
     if(IsHsnGrouping){
      localStorage.setItem(Key_Name.IsHsnGrouping,IsHsnGrouping.Values);
     }
     const IsMRP=response.find(config => config.Key === Key_Name.IsMRP);
     if(IsMRP){
      localStorage.setItem(Key_Name.IsMRP,IsMRP.Values);
      (IsMRP.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductSize=response.find(config => config.Key === Key_Name.IsProductSize);
     if(IsProductSize){
      localStorage.setItem(Key_Name.IsProductSize,IsProductSize.Values);
      (IsProductSize.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductModelNumber=response.find(config => config.Key === Key_Name.IsProductModelNumber);
     if(IsProductModelNumber){
      localStorage.setItem(Key_Name.IsProductModelNumber,IsProductModelNumber.Values);
      (IsProductModelNumber.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductColor=response.find(config => config.Key === Key_Name.IsProductColor);
     if(IsProductColor){
      localStorage.setItem(Key_Name.IsProductColor,IsProductColor.Values);
      (IsProductColor.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductBrandName=response.find(config => config.Key === Key_Name.IsProductBrandName);
     if(IsProductBrandName){
      localStorage.setItem(Key_Name.IsProductBrandName,IsProductBrandName.Values);
      (IsProductBrandName.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductExpiryDate=response.find(config => config.Key === Key_Name.IsProductExpiryDate);
     if(IsProductExpiryDate){
      localStorage.setItem(Key_Name.IsProductExpiryDate,IsProductExpiryDate.Values);
      (IsProductExpiryDate.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     const IsProductManufactureDate=response.find(config => config.Key === Key_Name.IsProductManufactureDate);
     if(IsProductManufactureDate){
      localStorage.setItem(Key_Name.IsProductManufactureDate,IsProductManufactureDate.Values);
      (IsProductManufactureDate.Values === 'true')?this.noOfPdfColumnSelected+=1:this.noOfPdfColumnSelected+=0;
     }
     this.setnoOfPdfColumnSelected = this.noOfPdfColumnSelected+''
     localStorage.setItem(Key_Name.noOfPdfColumnSelected,this.setnoOfPdfColumnSelected);

     const isMrpUI=response.find(config => config.Key === Key_Name.isMrpUI);
     if(isMrpUI){
      localStorage.setItem(Key_Name.isMrpUI,isMrpUI.Values);
      (isMrpUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isSizeUI=response.find(config => config.Key === Key_Name.isSizeUI);
     if(isSizeUI){
      localStorage.setItem(Key_Name.isSizeUI,isSizeUI.Values);
      (isSizeUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isBrandUI=response.find(config => config.Key === Key_Name.isBrandUI);
     if(isBrandUI){
      localStorage.setItem(Key_Name.isBrandUI,isBrandUI.Values);
      (isBrandUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isModelNoUI=response.find(config => config.Key === Key_Name.isModelNoUI);
     if(isModelNoUI){
      localStorage.setItem(Key_Name.isModelNoUI,isModelNoUI.Values);
      (isModelNoUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isColorUI=response.find(config => config.Key === Key_Name.isColorUI);
     if(isColorUI){
      localStorage.setItem(Key_Name.isColorUI,isColorUI.Values);
      (isColorUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isMfgDateUI=response.find(config => config.Key === Key_Name.isMfgDateUI);
     if(isMfgDateUI){
      localStorage.setItem(Key_Name.isMfgDateUI,isMfgDateUI.Values);
      (isMfgDateUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const isExpDateUI=response.find(config => config.Key === Key_Name.isExpDateUI);
     if(isExpDateUI){
      localStorage.setItem(Key_Name.isExpDateUI,isExpDateUI.Values);
      (isExpDateUI.Values === 'true')?this.noOfUIColumnSelected+=1:this.noOfUIColumnSelected+=0;
     }
     const IsLenthWidthColShow=response.find(config => config.Key === Key_Name.IsLenthWidthColShow);
     if(IsLenthWidthColShow){
      localStorage.setItem(Key_Name.IsLenthWidthColShow,IsLenthWidthColShow.Values);
      (IsLenthWidthColShow.Values === 'true')?this.noOfUIColumnSelected+=3:this.noOfUIColumnSelected+=0;
      (IsLenthWidthColShow.Values === 'true')?this.noOfPdfColumnSelected+=3:this.noOfPdfColumnSelected+=0;
     }
     this.setnoOfPdfColumnSelected = this.noOfPdfColumnSelected+''
     localStorage.setItem(Key_Name.noOfPdfColumnSelected,this.setnoOfPdfColumnSelected);

    //  const IsIndTypeJewellery=response.find(config => config.Key === Key_Name.IsIndTypeJewellery);
    //  if(IsIndTypeJewellery){
    //   localStorage.setItem(Key_Name.IsIndTypeJewellery,IsIndTypeJewellery.Values);
    //  }else{
    //   this.getOrgDetails();
    //  }
     this.setnoOfUIColumnSelected = this.noOfUIColumnSelected+''
     localStorage.setItem(Key_Name.noOfUIColumnSelected,this.setnoOfUIColumnSelected);
     const IsOrgShortName=response.find(config => config.Key === Key_Name.IsOrgShortName);
     if(IsOrgShortName){
      localStorage.setItem(Key_Name.IsOrgShortName,IsOrgShortName.Values);
     }
     setTimeout(() => {
      this.ConfigLandWWaiting=false;
      console.log("after 5 secs: ", this.ConfigLandWWaiting);
    }, 5000);
    
    }
   
    },
    
    error=>this.logService.error('AdminProfileComponent', 'getOrgConfigDetails()', 'on Error', error)
    )
}
}
