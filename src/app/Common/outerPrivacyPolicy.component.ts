import { OnInit, Component } from '@angular/core';
import { outerTemp } from './CommonSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'outerPrivacyPolicy.component.html',
})
export class OuterPrivacyPolicyComponent implements OnInit {
    IsOuter:boolean;
    header:string;
    content:string;
    ngOnInit(){
        this.IsOuter = true;
        this.header = outerTemp.privacyHeader;
        this.content =outerTemp.privacyContent;
    }
}