import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  FormGroupDirective,
  ReactiveFormsModule,
} from '@angular/forms';
import { EmailUS } from '../_models/index';
import { FormValidator } from '../validators/validators';
import { AllService, DataService, LogService } from '../_services/index';
import { throwError } from 'rxjs';
import { AlertUtility } from 'app/Utils';
import { IdbService } from 'app/_services/idb.service';
import { ActivatedRoute, Router } from '@angular/router';
import {Meta , Title} from "@angular/platform-browser";

@Component({
  moduleId: module.id,
  templateUrl: 'contact.component.html',
})
export class ContactComponent implements OnInit {
  model = new EmailUS();
  form: FormGroup;
  IsLoading: boolean;
  alertUtility = new AlertUtility();
  constructor(
    private Formvalidate: FormValidator,
    public commonService: AllService,
    public formBuilder: FormBuilder,
    private logService: LogService,
    public dataserve: DataService,
    private router: Router,
    private activedRouter: ActivatedRoute,
    private titleService:Title,
    private meta: Meta
   // private idbService: IdbService
  ) {
    this.titleService.setTitle("Contact Smaket | Accounting and GST Billing Software");
    // this.meta.updateTag({ name: 'keywords', content: 'Title-1 here' });
    this.meta.updateTag({
        name: 'description', content: "Streamline your finances with our comprehensive Accounting and GST Billing Software. Contact us now for efficient bookkeeping and seamless tax compliance."});
  }

  buildForm() {
    this.form = this.formBuilder.group({
      Name: ['', Validators.required, this.Formvalidate.nameValidator()],
      OrgName: [''],
      Phone: ['', Validators.required, this.Formvalidate.mobileValidator()],
      EmailId: ['', Validators.required, this.Formvalidate.emailValidation()],
      Message: [''],
    });
  }
  ngOnInit() {
    window.scrollTo(0, 0);
    this.buildForm();
    this.IsLoading = false;
    this.dataserve.IsContactUsRequest = false;
  }
  SendEmailToUs() {
    this.logService.log(
      'ContactComponent',
      'SendEmailToUs()',
      'onSubmit-',
      this.model
    );
    this.IsLoading = true;
    this.commonService.sendEmail(this.model).subscribe(
      (data) => {
        this.logService.log(
          'ContactComponent',
          'SendEmailToUs()',
          'onSuccess-',
          data
        );
        // alert('Thank you for contacting us.');
        // this.alertUtility.successAlert('Thank you for contacting us.');
        this.dataserve.IsContactUsRequest = true;
        this.router.navigate(['../thankYou'], { relativeTo: this.activedRouter });
        this.form.reset();
        this.setDefaultValue();
        this.IsLoading = false;
        return true;
      },
      (error) => {
        //  console.log(error)
        this.logService.log(
          'ContactComponent',
          'SendEmailToUs()',
          'onError-',
          error
        );
        this.IsLoading = false;
        this.alertUtility.errorAlert(error.status);
    // const obj = {name: 'testSuraj', salary: '123', age: '23'};
    //    this.idbService.addData('ContactStore', this.model).then(() => {
    //      this.idbService.backgroundSync('ContactStore');
   //     });
    //  alert(error.message);
        return throwError(error);
      }
    );
  }
  setDefaultValue() {
    this.model = new EmailUS();
  }
}
