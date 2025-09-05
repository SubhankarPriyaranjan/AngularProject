import { Component, OnInit, Input } from '@angular/core';

@Component({
    moduleId: module.id,
    templateUrl: 'outerTemplet.component.html',
    selector:'outer-temp'
})

export class OuterTempletComponent implements OnInit {
    @Input() IsOuter:boolean;
    @Input() header:string;
    @Input() content:string;
    ngOnInit(){

    }
}