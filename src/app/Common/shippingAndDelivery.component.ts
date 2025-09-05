import { Component, OnInit } from '@angular/core';
import { outerTemp } from './CommonSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'shippingAndDelivery.component.html'
})
export class ShippingAndDelivery  implements OnInit{
    IsOuter:boolean;
    header:string;
    content:string;
    ngOnInit(){
        window.scrollTo(0, 0);
        this.IsOuter = false;
        this.header = outerTemp.shippingAndDeliveryHeader;
        this.content =outerTemp.shippingAndDeliveryContent;
    }
 }