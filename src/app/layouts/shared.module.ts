import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DigitOnlyDirective, LongPressDirective } from 'app/directives';
import { ContactComponent, AboutComponent, AboutStrengthComponent, AboutFeatureContentComponent, TermPrivacyPolicyComponent, OuterPrivacyPolicyComponent, OuterFAQComponent, PrivacyPolicyComponent, FAQComponent, TermConditionsComponent, TermConditionTempletComponent, PrivacyPolicyTempletComponent, OrgDetailsForm } from 'app/Common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SortPipe } from 'app/pipes';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { DatepickerComponent } from 'app/datePicker/datepicker.component';
import { OuterTempletComponent } from 'app/Common/outerTemplet.component';
import { OuterTermConditionsComponent } from 'app/Common/outerTermConditions.component';
import { SaleOrderComponent } from 'app/feature';
import { MatExpansionModule } from '@angular/material/expansion'; 
import { BlogsComponent } from 'app/blog';
import { SignInComponent } from 'app/sign-in/sign-in.component';
// import { MatTableModule } from '@angular/material/table';
// import { MatListModule } from '@angular/material/list';
// import { MatButtonModule } from '@angular/material/button';
import { NotifyPaymentComponent } from 'app/paymentGatway/notifyPayment.component';
// import { ReturnPaymentComponent } from 'app/paymentGatway/returnpayment.component';
import { OnlinePaymentComponent } from 'app/paymentGatway/onlinePayment.component';
import { PriceComponent, PriceNewComponent } from 'app/price';
import { ShippingAndDelivery } from 'app/Common/shippingAndDelivery.component';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
     MatInputModule,
      MatNativeDateModule,
      MatIconModule, 
  ],
  declarations: [
    DigitOnlyDirective,
    LongPressDirective,
    ContactComponent,
    AboutComponent,
    AboutStrengthComponent,
    AboutFeatureContentComponent,
    SortPipe,
    DatepickerComponent,
    TermPrivacyPolicyComponent,
    OuterTempletComponent,
    OuterTermConditionsComponent,
    OuterFAQComponent,
    OuterPrivacyPolicyComponent,
    PrivacyPolicyComponent,
    ShippingAndDelivery,
    FAQComponent,
    TermConditionsComponent,
    TermConditionTempletComponent,
    PrivacyPolicyTempletComponent,
    SaleOrderComponent,
    BlogsComponent,
    NotifyPaymentComponent,
    // ReturnPaymentComponent,
    OnlinePaymentComponent,
    PriceComponent,
    SignInComponent,
    PriceNewComponent,
    OrgDetailsForm
  ],
  providers:[SortPipe],
  exports: [
    DigitOnlyDirective,
    LongPressDirective,
    ContactComponent,
    AboutComponent,
    AboutStrengthComponent,
    AboutFeatureContentComponent,
    SortPipe,
    MatDatepickerModule,
     MatInputModule,
      MatNativeDateModule,
      MatFormFieldModule,
      MatIconModule,
      DatepickerComponent,
      TermPrivacyPolicyComponent,
      OuterTempletComponent,
      OuterTermConditionsComponent,
      OuterFAQComponent,
      OuterPrivacyPolicyComponent,
      PrivacyPolicyComponent,
      FAQComponent,
      TermConditionsComponent,
      SaleOrderComponent,
      OnlinePaymentComponent,
      MatExpansionModule,
      BlogsComponent,
      SignInComponent,
      PriceComponent,
      PriceNewComponent,
      OrgDetailsForm

  ]

})
export class SharedModule { }