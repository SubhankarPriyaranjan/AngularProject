import { Component } from "@angular/core";
import {Meta , Title} from "@angular/platform-browser";

@Component({
    templateUrl:'RafundPolicy.component.html'
})

export class RefundPolicyComponent{

    constructor(
        private titleService:Title,
        private meta: Meta
        ) {
        this.titleService.setTitle("Accounting and GST Billing Software | Refund and Cancellation");
        // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
        this.meta.updateTag({ name: 'description', content: "Discover hassle-free refunds and cancellation policies for Smaket accounting and GST billing software. Streamline your financial management with confidence. Explore now!" });
    }
    ngOnInit(){
        window.scrollTo(0,0);
        
    }
}