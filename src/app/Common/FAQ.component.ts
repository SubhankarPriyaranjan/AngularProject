import { Component, OnInit } from '@angular/core';
import { outerTemp } from './CommonSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'FAQ.component.html'
})
export class FAQComponent implements OnInit {
    IsOuter:boolean;
    header:string;
    content:string;
    ngOnInit(){
        this.IsOuter = false;
        this.header = outerTemp.faqHeader;
        this.content =outerTemp.faqContent;
    }
 }