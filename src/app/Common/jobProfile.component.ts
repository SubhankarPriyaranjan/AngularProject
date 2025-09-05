import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { careerSchema } from 'app/ViewSchema/CarrerSchema';

@Component({
    moduleId: module.id,
    templateUrl: 'jobProfile.component.html'
})

export class JobProfileComponent implements OnInit {
    profileId: number;
    description: string;
    otherdesc: Array<string>;
    responsibilties: Array<string>
    profile: string;
    skillAndQualifiction: Array<string>;
    goodToHave: Array<string>;
    constructor(route: ActivatedRoute) {
        this.profileId = +route.snapshot.params['id'];
    }
    ngOnInit() {
        window.scroll(0, 0);
        this.getDescription(this.profileId);
        this.getProfile(this.profileId);
        this.getResponsibility(this.profileId);
        this.getDesc(this.profileId);
        this.getSkillandQualification(this.profileId);
        this.getToHave(this.profileId);
    }

    private getProfile(val: number) {
        const self = this;
        switch (val) {
            case 1:
                self.profile = careerSchema.WEB_API_DEVLOPER;
                break;
            case 2:
                self.profile = careerSchema.ANGULAR_DEVLOPER;
                break;
            case 3:
                self.profile = careerSchema.ANDROID_DEVLOPER;
                break;
            case 5:
                self.profile = careerSchema.MarketingIntern_DEVLOPER;
                break;
            default:
                self.profile = '';
        }
    }

    private getDescription(val: number) {
        const self = this;
        switch (val) {
            case 1:
                self.description = careerSchema.WEB_HEADER;
                break;
            case 2:
                self.description = careerSchema.ANGULAR_HEADER;
                break;
            case 3:
                self.description = careerSchema.ANDROID_HEADER;
                break;
                case 4:
                    self.description = careerSchema.MarketIntern_HEADER;
                    break;
            default:
                self.description = careerSchema.WEB_HEADER;
        }
    }
    private getDesc(val: number) {
        const self = this;
        switch (val) {
            case 1:
                self.otherdesc = careerSchema.WEB_DESFRIPTION;
                break;
            case 2:
                self.otherdesc = [];
                break;
            case 3:
                self.otherdesc = careerSchema.ANDROID_DESCRIPTION;
                break;
                case 4:
                    self.otherdesc = careerSchema.MarketIntern_DESFRIPTION;
                    break;

            default:
                self.otherdesc = careerSchema.WEB_DESFRIPTION;
        }
    }

    private getResponsibility(val: number) {
        const self = this;
        switch (val) {
            case 1:
                self.responsibilties = careerSchema.WEB_RESPONSE;
                break;
            case 2:
                self.responsibilties = careerSchema.ANGULAR_RESPONSE
                break;
            case 3:
                self.responsibilties = careerSchema.ANDROID_RESPONSE;
                break;
                case 4:
                    self.responsibilties = careerSchema.MarketIntern_RESPONSE;
                    break;

            default:
                self.responsibilties = careerSchema.WEB_RESPONSE;
        }
    }

    private getSkillandQualification(val: number) {
        const self = this;
        switch (val) {
            case 1:
                self.skillAndQualifiction = careerSchema.WEB_SKILLS;
                break;
            case 2:
                self.skillAndQualifiction = careerSchema.ANGULAR_SKILLS;
                break;
            case 3:
                self.skillAndQualifiction = careerSchema.ANDROID_SKILLS;
                break;
                case 4:
                    self.skillAndQualifiction = careerSchema.MarketIntern_SKILLS;
                    break;
            default:
                self.skillAndQualifiction = careerSchema.WEB_SKILLS;
        }
    }

    private getToHave(val: number) {
        const self = this;
        switch (val) {
            case 1:
                self.goodToHave = careerSchema.WEB_TO_HAVE;
                break;
            case 2:
                self.goodToHave = careerSchema.ANGULAR_TO_HAVE;
                break;
            case 3:
                self.goodToHave = careerSchema.ANDROID_TO_HAVE;
                break;
                case 4:
                    self.goodToHave = careerSchema.MarketIntern_TO_HAVE;
                    break;

            default:
                self.goodToHave = careerSchema.WEB_TO_HAVE;
        }
    }
}
