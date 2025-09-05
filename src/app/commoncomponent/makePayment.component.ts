import { OnInit, Component, ViewChild, ElementRef } from '@angular/core';
import { AlertUtility, StringUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService, DataService } from 'app/_services';
import { UserType, Key_Name, Payment_Method, currency, Messsage, File_Size_Limit } from 'app/constants/AllConstrants';
import { map} from 'underscore';
import { UserDetails, Bill_Payment, RetailerBalanceSheet, Card_type_Details } from 'app/_models';
import {  throwError } from 'rxjs';
import { FormGroup, FormArray, FormBuilder, Validators, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { Router, ActivatedRoute } from '@angular/router';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';
import { DatePipe } from '@angular/common';

@Component({
    moduleId: module.id,
    templateUrl: 'makePayment.component.html',
    providers: [DatePipe]
})

export class MakePaymentComponent implements OnInit {
    @ViewChild('paymentDetailsDiv', { static: false }) paymentDetailsDiv: ElementRef;

    IsRetailerData: boolean;
    isflag: boolean;
    searchRetailerMessage: string;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    searchText= '';
    SearchRetailersDetails: UserDetails[];
    RetailorDetails: UserDetails;
    form: FormGroup;
    model = new Bill_Payment();
    paymentMethod: number;
    today: Date;
    dueDate: Date;
    invalideChequeDate: boolean;
    cashMethod: FormArray;
    chequeMethod: FormArray;
    onlineMethod: FormArray;
    prePaymentMethod: number;
    chequeMinDate: string;
    logdata: any;
    managerName: any;
    currency: currency;
    isLoading: boolean;
    frontChequeDetails: any;
    backChequeDetails: any;
    IsFrontChequeUploadFailed: boolean;
    IsFrontChequeUploaded: boolean;
    backChequeUploaded: boolean;
    backChequeUploadFailed: boolean;
    TransactionId: string;
    frontChequePreviewUrl: string | ArrayBuffer;
    backChequePreviewUrl: string | ArrayBuffer;
    invalideChequeImage: boolean;
    IsMakePayment:boolean;
    CardTydeData:  Card_type_Details[]= [];
    cardMethod: FormArray;
    isSelectCardType: boolean;
    

    
    constructor(
        private AllServices: AllService,
        private functionUtil: FunctionUtils,
        private formBuilder: FormBuilder,
        private formvalidate: FormValidator,
        private logService: LogService,
        private router: Router,
        private activedRouter: ActivatedRoute,
        private dataService: DataService,
        private datePipe: DatePipe,
    ){}
    ngOnInit(){
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
          }
          this.managerName = this.logdata.Name;
         this.buildForm()
          this.IsRetailerData = false;
          this.searchRetailerMessage = '';
          this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
          this.today = new Date();
          const newDate = new Date();
          this.dueDate = new Date(newDate.setDate(newDate.getDate() - 90));
          this.chequeMinDate = newDate.toISOString().substr(0, 10);
          this.isflag = false;
          this.currency = FunctionUtils.getCurrency();
          this.getCardDetails();
          this.initializePaymentDate();
    }


    buildForm() {
        this.cashMethod = this.formBuilder.array([]);
        this.cardMethod = this.formBuilder.array([]);
        this.chequeMethod = this.formBuilder.array([]);
        this.onlineMethod = this.formBuilder.array([]);
        this.form = this.formBuilder.group({
          paymentDate: [''],
          cashMethodGroup: this.cashMethod,
          cardMethodGroup: this.cardMethod,
          chequeMethodGroup: this.chequeMethod,
          onlineMethodGroup: this.onlineMethod
        });
      }
      initializePaymentDate(){
        this.model.Payment_date = this.datePipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');
        this.form.get('paymentDate')?.setValue(this.model.Payment_date);
      }
      createCashFormGroup(): FormGroup {
        return this.formBuilder.group({
          Amount: [0, Validators.required, this.PositiveNumericValidation()],
        });
      }
      createCardFormGroup(): FormGroup {
        return this.formBuilder.group({
          Amount: [0, Validators.required, this.PositiveNumericValidation()],
          Lastdigit :['', Validators.required, this.formvalidate.cardNoValidator()],
          Bank: ['', Validators.required, this.formvalidate.nameValidator()],
        });
      }
      createChequeFormGroup(): FormGroup {
        return this.formBuilder.group({
          Cheque_No: ['', Validators.required, this.formvalidate.chequeNoValidator()],
          Bank: ['', Validators.required, this.formvalidate.nameValidator()],
          Cheque_Date: [''],
          PayTo: ['', Validators.required, this.formvalidate.nameValidator()],
          Cheque_Amount: [0, Validators.required, this.PositiveNumericValidation()],
        });
      }
      onChangeCardType(e){
        this.model.CardType = e.target.value;
        this.isSelectCardType = false;
      }

    searchRetailer() {
        this.IsRetailerData = false;
        this.RetailorDetails = null;
        this.isflag = true;
          this.searchRetailerMessage = this.stringUtility.loadingMessage;
          this.AllServices.SearchUserByUserTypeAndName(this.searchText,UserType.Retailer).subscribe(
            data => {
              this.logService.log('MakePaymentComponent', ' searchRetailer()', 'on Success-', data);
              if (data.length > 0) {
                let proarry = [];
                this.SearchRetailersDetails = [];
                map(data, (item, i) => {
                  if (item) {
                      proarry.push(new UserDetails(item));
                  }
                });
                this.SearchRetailersDetails = proarry;
                this.logService.log('MakePaymentComponent', ' searchRetailer()', 'retailer details-', this.SearchRetailersDetails);
                this.searchRetailerMessage = '';
            } else {
              this.logService.warn('MakePaymentComponent', ' searchRetailer()', 'no retailers found', data);
              this.SearchRetailersDetails = [];
              this.searchRetailerMessage = this.stringUtility.unAvailableMessage;
            }
              return true;
            },
            error => {
              this.logService.error('MakePaymentComponent', ' searchRetailer()', 'on Error', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
              this.searchRetailerMessage = this.stringUtility.errorMessage;
              return throwError(error);
            });
          
      }

      onSelectRetailer(user){
        this.RetailorDetails = null;
        this.RetailorDetails = {...user};
        if(this.RetailorDetails.Balance_Used > 0){
          this.isflag = false;
        this.IsRetailerData = true;
        this.searchText = '';
        this.openBillPaymentForm();
        this.initializePaymentDate();
        }else{
          alert('Payment is not required')
        }
       
      }

      openBillPaymentForm() {
        //   this.invalideChequeDate = false;
         //  this.invalideChequeImage = false;
           this.buildForm();
           this.resetPaymentModel();
           this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
           this.cashMethod.push(this.createCashFormGroup()); 
           this.IsMakePayment = true; 
         }


      resetPaymentModel() {
        this.invalideChequeDate = false;
        this.invalideChequeImage = false;
        this.isSelectCardType = false;
        this.model = new Bill_Payment();
        this.frontChequeDetails = null;
        this.backChequeDetails = null;
        this.frontChequePreviewUrl = null;
        this.backChequePreviewUrl = null;
        this.IsFrontChequeUploadFailed = false;
        this.backChequeUploadFailed = false;
        this.IsFrontChequeUploaded = false;
        this.backChequeUploaded = false;
      }

      onCancel(){
        this.resetPaymentModel();
        this.RetailorDetails = null;
        this.IsRetailerData = false;
        this.IsMakePayment = false;

      }

      onPayentOptChange(event) {
        if (this.paymentMethod === Payment_Method.Online) {
          alert(`Online ${Messsage.Invalid_Pay_Method}`);
          this.paymentMethod = this.prePaymentMethod;
          return false;
        }
        this.prePaymentMethod = this.paymentMethod;
        this.buildForm();
        this.resetPaymentModel();
        const radioBtnId = event.target.id;
        this.paymentDetailsDiv.nativeElement.childNodes.forEach(eleRef => {
          if (radioBtnId === eleRef.id) {
            this.functionUtil.changeHideClass(eleRef);
          } else {
            this.functionUtil.changeShowClass(eleRef);
          }
        });
        this.onChangePaymentMethod();
      }
      PostRetailerBalanceSheet(){
        const model = new RetailerBalanceSheet();
        model.Retailer_UserId=this.model.Retailer_UserId;
        model.Transaction_Id='';
        // model.Previous_Balance=this.RetailorDetails.Balance_Used;
        model.Previous_Balance=this.RetailorDetails.Balance_Used - this.model.Amount;
        model.Latest_payment=this.model.Amount;
        this.logService.log('MakePaymentComponent', 'PostRetailerBalanceSheet()', 'model Details',model);
        this.AllServices.RetailerBalanceDetails(model).subscribe(
          data =>{
            this.logService.log('MakePaymentComponent', 'PostRetailerBalanceSheet()', 'on Success',data);
            alert(Messsage.Payment_Submit_Msg);
              
            this.isLoading = false;
           this.dataService.TransactionId = this.TransactionId;
            this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
          },
          error =>{
            alert(Messsage.Payment_Submit_Msg); 
            this.isLoading = false;
           this.dataService.TransactionId = this.TransactionId;
            this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
            this.logService.error('MakePaymentComponent', 'PostRetailerBalanceSheet()', 'on Error',error);
          }
        )
      
      }
      onChangePaymentMethod() {
        this.invalideChequeDate = false;
        switch (this.paymentMethod) {
          case Payment_Method.Cash: {
            this.cashMethod.push(this.createCashFormGroup());
            break;
          }
          case Payment_Method.Card: {
            this.cardMethod.push(this.createCardFormGroup());
            this.isSelectCardType = true;
            break;
          }
          case Payment_Method.Cheque: {
            this.invalideChequeDate = true;
            this.chequeMethod.push(this.createChequeFormGroup());
            this.invalideChequeImage = true;
            break;
          }
          case Payment_Method.Online: {
            break;
          }
          default: {
            break;
          }
    
        }
    
      }
      PositiveNumericValidation(): AsyncValidatorFn {
        return (control: AbstractControl): Promise<ValidationResult> => {
          const reqProm = new Promise<ValidationResult>(
            (resolve, reject) => {
              if (control.value === '') {
                resolve(null);
              } else if ( (isNaN(control.value) || !(FunctionUtils.number_test(control.value) > 0) )) { //
                
                    resolve({ invalidPositiveNumeric: true });
            
              }else {
                resolve(null);
              }
            });
          return reqProm;
        }
      }

      onChangeChequeDate(data: any) {
        this.model.Cheque_Date = new Date(data +"UTC")
        this.invalideChequeDate = (this.model.Cheque_Date < this.dueDate) ? true : false;
      }
      previewChequeImage(fileData:File,id:number) {
        if (fileData.type.match('image.*')) {
            const reader = new FileReader();
            reader.readAsDataURL(fileData);
            reader.onload = (_event) => {
              switch(id){
                case 1:{
                  this.frontChequePreviewUrl = reader.result;
                 break;
                }
                case 2:{
                  this.backChequePreviewUrl = reader.result;
                 break;
                }
                default:{
                  break;
                }
              }
            }
        }
    }
      onCheckoutBill_Payment() {
        if(!this.RetailorDetails) return alert("Please select retailer");
        this.model.Retailer_UserId = this.RetailorDetails.UserId;
        this.model.Method_Id = this.paymentMethod;
        //  this.model.Payment_date = new Date(this.BillTransactionDetails.TransactionDate);
        this.logService.log('MakePaymentComponent', ' onCheckoutBill_Payment()', 'model data detail', this.model)
        if (this.model.Amount <= 0) {
          alert(Messsage.Invalid_Received_Price);
          this.isLoading = false;
          return false;
        }
        else if(this.paymentMethod ===2 && !(this.frontChequeDetails && this.backChequeDetails)){
            alert('Please upload cheque');
            return false;
        }else{
          this.isLoading = true;
          this.AllServices.Bill_Payment(this.model).subscribe(data => {
            this.logService.log('MakePaymentComponent', ' onCheckoutBill_Payment()', 'onSuccess', data);
            this.TransactionId = data;
            if(this.model.Method_Id === 2){
              this.uploadChequeFrontImage(this.frontChequeDetails,this.model.Cheque_No,this.TransactionId,this.model.Bank);
              this.uploadChequeBackImage(this.backChequeDetails,this.model.Cheque_No,this.TransactionId,this.model.Bank);
            }else{
             // this.PostRetailerBalanceSheet()
              alert(Messsage.Payment_Submit_Msg);
              
            this.isLoading = false;
           this.dataService.TransactionId = this.TransactionId;
            this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
            }
            return true;
          },
            error => {
              this.logService.error('MakePaymentComponent', ' onCheckoutBill_Payment()', 'on Error', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
              this.isLoading = false;
              return throwError(error)
            });
        }
    
      }


    uploadChequeFrontImage(fileData:File,Id:string,BillNo:string, Bank: string) {
        this.isLoading = true;
        this.AllServices.UploadChequeFrontImage(fileData,Id,BillNo,Bank)
        .subscribe(events => {
          this.IsFrontChequeUploadFailed = false;
          this.IsFrontChequeUploaded = true;
          this.logService.log('MakePaymentComponent', 'uploadChequeFrontImage()', 'on Success ', events);
               if(this.IsFrontChequeUploaded && this.backChequeUploaded){
               //  this.PostRetailerBalanceSheet();
                alert(Messsage.Payment_Submit_Msg);
                
                this.isLoading = false;
                this.dataService.TransactionId = this.TransactionId;
                this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
                return true;
               }
        },
            error => {
             //   this.fileUploadProgress = '';
                this.logService.error('MakePaymentComponent', 'uploadChequeFrontImage()', 'error inside upload cheque front image', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.error.error);
                }
                this.IsFrontChequeUploadFailed = true;
                this.IsFrontChequeUploaded = false;
               
                return throwError(error);
      
            });;
    }

    uploadChequeBackImage(fileData:File,Id:string,BillNo:string,  Bank: string){
        this.isLoading = true;
        this.AllServices.UploadChequeBackImage(fileData,Id,BillNo,Bank)
        .subscribe(events => {
                  this.logService.log('MakePaymentComponent', 'uploadChequeBackImage()', 'on Success ', events);
                  
                 this.backChequeUploadFailed = false;
                 this.backChequeUploaded = true;
                 if(this.IsFrontChequeUploaded && this.backChequeUploaded){
                 //  this.PostRetailerBalanceSheet();
                  alert(Messsage.Payment_Submit_Msg);
                  this.isLoading = false;
                
              this.dataService.TransactionId = this.TransactionId;
                  this.router.navigate(['../Account'], { relativeTo: this.activedRouter });
                  return true;
                 }
        },
            error => {
             //   this.fileUploadProgress = '';
                this.logService.error('MakePaymentComponent', 'uploadChequeBackImage()', 'error inside upload cheque front image', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.error.error);
                }
                this.backChequeUploadFailed = true;
                this.backChequeUploaded = false;
                return throwError(error);
      
            });
      
      }

      onRefreshUploadCheque(id){
        switch(id){
          case 1:{
            this.uploadChequeFrontImage(this.frontChequeDetails,this.model.Cheque_No,this.TransactionId,this.model.Bank);
           break;
          }
          case 2:{
            this.uploadChequeBackImage(this.backChequeDetails,this.model.Cheque_No,this.TransactionId,this.model.Bank);  
           break;
          }
          default:{
            break;
          }
        }
      }

      setDefaultValue(){
        this.model = new Bill_Payment();
      }

      onClickOpenDirectory(event){
        event.click();
        }
       
        fileProgress(fileInput: any,id:number) {
          const fileData: File = <File>fileInput.target.files[0];
          if (fileData != null) {
              if ((fileData.type.match(/image\/*/))) {
                  if (fileData.size > File_Size_Limit.ALL_IMAGE) {
                      alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
                      return false;
                  } else {
                   switch(id){
                     case 1:{
                       this.frontChequeDetails = fileData;
                      break;
                     }
                     case 2:{
                       this.backChequeDetails = fileData;
                      break;
                     }
                     default:{
                       break;
                     }
                   }
                  }
                  this.previewChequeImage(fileData,id);
                  this.invalideChequeImage = (this.frontChequeDetails && this.backChequeDetails) ? false : true;
                  return true;
              } else {
                    alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
                  return false;
              }
          }
          return false;
      }
      getCardDetails() {
          this.AllServices.getCardTypeDetails().subscribe(
            data => {
              data.forEach(item=>{
                this.CardTydeData.push({...item});
              })
             
            });
            
        } 

}