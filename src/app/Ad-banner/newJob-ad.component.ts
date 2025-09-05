import { Component, Input, OnInit } from '@angular/core';

import { AdComponent } from './index';
import { careerSchema } from 'app/ViewSchema/CarrerSchema';

@Component({
  template: `
  <!--
  <button type="button" class="close ad-banner-close" (click)="removeComponent()">
  <span ><i class="fa fa-close" style="font-size:24px"></i></span></button>
  -->
  <div class="job-ad">
  <div class="ad-header">
  <h3 >WE ARE HIRING..!!</h3>
                </div>
    <div class="ad-content">
    <!--
    <h4>Current Openings</h4>
      <h5>{{data.headline}}</h5>

      {{data.body}}
      -->

      <div class="jobs" style="max-height:300px;overflow-y:scroll;overflow-x:hidden;">
      <job-position [jobId]='career.MarketingIntern.jobId' [jobProfile]='career.MarketingIntern.jobProfile'
      [jobExperience]='career.MarketingIntern.jobExperience' [jobCode]='career.MarketingIntern.jobCode'
      [jobDetails]='career.MarketingIntern.jobPlace' [jobType]='career.MarketingIntern.jobType'>
  </job-position>
      <job-position [jobId]='career.WEB.jobId' [jobProfile]='career.WEB.jobProfile'
      [jobExperience]='career.WEB.jobExperience' [jobCode]='career.WEB.jobCode'
      [jobDetails]='career.WEB.jobPlace' [jobType]='career.WEB.jobType'>
  </job-position>
  <job-position [jobId]='career.Angular.jobId' [jobProfile]='career.Angular.jobProfile'
      [jobExperience]='career.Angular.jobExperience' [jobCode]='career.Angular.jobCode'
      [jobDetails]='career.Angular.jobPlace' [jobType]='career.Angular.jobType'>
  </job-position>
  <job-position [jobId]='career.Android.jobId' [jobProfile]='career.Android.jobProfile'
      [jobExperience]='career.Android.jobExperience' [jobCode]='career.Android.jobCode'
      [jobDetails]='career.Android.jobPlace' [jobType]='career.Android.jobType'>
  </job-position>
 


  </div>
    </div>
    <div class="ad-footer">
    <p>Thanks for checking out our job openings. See something that interests you?Apply at
    <strong>
     <a href="mailto:career@smaketsolutions.com" title="career@smaketsolutions.com">career@smaketsolutions.com</a>
     </strong></p>
    </div>
    </div>
  `
})
export class NewJobAdComponent implements AdComponent,OnInit {
  @Input() data: any;
  career: any;
  ngOnInit() {
    this.career = careerSchema;
}

}
