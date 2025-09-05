import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormValidator } from '../validators/validators';
import { AllService, DataService, LogService } from '../_services/index';
import { Common, Countries, States, Cities, Address, Districts, Organisation, MultiIndustryTypes , GstRegUnregType, CashFreeCreateOrder, PayCustomerDetails} from '../_models/index';
import { AlertUtility, FunctionUtils } from 'app/Utils';
import { throwError } from 'rxjs';
import { OnlinePaymentComponent } from 'app/paymentGatway/onlinePayment.component';
import { PaymentResponse, PostPaymentDetails } from 'app/paymentGatway/payment';
import { currency,  SubscriptionText } from 'app/constants/AllConstrants';
import { Price } from 'app/price/price';
import { ActivatedRoute, Router } from '@angular/router';
import {Meta , Title} from "@angular/platform-browser";

@Component({
    selector:'app-subscribe',
    moduleId: module.id,
    templateUrl: 'organization.component.html',
  //  styleUrls:['subscription.component.scss']
})

export class OrganizationComponent implements OnInit {
    // @ViewChild('orgIndustryTpe', { static: false }) orgIndustryTpe: ElementRef;
    @ViewChild('thankyouDiv', { static: false }) thankyouDiv: ElementRef;
    @ViewChild('onlinePaymentEleRef', { static: false }) onlinePaymentEleRef: OnlinePaymentComponent;
    public IsResOrg = true;
    public IsValid = false;
    IsSelectPackage: boolean;
    form: FormGroup;
    model = new Organisation();
    common: Common[];
    country: Countries[];
    state: States[];
    city: Cities[];
    district: Districts[];
    IsOrgOtherIndustry = false;
    alertUtility = new AlertUtility();
    InvalideGst: boolean;
    IsSelectIndustryType: boolean;
    industryTypes: MultiIndustryTypes[];
    IsDemoOtherIndustry: boolean;
    selectedIndType: number[];
    IsSelectedIndustry: boolean;
    IsLoading:boolean;
    InvalidCIN:boolean;
    isOnlinePaymentLoading: boolean;
    IsOrderPaid:boolean;
    IsPaymentInitialise: boolean;
    IsFreeTrail: boolean;
    payAmount:number;
    paymentResponseDetails:PaymentResponse;
    currency:currency;
    packageDetails=new Price();
    IsPaymentError:boolean;
    orgId: number;
    subscriptionTypeText:string;
    GstRegUnreg: GstRegUnregType[]=[];
    getGstRegUnreg =[];
    public hrefURL: string = "";

