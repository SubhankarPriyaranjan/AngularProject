import { Component, Input, ViewChild } from "@angular/core";
import { OnlinePaymentComponent } from "app/paymentGatway/onlinePayment.component";
import { Price } from "app/price/price";
import { CashFreeCreateOrder, PayCustomerDetails } from "app/_models/cashFreePayment";
import { AllService, LogService } from "app/_services";
import { getCashfreePaymentDetails, PaymentResponse, PostPaymentDetails } from 'app/paymentGatway/payment';
import { currency, Key_Name, Messsage, RenewDays, SubscriptionTypes } from "app/constants/AllConstrants";
import { FunctionUtils, StringUtility } from "app/Utils";
import { LoginData, UserDetails } from "app/_models";
import { map } from "underscore";
import { throwError } from "rxjs";
import { Router } from "@angular/router";

@Component({
templateUrl:'adminPrice.component.html',
})
export class AdminPriceComponent{
    @ViewChild('onlinePaymentEleRef', { static: false }) onlinePaymentEleRef: OnlinePaymentComponent;
    IsPaymentInitialise: boolean;
    IsOrderPaid: boolean;
    payAmount: number;
    isOnlinePaymentLoading: boolean;
    paymentResponseDetails: PaymentResponse;
     IsFreeTrail:boolean;
    packageDetails=new Price();
    currency:currency;
    logdata =new LoginData();
    userDetailsObj: UserDetails;
    userMessage: string;
    stringUtility = new StringUtility();
    IsUpgrade=true;
    SubscriptionType:number;
    IsPaymentError: boolean;
    getPayDetails:getCashfreePaymentDetails[]=[];
    orgId:number;
   SubscriptionAmountLeft: number;
   checkoutPrice:number;
   currentPackageDetails:getCashfreePaymentDetails;
    IsRenew: boolean;
    SubscriptionTypes:any;
    IsLogin:boolean;

