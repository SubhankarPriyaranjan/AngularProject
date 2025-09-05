import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
@Component({
    selector: 'about-feature-content',
    moduleId: module.id,
    templateUrl: 'AboutFeatureContent.component.html',
})

export class AboutFeatureContentComponent implements OnInit {
    
    @Input() Id: string;
    @Input() header: string;
    @Input() describe: string;
    ngOnInit() {
        
    }
}