    constructor(
        private Formvalidate: FormValidator,
        private allService: AllService,
        public formBuilder: FormBuilder,
        private logService: LogService,
        private FunctionUtil: FunctionUtils,
        private router: Router,
        private route:ActivatedRoute,
        public dataserve: DataService,
        private titleService:Title,
        private meta: Meta

    ) {
        this.hrefURL = this.router.url;

        this.subscriptionTypeText= route.snapshot.params['id'];

        switch (this.hrefURL) {
            case ('/organization'):
                this.titleService.setTitle("Accounting and GST Billing Software | Organisation | Smaket");
                // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
                this.meta.updateTag({
                    name: 'description', content: "Discover top-tier accounting and GST billing software solutions from a leading organisation. Streamline your financial processes with intuitive technology tailored to your business needs."
                });
                break;
            case ('/organization/FreeTrail'):
                this.titleService.setTitle("Accounting and GST Billing Software Free Trial | Smaket");
                // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
                this.meta.updateTag({
                    name: 'description', content: "Experience seamless accounting and GST billing with our free trial of top-notch software. Streamline your financial operations effortlessly. Try it now!"
                });
                break;

            default:
                this.titleService.setTitle("GST Billing Software | Accounting Software | Inventory Tracking | Smaket");
                this.meta.updateTag({
                    name: 'description', content: "Smaket is one of the best accounting and GST billing software to streamline your business. Invoicing, Inventory tracking and expenses management are made easy. Try Smaket now!"
                });

        }

        // if(this.hrefURL === '/organization'){
        //     this.titleService.setTitle("Smaket Pricing | Billing & Accounting Software Price");
        //     this.meta.updateTag({
        //         name: 'description', content: "Discover Smaket's transparent pricing for GST billing and accounting software. Explore plans, features, and find the perfect fit for your business needs."});
        // }else{
        //     this.titleService.setTitle("Smaket's Accounting & GST Billing Software");
        //     this.meta.updateTag({
        //         name: 'description', content: "Streamline your business with Smaket's accounting & GST billing software. Create invoices, track inventory, manage expenses - perfect for all sizes."});
        // }
      
     }
    buildForm() {
        this.form = this.formBuilder.group({
            Name: ['', Validators.required, this.Formvalidate.OrganisationNameValidation()],
            // ShortName: ['', this.Formvalidate.ShortNameValidation()],
            // PanOrTan: [''],
            EmailId: ['', Validators.required, this.Formvalidate.OrgEmailExistValidation()],
            Phone: ['', Validators.required, this.Formvalidate.UserMobileExistValidator()],
            // GSTNo: [''],
            // CIN: [''],
            // GSTTypeID: [2],
            // OtherIndustryName: [''],
            FirstName: ['',Validators.required,this.Formvalidate.nameValidator()],
            LastName: ['',Validators.required,this.Formvalidate.nameValidator()],
            // ContactPerson: ['',Validators.required,this.Formvalidate.nameValidator()],
            // Address: this.formBuilder.group({
            //     Address1: ['', Validators.required,this.Formvalidate.AddressValidation()],
            //     Address2: [''],
            //     CountryId: [0, Validators.required],
            //     DistrictId: [0, Validators.required],
            //     StateId: [0, Validators.required],
            //     City: [0, Validators.required],

            //     Pin: ['', Validators.required, this.Formvalidate.PinValidation()]
            // }),


        });
    }
    ngOnInit(): void {
        window.scrollTo(0, 0);
        this.currency=FunctionUtils.getCurrency();
        this.IsOrderPaid=false;
        this.industryTypes = [];
        this.InvalideGst = false;
        this.buildForm();
        this.IsLoading = false;
        // this.getCountries();
        // this.getIndustryTpe();
        this.IsSelectPackage = false;
        this.IsSelectedIndustry = false;
        // this.getGstTypeAddGst();
        if(this.subscriptionTypeText === SubscriptionText.FreeTrail){
            this.model = new Organisation();
            // this.model.Address = new Address();
            // commented temperary for Req. cheange
            // this.model.SubscriptionType = 0;

            this.model.SubscriptionType = 0;
            this.IsSelectPackage = true;
            // this.model.GSTTypeID = 2;
            this.IsFreeTrail=true;
        }
    }
    
    getCountries(): void {
        // giving request for countries
        this.allService.getCountries().subscribe(
            data => {
                this.country = data;
            });
    }

    // onSelectCountry() {

    //     if (this.model.Address.CountryId !== 0) {
    //         this.model.Address.StateId = null;
    //         this.model.Address.DistrictId = null;
    //         this.model.Address.City = null;
    //         this.model.Address.Pin = null;
    //         this.state = [];
    //         this.district = [];
    //         this.city = [];
    //         this.allService.getStates(this.model.Address.CountryId).subscribe(data => {
    //             this.state = data
    //         });
    //     }
    // }

    // onSelectState() {
    //     if (this.model.Address.StateId !== 0) {
    //         this.model.Address.DistrictId = null;
    //         this.model.Address.City = null;
    //         this.model.Address.Pin = null;
    //         this.district = [];
    //         this.city = [];
    //         this.allService.getDistricts(this.model.Address.StateId).subscribe(data => {
    //             this.district = data
    //         });
    //     }
    // }

    // onSelectDistrict() {
    //     if (this.model.Address.DistrictId !== 0) {
    //         this.model.Address.City = null;
    //         this.model.Address.Pin = null;
    //         this.city = [];
    //         this.allService.getCities(this.model.Address.DistrictId).subscribe(data => {
    //             this.city = data
    //         });
    //     }
    // }
    // onChangeCity(){
    //     if (this.model.Address.City !== 0)
    //     this.model.Address.Pin = null;
    // }

