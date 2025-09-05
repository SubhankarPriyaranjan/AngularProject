import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent, SmaketFaqComponent, WhoIsItComponent, WhySmaketComponent } from 'app/home';
import { PublicRoutingModule } from './public.routes';
import { RegisterComponent } from '../register';
import { OrganizationComponent } from '../organization';
import { LoginComponent } from '../login';
import {  CareerComponent, JobProfileComponent, JobPositionComponent, AskDemoComponent, forgotPasswordComponent, resetPasswordComponent, ServiceComponent, RefundPolicyComponent , ThankYou} from '../Common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeUser } from 'app/homeuser';
import { LoggerComponent } from 'app/logger';
import { SharedModule } from './shared.module';
import { AdDirective } from 'app/Ad-banner/ad.directive';
import { NewJobAdComponent } from 'app/Ad-banner/newJob-ad.component';
import { SignUpComponent } from 'app/signUp/signUp.component';
import { ServicesComponent } from 'app/Common/services.component';
import { DeleteOrganizationComponent } from 'app/Common/DeleteOrganization.component';


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,  
        PublicRoutingModule,
        SharedModule
    ],
    declarations: [HomeComponent, RegisterComponent, OrganizationComponent, LoginComponent,
        CareerComponent, JobProfileComponent, HomeUser,
      //  AdBannerComponent,
        NewJobAdComponent,
        AdDirective,
        JobPositionComponent,
        LoggerComponent,
        AskDemoComponent,
        forgotPasswordComponent,
        resetPasswordComponent,
        ServiceComponent,
        SignUpComponent,
        ServicesComponent,
        WhySmaketComponent,
        WhoIsItComponent,
        SmaketFaqComponent,
        RefundPolicyComponent, 
        ThankYou,
        DeleteOrganizationComponent
    ],
  //  entryComponents: [NewJobAdComponent],
})
export class PublicModule { }
