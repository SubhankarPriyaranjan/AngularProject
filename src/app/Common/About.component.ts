import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { aboutScema } from './CommonSchema';
import { IAbout } from '../Interfaces/about.interface'
import { FunctionUtils } from 'app/Utils';
import {Meta , Title} from "@angular/platform-browser";

@Component({
    moduleId: module.id,
    templateUrl: 'About.component.html'
})

export class AboutComponent implements OnInit, IAbout {
    aboutDetails: any;
    constructor(
        private titleService: Title,
        private meta: Meta
    ){
        this.titleService.setTitle("Accounting and GST Billing Software | About Smaket");
        // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
        this.meta.updateTag({
            name: 'description', content: "Empower your business with intuitive software designed to streamline financial processes and ensure compliance. Explore Smaket today for efficient management and growth."
        });
    }
    ngOnInit() {
        const self = this;
        self.aboutDetails = aboutScema;
        window.scrollTo(0, 0);
    }
}
