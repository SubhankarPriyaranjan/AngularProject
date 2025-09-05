import { Component, Input } from "@angular/core";
import { CashFreeCreateOrder, PayCustomerDetails } from "app/_models";
import { AllService, LogService } from "app/_services";
import { cashfreeSandbox, cashfreeProd } from 'cashfree-dropjs';
import {dropinComponents} from './dropincomponent';

@Component({
    selector:'online-payment',
    templateUrl:'onlinePayment.component.html',
    styleUrls:['onlinePayment.component.scss']
})
export class OnlinePaymentComponent{
     onSuccessCallback:any;
     onFailuerCallback:any;
     private cashfree;
     isProd:boolean;
     paymentMethods=dropinComponents;
     selectedPaymentMethod:string[]=[];

    constructor(
                private allService:AllService,
                private logService:LogService
                ){}
    ngOnInit(){
      this.isProd=true;
      this.cashfree =(this.isProd)? new cashfreeProd.Cashfree():new cashfreeSandbox.Cashfree();
       // this.selectedPaymentMethod.push(dropinComponents[0].id)
        this.onSuccessCallback =  (data)=> {
          this.logService.log('OnlinePaymentComponent', 'ngOnInit()','onSuccessCallback()-', data);
              if (data.order && data.order.status == "PAID") {
                alert("order is paid. Call api to verify");
              } 
            };
        this.onFailuerCallback = (data)=> {
          this.logService.error('OnlinePaymentComponent', 'ngOnInit()','onFailuerCallback()-', data);
              alert(data.order.errorText)
            }
    }

    onChangePaymentMethod(index:number,id:string, isChecked:boolean){
      this.logService.log('OnlinePaymentComponent', 'onChangePaymentMethod()','index-'+index,'id-'+id,'isChecked-'+isChecked);
    if(isChecked){
        this.selectedPaymentMethod.push(id)
    }else{
        this.selectedPaymentMethod.splice(index,1)
    }

    }
   
    initialisePayment(payload:CashFreeCreateOrder,IsRenderPayment=false){
      this.logService.log('OnlinePaymentComponent', 'initialisePayment()','payload-'+payload,'IsRenderPayment-'+IsRenderPayment);
      this.getOrderToken(payload,IsRenderPayment);
    }
   private getOrderToken(payload:CashFreeCreateOrder,IsRenderPayment=false){
    this.logService.log('OnlinePaymentComponent', 'getOrderToken()','payload-'+payload,'IsRenderPayment-'+IsRenderPayment);
      this.allService.CashFreeCreatePaymentOrderToken(payload).subscribe(
        data =>{
          this.logService.log('OnlinePaymentComponent','getOrderToken()','onSuccess',data);
          if(data && IsRenderPayment)
          this.render(data.order_token)
        },
        error=>{
          this.logService.error('OnlinePaymentComponent','getOrderToken()','onError',error);
        }
      )
    }
     render(orderToken:string='') {
      this.logService.info('OnlinePaymentComponent','render()','render method trgger','orderToken-'+orderToken);
      this.selectedPaymentMethod=dropinComponents.map(d=> d.id);
      this.logService.log('OnlinePaymentComponent','render()','selectedPaymentMethod-',this.selectedPaymentMethod);
       //   let orderToken = document.getElementById("orderToken").value;
          let parent = document.getElementById("drop_in_container");
          if (orderToken == "") {
            alert("No token specified");
            return
          }
          parent.innerHTML = "";
        //   var checkedValue = [];
        //   var inputElements = document.getElementsByClassName("drops");
        //   for (var i = 0; inputElements[i]; ++i) {
        //     if (inputElements[i].checked) {
        //       checkedValue.push(inputElements[i].value);
              
        //     }
        //   }
          if (this.selectedPaymentMethod.length == 0) {
            alert("No drop in specified");
            return;
          }
        //   var styleElements = document.getElementsByClassName("style-dropin");
           let style = {};
        //   for(var i=0;i<styleElements.length;i++) {
        //   if(styleElements[i].value) {
        //     style[styleElements[i].id] = styleElements[i].value;
        //   } 
        //   }
           
          this.cashfree.initialiseDropin(parent, {
            orderToken: orderToken,
            onSuccess: this.onSuccessCallback,
            onFailure: this.onFailuerCallback,
            components: this.selectedPaymentMethod,
            style: style,
          });
        }
}