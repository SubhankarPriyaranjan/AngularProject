import { Component, OnInit, Input, OnChanges } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { Http, HttpModule, Headers } from '@angular/http';
import { FormBuilder, FormGroup, FormControl, Validators, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';
import { AbstractControl } from '@angular/forms';
import { FormValidator } from '../validators/validators';
import { AllService, DataService, LogService } from '../_services/index';
import {
  Common, UserData, UserDetail, Countries,
  States, Cities, IUserType, SecurtyQuestions, GovtIdTypes, Address, AjData, Districts, ReturnData, ValidateToken
} from '../_models/index';
import { map } from 'underscore';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { UserType, Key_Name } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';

@Component({
  moduleId: module.id,
  templateUrl: 'register.component.html'
})

export class RegisterComponent implements OnInit {
  validateTokenData = new ValidateToken();
  public fileInput: any;
  public IsSuperUser = false;
  public IsUser = false;
  public IsAddress = false;
  public IsImage = false;
  public OrgName: string;
  public OrgId: number;
  public logindata: any;
  public Step1 = false;
  public Step2 = false;
  public Step3 = false;
  Step4 = false;
  public selected: any;
  public list: any[];
  public imgurl: any;
  alertUtility = new AlertUtility();

  form: FormGroup;
  form1: FormGroup;

  model = new UserData();
  modeladd = new UserDetail();
  AjData = new AjData();
  district: Districts[];
  common: Common[];
  country: Countries[];
  state: States[];
  city: Cities[];
  question: SecurtyQuestions[];
  govt: GovtIdTypes[];
  usertype: IUserType[];
  controlEnabled = true;
  private steps: any[] = [

  ];
  showPassword: boolean;
  showConfirmPassword: boolean;
  constructor(
    private _http: Http,
    private router: Router,
    private allService: AllService,
    private Formvalidate: FormValidator,
    public dataserve: DataService,
    public formBuilder: FormBuilder,
    public formBuilder1: FormBuilder,
    public rout: ActivatedRoute,
    private logService: LogService,

  ) {
    this.list = [
      'Step1', 'Step2', 'Step3'
    ];
  }
  buildForm() {
    this.form = this.formBuilder.group({
      EmailId: ['', Validators.required, this.Formvalidate.UserEmailExistValidation()],
      FirstName: ['', Validators.required, this.Formvalidate.nameValidator()],
      MiddleName: [''],
      LastName: ['', Validators.required, this.Formvalidate.nameValidator()],
      Mobile: ['', Validators.required, this.Formvalidate.UserMobileExistValidator()],
      UserType: [{ value: 1, disabled: true }],
      Address: this.formBuilder1.group({
        Address1: ['', Validators.required,this.Formvalidate.AddressValidation()],
        Address2: [''],
        CountryId: [0, Validators.required],
        StateId: [0, Validators.required],
        City: [0, Validators.required],
        District: [0, Validators.required],
        Pin: ['', Validators.required, this.Formvalidate.PinValidation()],
      }),
    },
    );

  }
  buildForm1() {
    this.form1 = this.formBuilder1.group({
      SecurtyQuestionId: ['', Validators.required],
      SecurtyAnswer: ['', Validators.required,this.Formvalidate.alphanumericNameValidator()],
      GovtIdTypeId: [''],
      GovtId: [''],
      // GovtIdTypeId: ['', Validators.required],
      // GovtId: ['', Validators.required,this.Formvalidate.cannotContainSpace()],
      Username: ['', Validators.required,this.Formvalidate.UserNameExistValidator()],
      Password: ['', Validators.compose([Validators.required, null, (control) => this.Formvalidate.passwordValidate(control)])],
      Confirmpassword: ['', Validators.required],
    },
      { validator: this.Formvalidate.matchingPasswords('Password', 'Confirmpassword') }
    );
  }
  ngOnInit(): void {
    this.select(Key_Name.Step1, 0);
    this.logService.log('RegisterComponent', 'ngOnInit()', 'inside oninit fn');
    if (localStorage.getItem(Key_Name.ValidateTokenData)) {
      this.logService.log('RegisterComponent', 'ngOnInit()', 'inside oninit fn', 'after validate organisation');
      const decryptedData = FunctionUtils.decryptData(localStorage.getItem(Key_Name.ValidateTokenData))
      const validateTokenData: ValidateToken = decryptedData.data;
      if (validateTokenData != null) {
        this.validateTokenData = validateTokenData;
        this.logService.log('RegisterComponent', 'ngOnInit()', 'inside oninit fn', 'after validate organisation', 'data-', this.validateTokenData);
        const orgId = validateTokenData.OrgId;
        this.logService.log('RegisterComponent', 'ngOnInit()', 'inside oninit fn', 'after decrypt orgId-', orgId);
        this.OrgId = orgId;
        this.model.OrgId = orgId;
        this.model.UserType = UserType.SuperAdmin;
        if (localStorage.getItem(Key_Name.SuperAdminUserData)) {
          const returnSuperAdminData = FunctionUtils.decryptData(localStorage.getItem(Key_Name.SuperAdminUserData)).data;
          if (returnSuperAdminData != null) {
            this.validateTokenData.CompletionState = +returnSuperAdminData.CompState;
            this.validateTokenData.UserId = returnSuperAdminData.NewUserId
            this.logService.log('RegisterComponent', 'ngOnInit()', 'inside oninit fn', 'after decrypt compState of superAdminuser-', this.validateTokenData.CompletionState);
          } else {
            this.logService.error('RegisterComponent', 'ngOnInit()', ' data of  registerd user  may be null or not decrypted successfully ');
          }
        } else {
          this.logService.error('RegisterComponent', 'ngOnInit()', 'user data not found in local storage');
        }
        this.activeStep(this.validateTokenData.CompletionState);
      } else {
        this.logService.error('RegisterComponent', 'ngOnInit()', ' data of  validate org  may be null or not decrypted successfully ');
      }
    } else {
      this.logService.log('RegisterComponent', 'ngOnInit()', 'org id undefined');
      this.model.UserType = UserType.Others;
      // this.select('Step1', 1);
    }


    this.model.Address = new Address();
    //  this.logindata = this.dataserve.logindata;
    //  this.validateTokenData = this.dataserve.returnData;

    if (this.validateTokenData && typeof (this.validateTokenData) !== 'undefined') {
      if (this.validateTokenData.UserId != null) {
        this.modeladd.UserId = this.validateTokenData.UserId;
        if (this.validateTokenData.CompletionState === 1) {
          this.IsAddress = true;
          this.IsUser = false;
        } else if (this.validateTokenData && this.validateTokenData.CompletionState === 2) {
          this.IsAddress = false;
          this.IsUser = false;
          this.IsImage = true;
        }
      }
    }
    // get All Data
    this.userType();
    this.getCountries();
    this.getQuestions();
    this.getGovtIdTypes();
    this.buildForm();
    this.buildForm1();
  }
  select(step: string, compState: number) {
    this.selected = step;
    switch (compState) {
      case 0: {
        this.Step1 = true;
        this.Step2 = false;
        this.Step3 = false;
        this.Step4 = false;
        this.isActiveStep(step);
        break;
      }
      case 1: {
        this.Step1 = false;
        this.Step2 = true;
        this.Step3 = false;
        this.Step4 = false;
        this.isActiveStep(step);
        break;
      }
      case 2: {
        this.Step1 = false;
        this.Step2 = false;
        this.Step3 = true;
        this.Step4 = false;
        this.IsAddress = true;
        this.IsUser = false;
        this.IsSuperUser = false;
        this.isActiveStep(step)
        break;
      }
      case 3: {
        this.Step1 = false;
        this.Step2 = false;
        this.Step3 = false;
        this.Step4 = true;
        this.IsAddress = false;
        this.IsImage = true;
        this.isActiveStep(step)
        break;
      }
      default: {
        this.Step1 = true;
        this.Step2 = false;
        this.Step3 = false;
        this.Step4 = false;
        this.isActiveStep(step)
        break;
      }
    }

  }
  isActiveStep(activeStep: string) {
    return this.selected === activeStep;
  };
  activeStep(compState: any) {
    switch (compState) {
      case 0: {
        this.select(Key_Name.Step1, compState);
        break;
      }
      case 1: {
        this.select(Key_Name.Step2, compState);
        break;
      }
      case 2: {
        this.select(Key_Name.Step3, compState);
        break;
      }
      case 3: {
        this.select(Key_Name.Step4, compState);
        break;
      }
      default: {
        this.select(Key_Name.Step1, compState);
        break
      }

    }
  }
  // new added
  // items = ["Step1","Step2","Step3"];
  //   selectedIndex: number;

  //   PagestepSelect(index: number) {
  //     this.selectedIndex = index;
  //   }

  // #region Register user
  userType(): void {
    this.allService.getUserType().subscribe(
      data => {
        this.usertype = data;
        this.usertype = this.usertype.filter(item => item.Id === 1);
      });
  }
  // get all countries details
  getCountries(): void {
    // giving request for countries
    this.allService.getCountries().subscribe(
      data => {
        this.country = data;
      });
  }

  onSelectCountry() {

    if (this.model.Address.CountryId !== 0) {
        this.model.Address.StateId = null;
        this.model.Address.DistrictId = null;
        this.model.Address.City = null;
        this.model.Address.Pin = null;
        this.state = [];
        this.district = [];
        this.city = [];
        this.allService.getStates(this.model.Address.CountryId).subscribe(data => {
            this.state = data
        });
    }
}

onSelectState() {
    if (this.model.Address.StateId !== 0) {
        this.model.Address.DistrictId = null;
        this.model.Address.City = null;
        this.model.Address.Pin = null;
        this.district = [];
        this.city = [];
        this.allService.getDistricts(this.model.Address.StateId).subscribe(data => {
            this.district = data
        });
    }
}

onSelectDistrict() {
    if (this.model.Address.DistrictId !== 0) {
        this.model.Address.City = null;
        this.model.Address.Pin = null;
        this.city = [];
        this.allService.getCities(this.model.Address.DistrictId).subscribe(data => {
            this.city = data
        });
    }
}
onChangeCity(){
    if (this.model.Address.City !== 0)
    this.model.Address.Pin = null;
}
  getQuestions(): void {
    this.allService.getQuestions().subscribe(
      data => {
        this.question = data;
      });
  }
  getGovtIdTypes(): void {
    this.allService.getGovtType().subscribe(
      data => {
        this.govt = data;
      });
  }
  // Post call for register user
  registerSuperUser() {
    // this.returnUserData = new ReturnDataWithoutLogin();
    //   this.dataserve.returnData = new ReturnData();
    //  this.model.OrgId = this.dataserve.OrgId;
    this.model.Address.Pin = +this.model.Address.Pin;
    this.allService.createSuperUsers(this.model).subscribe(
      data => {
        this.logService.log('RegisterComponent', 'registerSuperUser()', 'onSuccess()', 'data-', data)
        this.dataserve.dataserve = data;
        this.dataserve.returnData = data;
        this.alertUtility.successAlert(Key_Name.SUBMIT);
        const encryptedUserData = FunctionUtils.encryptData({ data });
        this.logService.log('RegisterComponent', 'registerSuperUser()', 'after encreypt', ' encryptedUserData', encryptedUserData)
        localStorage.setItem(Key_Name.SuperAdminUserData, encryptedUserData);
        this.select(Key_Name.Step2, 1);
        this.modeladd.UserId = data.NewUserId;
        return true;
      },
      error => {
        this.logService.error('RegisterComponent', 'registerSuperUser()', 'Registration of First step failed.', 'Error-details:-', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        return throwError(error);
      });

  }
  register() {

    // this.AjData.Token = this.dataserve.logindata.Token;
    //  this.AjData.Data = JSON.stringify(this.model);
    this.model.Address.Pin = +this.model.Address.Pin;
    this.allService.createUsers(this.model).subscribe(
      data => {
        this.dataserve.dataserve = data;
        if (this.dataserve.IsAdmin === true) {
          this.router.navigateByUrl('/login');
        } else {
          this.IsAddress = true;
          this.IsUser = false;
        }
        this.alertUtility.successAlert(Key_Name.SUBMIT);
        return true;
      },
      error => {
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        return throwError(error);
      });

  }
  // Post call for register user
  registerAddress() {
    // this.modeladd.UserId = this.dataserve.returnData.NewUserId;
    this.allService.updateAddress(this.modeladd).subscribe(
      data => {
        this.logService.log('RegisterComponent', 'registerAddress()', 'onSuccess()', ' data', data)

        this.dataserve.dataserve = data;
        this.dataserve.returnData = data;
        // this.validateTokenData.CompState = 2;
        const encryptedUserData = FunctionUtils.encryptData({ data });
        this.logService.log('RegisterComponent', 'registerAddress()', 'after encreypt', ' encryptedUserData', encryptedUserData)
        localStorage.setItem(Key_Name.SuperAdminUserData, encryptedUserData);
        this.alertUtility.successAlert(Key_Name.SUBMIT);
        this.select(Key_Name.Step3, 2);
        return true;
      },
      error => {
        this.logService.error('RegisterComponent', 'registerAddress()', 'Registration of Second step failed', 'error details-', error)
        if ((error.status) || error.status === 0) {
          this.alertUtility.errorAlert(error.status);
        }
        return throwError(error);
      });

  }
  //#region Upload Image
  uploadImage(fileInput): void {

    const fi = fileInput.currentTarget.files;
    if (fi && fi[0]) {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.imgurl = e.target.result;
      }

      reader.readAsDataURL(fi[0]);
    }
    
  }
  //#regionend Upload Image
  SubmitImage() {
    const Id = this.dataserve.logindata.Id != null ? this.dataserve.logindata.Id : this.dataserve.returnData.NewUserId;
    if (this.imgurl.length > 0) {
      this.allService.uploadImage(this.imgurl, Id)
        .subscribe(res => {
          this.router.navigateByUrl('/login');
          this.select(Key_Name.Step4, 3)
          return true;
        },
          error => {
            return throwError(error);
          }
        );
    }
  }

  onClickPassword() {
    this.showPassword = !this.showPassword;
  }
  onClickConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
