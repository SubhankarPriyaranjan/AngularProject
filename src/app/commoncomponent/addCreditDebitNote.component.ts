import { THIS_EXPR } from "@angular/compiler/src/output/output_ast";
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Key_Name, NoteRetunType, ReturnMode } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils } from "app/Utils";
import { FormValidator } from "app/validators/validators";
import { Common, CreditDebitNote } from "app/_models";
import { AllService, LogService } from "app/_services";
import { throwError } from "rxjs";

@Component({
  selector: 'add-creditNoteForm',
  moduleId: module.id,
  templateUrl: 'addCreditDebitNote.component.html'
})
export class AddCreditDebitNoteComponent implements OnInit {
  @ViewChild('closeReturnModalCloseBtn', { static: false }) closeReturnModalCloseBtn: ElementRef;
  @Input() NoteReturnType: string;
  @Output() onUpdateData = new EventEmitter();
  form: FormGroup;
  returnTypes: Common[] = [];
  returnModes: Common[] = [];
  CreditNoteModel = new CreditDebitNote();
  alertUtility = new AlertUtility();
  NoteReturn: any;
  IsLoading: boolean;
  constructor(private fb: FormBuilder,
    private allServices: AllService,
    private logService: LogService,
    private formValidator: FormValidator,
    private functionUtil: FunctionUtils,
  ) { }

  ngOnInit() {
    this.NoteReturn = NoteRetunType;
    this.buildForm();
    this.getReturnMode();
    this.getReturnType();
  }
  buildForm() {
    this.form = this.fb.group({
      ReturnTypeId: ['', Validators.required],
      ReturnModeId: ['', Validators.required],
      ReturnBilldetails: this.fb.array([]),
    })
    this.addReturnBilldetails();
  }

  get ReturnBilldetails(): FormArray {

    return this.form.controls.ReturnBilldetails as FormArray
  }

  newReturnBilldetails(): FormGroup {
    return this.fb.group({
      InvoiceNo: [''],
      TransactionId: [''],
      DebitorCreditNoteAmount: ['',Validators.required, this.formValidator.PositiveNumericValidation()],
      GSTPercentage: ['', ],// Validators.required, this.formValidator.PositiveNumericValidation()],
      GSTAmount: ['',  ],//Validators.required, this.formValidator.PositiveNumericValidation()],
      Description: ['', ],// Validators.required],
      FirstName: ['',  ],//Validators.required],
      LastName: ['',  ]//Validators.required],
    })
  }
  openModal() {
    this.buildForm();
    this.ReturnBilldetails.controls.forEach(data => {
      data.get('InvoiceNo').clearValidators();
      data.get('TransactionId').clearValidators();
    })

    switch (this.NoteReturnType) {
      case NoteRetunType.Sales: {

        this.ReturnBilldetails.controls.forEach(data => {
          data.get('TransactionId').setValidators([Validators.required]);

        })

        break;
      }
      case NoteRetunType.Purchase: {
        this.ReturnBilldetails.controls.forEach(data => {
          data.get('InvoiceNo').setValidators([Validators.required]);

        })

        break;
      }
      default: {
        break;
      }
    }

    this.ReturnBilldetails.controls.forEach(data => {

      data.get('InvoiceNo').updateValueAndValidity();
      data.get('TransactionId').updateValueAndValidity();
    })
    this.CreditNoteModel = new CreditDebitNote();
  }
  addReturnBilldetails() {
    this.ReturnBilldetails.push(this.newReturnBilldetails());
  }

  removeReturnBilldetails(i: number) {
    this.ReturnBilldetails.removeAt(i);
  }
  onSubmit() {
    this.IsLoading = true;
    this.logService.log('AddCreditDebitNote', 'onSubmit()', 'form data for Purchase DebitNote-', this.form.value);
    this.CreditNoteModel = this.form.value;
    this.CreditNoteModel.ReturnMode = this.returnModes[this.CreditNoteModel.ReturnModeId].Name;
    this.CreditNoteModel.ReturnBilldetails.forEach(data => {
      data.GSTPercentage = +data.GSTPercentage;
      data.GSTAmount = +data.GSTAmount;
      data.DebitorCreditNoteAmount = +data.DebitorCreditNoteAmount;

    })
    this.logService.log('AddCreditDebitNote', 'onSubmit()', 'model data for Purchase DebitNote-', this.form.value);

    switch (this.NoteReturnType) {
      case NoteRetunType.Sales: {

        this.allServices.Create_SalesCreditnoteOnGST(this.CreditNoteModel).subscribe(
          data => {
            this.logService.log('AddCreditDebitNote', 'onSubmit()', 'onSuccess for Sales CreditNote-', data);
            this.alertUtility.successAlert(Key_Name.SUBMIT);
            if (data && data.length)
              this.onUpdateData.emit(data[0].lstCreditNoteDeails[0].CreditNoteNo);
            this.closeModel();
            this.resetModel();
            this.IsLoading = false;
          },
          error => {

            this.logService.error('AddCreditDebitNote', 'onSubmit() for Sales CreditNote-', 'onError-', error);
            if ((error.status) || error.status === 0) {

              this.alertUtility.errorAlert(error.status);

            }
            this.IsLoading = false;
          }
        )
        break;
      }
      case NoteRetunType.Purchase: {

        this.allServices.Create_PurchaseDebitnoteOnGST(this.CreditNoteModel).subscribe(
          data => {
            this.logService.log('AddCreditDebitNote', 'onSubmit()', 'onSuccess for Purchase DebitNote-', data);
            this.alertUtility.successAlert(Key_Name.SUBMIT);
            if (data && data.length)
              this.onUpdateData.emit(data[0].lstDebitNoteDeails[0].DebitNoteNo);
            this.closeModel();
            this.resetModel();
            this.IsLoading = false;
          },
          error => {

            this.logService.error('AddCreditDebitNote', 'onSubmit()', 'onError-', error);
            if ((error.status) || error.status === 0) {

              this.alertUtility.errorAlert(error.status);

            }
            this.IsLoading = false;
          }
        )
        break;
      }
      default: {
        this.closeModel();
        this.resetModel();
        return false;
      }
    }


  }
  resetModel() {
    this.form.reset();
    this.CreditNoteModel = new CreditDebitNote();
  }

  getReturnType() {
    this.allServices.getReturnTransactionType().subscribe(data => {
      this.returnTypes = data;
      this.logService.log('AddCreditDebitNote', 'getReturnType()', 'onSuccess-', data);

      return true;
    },
      error => {
        this.logService.error('AddCreditDebitNote', 'getReturnType()', 'onError-', error)
        return throwError(error);
      });
  }

  getReturnMode() {
    this.allServices.getReturnTransactionMode().subscribe(data => {
      this.returnModes = data;
      switch (this.NoteReturnType) {
        case NoteRetunType.Sales: {
          this.returnModes = this.returnModes.filter(data => data.Id != ReturnMode.DebitNoteReturn);
          this.returnModes.sort();
          break;
        }
        case NoteRetunType.Purchase: {
          this.returnModes = this.returnModes.filter(data => data.Id != ReturnMode.CreditNoteReturn);
          this.returnModes.reverse();
          break;
        }
        default: {
          break;
        }
      }
      this.logService.log('AddCreditDebitNote', 'getReturnMode()', 'onSuccess-', data)
      return true;
    },
      error => {
        this.logService.log('AddCreditDebitNote', 'getReturnMode()', 'onError-', error)
        return throwError(error);
      });
  }

  closeModel() {
    this.functionUtil.closeModal(this.closeReturnModalCloseBtn);
  }

  ngOnDestroy() {
    this.closeModel();
  }

}