    constructor(
        private logService:LogService,
        private allServices:AllService,
        private router:Router

    ){

    }
    ngOnInit(){
      this.IsLogin=true;
      this.SubscriptionTypes=SubscriptionTypes;
        this.currency=FunctionUtils.getCurrency();
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
            this.getSubscriptionDetails();
           // this.SubscriptionType=1;
        }
    }
    onSelectPackage(event:Price){
        this.packageDetails={...event};
        this.payAmount=this.packageDetails.PayAmount ;
        this.checkoutPrice=(this.packageDetails.IsRenew)?this.payAmount:FunctionUtils.roundDecimal(this.payAmount-this.SubscriptionAmountLeft,2) ;

    }
    getSubscriptionDetails(){
      this.userMessage = this.stringUtility.loadingMessage;
      this.allServices.Get_SubscriptionPaymentDetails().subscribe(
        data=>{
          this.logService.log('AdminPriceComponent','getSubscriptionDetails()','onSuccess-',data);
          if(data.length){
            this.getPayDetails=[];
            const proarry=[];
            map(data, (item, i) => {
              if (item) {
                proarry.push(new getCashfreePaymentDetails(item));
              }
            });
           this.getPayDetails=[...proarry];
           this.currentPackageDetails=this.getPayDetails[0];
           this.SubscriptionType=this.getPayDetails[this.getPayDetails.length -1].Subscription_Type;
           this.orgId=this.getPayDetails[0].OrgId;
           this.SubscriptionAmountLeft=this.getPayDetails[0].SubscriptionAmountLeft || 0;
           this.IsFreeTrail=this.currentPackageDetails.FreeTrial;
           this.IsRenew=this.currentPackageDetails.activationdays < RenewDays;
          }else{
            this.getPayDetails=[];
           this.orgId=localStorage.getItem(Key_Name.ORG_ID)?FunctionUtils.decryptData(localStorage.getItem(Key_Name.ORG_ID)):0;
           this.SubscriptionAmountLeft= 0;
           this.IsFreeTrail=false;
          }
          this.getUserDetails();
        },
        error=>{
          this.userMessage = this.stringUtility.errorMessage;
          this.logService.error('AdminPriceComponent','getSubscriptionDetails()','onError',error);
        }
      )
    }
    getUserDetails(){
        
        this.allServices.GetUserById(this.logdata.Id).subscribe(
            data => {
              this.logService.log('AdminProfileComponent', 'getUserDetails()', 'onSuccess', 'data-', data)
              if (data.length > 0) {
                const proarry = [];
                map(data, (item, i) => {
                  if (item) {
                    proarry.push(new UserDetails(item));
                  }
                });
                this.userDetailsObj = proarry[0];
                this.logService.log('AdminPriceComponent', 'getUserDetails()', 'UserDetail in local obj-', this.userDetailsObj)
                this.userMessage = '';
              } else {
                this.logService.warn('AdminPriceComponent', 'getUserDetails()', 'onSuccess', 'user details is empty')
                this.userMessage = this.stringUtility.unAvailableMessage;
              }
              return true;
            },
            error => {
              this.logService.error('AdminPriceComponent', 'getUserDetails()', 'onError', error)
            
              this.userMessage = this.stringUtility.errorMessage;
           
              return throwError(error)
            });
    }
    postPaymentDetails(){
      const transactionPaymentDetails=new PostPaymentDetails();
      if(this.paymentResponseDetails != null){
      transactionPaymentDetails.OrderId=this.paymentResponseDetails.OrderDetails.orderId;
      transactionPaymentDetails.OrderStatus=this.paymentResponseDetails.OrderDetails.status;
      transactionPaymentDetails.PaymentMethod=this.paymentResponseDetails.OrderDetails.activePaymentMethod;
      transactionPaymentDetails.TransactionId=this.paymentResponseDetails.TransactionDetails.transactionId;
      transactionPaymentDetails.TransactionAmount=this.paymentResponseDetails.TransactionDetails.transactionAmount;
      transactionPaymentDetails.TransactionStatus=this.paymentResponseDetails.TransactionDetails.txStatus;
      transactionPaymentDetails.Transaction_Message=this.paymentResponseDetails.TransactionDetails.txMsg;
    }else{
      transactionPaymentDetails.OrderId='upgrade_with_current_balace_OrgId_'+this.orgId;
   //   transactionPaymentDetails.OrderStatus=this.getPayDetails[0].OrderStatus;
      transactionPaymentDetails.PaymentMethod='Current Balance';
      transactionPaymentDetails.TransactionId=this.getPayDetails[0].TransactionId;
      transactionPaymentDetails.TransactionAmount=this.SubscriptionAmountLeft;
     // transactionPaymentDetails.TransactionStatus=;
    //  transactionPaymentDetails.Transaction_Message=this.paymentResponseDetails.TransactionDetails.txMsg;
    }
      transactionPaymentDetails.CustomerEmail=this.userDetailsObj.EmailId;
      transactionPaymentDetails.CustomerMobileNo=this.userDetailsObj.Mobile;
      transactionPaymentDetails.CustomerName=this.logdata.Name;
      transactionPaymentDetails.ExpiryTime=(this.packageDetails.IsRenew)?this.packageDetails.activationTimeInMonth:(this.getPayDetails.length)?null:12;
      transactionPaymentDetails.FreeTrial=false;
      transactionPaymentDetails.Subscription_Type=this.packageDetails.subscriptionId;
      transactionPaymentDetails.OrgId=this.orgId;
      const checkoutBasicAmount=(this.packageDetails.SubscriptionPrice * this.packageDetails.activationTimeInMonth) - this.SubscriptionAmountLeft
      transactionPaymentDetails.SubscriptionBasePrice=(this.packageDetails.IsRenew)?this.packageDetails.SubscriptionPrice:FunctionUtils.roundDecimal(checkoutBasicAmount,2);
      this.allServices.CashFreePostPaymentTransaction(transactionPaymentDetails).subscribe(response=>{
          this.logService.log('AdminPriceComponent', 'postPaymentDetails()', 'post request after payment-','onSuccess-',response);
          this.IsPaymentError=false;
          this.IsPaymentInitialise=false;
          this.isOnlinePaymentLoading = false;
          this.IsOrderPaid=true;
          alert(Messsage.Payment_Submit_Msg);
          this.router.navigateByUrl("/login");
      },
      error=>{
          this.IsPaymentError=true;
         // this.IsPaymentInitialise=false;
        //  this.isOnlinePaymentLoading = true;
        //  this.IsOrderPaid=true;
          this.logService.error('AdminPriceComponent', 'postPaymentDetails()', 'post request after payment-','onError-',error);
      })

    }
    onClickBack(){
      this.packageDetails=new Price();
      this.paymentResponseDetails=null;
      this.isOnlinePaymentLoading=false;
      this.IsPaymentError=false;
    }
    onClickAdjustPayment(){
        this.logService.info('AdminPriceComponent', 'onClickAdjustPayment()', 'click event trigger');
     //   this.IsFreeTrail =true;
     this.payAmount=0;
     this.postPaymentDetails();
   //  this.PayOnline();
    }
    PayOnline(){
        this.logService.info('AdminPriceComponent', 'PayOnline()', 'click event trigger');
        this.IsPaymentInitialise=true;
        this.IsOrderPaid=false;
        const payload = new CashFreeCreateOrder();
        payload.order_id=Math.random().toString(36).slice(2);
        payload.order_amount=this.checkoutPrice;
        payload.order_note=this.logdata.Name +' want to subscribe smaket product'
        payload.customer_details=new PayCustomerDetails({customer_id:this.userDetailsObj.Mobile,customer_name:this.logdata.Name,customer_email:this.userDetailsObj.EmailId,customer_phone:this.userDetailsObj.Mobile})
        this.onlinePaymentEleRef.initialisePayment(payload,true);
        this.isOnlinePaymentLoading = true;
        this.logService.log('AdminPriceComponent', 'PayOnline()', 'payload data-',payload);
        this.onlinePaymentEleRef.onSuccessCallback =  (data)=> {
      
            this.logService.log('AdminPriceComponent', 'PayOnline()', 'onSuccess-', data);
            if(data != null){
                this.paymentResponseDetails =new PaymentResponse(data);
            }else return;

            if (data.order && data.order.status == "PAID") {
              this.postPaymentDetails();
            } 
           
        };
    this.onlinePaymentEleRef.onFailuerCallback = (data)=> {
      //  this.isOnlinePaymentLoading = false;
       this.IsPaymentInitialise=false;
      this.IsPaymentError=true;
      this.logService.error('AdminPriceComponent', 'PayOnline()', 'onError-', data);
      this.IsOrderPaid=false;
        this.paymentResponseDetails =new PaymentResponse(data);
        this.logService.error('AdminPriceComponent', 'PayOnline()', 'onError-','paymentResponseDetails-', this.paymentResponseDetails);
        if(this.paymentResponseDetails != null && this.paymentResponseDetails.TransactionDetails != null && this.paymentResponseDetails.TransactionDetails.txMsg != null)
        alert(this.paymentResponseDetails.TransactionDetails.txMsg)
        else
        alert(this.paymentResponseDetails.OrderDetails.errorText);      
        }
    }


   

}