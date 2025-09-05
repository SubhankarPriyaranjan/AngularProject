import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ContactComponent, AboutComponent, TermPrivacyPolicyComponent, TermConditionsComponent, PrivacyPolicyComponent, FAQComponent, OrgDetailsForm} from 'app/Common';
import { OuterFAQComponent } from 'app/Common/outerFAQ.component';
import { OuterTermConditionsComponent } from 'app/Common/outerTermConditions.component';
import { OuterPrivacyPolicyComponent } from 'app/Common/outerPrivacyPolicy.component';
import { SaleOrderComponent } from 'app/feature';
import { BlogsComponent } from 'app/blog';
import { NotifyPaymentComponent } from 'app/paymentGatway/notifyPayment.component';
// import { ReturnPaymentComponent } from 'app/paymentGatway/returnpayment.component';


const OUTER_ROUTES: Routes = [
    { path: '', redirectTo: 'contactUs', pathMatch: 'full' },
    { path: 'contactUs', component: ContactComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'aboutUs', pathMatch: 'full' },
    { path: 'aboutUs', component: AboutComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'faq', pathMatch: 'full' },
    { path: 'faq', component: FAQComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'termConditions', pathMatch: 'full' },
    { path: 'termConditions', component: TermConditionsComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'privacyPolicy', pathMatch: 'full' },
    { path: 'privacyPolicy', component: PrivacyPolicyComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'termPrivacyPolicy', pathMatch: 'full' },
    { path: 'termPrivacyPolicy', component: TermPrivacyPolicyComponent },
    { path: '', redirectTo: 'termConditionsContent', pathMatch: 'full' },
    { path: 'termConditionsContent', component: OuterTermConditionsComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'privacyPolicyContent', pathMatch: 'full' },
    { path: 'privacyPolicyContent', component: OuterPrivacyPolicyComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'faqContent', pathMatch: 'full' },
    { path: 'faqContent', component: OuterFAQComponent },
    { path: '', redirectTo: 'saleOrder', pathMatch: 'full' },
    { path: 'saleOrder', component: SaleOrderComponent },
    { path: '', redirectTo: 'blog', pathMatch: 'full' },
    { path: 'blog', component: BlogsComponent },
    { path: '', redirectTo: 'saleOrder', pathMatch: 'full' },
    { path: 'saleOrder', component: SaleOrderComponent },
    { path: '', redirectTo: 'notifyPaymentUrl', pathMatch: 'full' },
    { path: 'notifyPaymentUrl', component: NotifyPaymentComponent },
    { path: '', redirectTo: 'orgDetailsForm', pathMatch: 'full' },
    { path: 'orgDetailsForm', component: OrgDetailsForm },
    // { path: '', redirectTo: 'returnPaymentUrl', pathMatch: 'full' },
    // { path: 'returnPaymentUrl', component: ReturnPaymentComponent },
];
@NgModule({
    imports: [RouterModule.forChild(OUTER_ROUTES)],
    exports: [RouterModule]
})

export class OuterRoutingModule { }

