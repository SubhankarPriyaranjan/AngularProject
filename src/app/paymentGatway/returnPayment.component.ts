import { Component } from "@angular/core";
import { ActivatedRoute, Params } from "@angular/router";
import { currency, PaymentOrderStatus, PaymentStatusMsg } from "app/constants/AllConstrants";
import { FunctionUtils, StringUtility } from "app/Utils";
import { CashFreeOrderDetails } from "app/_models";
import { AllService, LogService } from "app/_services";

@Component({
    templateUrl:'returnPayment.component.html',
    styleUrls:['returnPayment.component.scss']
})
export class ReturnPaymentComponent{
    IsSuccess:boolean;
    orderId:string;
    orderToken:string;
    paymentStatusMsg='';
    paymentDetails:CashFreeOrderDetails;
    message='';
    stringUtility = new StringUtility();
    currency:currency;

    constructor(
        private route: ActivatedRoute,
        private logService: LogService,
        private allService: AllService
    ){}

    ngOnInit(){
        this.currency= FunctionUtils.getCurrency();
        this.IsSuccess=true;
        this.route.queryParams.subscribe((params: Params) => {
            this.orderId = params['order_id'];
            this.orderToken = params['order_token'];
            this.getPaymentStatusByOrderId(this.orderId);
        });
    }
    getPaymentStatusMsg(orderStatus){
        switch(orderStatus){
            case PaymentOrderStatus.ACTIVE:{
                this.paymentStatusMsg=PaymentStatusMsg.ACTIVE;
                break;
            }
            case PaymentOrderStatus.PAID:{
                this.paymentStatusMsg=PaymentStatusMsg.PAID
                break;
            }
            case PaymentOrderStatus.EXPIRED:{
                this.paymentStatusMsg=PaymentStatusMsg.EXPIRED;
                break;
            }
            default:{

            }
        }
    }
    getPaymentStatusByOrderId(orderId:string){
        this.message=this.stringUtility.loadingMessage;
        this.logService.log('OnlinePaymentComponent','getOrderDetailByOrderId()','orderId - ',orderId);
        this.allService.CashFreeGetPaymentOrderDetails(orderId).subscribe(
          data =>{
            this.message=this.stringUtility.waitingMessage;
              if(data){
                  if(data.order_token === this.orderToken){
                    this.message='';
                    this.paymentDetails=new CashFreeOrderDetails(data);
                    this.getPaymentStatusMsg(this.paymentDetails.order_status)
                  }else{
                    this.message=this.stringUtility.orderTokenInvalid;
                    this.paymentDetails=null;
                  }
              }else{
                this.message=this.stringUtility.unAvailableMessage;
                this.paymentDetails=null;
              }
            this.logService.log('OnlinePaymentComponent','getOrderDetailByOrderId()','onSuccess',data);
           
          },
          error=>{
            this.message=this.stringUtility.errorMessage;
            this.logService.error('OnlinePaymentComponent','getOrderDetailByOrderId()','onError',error);
          }
        )
    }
}