import { Component, OnInit, Input } from '@angular/core';
import { ChartOptions, ChartType } from 'chart.js';
import { Label, SingleDataSet, PluginServiceGlobalRegistrationAndOptions, Color } from 'ng2-charts';
import { dashboardSchema, Chart_Types } from './dashboardScema';
import { Key_Name, Position } from 'app/constants/AllConstrants';
@Component({
  selector: 'doughnut-chart',
  moduleId: module.id,
  templateUrl: 'doughnutChart.component.html'

})
export class doughnutChartComponent implements OnInit {
  @Input() doughnutChartId: number;
   doughtnutChartOptions: ChartOptions;
  @Input() doughnutChartLabels: Label[];
  @Input() doughnutChartData: SingleDataSet;
  doughnutChartType: ChartType;
  doughnutChartPlugins: PluginServiceGlobalRegistrationAndOptions[];
  donutColors: Color[];
  ngOnInit() {
    this.doughtnutChart();
  }
  doughtnutChart() {
    this.doughtnutChartOptions = {
      responsive: true,
      legend: {
        position: 'top',
        labels: {
          fontSize: 10,
          fontColor:'#000',
        }
      }
    }
  //  this.doughnutChartLabels = dashboardSchema.DoughnutChart_Labels;
  //  this.doughnutChartData = dashboardSchema.DoughnutChart_Data;
    let totaldata = 0;
    for (let i = 0; i < this.doughnutChartData.length; i++) {
     // totaldata = totaldata + this.doughnutChartData[i];
    }
    this.doughnutChartType = Chart_Types.Doughnut;
    this.donutColors = [
      {
        backgroundColor: [
          '#1616c5',
          '#00ff00',
          '#33ccff',
          '#ff0000',
          '#ffff99',
          '#660033',
          '#ffa81c',
          '#ffff33',
          '#66ffcc',
          '#9966ff',
          '#cc99ff',
          '#f5e0e0',
        ],
      }
    ];
    this.doughnutChartPlugins = [{
      afterDraw(chart: any) {
        const ctx = chart.ctx;
        let txt1 = '';
        let txt2 = '';
        const txt3 = '%'
        try {
          const check = chart.active ? chart.tooltip._active[0]._datasetIndex : Key_Name.NONE;
          if (check !== Key_Name.NONE) {
            const value1: number = +chart.tooltip._data.datasets[0].data[chart.tooltip._active[0]._index];
            let value2: number = (value1 / totaldata) * 100;
            value2 = Math.round(value2);
            txt1 = value1 + txt3;
            txt2 = chart.tooltip._data.labels[chart.tooltip._active[0]._index];
          } else {
            const value1: number = +chart.tooltip._data.datasets[0].data[0];
            let value2: number = (value1 / totaldata) * 100;
            value2 = Math.round(value2)

            txt1 = value1 + txt3;
            txt2 = chart.tooltip._data.labels[0];
          }
        }
        catch (err) {
          const value1: number = +chart.tooltip._data.datasets[0].data[0];
          let value2: number = (value1 / totaldata) * 100;
          value2 = Math.round(value2);
          txt1 = value1 + txt3;
          txt2 = chart.tooltip._data.labels[0];
        }
        //Get options from the center object in options
        const sidePadding = 60;
        const sidePaddingCalculated = (sidePadding / 100) * (chart.innerRadius * 2)
        ctx.textAlign = Position.CENTER;
        ctx.textBaseline = Position.MIDDLE;
        const centerX = ((chart.chartArea.left + chart.chartArea.right) / 2);
        const centerY = ((chart.chartArea.top + chart.chartArea.bottom) / 2);

        //Get the width of the string and also the width of the element minus 10 to give it 5px side padding

        const stringWidth = ctx.measureText(txt1).width;
        const elementWidth = (chart.innerRadius * 2) - sidePaddingCalculated;

        // Find out how much the font can grow in width.
        const widthRatio = elementWidth / stringWidth;
        const newFontSize = Math.floor(30 * widthRatio);
        const elementHeight = (chart.innerRadius * 2);

        // Pick a new font size so it will not be larger than the height of label.
        const fontSizeToUse = 8;
        ctx.font = fontSizeToUse + dashboardSchema.Chart_Key.FONT;
        ctx.fillStyle = dashboardSchema.Chart_Key.FILL_STYLE;
        ctx.fontSize=fontSizeToUse;
        ctx.fontColor='#000'

        // Draw text in center
        ctx.fillText(txt2, centerX, centerY - 10);
        const fontSizeToUse1 = 10;
        ctx.font = fontSizeToUse1 + dashboardSchema.Chart_Key.FONT;
        ctx.fillText(txt1, centerX, centerY + 10);
      }
    }];
  }
  // events
  doughtnutchartClicked({ event, active }: { event: MouseEvent, active: {}[] }): void {
    //console.log(event, active);

  }

  doughnutchartHovered({ event, active }: { event: MouseEvent, active: {}[] }): void {
    //console.log(event, active);
  }
}
