import { Component, OnInit, Input } from '@angular/core';

@Component({
    selector: 'job-position',
    moduleId: module.id,
    templateUrl: 'jobPosition.component.html'
})

export class JobPositionComponent implements OnInit {
    profileUrl: string;
    @Input() jobId: number;
    @Input() jobProfile: string;
    @Input() jobExperience: string;
    @Input() jobCode: string;
    @Input() jobDetails: any;
    @Input() jobType: string;
    ngOnInit() {
        this.profileUrl = `/profile/${this.jobId}`
    }

}
