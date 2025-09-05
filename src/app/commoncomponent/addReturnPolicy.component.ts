import { Component, ViewChild, ElementRef, OnInit, Output, EventEmitter } from '@angular/core';
import { AllService, LogService } from 'app/_services';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { ReturnPolicy } from 'app/_models';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';

@Component({
    moduleId: module.id,
    templateUrl: 'addReturnPolicy.component.html',
    selector: 'add-returnPolicy'
})
export class AddReturnPolicyComponent implements OnInit {
    @ViewChild('closeReturnPolicyBtn', { static: false }) closeReturnPolicyBtn: ElementRef;
    @Output() updateReturnPolicy = new EventEmitter();
    ReturnPolicyModel = new ReturnPolicy();
    ReturnPolicyForm: FormGroup;
    IsReturnPolicyUpdate = false;
    IsReturnPolicyLoading: boolean;
    alertUtility = new AlertUtility();

    constructor(
        private AllServices: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private logService: LogService,
        private functionUtils: FunctionUtils,

    ) {
    }

    buildForm() {
        this.ReturnPolicyForm = this.formBuilder.group({
            ReturnPolicy: ['', Validators.required,this.Formvalidate.alphanumericNameValidator()],
            CustomMessage: ['',],


        });
    }
    ngOnInit() {
        this.buildForm();
    }

    resetReturnPolicyForm() {
        this.buildForm();
        this.ReturnPolicyModel = new ReturnPolicy();
        this.IsReturnPolicyUpdate = false;
    }
    onSubmitReturnPolicy() {
        this.logService.log('AddReturnPolicyComponent', 'onSubmitReturnPolicy()', 'model data-', this.ReturnPolicyModel);
        this.IsReturnPolicyUpdate = false;
        this.IsReturnPolicyLoading = true;
        this.AllServices.addReturnPolicy(this.ReturnPolicyModel).subscribe(
            data => {
                this.logService.log('AddReturnPolicyComponent', 'onSubmitReturnPolicy()', 'onSuccess body-', data);
                this.alertUtility.successAlert(Key_Name.ADD)
                //  this.IsOrgDetailsUpdate = true;
                //  this.getOrgDetails();
                this.updateReturnPolicy.emit();
                this.closeReturnPolicyBtn.nativeElement.click();
                this.IsReturnPolicyLoading = false;
                return true;
            },
            error => {
                this.logService.error('AddReturnPolicyComponent', 'onSubmitReturnPolicy()', error);
                // this.IsOrgDetailsUpdate = false;
                if ((error.status) || error.status === 0) {

                    this.alertUtility.errorAlert(error.status);

                }
                this.IsReturnPolicyLoading = false;
                return throwError(error)
            })
    }

    ngOnDestroy() {
        this.functionUtils.closeModal(this.closeReturnPolicyBtn);
    }

}