import { Component, OnInit, Input } from '@angular/core';
@Component({
    selector: 'about-strength',
    moduleId: module.id,
    templateUrl: 'AboutStrength.component.html',
})

export class AboutStrengthComponent implements OnInit {
    @Input() header: string;
    @Input() describe: string;
    @Input() imgURL: ImageData;
    ngOnInit() {
    }
}
