import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { currency, Key_Name } from "app/constants/AllConstrants";
import { SortPipe } from "app/pipes";
import { StringUtility, AlertUtility, FunctionUtils } from "app/Utils";
import { ExpenseCategory, ExpenseDetails } from "app/_models";
import { AllService, PagerService, LogService } from "app/_services";
import { throwError } from "rxjs";
import { map } from "underscore";
import { AddExpenseComponent } from "./addExpense.component";

@Component({
    moduleId: module.id,
    templateUrl: 'expenseManagment.component.html',
    styleUrls: ['expenseManagment.component.scss']
})
export class ExpenseManagmentComponent implements OnInit {
    @ViewChild('addExpenseEleRef', { static: true }) addExpenseEleRef: AddExpenseComponent;
    @ViewChild('closeExpenseCategoryModalBtn', { static: true }) closeExpenseCategoryModalBtn: ElementRef;
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    message: string;
    IsLoading: boolean;
    pager: any = {};
    ExpenseDetails: ExpenseDetails[] = [];
    filterExpenseDetails: ExpenseDetails[] = [];
    pagedItems: ExpenseDetails[] = [];
    selectedId: string;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    searchText: any;
    mPageNo: number;
    currency: currency;
    setInterVar: any;
    IsSearchExpense: any;
    categoryModel= new ExpenseCategory();
    form: FormGroup;
    IsAddCategory: boolean;

    constructor(
        private allService: AllService,
        private pagerService: PagerService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private sortPipe: SortPipe,
        public formBuilder: FormBuilder,
    ) {
    }
    buildForm() {
        this.form = this.formBuilder.group({
            Name: ['', Validators.required],
           
        });
    }
    ngOnInit(): void {
        this.buildForm();
        this.message = '';
        this.currency = FunctionUtils.getCurrency();
        this.getExpenseDetails();

    }

    openAddExpenseModel() {
        this.addExpenseEleRef.openExpenseModel();
    }
    resetCategoryform(){
        this.buildForm();
        this.categoryModel=new ExpenseCategory();
    }
    addExpenseCategory(){
        this.IsAddCategory=true;
        this.logService.log('ExpenseManagmentComponent', 'addExpenseCategory()', 'model-', this.categoryModel)
        this.allService.addExpenseCategory(this.categoryModel).subscribe(data=>{
            this.logService.log('ExpenseManagmentComponent', 'addExpenseCategory()', 'onSuccess-', data);
            this.alertUtility.successAlert(Key_Name.ADD);
            this.categoryModel.Id=data;
            this.addExpenseEleRef.category=[...this.addExpenseEleRef.category,this.categoryModel];
            this.IsAddCategory=false;
            this.closeCategoryModal();
        },
        error =>{
            this.IsAddCategory=false;
            this.logService.log('ExpenseManagmentComponent', 'addExpenseCategory()', 'onError-', error);
        })
    }
    closeCategoryModal(){
        this.closeExpenseCategoryModalBtn.nativeElement.click();
    }
    getExpenseDetails() {
        this.message = this.stringUtility.loadingMessage;
        this.IsLoading = true;

        this.allService.GetExpenseDetails().subscribe(
            data => {
                if (data.length > 0) {
                    this.logService.log('ExpenseManagmentComponent', 'GetExpenseDetails()', 'response-', data)
                    const proarry = [];
                    map(data, item => {
                        if (item) {
                            proarry.push(new ExpenseDetails(item));
                        }
                    });

                    this.ExpenseDetails = [...this.ExpenseDetails, ...proarry];
                    this.logService.log('ExpenseManagmentComponent', 'GetExpenseDetails()', 'Expense Details-', this.ExpenseDetails)
                    if (!this.IsSearchExpense) {
                        this.filterExpenseDetails = [...this.ExpenseDetails];
                        const pageNo = this.pager.currentPage || 1;
                        this.setPage(pageNo);
                    }

                    this.message = '';
                } else {
                    this.logService.warn('ExpenseManagmentComponent', 'GetExpenseDetails()', 'empty response-', data)
                    this.message = this.stringUtility.unAvailableMessage;

                }
                this.IsLoading = false;
                return true;
            },
            error => {
    
                this.logService.error('ExpenseManagmentComponent', 'GetExpenseDetails()', 'error-', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.message = this.stringUtility.errorMessage;

                this.IsLoading = false;
                return throwError(error);
            }
        );
    }


    SearchExpenses(value) {
        if (!value) {
            this.IsSearchExpense = false;
            this.filterExpenseDetails = this.ExpenseDetails;
        } else {
            this.IsSearchExpense = true;
            this.filterExpenseDetails = [];
            this.filterExpenseDetails = this.ExpenseDetails.filter((item) => {

                return ((new RegExp(value, 'i').test(item.Exp_Name)) || (new RegExp(value, 'i').test(String(item.Id))) ||
                    (new RegExp(value, 'i').test(item.Note)));
            });

        }
        if (!this.filterExpenseDetails.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';
        this.setPage(1);


    }



    setPage(page: number) {

        this.pager = this.pagerService.getPager(this.filterExpenseDetails.length, page);
        this.pagedItems = this.filterExpenseDetails.slice(this.pager.startIndex, this.pager.endIndex + 1);

    }

    updateExpenseDetails(event: any) {
        this.logService.log('ExpenseManagmentComponent', 'updateExpenseDetails()', 'new data-', event)
        if (event) {
            const data = { ...event };
            const newData = new ExpenseDetails(data);
            if (this.ExpenseDetails && this.ExpenseDetails.length)
                this.ExpenseDetails = this.ExpenseDetails.filter(data1 => data1.Expense_ID !== newData.Expense_ID)
            this.ExpenseDetails = [newData, ...this.ExpenseDetails];
            this.message = '';
            this.filterExpenseDetails = [...this.ExpenseDetails];
            this.logService.log('ExpenseManagmentComponent', 'updateExpenseDetails()', 'update Expense data-', this.filterExpenseDetails)
            this.setPage(1);
            this.setInterVar = setTimeout(() => {
                this.ExpenseDetails.map(data => {
                    data.IsNewData = false;
                });

                this.ExpenseDetails = this.sortPipe.transform(this.ExpenseDetails, Key_Name.ascending, 'Exp_Name');
                this.filterExpenseDetails = [...this.ExpenseDetails];
                this.logService.log('ExpenseManagmentComponent', 'updateExpenseDetails()', 'update Expense data after timeout-', this.filterExpenseDetails)
                const pageNo = this.pager.currentPage || 1;
                this.setPage(pageNo);
                clearInterval(this.setInterVar)
            }, 60000);
        }

    }

    EditExpense(data) {
        this.logService.log('ExpenseManagmentComponent','EditExpense()','expense details-',data)
        this.addExpenseEleRef.EditExpense(data);
    }

    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
    }

    ngOnDestroy() {

    }

}