import { Component, OnInit } from '@angular/core';
import { careerSchema } from 'app/ViewSchema/CarrerSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'career.component.html'
})

export class CareerComponent implements OnInit {
    career: any;
    ngOnInit() {
        window.scrollTo(0, 0);
        this.career = careerSchema;
    }

}
