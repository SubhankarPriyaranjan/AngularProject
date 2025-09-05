import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { currency, File_Size_Limit, Messsage, Payment_Method, UserType } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils } from "app/Utils";
import { FormValidator } from "app/validators/validators";
import { Bill_Payment, createEmiModal, EMI, EmiPaymentDetails, RetailerBalanceSheet, UserDetails } from "app/_models";
import { AllService, LogService } from "app/_services";
import { throwError } from "rxjs";
import { map } from "underscore";

@Component({
    moduleId: module.id,
    selector: 'EMI-Payment',
    templateUrl: 'makeEMIPayment.component.html',
})
export class MakeEMIPaymentComponent implements OnInit {
    @ViewChild('paymentDetailsDiv', { static: false }) paymentDetailsDiv: ElementRef;
    @ViewChild('paymentCloseBtn', { static: false }) paymentCloseBtn: ElementRef;
    @Input() emiPaymentDetails: EmiPaymentDetails;
    @Output() updateEmiPayment = new EventEmitter();
    @Output() onCancelPayment = new EventEmitter();
    alertUtility = new AlertUtility();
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
    isflag = false;
    filesData: any[];
    frontChequeDetails: any = null;
    backChequeDetails: any = null;
    invalideChequeImage: boolean;
    frontChequePreviewUrl: any;
    backChequePreviewUrl: any;
    IsFrontChequeUploadFailed: boolean;
    backChequeUploadFailed: boolean;
    IsFrontChequeUploaded: boolean;
    backChequeUploaded: boolean;
    currency: any;
    isLoading: boolean;
    IsOpenModal: boolean;
    emiModelDetails: EMI[];
    emiDetailsList: EMI[];
    RetailersDetails: UserDetails[];
    constructor(
        private AllServices: AllService,
        private formBuilder: FormBuilder,
        private formvalidate: FormValidator,
        private logService: LogService,
        private functionUtil: FunctionUtils,
    ) {
    }
    ngOnInit() {
        this.today = new Date();
        this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
        this.dueDate = new Date(this.today.setDate(this.today.getDate() - 90));
        this.chequeMinDate = this.today.toISOString().substr(0, 10);
        this.currency = FunctionUtils.getCurrency();
        this.model.Transaction_Id = +this.emiPaymentDetails.transactionId;
        this.buildForm();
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
            Amount: [0],
        });
    }
    createChequeFormGroup(): FormGroup {
        return this.formBuilder.group({
            Cheque_No: ['', Validators.required, this.formvalidate.chequeNoValidator()],
            Bank: ['', Validators.required, this.formvalidate.nameValidator()],
            Cheque_Date: ['', Validators.required],
            PayTo: ['', Validators.required, this.formvalidate.nameValidator()],
            Cheque_Amount: [0],
        });
    }

    openBillPaymentModal() {
        this.IsOpenModal = true;
        this.buildForm();
        this.resetPaymentModel();
        this.RetailersDetails=[];
         if(this.emiPaymentDetails.RetailerUserId)
         this.getRetailer(this.emiPaymentDetails.RetailerUserId);
        this.model.Amount = this.emiPaymentDetails.EmiDetails.Amount;
        this.paymentMethod = this.prePaymentMethod = Payment_Method.Cash;
        this.cashMethod.push(this.createCashFormGroup());
        this.paymentDetailsDiv.nativeElement.childNodes.forEach((eleRef, i) => {
            if (i === 0) {
                this.functionUtil.changeHideClass(eleRef);
            } else {
                this.functionUtil.changeShowClass(eleRef)
            }
        });
    }
    onCancelEmiPay(){
        this.onCancelPayment.emit();
    }
    resetPaymentModel() {
        this.invalideChequeDate = false;
        this.invalideChequeImage = false;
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
    getRetailer(retailerUserId:string) {
          this.AllServices.SearchUserByUserTypeAndName(retailerUserId,UserType.Retailer).subscribe(
            data => {
              this.logService.log('MakePaymentComponent', 'getRetailer()', 'on Success-', data);
              if (data.length > 0) {
                let proarry = [];
                this.RetailersDetails = [];
                map(data,item => {
                  if (item) {
                      proarry.push(new UserDetails(item));
                  }
                });
                this.RetailersDetails = proarry;
                this.logService.log('MakeEMIPaymentComponent', 'getRetailer()', 'retailer details-', this.RetailersDetails);
              
            } else {
              this.logService.warn('MakeEMIPaymentComponent', 'getRetailer()', 'no retailers found', data);
              
            }
              return true;
            },
            error => {
              this.logService.error('MakeEMIPaymentComponent', 'getRetailer()', 'on Error', error)
              if ((error.status) || error.status === 0) {
                this.alertUtility.errorAlert(error.status);
              }
          
              return throwError(error);
            });
          
      }
    PostRetailerBalanceSheet(){
        const model = new RetailerBalanceSheet();
        model.Retailer_UserId=this.emiPaymentDetails.UserId;
        model.Transaction_Id=this.emiPaymentDetails.transactionId;
        //model.Previous_Balance=this.emiPaymentDetails.GrandTotal-this.model.Amount;
        const retailerPreviousBalance = (this.RetailersDetails && this.RetailersDetails.length)?this.RetailersDetails[0].Balance_Used:0;
        model.Previous_Balance=(this.emiPaymentDetails.previousBalance != null)?this.emiPaymentDetails.previousBalance:retailerPreviousBalance;
        model.Previous_Balance=this.emiPaymentDetails.previousBalance-this.model.Amount;
        model.Latest_payment=this.model.Amount;
        this.logService.log('MakeEMIPaymentComponent', 'PostRetailerBalanceSheet()', 'model Details',model);
        this.AllServices.RetailerBalanceDetails(model).subscribe(
          data =>{
            this.logService.log('MakeEMIPaymentComponent', 'PostRetailerBalanceSheet()', 'on Success',data);
          //  alert(Messsage.Payment_Submit_Msg);
              this.closePaymentModal();
              this.updateEmiDetails();
             //   this.isLoading = false;
          },
          error =>{
            this.closePaymentModal();
            this.updateEmiDetails();
            this.logService.error('MakeEMIPaymentComponent', 'PostRetailerBalanceSheet()', 'on Error',error);
          }
        )
      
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


    onChangeChequeDate(data: any) {
        this.model.Cheque_Date = new Date(data + "UTC")
        this.invalideChequeDate = (this.model.Cheque_Date < this.dueDate) ? true : false;
    }
    onSkipPayment(){
        this.closePaymentModal();
        this.updateEmiPayment.emit();
    }
    onCheckoutBill_Payment() {
        this.model.Retailer_UserId = this.emiPaymentDetails.RetailerUserId;
        this.model.Method_Id = this.paymentMethod;
        this.logService.log('MakeEMIPaymentComponent', ' onCheckoutBill_Payment()', 'model data detail', this.model)

        if (this.paymentMethod === Payment_Method.Cheque && !(this.frontChequeDetails && this.backChequeDetails)) {
            alert('Please upload cheque');
            return false;
        } else {
            this.isLoading = true;
            this.model.Amount = this.emiPaymentDetails.EmiDetails.Amount;
            this.AllServices.Bill_Payment(this.model).subscribe(data => {
                this.logService.log('MakeEMIPaymentComponent', ' onCheckoutBill_Payment()', 'onSuccess', data);
                if (this.model.Method_Id === Payment_Method.Cheque) {
                    this.uploadChequeFrontImage(this.frontChequeDetails, this.model.Cheque_No, this.emiPaymentDetails.transactionId,this.model.Bank);
                    this.uploadChequeBackImage(this.backChequeDetails, this.model.Cheque_No, this.emiPaymentDetails.transactionId , this.model.Bank);
                } else {
                 //   this.PostRetailerBalanceSheet();
                   this.closePaymentModal();
                   this.isLoading = false;
                   this.updateEmiDetails();

                }
                return true;
            },
                error => {
                    this.logService.error('MakeEMIPaymentComponent', ' onCheckoutBill_Payment()', 'on Error', error)
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.isLoading = false;
                    return throwError(error)
                });
        }

    }
    updateEmiDetails() {
    const emiDetailsObj:EMI = {...this.emiPaymentDetails.EmiDetails};
    emiDetailsObj.Amount_Paid = emiDetailsObj.Amount;
    emiDetailsObj.Paid_Date = emiDetailsObj.Due_date;
    this.emiDetailsList = [];
    this.emiDetailsList=[emiDetailsObj];
    const emiModel = new createEmiModal();
    emiModel.emidetails = this.emiDetailsList;
    this.logService.log('MakeEMIPaymentComponent', 'updateEmiDetails()', 'update emi model-', emiModel);
    this.AllServices.AddEMI(emiModel).subscribe(data =>{
      this.logService.log('MakeEMIPaymentComponent', 'updateEmiDetails()', 'onSuccess', data);
      this.isLoading = false;
      alert(Messsage.Payment_Submit_Msg);
     this.updateEmiPayment.emit();
     
      return true;
     },
     error => {
      this.logService.error('MakeEMIPaymentComponent', 'onSubmitEMI()', 'onError', error)
      this.isLoading = false;
      if ((error.status) || error.status === 0) {
        this.alertUtility.errorAlert(error.status);
      }
      return false;
     })
     

    }

    setDefaultValue() {
        this.model = new Bill_Payment();
    }
    closePaymentModal() {
        this.functionUtil.closeModal(this.paymentCloseBtn);
    }

    onClickOpenDirectory(event) {
        event.click();
    }

    fileProgress(fileInput: any, id: number) {
        const fileData: File = <File>fileInput.target.files[0];
        if (fileData != null) {
            if ((fileData.type.match(/image\/*/))) {
                if (fileData.size > File_Size_Limit.ALL_IMAGE) {
                    alert(Messsage.IMAGE_FILE_SIZE_EXCEED_MSG);
                    return false;
                } else {
                    switch (id) {
                        case 1: {
                            this.frontChequeDetails = fileData;
                            break;
                        }
                        case 2: {
                            this.backChequeDetails = fileData;
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                }
                this.previewChequeImage(fileData, id);
                this.invalideChequeImage = (this.frontChequeDetails && this.backChequeDetails) ? false : true;
                return true;
            } else {
                alert(Messsage.IMAGE_INVALID_FORMAT_MSG);
                return false;
            }
        }
        return false;
    }
    previewChequeImage(fileData: File, id: number) {
        if (fileData.type.match('image.*')) {
            const reader = new FileReader();
            reader.readAsDataURL(fileData);
            reader.onload = (_event) => {
                switch (id) {
                    case 1: {
                        this.frontChequePreviewUrl = reader.result;
                        break;
                    }
                    case 2: {
                        this.backChequePreviewUrl = reader.result;
                        break;
                    }
                    default: {
                        break;
                    }
                }
            }
        }
    }

    uploadChequeFrontImage(fileData: File, Id: string, BillNo: string , Bank: string) {
        this.isLoading = true;
        this.AllServices.UploadChequeFrontImage(fileData, Id, BillNo,Bank)
            .subscribe(events => {
                this.IsFrontChequeUploadFailed = false;
                this.IsFrontChequeUploaded = true;
                this.logService.log('MakeEMIPaymentComponent', 'uploadChequeFrontImage()', 'on Success ', events);
                if (this.IsFrontChequeUploaded && this.backChequeUploaded) {
                   // this.PostRetailerBalanceSheet();
                    alert(Messsage.Payment_Submit_Msg);
                   this.closePaymentModal();
                   this.isLoading = false;
                   this.updateEmiDetails();
                    return true;
                }
            },
                error => {
                    //   this.fileUploadProgress = '';
                    this.logService.error('MakeEMIPaymentComponent', 'uploadChequeFrontImage()', 'error inside upload cheque front image', error)
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.IsFrontChequeUploadFailed = true;
                    this.IsFrontChequeUploaded = false;

                    return throwError(error);

                });

    }
    uploadChequeBackImage(fileData: File, Id: string, BillNo: string, Bank:string) {
        this.isLoading = true;
        this.AllServices.UploadChequeBackImage(fileData, Id, BillNo,Bank)
            .subscribe(events => {
                this.logService.log('MakeEMIPaymentComponent', 'uploadChequeBackImage()', 'on Success ', events);

                this.backChequeUploadFailed = false;
                this.backChequeUploaded = true;
                if (this.IsFrontChequeUploaded && this.backChequeUploaded) {
                  //  this.PostRetailerBalanceSheet();
                   alert(Messsage.Payment_Submit_Msg);
                   this.isLoading = false;
                    this.closePaymentModal();
                   this.updateEmiDetails();
                    return true;
                }
            },
                error => {
                    //   this.fileUploadProgress = '';
                    this.logService.error('MakeEMIPaymentComponent', 'uploadChequeBackImage()', 'error inside upload cheque front image', error)
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.backChequeUploadFailed = true;
                    this.backChequeUploaded = false;
                    return throwError(error);

                });

    }
    onRefreshUploadCheque(id) {
        switch (id) {
            case 1: {
                this.uploadChequeFrontImage(this.frontChequeDetails, this.model.Cheque_No, this.emiPaymentDetails.transactionId, this.model.Bank);
                break;
            }
            case 2: {
                this.uploadChequeBackImage(this.backChequeDetails, this.model.Cheque_No, this.emiPaymentDetails.transactionId, this.model.Bank);
                break;
            }
            default: {
                break;
            }
        }
    }


    ngOnDestroy() {
        this.functionUtil.closeModal(this.paymentCloseBtn);
    }

}