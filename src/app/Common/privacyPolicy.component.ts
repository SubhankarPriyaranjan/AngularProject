import { Component, OnInit } from '@angular/core';
import { outerTemp } from './CommonSchema';
import {Meta , Title} from "@angular/platform-browser";

@Component({
    moduleId: module.id,
    templateUrl: 'privacyPolicy.component.html'
})
export class PrivacyPolicyComponent  implements OnInit{
    IsOuter:boolean;
    header:string;
    content:string;
    constructor(
        private titleService: Title,
        private meta: Meta
    ){
        this.titleService.setTitle("Accounting and GST Billing Software | Privacy Policy | Smaket");
        // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
        this.meta.updateTag({
            name: 'description', content: "Discover how our Accounting and GST Billing Software safeguards your privacy with our comprehensive Privacy Policy. Learn about the measures we take to protect your data and ensure confidentiality. "
        });
    }
    ngOnInit(){
        window.scrollTo(0, 0);
        this.IsOuter = false;
        this.header = outerTemp.privacyHeader;
        this.content =outerTemp.privacyContent;
    }
 }