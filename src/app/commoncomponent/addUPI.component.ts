import { Component, ViewChild, ElementRef, OnInit, Output, EventEmitter} from '@angular/core';
import { AllService, LogService } from 'app/_services';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import {  Upi } from 'app/_models';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name } from 'app/constants/AllConstrants';
import {  throwError } from 'rxjs';

@Component({
    moduleId: module.id,
    templateUrl: 'addUPI.component.html',
    selector: 'add-upi'
})
export class AddUPIComponent implements OnInit {
    @ViewChild('upiCloseBtn', { static: false }) upiCloseBtn: ElementRef;
    @Output() onSubmitAddUpi = new EventEmitter();
    @Output() updateUpiDetails = new EventEmitter();
    IsUpiLoading: boolean;
    UpiDetailForm: FormGroup;
    UpiModel = new Upi();
    alertUtility = new AlertUtility();
    IsUpiUpdate: boolean;
    IsSetDefaultUpi: boolean;
    IsToggleHint: boolean;
   

    constructor(
        private AllServices: AllService,
        public formBuilder: FormBuilder,
        private logService: LogService,
        private functionUtils: FunctionUtils,
        private Formvalidate: FormValidator,
    ) {
    }
    buildForm() {
        this.UpiDetailForm = this.formBuilder.group({
            UpiId: ['',Validators.required,this.Formvalidate.cannotContainSpace()],//Validators.required,this.Formvalidate.cannotContainSpace()
            IsActive: []

        });
    }

    ngOnInit() {
        this.buildForm();
        this.IsToggleHint=false;
    }
    toggleHintDiv(){
        this.IsToggleHint=!this.IsToggleHint
    }
    onSubmitUpiDetails() {
        this.IsUpiLoading = true;
        this.logService.log('AddUPIComponent', 'onSubmitUpiDetails()', 'model data-', this.UpiModel);
        this.AllServices.addUpiDetails(this.UpiModel).subscribe(
            data => {
                this.logService.log('AddUPIComponent', 'onSubmitUpiDetails()', 'onSuccess body-', data);
              if(!this.IsUpiUpdate)
                this.alertUtility.successAlert(Key_Name.ADD);
                else
                this.alertUtility.successAlert(Key_Name.UPDATE)
                const upiDetails = {...this.UpiModel};
                upiDetails.Id = data;
                upiDetails.IsDefault = upiDetails.IsActive;
                this.onSubmitAddUpi.emit(upiDetails);
                if(this.IsSetDefaultUpi){
                this.resetAddUPI();
                this.IsSetDefaultUpi = false;
                }
                else
                this.upiCloseBtn.nativeElement.click();
                this.IsUpiLoading = false;
               
               

                return true;
            },
            error => {
                this.logService.error('AddUPIComponent', 'onSubmitUpiDetails()', error);
                if(this.IsSetDefaultUpi){
                    this.IsSetDefaultUpi = false;
                    this.updateUpiDetails.emit(this.UpiModel.Id);
            
                this.resetAddUPI();
                }   
                
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.error);

                }
                this.IsUpiLoading = false;
                return throwError(error)
            }
        )
    }

    resetAddUPI(){
        this.UpiModel = new Upi();
    }
    setAsDefaultUpi(data) {
        this.IsSetDefaultUpi = true;
        this.setUpiModel(data);
        this.UpiModel.IsActive = true;
        this.onSubmitUpiDetails();
    }


    openEditUpiDetails(upi) {
        this.IsUpiUpdate = true;
        this.setUpiModel(upi);
    }
    setUpiModel(data) {
        this.UpiModel = new Upi();
        this.UpiModel = {...data};
    }
    resetAddUpiForm() {
        this.IsUpiUpdate = false;
        this.UpiModel = new Upi();
        this.buildForm();
        this.IsToggleHint=true;
    }

    ngOnDestroy() {
        this.functionUtils.closeModal(this.upiCloseBtn);
    }

}