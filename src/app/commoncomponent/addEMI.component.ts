import { Component, ElementRef, EventEmitter, Input, Output, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { FormGroup, FormArray, FormBuilder } from "@angular/forms";
import { currency, Messsage } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils } from "app/Utils";
import { FormValidator } from "app/validators/validators";
import { createEmiModal, EMI } from "app/_models";
import { AllService, LogService } from "app/_services";

@Component({
  moduleId: module.id,
  selector: 'add-EMI',
  templateUrl: 'addEMI.component.html'
})

export class AddEMIComponent {
  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  @ViewChildren('emiAmountEleRef') emiAmountEleRef: QueryList<ElementRef>;
  @ViewChildren('emiPerEleRef') emiPerEleRef: QueryList<ElementRef>;
  @Input() transactionId: number;
  @Input() BillingAmount: number;
  @Output() onSubmitEmiDetails = new EventEmitter();
  emiForm: FormGroup;
  emiDate: Date[] = [];
  emiMinDate: string[] = [];
  today: Date;
  emiDetailsList: EMI[] = [];
  IsEmiValid: any;
  IsAddButtonValid: boolean;
  currency: any;
  IsEmiDateValid: boolean;
  isLoading: boolean;
  alertUtility = new AlertUtility();
  emiFirstDueDetails: any;
  emiMaxDate: string[] = [];

  constructor(
    private fb: FormBuilder,
    private logService: LogService,
    private functionUtil: FunctionUtils,
    private allService: AllService,
  ) { }

  ngOnInit() {
    this.currency = FunctionUtils.getCurrency();
    this.today = new Date();
    this.setDefaultValue();

  }

  buildForm() {
    this.emiForm = this.fb.group({
      arrItems: this.fb.array([]),
    });
    this.addEmiItem();
  }

  get arrItems(): FormArray {
    return this.emiForm.controls.arrItems as FormArray
  }
  createEmiItem() {
    return this.fb.group({
      emiAmount: [''],
      emiPercentage: [''],
    })
  }
  openModel() {
    this.logService.log('AddEMIComponent', ' openModel()', 'open Add EMI Modal');
    this.setDefaultValue();
  }
  setDefaultValue() {
    this.emiDate = [];
    this.emiMinDate = [];
    this.emiMaxDate=[];
    this.emiDetailsList = [];
    this.IsAddButtonValid = false;
    this.IsEmiValid = false;
    this.emiMinDate.push(this.today.toISOString().substr(0, 10));
    const defaultdate = new Date();
   const futureDate= new Date(defaultdate.setFullYear(defaultdate.getFullYear() + 100))
    this.emiMaxDate.push(futureDate.toISOString().substr(0, 10));
    this.buildForm();
  }
  onChooseEmiDate(data, index) {
    this.logService.log('AddEMIComponent', ' onChooseEmiDate()', 'data,index', data, index);
    const date = new Date(data)
    const currentDueDate = new Date(date)
    this.emiDate.splice(index, 1, date);
    let tomorrowDate = new Date(currentDueDate.setDate(currentDueDate.getDate() + 1));
    const emiMinDate = tomorrowDate.toISOString().substr(0, 10);
    let yesterdayDate = new Date(currentDueDate.setDate(currentDueDate.getDate() - 2))
    const maxDate = yesterdayDate.toISOString().substr(0, 10);
    this.emiMinDate.splice(index + 1, 1, emiMinDate);
    if(index)
    this.emiMaxDate.splice(index - 1, 1, maxDate);
    this.emiDetailsList[index].Due_date = date;
    this.checkAddEmiForm();
    this.checkEmiValid();

  }
  checkAddEmiForm() {
    const totalAmount = this.calculateTotalEmiTotalPerAndAmount().totalAmount;
    this.emiDetailsList.forEach(data => {
      this.IsEmiDateValid = (data.Amount)?(data.Due_date != null ):true;
      this.IsAddButtonValid = (this.IsEmiDateValid && data.Amount && data.emiPercentage && totalAmount < this.BillingAmount ) ? true : false;
    })

  }

  addEmiItem() {
    this.emiDetailsList.push(new EMI());
    this.arrItems.push(this.createEmiItem());
    this.emiMinDate.push(this.today.toISOString().substr(0, 10));
    const defaultdate = new Date();
   const futureDate= new Date(defaultdate.setFullYear(defaultdate.getFullYear() + 100))
    this.emiMaxDate.push(futureDate.toISOString().substr(0, 10));
    this.emiDate.push(new Date(this.emiMinDate[this.emiMinDate.length]));
    this.IsAddButtonValid = false;
  }

  removeEmiDetails(i: number) {
    this.arrItems.removeAt(i);
    this.emiDate.splice(i, 1);
    this.emiMinDate.splice(i + 1, 1);
    this.emiDetailsList.splice(i, 1);
    if(i)
    this.emiMaxDate.splice(i-1,1)
    this.IsEmiValid = false;
    this.IsAddButtonValid = true;

  }


