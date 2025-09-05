import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from './shared.module';
import { OuterRoutingModule } from './outer.routes';

@NgModule({
    imports: [
        CommonModule,
        OuterRoutingModule,
        SharedModule
    ],
    declarations: []
})
export class OuterModule { }
