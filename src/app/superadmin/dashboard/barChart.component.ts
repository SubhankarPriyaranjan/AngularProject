import { Component, OnInit, Input } from '@angular/core';
import { ChartOptions, ChartType, ChartDataSets } from 'chart.js';
import { Label, PluginServiceGlobalRegistrationAndOptions, Color } from 'ng2-charts';
import { dashboardSchema, Chart_Types } from './dashboardScema';
@Component({
  selector: 'bar-chart',
  moduleId: module.id,
  templateUrl: 'barChart.component.html'

})
export class barChartComponent implements OnInit {
  barChartOptions: ChartOptions;
  @Input() barChartLabels: Label[];
  barChartType: ChartType;
  barChartLegend: boolean;
  barChartPlugins: PluginServiceGlobalRegistrationAndOptions[];
  @Input() barChartData: ChartDataSets[];
  barChartColors: Color[];
  ngOnInit() {
    this.barChart();
  }
  barChart() {
    this.barChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        yAxes: [
          {
            display: true,
            ticks: {
              fontSize: 10
            }
          }
        ],
        xAxes: [
          {
            display: true,
            ticks: {
              fontSize: 10,
              fontColor:'#000'
            }
          }
        ]
      },
      /*
        plugins: {
          datalabels: {
            anchor: 'end',
            align: 'end',
            font: {
              size: 20,
            }
          }
        },
        */
      legend: {
        position: 'right',
        labels: {
          fontSize: 0,
          fontColor:'#000'
        }
      }
    };
    this.barChartLabels = dashboardSchema.BarChart_Labels;
    this.barChartType = Chart_Types.Bar;
    this.barChartLegend = true;
    this.barChartPlugins = [];

    this.barChartColors = [
      {
        backgroundColor:
          '#1616c5'
      },
      { backgroundColor: '#00ff00' },
      { backgroundColor: '#33ccff' },
      { backgroundColor: '#ff0000' },
      { backgroundColor: '#ffff99' },
      { backgroundColor: '#660033' },
      { backgroundColor: '#ffa81c' },
      { backgroundColor: '#ffff33' },
      { backgroundColor: '#66ffcc' },
      { backgroundColor: '#9966ff' },
      { backgroundColor: '#cc99ff' },
      { backgroundColor: '#f5e0e0' }

    ]
    //   this.barChartData = dashboardSchema.BarChart_Data;
  }
}
