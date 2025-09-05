import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import {  Router } from "@angular/router";
import { currency, Messsage, SubscriptionButtonText, SubscriptionPrice, SubscriptionText, SubscriptionTypes } from "app/constants/AllConstrants";
import { FunctionUtils } from "app/Utils";
import { LogService } from "app/_services";
import { Price } from "./price";

@Component({
    selector:'app-price-new',
    templateUrl:'priceNew.component.html',
    styleUrls:['priceNew.component.scss']
})
export class PriceNewComponent implements OnInit{
    currency:currency;
    model=new Price();
    @Input() IsUpgrade:boolean;
    @Input() subscriptionType:number;
    @Input() IsFreeTrail:boolean;
    @Input() IsRenew:boolean;
    @Input() IsLogin:boolean;
    @Output() onSelectPackage:EventEmitter<Price>=new EventEmitter<Price>();

    Subscriptions:any;
    SubscriptionTypes:any;
    SubscriptionPrice:any;

   
    ngOnInit(){
        this.currency=FunctionUtils.getCurrency();
        this.Subscriptions=SubscriptionText;
        this.SubscriptionTypes=SubscriptionTypes;
        this.SubscriptionPrice=SubscriptionPrice;
    }
    constructor(
        private logService:LogService,
        private router:Router
    ){

    }
    calculatePriceByMonth(baseAmount:number=SubscriptionPrice.Basic,activationTimeInMonth=12){
        const GST_PER=18;
        const totalBaseAmount=baseAmount*activationTimeInMonth;
        return (totalBaseAmount + ((totalBaseAmount  * GST_PER)/100))
    }
    onClickEnroll(data,activationTimeInMonth=12,IsFreeTrail=false) {
        this.model=new Price();
        this.model.subscriptionId = +data.id;
        this.model.IsSelectPackage = true;
        this.model.activationTimeInMonth=activationTimeInMonth;
        this.model.IsRenew=(this.subscriptionType != null && this.subscriptionType === this.model.subscriptionId)?this.IsRenew:false;
       
        switch(this.model.subscriptionId){
            case SubscriptionTypes.Basic:{
                this.model.SubscriptionText=SubscriptionText.Basic;
                this.model.SubscriptionPrice=SubscriptionPrice.Basic;
                this.model.PayAmount=this.calculatePriceByMonth(SubscriptionPrice.Basic,activationTimeInMonth);
                this.model.activatedMessage=Messsage.AccountActivatedMessage +activationTimeInMonth + ' month';
                break;
            }
            case SubscriptionTypes.Premium:{
                this.model.SubscriptionText=SubscriptionText.Premium;
                this.model.SubscriptionPrice=SubscriptionPrice.Premium;
                this.model.PayAmount=this.calculatePriceByMonth(SubscriptionPrice.Premium,activationTimeInMonth);
                this.model.activatedMessage=Messsage.AccountActivatedMessage +activationTimeInMonth + ' month';
                break;
            }
            case SubscriptionTypes.Gold:{
                this.model.SubscriptionText=SubscriptionText.Gold;
                this.model.SubscriptionPrice=SubscriptionPrice.Gold;
                this.model.activatedMessage=Messsage.AccountActivatedMessage +activationTimeInMonth + ' month';
                this.model.PayAmount=this.calculatePriceByMonth(SubscriptionPrice.Gold,activationTimeInMonth);
                break;
            }
       
            default:{
                this.model.SubscriptionText=SubscriptionText.Basic;
                this.model.SubscriptionPrice=SubscriptionPrice.Basic;
                this.model.activatedMessage=Messsage.AccountActivatedMessage +activationTimeInMonth + ' month';
                this.model.PayAmount=this.calculatePriceByMonth(SubscriptionPrice.Basic,activationTimeInMonth);
                break;
            }
        }
        if(IsFreeTrail){
            this.model.IsFreeTrail=true;
          //  this.model.SubscriptionText=SubscriptionText.FreeTrail;
            this.model.SubscriptionPrice=0;
            this.model.activatedMessage=Messsage.AccountActivatedMessage +activationTimeInMonth + ' month';
            this.model.PayAmount=0;
        }
        this.onSelectPackage.emit(this.model);
        this.logService.log('PriceComponent','onClickEnroll()','package details-',this.model);
      //  if(this.router.url !='/organization')
      //  this.router.navigateByUrl("/organization");
    }
    onclickContactUs(){
        this.router.navigateByUrl("/contact");
    }
    askdemoRoute(){
        this.router.navigateByUrl("/askDemo");
    }
    IsSubscriptionDisable(selectedPackageType:number){
   
        //  console.log('PriceComponent','IsSubscriptionDisable()','selectedPackageType-',selectedPackageType,'subscriptionType-',this.subscriptionType,'IsRenew-',this.IsRenew)
          if(this.IsRenew && this.subscriptionType == selectedPackageType){
              return false;  
          }else
          return (!this.IsFreeTrail && this.subscriptionType >= selectedPackageType )
      }

      subscriptionButtonText(selectedPackageType:number){
        //    console.log('PriceComponent','subscriptionButtonText()','selectedPackageType-',selectedPackageType,'subscriptionType-',this.subscriptionType,'IsRenew-',this.IsRenew,'IsUpgrade-',this.IsUpgrade)
            if(this.subscriptionType == null || this.IsFreeTrail) return SubscriptionButtonText.Enroll_Now;
            if(selectedPackageType === this.subscriptionType && this.IsRenew) return SubscriptionButtonText.Renew;
            if(this.IsUpgrade) return SubscriptionButtonText.Upgrade;
        }
   
}