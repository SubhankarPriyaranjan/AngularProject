import { Component, OnInit, ViewEncapsulation, Input, Output, EventEmitter, Injectable } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NativeDateAdapter, DateAdapter,
 MAT_DATE_FORMATS } from '@angular/material';
import { formatDate } from '@angular/common';

export const PICK_FORMATS = {
  parse: {dateInput: {month: 'short', year: 'numeric', day: 'numeric'}},
  display: {
      dateInput: 'input',
      monthYearLabel: {year: 'numeric', month: 'short'},
      dateA11yLabel: {year: 'numeric', month: 'long', day: 'numeric'},
      monthYearA11yLabel: {year: 'numeric', month: 'long'}
  }
};
@Injectable()
export class PickDateAdapter extends NativeDateAdapter {
  format(date: Date, displayFormat: Object): string {
      if (displayFormat === 'input') {
          return formatDate(date,'dd-MMM-yyyy',this.locale);;
      } else {
          return date.toDateString();
      }
  }
}

@Component({
  selector: 'app-datepicker',
  templateUrl: 'datepicker.component.html',
  styleUrls: ['datepicker.component.css'],
  encapsulation: ViewEncapsulation.None,
  providers: [
    {provide: DateAdapter, useClass: PickDateAdapter},
    {provide: MAT_DATE_FORMATS, useValue: PICK_FORMATS}
]
})

export class DatepickerComponent implements OnInit {
  @Input() startDate:Date = null;
  @Input() minDate:Date = null;
  @Input() maxDate:Date = null;
  @Input() date : any = null;
  @Input() IsDisabled:boolean =false;
  @Output() dateChangeEmitter = new EventEmitter();
  @Output() dateClassEmitter = new EventEmitter();
  constructor() { }
  
  ngOnInit() {
    //this.startDate = new Date(2020,1,1);
    //this.minDate = new Date(2018, 0, 1);
   // this.maxDate = new Date(2021,0,1)
  }
  /*
  dateFilter: (date: Date | null) => boolean =
  (date: Date | null) => {
    const day = date.getDay();
    return day !== 0 && day !== 6;
    //0 means sunday
    //6 means saturday
}
*/
onDateChange(data){
  this.dateChangeEmitter.emit(data.target.value);
}
dateClass = (d: Date) => {
  /*
  const date = d.getDay();
  // Highlight saturday and sunday.
  return (date === 0) ? 'highlight-dates' : undefined;
  */
}
}
