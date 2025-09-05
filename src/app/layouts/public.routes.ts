import { NgModule } from '@angular/core';
import { RegisterComponent } from '../register';
import { OrganizationComponent } from '../organization';
import { LoginComponent } from '../login';
import { AboutComponent, ContactComponent, CareerComponent, JobProfileComponent, AskDemoComponent, forgotPasswordComponent, resetPasswordComponent, PrivacyPolicyComponent, TermConditionsComponent, FAQComponent, ServiceComponent, RefundPolicyComponent, ThankYou} from '../Common';
import { HomeComponent, SmaketFaqComponent, WhoIsItComponent, WhySmaketComponent } from '../home/index';
import { Routes, RouterModule } from '@angular/router';
import { HomeUser } from 'app/homeuser';
import { SignUpComponent } from 'app/signUp/signUp.component';
import { ServicesComponent } from 'app/Common/services.component';
import { BlogsComponent } from 'app/blog';
import { PriceNewComponent } from 'app/price';
import { ShippingAndDelivery } from 'app/Common/shippingAndDelivery.component';
import { DeleteOrganizationComponent } from 'app/Common/DeleteOrganization.component';


const PUBLIC_ROUTES: Routes = [
    // { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', redirectTo: '', pathMatch: 'full' },
    { path: 'refundPolicy', redirectTo: 'refundandcancellation', pathMatch: 'full' },
   
    { path: '', component: HomeComponent},
    { path: 'home', component: HomeComponent, pathMatch: 'full' },
    { path: '', redirectTo: 'organization', pathMatch: 'full' },
    { path: 'organization', component: OrganizationComponent },
    { path: '', redirectTo: 'organization/:id', pathMatch: 'full' },
    { path: 'organization/:id', component: OrganizationComponent },
    { path: '', redirectTo: 'register', pathMatch: 'full' },
    { path: 'register', component: RegisterComponent },
    // { path: '', redirectTo: 'login', pathMatch: 'full' },
   // { path: 'login', component: LoginComponent },
    { path: '', redirectTo: 'about', pathMatch: 'full' },
    { path: 'about', component: AboutComponent },
    { path: '', redirectTo: 'contact', pathMatch: 'full' },
    { path: 'contact', component: ContactComponent },
    { path: '', redirectTo: 'career', pathMatch: 'full' },
    { path: 'career', component: CareerComponent },
    { path: '', redirectTo: 'career', pathMatch: 'full' },
    { path: 'career', component: CareerComponent },
    { path: '', redirectTo: 'profile/:id', pathMatch: 'full' },
    { path: 'profile/:id', component: JobProfileComponent },
    { path: '', redirectTo: 'homeuser', pathMatch: 'full' },
    { path: 'homeuser', component: HomeUser },
    { path: '', redirectTo: 'ValidateNewUser', pathMatch: 'full' },
    { path: 'ValidateNewUser', component: HomeUser },
    { path: '', redirectTo: 'askDemo', pathMatch: 'full' },
    { path: 'askDemo', component: AskDemoComponent },
    { path: '', redirectTo: 'forgotPassword', pathMatch: 'full' },
    { path: 'forgotPassword', component: forgotPasswordComponent },
    { path: '', redirectTo: 'deleteOrganization', pathMatch: 'full' },
    { path: 'deleteOrganization', component: DeleteOrganizationComponent },
    { path: '', redirectTo: 'resetPassword', pathMatch: 'full' },
    { path: 'resetpassword', component: resetPasswordComponent },
    { path: '', redirectTo: 'privacyPolicy', pathMatch: 'full' },
    { path: 'privacyPolicy', component: PrivacyPolicyComponent },
    // { path: '', redirectTo: 'refundandcancellation', pathMatch: 'full' },
    // { path: 'refundandcancellation', component: RefundPolicyComponent },
    { path: '', redirectTo: 'shipandelivery', pathMatch: 'full' },
    { path: 'shipandelivery', component: ShippingAndDelivery },
    { path: '', redirectTo: 'termConditions', pathMatch: 'full' },
    { path: 'termConditions', component: TermConditionsComponent },
  //  { path: '', redirectTo: 'faq', pathMatch: 'full' },
  //  { path: 'faq', component: FAQComponent },
    { path: '', redirectTo: 'services', pathMatch: 'full' },
    { path: 'services', component: ServiceComponent },
    { path: '', redirectTo: 'signUp', pathMatch: 'full' },
    { path: 'signUp', component: SignUpComponent },
    { path: '', redirectTo: 'price', pathMatch: 'full' },
    { path: 'price', component: PriceNewComponent },
    { path: '', redirectTo: 'pubServices', pathMatch: 'full' },
    { path: 'pubServices', component: ServicesComponent },
    { path: '', redirectTo: 'blog', pathMatch: 'full' },
    { path: 'blog', component: BlogsComponent },
    { path: '', redirectTo: 'whySmaket', pathMatch: 'full' },
    { path: 'whySmaket', component: WhySmaketComponent },
    { path: '', redirectTo: 'whoIsIt', pathMatch: 'full' },
    { path: 'whoIsIt', component: WhoIsItComponent },
    { path: '', redirectTo: 'faq', pathMatch: 'full' },
    { path: 'faq', component: SmaketFaqComponent },
    { path: '', redirectTo: 'refundandcancellation', pathMatch: 'full' },
    { path: 'refundandcancellation', component: RefundPolicyComponent },
    { path: '', redirectTo: 'thankYou', pathMatch: 'full' },
    { path: 'thankYou', component: ThankYou },
    // {path: '**', component: HomeComponent, pathMatch: 'full'}
];
@NgModule({
    imports: [RouterModule.forChild(PUBLIC_ROUTES)],
    exports: [RouterModule]
})

export class PublicRoutingModule { }

