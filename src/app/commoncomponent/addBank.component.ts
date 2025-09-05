import { Component, ViewChild, ElementRef, OnInit, Output, EventEmitter} from '@angular/core';
import { AllService, LogService } from 'app/_services';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { Bank } from 'app/_models';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name } from 'app/constants/AllConstrants';
import {  throwError } from 'rxjs';

@Component({
    moduleId: module.id,
    templateUrl: 'addBank.component.html',
    selector: 'add-bank'
})
export class AddBankComponent implements OnInit {
    @ViewChild('bankcloseBtn', { static: false }) bankcloseBtn: ElementRef;
    @Output() onSubmitAddBank = new EventEmitter();
    @Output() updateBankDetails = new EventEmitter();
    IsBankLoading: boolean;
    BankDetailForm: FormGroup;
    bankDetailsModel = new Bank();
    alertUtility = new AlertUtility();
    IsBankUpdate: boolean;
    IsSetDefaultBank: boolean;


    constructor(
        private AllServices: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private logService: LogService,
        private functionUtils: FunctionUtils,
    ) {
    }
    buildForm() {
        this.BankDetailForm = this.formBuilder.group({
            BankName: ['', Validators.required, this.Formvalidate.nameValidator()],
            IfscCode: ['', Validators.required, this.Formvalidate.IfscValidation()],
            accountNumber: ['', Validators.required, this.Formvalidate.AccountNoValidation()],
            AccountHolderName: ['', Validators.required, this.Formvalidate.nameValidator()],
            IsActive: []

        });
    }

    ngOnInit() {
        this.buildForm();
    }

    onSubmitBankDetails() {
        this.IsBankLoading = true;
        this.logService.log('AddBankComponent', 'onSubmitBankDetails()', 'model data-', this.bankDetailsModel);
        this.AllServices.addBankDetails(this.bankDetailsModel).subscribe(
            data => {
                this.logService.log('AddBankComponent', 'onSubmitBankDetails()', 'onSuccess body-', data);
                this.alertUtility.successAlert(Key_Name.ADD);
                const bankDetails = this.bankDetailsModel;
                bankDetails.Id = data;
                bankDetails.IsDefault = bankDetails.IsActive;
                this.onSubmitAddBank.emit(bankDetails);
                if(this.IsSetDefaultBank){
                this.resetBankDetail();
                this.IsSetDefaultBank = false;
                }
                else
                this.bankcloseBtn.nativeElement.click();
                this.IsBankLoading = false;
               
               

                return true;
            },
            error => {
                this.logService.error('AddBankComponent', 'onSubmitBankDetails()', error);
                if(this.IsSetDefaultBank){
                    this.IsSetDefaultBank = false;
                    this.updateBankDetails.emit(this.bankDetailsModel.Id);
            
                this.resetBankDetail();
                }   
                
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.error);

                }
                this.IsBankLoading = false;
                return throwError(error)
            }
        )
    }

resetBankDetail(){
    this.bankDetailsModel = new Bank();
}
    setAsDefaultBank(data) {
        this.IsSetDefaultBank = true;
        this.setBankModel(data);
        this.bankDetailsModel.IsActive = true;
        this.onSubmitBankDetails();
    }


    openEditBankDetails(bank) {
        this.IsBankUpdate = true;
        this.setBankModel(bank);
    }
    setBankModel(data) {
        this.bankDetailsModel = new Bank();
        this.bankDetailsModel = {...data};
    }
    resetAddBankForm() {
        this.IsBankUpdate = false;
        this.bankDetailsModel = new Bank();
        this.buildForm();
    }

    ngOnDestroy() {
        this.functionUtils.closeModal(this.bankcloseBtn);
    }

}