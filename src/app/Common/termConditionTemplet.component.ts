import {  Component } from '@angular/core';
import {Meta , Title} from "@angular/platform-browser";

@Component({
    moduleId: module.id,
    selector:'termConditionTemplet',
    templateUrl: 'termConditionTemplet.component.html',
})
export class TermConditionTempletComponent {
    constructor(
        private titleService:Title,
        private meta: Meta
        ) {
        this.titleService.setTitle("Accounting and GST Billing Software Term and Conditions");
        // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
        this.meta.updateTag({
            name: 'description', content: "Explore Smaket accounting and GST billing software terms and conditions for comprehensive guidelines on usage, compliance, and responsibilities. Simplify your financial management."});
    }
  
}