    getIndustryTpe() {
        this.allService.getIndustryType().subscribe(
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
   
    registerOrganization() {
        this.IsLoading = true;
        // this.model.IndTypeId = [...this.selectedIndType];
        // this.model.Address.Pin = +this.model.Address.Pin
        if(this.dataserve.srcUrl){
            this.model.srcUrl = this.dataserve.srcUrl;
        }
        this.logService.log('OrganizationComponent', 'registerOrganization()', 'Model registerOrginazation data-', this.model)
        this.allService.registerOrginazation(this.model).subscribe(
            data => {
                this.logService.log('OrganizationComponent', 'registerOrganization()', 'onSuccess-', data)
                //      console.log(data)
                this.IsResOrg = false;
                this.IsValid = true;
                // this.IsLoading = false;
                this.orgId=data;
             //  window.scrollTo(0,0);
                document.getElementById('orgDiv').scrollIntoView();
                if(this.IsFreeTrail){
                    this.onClickFreeTrail();
                }
                return true;
            },
            error => {
                this.logService.error('OrganizationComponent', 'registerOrganization()', 'onError-', error);
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsLoading = false;
                return throwError(error);
            });
    }
    setDefaultValue(){
        this.model = new Organisation();
        this.selectedIndType = null;
      this.industryTypes.map(data =>{
          data.IsSelected = false;
      });
      this.getBorderColor();
    }
   
   
  
    // onChangeGST() {
    //     this.InvalideGst = (this.model.GSTNo && !this.FunctionUtil.checkGstFormat(this.model.GSTNo))? true:false;
    //     if(!this.InvalideGst && this.model.GSTNo && (this.model.GSTNo.length == 15)){
    //     this.model.GSTTypeID = 1;
          
    //         const newArray =this.form.controls.GSTNo.hasError('invalidGst') ? this.GstRegUnreg.filter(data =>   data.GSTType ==="Un-Register") : this.GstRegUnreg.filter(data =>   data.GSTType !=="Un-Register");
    //         this.getGstRegUnreg = newArray;      
    //       }else{
    //         this.model.GSTTypeID = 2;
    //       }
    // }
    onSelectPackage(event:Price){
        // window.scrollTo(0, 0);
        const element = document.getElementById("organisationUI");
        element.scrollIntoView();
        if(event == null)  return false;
        this.packageDetails={...event};
        this.IsSelectPackage=event.IsSelectPackage;
        this.payAmount=event.PayAmount;
        this.IsFreeTrail=event.IsFreeTrail;
        this.model = new Organisation();
        this.model.SubscriptionType = event.subscriptionId;
        // this.model.Address = new Address();
    }
    goToPrice(){
        this.packageDetails=null;
        this.model.SubscriptionType=null;
        this.IsSelectPackage=false;
        this.payAmount=0;
        this.IsFreeTrail=false;
    }
    getGstTypeAddGst() {
        this.GstRegUnreg = this.getGstRegUnreg = [];
        this.allService.getGstTypeAddGst().subscribe(
          data => {        
            this.logService.log('OrganizationComponent', ' getGstTypeAddGst()', 'on Success-', data);         
              this.GstRegUnreg = data;
              this.getGstRegUnreg = this.GstRegUnreg ;
              this.model.GSTTypeID = 2;
          });
      }
      
    onChangePanOrTan() {   
            this.form.get('PanOrTan').clearValidators();
            this.form.get('PanOrTan').clearAsyncValidators();
            if(this.model.PanOrTan){
                this.form.get('PanOrTan').setValidators([Validators.required]);
                this.form.get('PanOrTan').setAsyncValidators(this.Formvalidate.panortanValidation());
            }
            this.form.get('PanOrTan').updateValueAndValidity();
    }
    onChangeCIN(){
        this.InvalidCIN = (this.model.CINNumber && !this.FunctionUtil.checkCINFormat(this.model.CINNumber))? true:false;;
    }
    toggleMultiSelectIndustryBox() {
        this.IsSelectIndustryType = !this.IsSelectIndustryType
    }
    onSelectDemoIndustryType(data: MultiIndustryTypes, event: any, index: number) {
        this.selectedIndType = [];
        data.IsSelected = event.target.checked;
        this.industryTypes.splice(index, 1, data);
        const existIndexOfOtherInd = this.industryTypes.findIndex(ind => (ind.Id === 4 && ind.IsSelected));
        this.IsOrgOtherIndustry = existIndexOfOtherInd > -1;
        this.industryTypes.forEach(data => {
            if (data.IsSelected)
                this.selectedIndType = [...this.selectedIndType, data.Id]
        }
        );
        this.IsSelectedIndustry = (this.selectedIndType.length > 0) ? true:false;
        this.getBorderColor();
    }

    getBorderColor(){
        if(!this.selectedIndType) return '1px solid yellow';
        return (this.selectedIndType.length > 0) ? '1px solid green':'1px solid red';
    }
    onClickFreeTrail(){
        this.logService.info('OrganizationComponent', 'onClickFreeTrail()', 'click event trigger');
      //  return false;
     //   this.IsFreeTrail =true;
        this.postSubscriptionPayment();
    }
    PayOnline(){
        this.logService.info('OrganizationComponent', 'PayOnline()', 'click event trigger');
        this.IsFreeTrail =false;
        this.IsPaymentInitialise=true;
        this.IsOrderPaid=false;
        const payload = new CashFreeCreateOrder();
        payload.order_id=Math.random().toString(36).slice(2);
        payload.order_amount=this.payAmount;
        payload.order_note=this.model.Name +' want to subscribe smaket product'
        payload.customer_details=new PayCustomerDetails({customer_id:this.model.Phone,customer_name:this.model.ContactPerson,customer_email:this.model.EmailId,customer_phone:this.model.Phone})
        this.onlinePaymentEleRef.initialisePayment(payload,true);
        this.isOnlinePaymentLoading = true;
        this.logService.log('OrganizationComponent', 'PayOnline()', 'payload data-',payload);
        this.onlinePaymentEleRef.onSuccessCallback =  (data)=> {
            this.logService.log('OrganizationComponent', 'PayOnline()', 'onSuccess-', data);
            if(data != null){
                this.paymentResponseDetails =new PaymentResponse(data);
            }else return;

            if (data.order && data.order.status == "PAID") {
                this.postSubscriptionPayment();
            } 
           
        };
    this.onlinePaymentEleRef.onFailuerCallback = (data)=> {
        this.IsPaymentError=true;
        this.IsPaymentInitialise=false;
      //  this.isOnlinePaymentLoading = false;
      this.logService.error('OrganizationComponent', 'PayOnline()', 'onError-', data);
      this.IsOrderPaid=false;
        this.paymentResponseDetails =new PaymentResponse(data);
        this.logService.error('OrganizationComponent', 'PayOnline()', 'onError-','paymentResponseDetails-', this.paymentResponseDetails);
        if(this.paymentResponseDetails != null && this.paymentResponseDetails.TransactionDetails != null && this.paymentResponseDetails.TransactionDetails.txMsg != null)
        alert(this.paymentResponseDetails.TransactionDetails.txMsg)
        else
        alert(this.paymentResponseDetails.OrderDetails.errorText);      
        }
    }

    postSubscriptionPayment(){

        const transactionPaymentDetails=new PostPaymentDetails();
        if(!this.IsFreeTrail){
        transactionPaymentDetails.OrderId=this.paymentResponseDetails.OrderDetails.orderId;
        transactionPaymentDetails.OrderStatus=this.paymentResponseDetails.OrderDetails.status;
        transactionPaymentDetails.PaymentMethod=this.paymentResponseDetails.OrderDetails.activePaymentMethod;
        transactionPaymentDetails.TransactionId=this.paymentResponseDetails.TransactionDetails.transactionId;
        transactionPaymentDetails.TransactionAmount=this.paymentResponseDetails.TransactionDetails.transactionAmount;
        transactionPaymentDetails.TransactionStatus=this.paymentResponseDetails.TransactionDetails.txStatus;
        transactionPaymentDetails.Transaction_Message=this.paymentResponseDetails.TransactionDetails.txMsg;
        transactionPaymentDetails.ExpiryTime=this.packageDetails.activationTimeInMonth;
        transactionPaymentDetails.Subscription_Type=this.packageDetails.subscriptionId;
        transactionPaymentDetails.activatedMessage=this.packageDetails.activatedMessage;
        transactionPaymentDetails.SubscriptionBasePrice=this.packageDetails.SubscriptionPrice * this.packageDetails.activationTimeInMonth;
        }else{
            transactionPaymentDetails.ExpiryTime=1;
            transactionPaymentDetails.Subscription_Type=this.packageDetails.subscriptionId || 0;
        }
        transactionPaymentDetails.CustomerEmail=this.model.EmailId;
        transactionPaymentDetails.CustomerMobileNo=this.model.Phone;
        transactionPaymentDetails.CustomerName=this.model.ContactPerson;
     
        transactionPaymentDetails.FreeTrial=this.IsFreeTrail;
       
        transactionPaymentDetails.OrgId=this.orgId;
        this.logService.log('OrganizationComponent', 'postSubscriptionPayment()', 'post request after payment-','model details-',transactionPaymentDetails);
        this.allService.CashFreePostPaymentTransaction(transactionPaymentDetails).subscribe(response=>{
            this.logService.log('OrganizationComponent', 'postSubscriptionPayment()', 'post request after payment-','onSuccess-',response);
            this.IsPaymentError=false;
            this.IsPaymentInitialise=false;
            this.isOnlinePaymentLoading = false;
            this.IsOrderPaid=true;
            // this.dataserve.subscriptionPaymentData = transactionPaymentDetails;
            this.dataserve.IsDemoRequest = false;
    
            this.router.navigateByUrl("/thankYou");
            // this.router.navigate(['./../thankYou'], { relativeTo: this.route });
        },
        error=>{
            this.IsPaymentError=true;
           // this.IsPaymentInitialise=false;
          //  this.isOnlinePaymentLoading = true;
          //  this.IsOrderPaid=true;
            this.logService.error('OrganizationComponent', 'PayOnline()', 'post request after payment-','onError-',error);
        })
    }
}
