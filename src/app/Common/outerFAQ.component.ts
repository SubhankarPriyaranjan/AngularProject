import { OnInit, Component } from '@angular/core';
import { outerTemp } from './CommonSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'outerFAQ.component.html',
})
export class OuterFAQComponent implements OnInit {
    IsOuter:boolean;
    header:string;
    content:string;
    ngOnInit(){
        this.IsOuter = true;
        this.header = outerTemp.faqHeader;
        this.content =outerTemp.faqContent;
        
    }
}