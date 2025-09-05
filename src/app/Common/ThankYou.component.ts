import { Component, OnInit } from '@angular/core';
import { DataService } from 'app/_services';
import { PostPaymentDetails } from 'app/paymentGatway/payment';

@Component({
    moduleId: module.id,
    templateUrl: 'ThankYou.component.html',
    styleUrls:['bookDemo.component.scss']
})

export class ThankYou implements OnInit {
    paymentResponseDetails: PostPaymentDetails;
    IsDemoRequest :boolean ;
    IsContactUsRequest :boolean ;
    IsFreeTrail :boolean ;
    IsOrderPaid :boolean ;
    constructor(
        
        public dataserve: DataService,

    ){}
    ngOnInit() {
        // this.IsDemoRequest = true;
        // this.paymentResponseDetails = new PostPaymentDetails();
        // if (this.dataserve.productDetailObj) {
        //     this.IsDemoRequest = false;
        //     console.log("data check 0438 209 0",this.IsDemoRequest)
        //     this.paymentResponseDetails = this.dataserve.subscriptionPaymentData;
        //     this.IsFreeTrail = this.paymentResponseDetails.FreeTrial
        //     this.IsOrderPaid = this.paymentResponseDetails.FreeTrial
        // }
        this.IsDemoRequest = this.dataserve.IsDemoRequest;
        this.IsContactUsRequest = this.dataserve.IsContactUsRequest;
        // console.log("data check 0438 209 1",this.IsDemoRequest)
        // this.dataserve.subscriptionPaymentData = new PostPaymentDetails();   
        var cmPixel = document.createElement('img');
        cmPixel.src = "//www.clkmg.com/api/a/pixel/?uid=176983&ref=smaket&lock=205507";
         console.log("data check 0438 209 1",cmPixel.src)
        window.scrollTo(0, 0);
        // let d = new Date();
        // alert("Today's date is " + d);
    }

}