import { Component, OnInit, Input } from '@angular/core';
@Component({
    selector: 'dashboard-header-card',
    moduleId: module.id,
    templateUrl: 'dashboardStatusCard.component.html'

})
export class dashboardStatusCardComponent{
    @Input() StatusPercentage: any;
    @Input() Heading: string;
    @Input() Body: string;
    @Input() CardCssColor: string;
    @Input() SubHeading: any;
    

}
