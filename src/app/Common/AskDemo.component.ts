import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { FormValidator } from 'app/validators/validators';
import { AskForDemo, MultiIndustryTypes, Common } from 'app/_models';
import { LogService, AllService, DataService } from 'app/_services';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { Messsage } from 'app/constants/AllConstrants';
import { Observable, throwError } from 'rxjs';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {Meta , Title} from "@angular/platform-browser";

@Component({
    selector: 'ask-demo',
    moduleId: module.id,
    templateUrl: 'bookDemo.component.html',
    styleUrls:['bookDemo.component.scss','../sign-in/sign-in.component.scss']
})

export class AskDemoComponent implements OnInit {
    form: FormGroup;
    model = new AskForDemo();
    common: Common[];
    industryTypes: MultiIndustryTypes[];
    indTypeCheckBox: number;
    selectedIndType: number[];
    selectedInds:MultiIndustryTypes[]= [];
    IsSelectIndustryType: boolean;
    IsSelectedIndustry: boolean;
    IsLoading: boolean;
    IsEmailnvalid: boolean;
    IsDemoOtherIndustry = false;
    alertUtility = new AlertUtility();
    IsDataSubmitted:boolean;
    IsDataInEmail:boolean;
    urlParam:string;
    constructor(
        private formBuilder: FormBuilder,
        private Formvalidate: FormValidator,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private commonService: AllService,
        private router: Router,
        private activedRouter: ActivatedRoute,
        public dataserve: DataService,
        private titleService:Title,
        private meta: Meta
    ) {
        this.titleService.setTitle("Book Demo | Accounting and GST Billing Software | Smaket");
        // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
        this.meta.updateTag({
            name: 'description', content: "Book your demo now for a comprehensive look into our Accounting and GST Billing Software. Sign up today for a hassle-free experience!"});
    }

    buildForm() {
        this.form = this.formBuilder.group({
            Name: ['', Validators.required, this.Formvalidate.nameValidator()],
            OrgName: [''],
            Phone: ['', Validators.required, this.Formvalidate.mobileValidator()],
            EmailId: [''],
            Organization: [''],
            GuestquestionDescription: [''],
            OtherIndustryName: [''],
        },
        );

    }
    ngOnInit() {
        this.buildForm();
        this.industryTypes = [];
        this.IsSelectIndustryType = false;
        this.getIndustryTpe();
        this.IsSelectedIndustry = false;
        this.IsLoading = false;
        this.IsEmailnvalid = false;
        window.scrollTo(0, 0);
        this.activedRouter.queryParams.subscribe((params: Params) => {
            this.urlParam = params['utm_source'];
            this.logService.log('AskDemoComponent', 'ngOnInit()', 'urlParam-', this.urlParam)
        });
        this.dataserve.srcUrl = this.urlParam ? this.urlParam : null;
        this.goToSelectedDiv('MultiCenter');
    }
    private goToSelectedDiv(elementId:string){
        const flavoursContainer = document.getElementById(elementId);
        const flavoursScrollWidth = flavoursContainer.scrollWidth;

        window.addEventListener('load', () => {
            self.setInterval(() => {
                if (flavoursContainer.scrollLeft !== flavoursScrollWidth) {
                    flavoursContainer.scrollTo(flavoursContainer.scrollLeft + 1, 0);
                }
            }, 15);
        });
       
      }



    toggleMultiSelectIndustryBox() {
        this.IsSelectIndustryType = !this.IsSelectIndustryType
    }

    onSelectDemoIndustryType(data: MultiIndustryTypes, event: any, index: number) {
        this.selectedInds = [];
        this.selectedIndType = [];
        data.IsSelected = event.target.checked;
        this.industryTypes.splice(index, 1, data);
        const existIndexOfOtherInd = this.industryTypes.findIndex(ind => (ind.Id === 4 && ind.IsSelected));
        this.IsDemoOtherIndustry = existIndexOfOtherInd > -1;
        this.industryTypes.forEach(data => {
            if (data.IsSelected)
                this.selectedIndType = [...this.selectedIndType, data.Id];
                this.selectedInds = [...this.selectedInds,data];
        }
        );
        this.IsSelectedIndustry = (this.selectedIndType.length > 0) ? true : false;
        this.getBorderColor()
    }

    getBorderColor() {
        if (!this.selectedIndType) return '1px solid #E4E4E4';
        return (this.selectedIndType.length > 0) ? '1px solid green' : '1px solid red';
    }


    getIndustryTpe() {
        this.commonService.getIndustryType().subscribe(
            data => {
                this.common = data;
                const proarry = [];
                this.industryTypes = [];
                this.common.map((data1) => {

                    proarry.push(new MultiIndustryTypes(data1));

                });
                this.industryTypes = [...proarry];

            });
    }

    AskForDemo() {
        this.IsLoading = true;
        this.model.Industryid = (this.selectedIndType) ?([...this.selectedIndType]): [] ;
        this.model.srcUrl = this.urlParam;
        this.logService.log('AskDemoComponent', 'AskForDemo()', 'model-', this.model)
        this.commonService.askForDemo(this.model).subscribe(
            data => {
                this.IsDataSubmitted=true;
                this.IsDataInEmail= (this.model.Emailid)?true : false;
           //     this.alertUtility.successAlert(Messsage.Ask_LIve_Demo_Msg);
                this.logService.log('AskDemoComponent', 'AskForDemo()', 'onSuccess()', ' ask for demo data submitted successfully', data);
                this.setDefaultValue();
                this.IsLoading = false;
                window.scrollTo(0,0);
                this.dataserve.IsDemoRequest = true;
                this.router.navigate(['../thankYou'], { relativeTo: this.activedRouter });
                return true;
            },
            error => {
                this.logService.error('AskDemoComponent', 'AskForDemo()', 'error occur', ' error()-', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsLoading = false;
                return throwError(error)
            });
    }
    setDefaultValue() {
        this.model = new AskForDemo();
        this.selectedIndType = null;
        this.industryTypes.map(data => {
            data.IsSelected = false;
        });
        this.getBorderColor();
        this.buildForm();
        this.selectedInds = [];
        this.IsDemoOtherIndustry = false;
    }
    onChangeEmailId(){
        this.IsEmailnvalid = (this.model.Emailid && !this.functionUtil.checkEmailFormat(this.model.Emailid))? true:false;
       
    }
}