import { Component, ViewChild, ElementRef, OnInit, Output, EventEmitter } from '@angular/core';
import { AllService, LogService } from 'app/_services';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name, Messsage } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { Services } from 'app/_models/service';
import { GstRate } from 'app/_models';

@Component({
    moduleId: module.id,
    templateUrl: 'addServices.component.html',
    selector: 'add-services'
})
export class AddServicesComponent implements OnInit {
    @ViewChild('closeServicesModalBtn', { static: false }) closeServicesModalBtn: ElementRef;
    @Output() updateServiceDetails = new EventEmitter();
    model = new Services();
    form: FormGroup;
    IsUpdate = false;
    Isloading: boolean;
    alertUtility = new AlertUtility();
    gstRates: GstRate[];
    IsUpdateServices: boolean;

    constructor(
        private AllServices: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private logService: LogService,
        private functionUtils: FunctionUtils,

    ) {
    }

    buildForm() {
        this.form = this.formBuilder.group({
            Name: ['', Validators.required,this.Formvalidate.alphanumericNameValidator()],
            Service_Details: [''],
            GstRate:[''],
            HsnNumber:[''],
            Cost:['',Validators.required,this.Formvalidate.PositiveNumericValidation()]


        });
    }
    ngOnInit() {
        this.getGstRate();
        this.buildForm();
    }
    openServiceModel(value=''){
        this.setDefaultValue();
        this.model.Service_Name = value;
    }
    setDefaultValue(){
        this.buildForm();
        this.model = new Services();
        this.IsUpdate = false;
    }
    resetform() {
       this.setDefaultValue();
    }

    getGstRate() {

        this.AllServices.getGstRate().subscribe(
          data => {
            this.gstRates = data;
          });
      }
      onchangeGstRate(){
        const cgstPer = this.model.GSTPercentage/2;
        this.model.CGSTPercentage = this.model.SGSTPercentage = FunctionUtils.roundDecimal(cgstPer,2);
        this.model.IGSTPercentage = this.model.GSTPercentage;
      }
      onSubmitServiceDetails() {
        this.logService.log('AddServicesComponent', 'onSubmitReturnPolicy()', 'model data-', this.model);
        this.IsUpdate = false;
        this.Isloading = true;
        this.AllServices.addServices(this.model).subscribe(
            data => {
                this.logService.log('AddServicesComponent', 'onSubmitReturnPolicy()', 'onSuccess body-', data);
                this.alertUtility.successAlert(Key_Name.SUBMIT);
                this.model.IsNewData = true;
                this.model.Id = data;
                const service = {...this.model};
                  this.updateServiceDetails.emit(service);
               this.closeServicesModal();
                this.Isloading = false;
                return true;
            },
            error => {
                this.logService.error('AddServicesComponent', 'onSubmitReturnPolicy()', error);
                // this.IsOrgDetailsUpdate = false;
                if ((error.status) || error.status === 0) {
                    error.error.Message.includes("Unique_ServiceName") ? this.alertUtility.errorAlert(Messsage.Duplicate_ServiceName) : this.alertUtility.errorAlert(error.error.Message)

                }
                this.Isloading = false;
                return throwError(error)
            })
    }

    EditService(data){
        this.IsUpdateServices = true;
          this.model = new Services();
          this.model= {...data};
      }
    closeServicesModal(){
        this.functionUtils.closeModal(this.closeServicesModalBtn);
    }

    ngOnDestroy() {
        this.closeServicesModal();
    }

}