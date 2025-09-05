import { Component, ViewChild, ElementRef, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name, Payment_Method } from 'app/constants/AllConstrants';
import { throwError } from 'rxjs';
import { Common, Expense, ExpenseCategory, GstRate } from 'app/_models';
import { AllService, LogService } from 'app/_services';

@Component({
    moduleId: module.id,
    templateUrl: 'addExpense.component.html',
    selector: 'add-expense'
})
export class AddExpenseComponent implements OnInit {
    @ViewChild('closeExpenseModalBtn', { static: false }) closeExpenseModalBtn: ElementRef;
    @Output() updateExpenseDetails = new EventEmitter();
    model = new Expense();
    form: FormGroup;
    IsUpdate = false;
    Isloading: boolean;
    alertUtility = new AlertUtility();
    gstRates: GstRate[];
    IsUpdateExpense: boolean;
    category: Common[];
    flagDirect:boolean=true;
    paymentMethod: number;
    constructor(
        private AllService: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private logService: LogService,
        private functionUtils: FunctionUtils,

    ) {
    }

    buildForm() {
        this.form = this.formBuilder.group({
            Name: ['', Validators.required, this.Formvalidate.alphanumericNameValidator()],
            Expense_Details: [''],
            //GstRate:[''],
            CategoryId: ['', Validators.required],
            Cost: ['', Validators.required, this.Formvalidate.PositiveNumericValidation()],
            Expense_Date:[''],
            PaymentMethodId:[1],



        });
    }
    ngOnInit() {
        //   this.getGstRate();
        this.getCategory();
        this.buildForm();
        this.paymentMethod=1;
    }
    openExpenseModel(value = '') {
        this.setDefaultValue();
        this.model.Exp_Name = value;
      //  this.model.Payment_Mode = 1;
        this.paymentMethod = 1;
        this.onChangePaymentMethod();
        this.flagDirect = true;
        this.model.IsDirect = true;
    }
    onChangePaymentMethod(){
        // switch(+this.paymentMethod){
        //     case Payment_Method.Cash:{
        //         this.model.Payment_Mode='Cash';
        //         break;
        //     }
        //     case Payment_Method.Cheque:{
        //         this.model.Payment_Mode='Cheque';
        //         break;
        //     }
        //     case Payment_Method.Online:{
        //         this.model.Payment_Mode='Online';
        //         break;
        //     }
        // }
        this.model.Payment_Mode=+this.model.Payment_Mode;
        this.paymentMethod =  this.model.Payment_Mode
    }
    onClickDirect(e){
        this.flagDirect =  e.target.checked;
        this.model.IsDirect = this.flagDirect;
    }
    setDefaultValue() {
        this.buildForm();
        this.model = new Expense();
        this.IsUpdate = false;
        this.model.IsDirect = true;
    }
    resetform() {
        this.setDefaultValue();
    }
    getCategory() {
        this.AllService.getExpenseCategory().subscribe(
            data => {
                this.category = data;
                this.logService.log('AddExpenseComponent', 'getCategory()', data);
            },
            error=>{
                this.logService.error('AddExpenseComponent', 'getCategory()', error);
            });

    }
    onChangeCategory(){
        this.model.Category_Name=this.getCategoryName(this.model.Category_ID);
    }
    getCategoryName(Id:number):string{
        let CategoryName=''
        this.category.forEach(data =>{
            if(data.Id === Id)
            CategoryName=data.Name;
        });
        return  CategoryName;

    }
    onSubmitExpenseDetails() {
        const cTime = new Date();
        const currentTimeStamp = ((new Date(cTime+ "UTC")).toISOString().split('T')[1]);
        this.model.Date = new Date((this.model.Date+'T' +currentTimeStamp)).toISOString();
        this.logService.log('AddExpenseComponent', 'onSubmitExpenseDetails()', 'model data-', this.model);
        this.IsUpdate = false;
        this.Isloading = true;
        this.AllService.addExpense(this.model).subscribe(
            data => {
                this.logService.log('AddExpenseComponent', 'onSubmitExpenseDetails()', 'onSuccess body-', data);
                this.alertUtility.successAlert(Key_Name.SUBMIT);
                this.model.IsNewData = true;
                this.model.Expense_ID = data;
                this.model.Payment_Mode_Name=this.getExpensePaymentModeName(this.paymentMethod);
                const Expense = { ...this.model };
                this.logService.log('AddExpenseComponent', 'onSubmitExpenseDetails()', 'new expense data-', Expense);
                this.updateExpenseDetails.emit(Expense);
                this.closeExpenseModal();
                this.Isloading = false;
                return true;
            },
            error => {
          
                this.logService.error('AddExpenseComponent', 'onSubmitExpenseDetails()', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.error.Message);
                }
                this.Isloading = false;
                return throwError(error)
            })
    }
    getExpensePaymentModeName(paymentId):string{
        let paymentModeName='';
        switch(paymentId){
            case Payment_Method.Cash:{
                paymentModeName='Cash';
                break;
            }
            case Payment_Method.Cheque:{
                paymentModeName='Cheque';
                break;
            }
            case Payment_Method.Online:{
                paymentModeName='Online';
                break;
            }
            
        }
        this.logService.log('AddExpenseComponent', 'getExpensePaymentModeName()', 'paymentId-',paymentId,paymentModeName);
        return paymentModeName;
    }

    EditExpense(data) {
        this.IsUpdateExpense = true;
        this.model = new Expense();
        this.model = { ...data };
       // this.model.Date=new Date(this.model.Date);
       const expenseDate=(this.model.Date)?(new Date(this.model.Date)):new Date();
        this.model.Date=(this.model.Date)?new Date(expenseDate+"UTC").toISOString().substring(0, 10):'';
        this.logService.log('AddExpenseComponent', 'EditExpense()', 'model details-',this.model);
    }
    closeExpenseModal() {
        this.functionUtils.closeModal(this.closeExpenseModalBtn);
    }

    ngOnDestroy() {
        this.closeExpenseModal();
    }

}