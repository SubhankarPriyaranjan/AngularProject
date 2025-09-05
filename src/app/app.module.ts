import { ErrorHandler, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import {  LocationStrategy, PathLocationStrategy } from '@angular/common';
// import { HashLocationStrategy, LocationStrategy, PathLocationStrategy } from '@angular/common';
//import { BaseRequestOptions } from '@angular/http';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app.routing';
import { AuthGuard, ChildAuthGuard, DeactivateGuard } from './_guards/index';
import { AllService, DataService, PagerService, AdService,LogService, DownloadService, CanonicalService } from './_services/index';
import { FormValidator } from './validators/validators';
import { LoadersCssModule } from 'angular2-loaders-css';
import { TokenInterceptor } from './TokenInterceptor';
import { AsyncPipe } from '../../node_modules/@angular/common';
import { LogPublishersService } from './logger/log-publishers.service';
import { FunctionUtils, AlertUtility } from './Utils';
import { HttpCancelService, HttpCancelInterceptor } from './share';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoaderService } from './services/loader.service';
import { UserIdleModule } from 'angular-user-idle';
import { IdleTime, TimeoutTime, PingTime } from './constants/AllConstrants';
import { SizeDetectorComponent } from './screenSize-detector/sizeDetector.component';
import { ResizeService } from './_services/resize.service';
import { MatSnackBarModule } from '@angular/material'; 
import { CanActiveAuthService } from './_guards/canLoad.guard';
import { PublicComponent } from './layouts/public.component';
import { AdminComponent } from './layouts/admin.component';
import { OuterComponent } from './layouts/outer.component';
import { GlobalErrorHandler } from './_services/globalErrorHandler.service';
import { ReturnPaymentComponent } from './paymentGatway/returnPayment.component';



@NgModule({
    imports: [
        BrowserModule,
        HttpClientModule,
        FormsModule,
        HttpModule,
        AppRoutingModule,
        ReactiveFormsModule,
        LoadersCssModule,
      UserIdleModule.forRoot({idle: IdleTime, timeout: TimeoutTime, ping: PingTime}),
      BrowserAnimationsModule,
      MatSnackBarModule,
    ],
    declarations: [
        AppComponent,
        PublicComponent,
        AdminComponent,
        OuterComponent,
        SizeDetectorComponent,
        ReturnPaymentComponent
    ],
    providers: [
        AuthGuard,
        CanActiveAuthService,
        ChildAuthGuard,
        AllService,
        DataService,
        FormValidator,
        PagerService,
        AdService,
        AsyncPipe,
        DeactivateGuard,
        HttpCancelService,
        AlertUtility,
        LoaderService,
        DownloadService,
        ResizeService,
        CanonicalService,
     { provide: LocationStrategy, useClass: PathLocationStrategy },//HashLocationStrategy -- remove # from url
   //  { provide: LocationStrategy, useClass: HashLocationStrategy },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: TokenInterceptor,
            multi: true
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: HttpCancelInterceptor,
            multi: true,
        },
        {
            provide: ErrorHandler,
             useClass: GlobalErrorHandler
        },
        LogService,
        LogPublishersService,
        FunctionUtils,
      //  IdbService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
