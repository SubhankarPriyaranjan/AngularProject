import { Component, OnInit } from '@angular/core';
import { outerTemp } from './CommonSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'termConditions.component.html'
})
export class TermConditionsComponent implements OnInit{ 
    IsOuter:boolean;
    header:string;
    content:string;
    ngOnInit(){
        this.IsOuter = false;
        this.header = outerTemp.termHeader;
        this.content =outerTemp.termContent;
    }
}