  onChangeEmiAmount(input, index) {
    let emiAmount = 0;
    let emiPer = 0;
    const amount = +input || 0;
    this.logService.log('AddEMIComponent', 'onChangeEmiAmount()', 'amount ', amount);
    if(amount <=0) return this.updateEmiAmountAndPercentage(emiAmount,emiPer,index);
      let totalEmiAmount = 0;
      this.emiDetailsList.forEach((data, i) => {
          totalEmiAmount += (i != index)?data.Amount:0;
      });
      const totalAmount = totalEmiAmount + amount;
      if (totalAmount > this.BillingAmount) {
        alert(Messsage.EMIErrorMsg);
        emiAmount = this.BillingAmount - totalEmiAmount;

      } else {
        emiAmount = amount;
      }
    // emiAmount = (this.emiDetailsList[index].emiPercentage > 0) ? ((this.emiDetailsList[index].emiPercentage / 100) * this.BillingAmount) : 0;
    emiPer = ((emiAmount / this.BillingAmount) * 100)

    this.updateEmiAmountAndPercentage(emiPer, emiAmount, index);

  }
  onChangeEmiPercentage(input, index) {
    let emiAmount = 0;
    let emiPer = 0;
    const per = +input;
    this.logService.log('AddEMIComponent', 'onChangeEmiPercentage()', 'percentage ', per);
    if(per <=0) return this.updateEmiAmountAndPercentage(emiAmount,emiPer,index);

      let totalEmiPer = 0;

      this.emiDetailsList.forEach((data, i) => {
        
          totalEmiPer += (i != index)?data.emiPercentage:0;
      });
      const totalPer = totalEmiPer + per;
      if (totalPer > 100) {
        alert(Messsage.EMIErrorMsg);
        emiPer = 100 - totalEmiPer;

      } else {
        emiPer = per;

      }
  
    //  emiPer = (this.emiDetailsList[index].Amount > 0) ? ((this.emiDetailsList[index].Amount / this.BillingAmount) * 100) : 0;

    
    emiAmount = (((emiPer / 100) * this.BillingAmount));
    this.updateEmiAmountAndPercentage(emiPer, emiAmount, index);

  }
  calculateTotalEmiTotalPerAndAmount() {
    let totalPer = 0;
    let totalAmount=0;
    this.emiDetailsList.forEach((data => {
      totalPer += data.emiPercentage,
      totalAmount += data.Amount
    }));
    this.logService.log('AddEMIComponent', ' calculateTotalEmiTotalPerAndAmount()', 'total percentage', totalPer);
    return {
      totalPer:totalPer,
      totalAmount:totalAmount

    }
  }
  updateEmiAmountAndPercentage(emiPer, emiAmount, index) {
    this.logService.log('AddEMIComponent', ' updateEmiAmountAndPercentage()', 'per,amount,index', emiPer, emiAmount, index);
    emiPer = FunctionUtils.roundDecimal(emiPer, 2);
    emiAmount = FunctionUtils.roundDecimal(emiAmount, 2);
    this.emiDetailsList[index].Amount = emiAmount;
    this.emiDetailsList[index].emiPercentage = emiPer;
    this.checkAddEmiForm();
    this.checkEmiValid();
    this.emiPerEleRef.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = emiPer;
      }
    });
    this.emiAmountEleRef.forEach((data1, k) => {
      if (k === index) {
        data1.nativeElement.value = emiAmount;
      }
    });
  }
  checkEmiValid() {
    const totalAmount = this.calculateTotalEmiTotalPerAndAmount().totalAmount;
    this.IsEmiValid = ( this.IsEmiDateValid && this.BillingAmount <= totalAmount);

  }
  onSubmitEMI() {
    this.isLoading = true;
    this.logService.log('AddEMIComponent', ' onSubmitEMI()', 'form data', this.emiForm.value);
   this.emiDetailsList= this.emiDetailsList.filter(emiObj => emiObj.Due_date && emiObj.Amount);
   this.emiDetailsList.map((data, i) => {
      this.emiFirstDueDetails = (!i) ? data : this.emiFirstDueDetails;
      data.EMI_no = i + 1;
      data.Transaction_Id = +this.transactionId;
      data.Amount_Paid = 0;
      data.TotalBillAmount = this.BillingAmount;
    });
    this.logService.log('AddEMIComponent', ' onSubmitEMI()', 'EMI Model Data', this.emiDetailsList);
  //  this.closeModal();
  //  this.onSubmitEmiDetails.emit(this.emiFirstDueDetails);
    const emiModal = new createEmiModal();
    emiModal.emidetails = this.emiDetailsList;
    this.allService.AddEMI(emiModal).subscribe(data =>{
      this.logService.log('AddEMIComponent', 'onSubmitEMI()', 'onSuccess', data);
      this.isLoading = false;
      this.emiDetailsList[0].Id=data;
      this.onSubmitEmiDetails.emit(this.emiDetailsList[0]);
      this.closeModal();
      return true;
     },
     error => {
      this.logService.error('AddEMIComponent', 'onSubmitEMI()', 'onError', error)
      this.isLoading = false;
      if ((error.status) || error.status === 0) {
        this.alertUtility.errorAlert(error.status);
      }
      return false;
     })
     

  }

  closeModal() {
    this.functionUtil.closeModal(this.closeBtn)
  }

  ngOnDestroy() {
    this.closeModal();
  }
}