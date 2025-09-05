import { Component,  Input, OnInit } from '@angular/core';
import { currency } from 'app/constants/AllConstrants';
import { FunctionUtils } from 'app/Utils';
@Component({
    selector: 'dashboard-chart-details',
    moduleId: module.id,
    templateUrl: 'dashboardChartDetails.component.html'

})
export class dashboardChartDetailsComponent implements OnInit{
@Input() chartCardheader:string;
@Input() totalBalance: number;
@Input() collectionBalance: number;
@Input() creditBalance: number;
@Input() businessBalance: number;
@Input() doughnutChartLabels:any;
@Input() doughnutChartData:any;
@Input() barChartLabels:any;
@Input() barChartData:any;

    currency: currency;
ngOnInit(){
    this.currency = FunctionUtils.getCurrency(); 
}
}
