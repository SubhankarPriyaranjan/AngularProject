import { OnInit, Component } from '@angular/core';
import { outerTemp } from './CommonSchema';

@Component({
    selector:'outerTerm-conditions',
    moduleId: module.id,
    templateUrl: 'outerTermConditions.component.html',
  
})
export class OuterTermConditionsComponent  implements OnInit{
    IsOuter:boolean;
    header:string;
    content:string;
    ngOnInit(){
        this.IsOuter = true;
        this.header = outerTemp.termHeader;
        this.content =outerTemp.termContent;
    }
 }