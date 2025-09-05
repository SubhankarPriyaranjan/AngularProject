import { OnInit, Component, ViewChild, ElementRef } from '@angular/core';
import { AlertUtility, StringUtility, FunctionUtils } from 'app/Utils';
import { AllService, LogService, DataService } from 'app/_services';
import {  Key_Name, Payment_Method, currency, Messsage, File_Size_Limit, PageNo, ROW_COUNT} from 'app/constants/AllConstrants';
import { map} from 'underscore';
import {  SuppliersDetails, Purchase_Payment } from 'app/_models';
import {  throwError } from 'rxjs';
import { FormGroup, FormArray, FormBuilder, Validators, AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { Router, ActivatedRoute } from '@angular/router';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';

@Component({
    moduleId: module.id,
    templateUrl: 'purchasePayment.component.html'
})

export class PurchasePaymentComponent implements OnInit {
    @ViewChild('paymentDetailsDiv', { static: false }) paymentDetailsDiv: ElementRef;

    isflag: boolean;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
  
  
    form: FormGroup;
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
    mPageNo: number;
    searchSupplierMsg = '';
    isSupplierDataLoading: boolean;
    supplierDetails: any[] = [];
    supplier: SuppliersDetails;
    supplierTerm: string;
    filterData: any[];
    IsSupplierData: boolean;
    isSupplierAdded = false;
    modelPayment = new Purchase_Payment();
    constructor(
        private AllServices: AllService,
        private functionUtil: FunctionUtils,
        private formBuilder: FormBuilder,
        private formvalidate: FormValidator,
        private logService: LogService,
        private router: Router,
        private activedRouter: ActivatedRoute,
        private dataService: DataService
    ){}
    ngOnInit(){
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data
          }
          this.managerName = this.logdata.Name;
         this.buildForm()
          this.IsSupplierData = false;
          this.searchSupplierMsg = '';
          this.mPageNo = PageNo;
          this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
          this.today = new Date();
          const newDate = new Date();
          this.dueDate = new Date(newDate.setDate(newDate.getDate() - 90));
          this.chequeMinDate = newDate.toISOString().substr(0, 10);
          this.isflag = false;
          this.currency = FunctionUtils.getCurrency();
          this.getSuppliers();
          this.isSupplierDataLoading = false;
          this.supplierTerm = '';
    }


    buildForm() {
        this.cashMethod = this.formBuilder.array([]);
        this.chequeMethod = this.formBuilder.array([]);
        this.onlineMethod = this.formBuilder.array([]);
        this.form = this.formBuilder.group({
          cashMethodGroup: this.cashMethod,
          chequeMethodGroup: this.chequeMethod,
          onlineMethodGroup: this.onlineMethod
        });
      }
      createCashFormGroup(): FormGroup {
        return this.formBuilder.group({
          Amount: [0, Validators.required, this.PositiveNumericValidation()],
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
     
      openPurchasePaymentModal() {
        this.logService.info('PurchasePaymentComponent', 'openPurchasePaymentModal()', 'open purchase Payment modal');
        this.buildForm();
        this.resetPaymentModel();
        this.paymentMethod  = this.prePaymentMethod = Payment_Method.Cash;
        this.cashMethod.push(this.createCashFormGroup());
        this.IsMakePayment = true; 
      }

     
         // Supplier Search details
  async getSuppliers(pageNumber = PageNo, rowCount = ROW_COUNT) {
    this.searchSupplierMsg = this.stringUtility.loadingMessage;
    this.isSupplierDataLoading = true;
    if (pageNumber === 1) {
      this.supplierDetails = [];
    }
    this.AllServices.GetSuppliers(pageNumber, rowCount).subscribe(
      data => {
        if (data.length > 0) {
          this.logService.log('PurchasePaymentComponent', 'getSuppliers()', 'onSuccess ', 'data-', data);
          const proarry = [];
          map(data, function (item, i) {
            if (item) {
              proarry.push(new SuppliersDetails(item));
            }
          });
          this.supplierDetails = [...this.supplierDetails, ...proarry];
          this.logService.log('PurchasePaymentComponent', 'getSuppliers()', 'onSuccess ', 'supplier data in local array-', this.supplierDetails);
          const totalRowCount = proarry[0].totalRowCount;
          let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
          if ((totalRowCount % ROW_COUNT) > 0) {
            ++totalPageCount;
          }
          if (++this.mPageNo <= totalPageCount) {
            this.getSuppliers(this.mPageNo, ROW_COUNT);
          } else {
            this.searchSupplierMsg = '';
            this.filterSupplierData();
            this.isSupplierDataLoading = false;
            //Reset to 1 once fetched
            this.mPageNo = 1;
          }
        } else {
          this.searchSupplierMsg = this.stringUtility.unAvailableMessage;
          this.logService.warn('PurchasePaymentComponent', 'getSuppliers()', 'onSuccess ', 'data is empty, data-', data);
          this.isSupplierDataLoading = false;
        }
        return true;
      },
      error => {
        this.isSupplierDataLoading = false;
        if (pageNumber === 1) {

          this.searchSupplierMsg = this.stringUtility.errorMessage;
        } else
          this.searchSupplierMsg = '';

        this.logService.error('PurchasePaymentComponent', 'getSuppliers()', 'getError()', 'onSuccess ', 'error details-', error);
        return throwError(error);
      });
  }
  filterSupplierData() {
    if (this.supplierDetails.length) {
      const searchTermRegExp = new RegExp(this.supplierTerm, 'i')
      this.filterData = this.supplierDetails.filter((item) => {
        return (((searchTermRegExp.test(item.SupplierName)) || (searchTermRegExp.test(item.id))
          || (searchTermRegExp.test(item.ContactNo)) || (searchTermRegExp.test(item.EmailId))));
      });
    } else
      this.filterData = [];


  }
  searchSupplier() {
    this.IsSupplierData = false;
    this.searchSupplierMsg=this.stringUtility.loadingMessage;
    this.isflag = true;
    if (!this.supplierTerm) {
      this.filterData = this.supplierDetails;
    }else
    this.filterSupplierData();
    if (!this.isSupplierDataLoading) {
      this.searchSupplierMsg = (!this.filterData.length) ? this.stringUtility.unAvailableMessage : '';
    }
    return this.filterData;
  }
  onSupplierSelect(data) {
    this.supplier =  null;
    this.supplier = {...data};
    if(this.supplier.CreditBalance >= 0){
      this.isflag = false; 
    this.IsSupplierData = true;
    this.supplierTerm = ''; 
    this.isSupplierAdded = true;
    this.openPurchasePaymentModal();
    }else{
      alert('Payment is not required')
    }
      
  }

//  Supplier Search details
      resetPaymentModel() {
        this.invalideChequeDate = false;
        this.invalideChequeImage = false;
        this.modelPayment = new Purchase_Payment();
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
        this.supplier = null;
        this.IsSupplierData = false;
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
      
      onChangePaymentMethod() {
        this.invalideChequeDate = false;
        switch (this.paymentMethod) {
          case Payment_Method.Cash: {
            this.cashMethod.push(this.createCashFormGroup());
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
        this.modelPayment.Cheque_Date = new Date(data + "UTC")
    this.invalideChequeDate = (this.modelPayment.Cheque_Date < this.dueDate) ? true : false;
        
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
    onCheckoutPurchase_Payment() {
        if(!this.supplier) return alert("Please select retailer");
        this.modelPayment.Supplier_UserId = this.supplier.id;
        this.modelPayment.Method_Id = this.paymentMethod;
        this.logService.log('PurchasePaymentComponent', ' onCheckoutPurchase_Payment()', 'model data detail', this.modelPayment)
        if (this.modelPayment.Amount <= 0) {
          alert(Messsage.Invalid_Received_Price);
          this.isLoading = false;
          return false;
        }
        else if(this.paymentMethod ===2 && !(this.frontChequeDetails && this.backChequeDetails)){
            alert('Please upload cheque');
            return false;
        }else{
          this.isLoading = true;
          this.AllServices.Purchase_Payment(this.modelPayment).subscribe(data => {
            this.logService.log('PurchasePaymentComponent', ' onCheckoutPurchase_Payment()', 'onSuccess', data);
            this.TransactionId = data;
            if(this.modelPayment.Method_Id === 2){
              this.uploadChequeFrontImage(this.frontChequeDetails,this.modelPayment.Cheque_No,this.TransactionId,this.modelPayment.Bank);
              this.uploadChequeBackImage(this.backChequeDetails,this.modelPayment.Cheque_No,this.TransactionId,this.modelPayment.Bank);
            }else{
             // this.PostRetailerBalanceSheet()
              alert(Messsage.PurchasePayment_Submit_Msg);
              
            this.isLoading = false;
          //  this.dataService.TransactionId = this.TransactionId;
           this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
            }
            return true;
          },
            error => {
              this.logService.error('PurchasePaymentComponent', ' onCheckoutPurchase_Payment()', 'on Error', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
              this.isLoading = false;
              return throwError(error)
            });
        }
    
      }


    uploadChequeFrontImage(fileData:File,Id:string,BillNo:string ,Bank:string) {
        this.isLoading = true;
        this.AllServices.UploadChequeFrontImage(fileData,Id,BillNo,Bank)
        .subscribe(events => {
          this.IsFrontChequeUploadFailed = false;
          this.IsFrontChequeUploaded = true;
          this.logService.log('PurchasePaymentComponent', 'uploadChequeFrontImage()', 'on Success ', events);
               if(this.IsFrontChequeUploaded && this.backChequeUploaded){
               //  this.PostRetailerBalanceSheet();
                alert(Messsage.PurchasePayment_Submit_Msg);
                
                this.isLoading = false;
                // this.dataService.TransactionId = this.TransactionId;
                this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
                return true;
               }
        },
            error => {
             //   this.fileUploadProgress = '';
                this.logService.error('PurchasePaymentComponent', 'uploadChequeFrontImage()', 'error inside upload cheque front image', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.error.error);
                }
                this.IsFrontChequeUploadFailed = true;
                this.IsFrontChequeUploaded = false;
               
                return throwError(error);
      
            });;
    }

    uploadChequeBackImage(fileData:File,Id:string,BillNo:string,Bank:string){
        this.isLoading = true;
        this.AllServices.UploadChequeBackImage(fileData,Id,BillNo,Bank)
        .subscribe(events => {
                  this.logService.log('PurchasePaymentComponent', 'uploadChequeBackImage()', 'on Success ', events);
                  
                 this.backChequeUploadFailed = false;
                 this.backChequeUploaded = true;
                 if(this.IsFrontChequeUploaded && this.backChequeUploaded){
                 //  this.PostRetailerBalanceSheet();
                  alert(Messsage.PurchasePayment_Submit_Msg);
                  this.isLoading = false;
                
              // this.dataService.TransactionId = this.TransactionId;
              this.router.navigate(['../PurchaseInvoice'], { relativeTo: this.activedRouter });
                  return true;
                 }
        },
            error => {
             //   this.fileUploadProgress = '';
                this.logService.error('PurchasePaymentComponent', 'uploadChequeBackImage()', 'error inside upload cheque front image', error)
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
            this.uploadChequeFrontImage(this.frontChequeDetails,this.modelPayment.Cheque_No,this.TransactionId,this.modelPayment.Bank);
           break;
          }
          case 2:{
            this.uploadChequeBackImage(this.backChequeDetails,this.modelPayment.Cheque_No,this.TransactionId,this.modelPayment.Bank);  
           break;
          }
          default:{
            break;
          }
        }
      }

      setDefaultValue(){
        this.modelPayment = new Purchase_Payment();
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

}