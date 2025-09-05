import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { currency, Exclusive_Array, Key_Name, UserType } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { FormValidator } from "app/validators/validators";
import { LoginData, Promotion, PromotionDetails } from "app/_models";
import { AllService, LogService, PagerService } from "app/_services";
import { Observable } from "rxjs/Observable";
import { map } from "underscore";
import { throwError } from 'rxjs';

@Component({
    moduleId: module.id,
    templateUrl: 'promotion.component.html'
})

export class PromotionComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    model = new Promotion();
    isLoading: boolean;
    form: FormGroup;
    minEndDate: any;
    maxStartDate: any;
    today: Date;
    IsDateDisplay: boolean;
    CodeIsRequired: boolean;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    message: string;
    pager: any = {};
    pagedItems: PromotionDetails[];
    promoDetails: PromotionDetails[] = [];
    currency: currency;
    IsSearchPromo: boolean;
    filterPromoDetails: PromotionDetails[] = [];
    logdata =new LoginData();
    logDataUserType: number;
    IsAddPromoVisible: boolean;
   


    constructor(
        private allService: AllService,
        public formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private pagerService: PagerService,
        private logService: LogService,
        private functionUtil: FunctionUtils,
    ) { }

    ngOnInit() {
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
        }
        this.logDataUserType =  +this.logdata.UserType;
        if((this.logDataUserType) && (this.logDataUserType >= UserType.SuperAdmin) && (this.logDataUserType < UserType.Employee)){
            this.buildForm();
            this.IsAddPromoVisible = true;
        }else{
            this.IsAddPromoVisible = false;
        }
        
        this.currency = FunctionUtils.getCurrency();
        this.today = new Date();
        this.minEndDate = this.today;
        this.CodeIsRequired = true;
        this.getPromotionByOrg();


    }
    buildForm() {
        this.form = this.formBuilder.group({
            PromoCode: ['', Validators.required,this.Formvalidate.cannotContainSpace()],
            Name: ['', Validators.required],
            Promo_Description: ['', Validators.required],
            Exclusive: [0, Validators.required],
            PerOrder_LMT: [0, Validators.required, this.Formvalidate.PositiveNumericWithZeroValidation()],
            PerUser_LMT: [0, Validators.required, this.Formvalidate.PositiveNumericWithZeroValidation()],
            Total_LMT: [0, Validators.required, this.Formvalidate.PositiveNumericWithZeroValidation()],
            IsCodeRequired: [1],
            Status: ['', Validators.required],
            MinAmtRequired: [0, Validators.required, this.Formvalidate.PositiveNumericWithZeroValidation()],
            MaxRedeemAmt: [0, Validators.required, this.Formvalidate.PositiveNumericWithZeroValidation()],
            TGTSales: [0, Validators.required, this.Formvalidate.PositiveNumericWithZeroValidation()],
            startDate: [null,Validators.required],
            endDate: [null,Validators.required]

        });
    }

    openAddPromo() {
        this.setDefaultValues();

        this.IsDateDisplay = true;
        this.isLoading = false;
        //  this.CodeIsRequired = true;
    }
    AddPromo() {
        this.isLoading = true;
        this.model.StartDate = new Date(this.model.StartDate + "UTC");
        this.model.EndDate = new Date(this.model.EndDate + "UTC");
        this.logService.log('PromotionComponent', 'AddPromo()', 'model details', this.model);
        this.allService.AddPromotion(this.model).subscribe(data => {
            this.logService.log('PromotionComponent', 'AddPromo()', 'onSuccess', data);
            this.getPromotionByOrg();
            this.alertUtility.successAlert('Created Successfully');
            this.closeBtn.nativeElement.click();
            this.isLoading = false;
            return true;
        },
            error => {
                this.isLoading = false;
                this.logService.error('PromotionComponent', 'AddPromo()', 'onError', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                return throwError(error);
            })


    }


    getPromotionByOrg() {
        this.isLoading = true
        this.message = this.stringUtility.loadingMessage;
        this.allService.getPromotionByOrg().subscribe(data => {
            if (data.length > 0) {
                this.logService.log('PromotionComponent', 'getPromotion()', 'onSuccess', data);
                const proarry = [];
                this.promoDetails = [];
                this.filterPromoDetails = [];
                map(data, (item, i) => {
                    if (item) {
                        proarry.push(new PromotionDetails(item));

                    }
                });
                this.promoDetails = proarry;
                //  if(!this.IsSearchPromo){
                this.filterPromoDetails = [...this.promoDetails];
                this.setPage(1);
                //     }
                this.message = '';

            } else {
                this.message = this.stringUtility.unAvailableMessage;
                this.logService.warn('PromotionComponent', 'getPromotion()', 'no data available', data);
            }
            this.isLoading = false;
            return true;
        },
            error => {
                this.message = this.stringUtility.errorMessage;
                this.isLoading = false;
                this.logService.error('PromotionComponent', 'getPromotion()', 'onSuccess', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                return throwError(error);
            })
    }

    searchPromo(value) {
        if (!value) {
            this.IsSearchPromo = false;
            this.filterPromoDetails = this.promoDetails;
        } else {
            this.IsSearchPromo = true;
            this.filterPromoDetails = [];
            this.filterPromoDetails = this.promoDetails.filter((item) => {
                return ((new RegExp(value, 'i').test(item.PromoCode)) || (new RegExp(value, 'i').test(item.Name)));
            });
        }
        this.setPage(1);
        if (!this.filterPromoDetails.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';

    }



    setPage(page: number) {
        this.pager = this.pagerService.getPager(this.filterPromoDetails.length, page);
        this.pagedItems = this.filterPromoDetails.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }

    setDefaultValues() {
        this.model = new Promotion();
        this.minEndDate = this.today;
        this.model.StartDate = null;
        this.model.EndDate = null;
        this.CodeIsRequired = true;
    }
    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
    }
    closeAddPromoModal() {
        this.buildForm();
        this.setDefaultValues();
        this.IsDateDisplay = false;
        this.isLoading = false;
    }

    onChangePromoDate(date, data) {
        switch (data) {
            case 'start': {
                this.model.StartDate = date;
                this.minEndDate = date;
                this.model.EndDate = (date > this.model.EndDate) ? this.minEndDate:this.maxStartDate;
                break;
            }
            case 'end': {
                this.model.EndDate = date;
                this.maxStartDate = date;
                break;
            }
        }
    }

    onChangeIsCodeRequired(event) {
        const value = event.currentTarget.checked;
        this.model.IsCodeRequired = (value) ? 1 : 0;
    }
    getExclusiveStatusClasses(statusCode: number): string {
        return (this.functionUtil.getExclusiveStatus(statusCode));
    }

    ngOnDestroy() {
        this.functionUtil.closeModal(this.closeBtn);
    }


}