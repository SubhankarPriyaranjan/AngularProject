import { Component, OnInit, ViewChild } from '@angular/core';
import {  LoginData, CustomerDetails } from 'app/_models';
import { PagerService, AllService, LogService } from 'app/_services';
import { throwError } from 'rxjs';
import {  map } from 'underscore';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name,  PageNo, currency } from 'app/constants/AllConstrants'
import { SortPipe } from 'app/pipes';
import { AddCustomerComponent } from './addCustomer.component';

@Component({
    moduleId: module.id,
    templateUrl: 'customerManagment.component.html'
})

export class CustomerManagmentComponent implements OnInit {
    @ViewChild('addCustomerEleRef',{ static: true }) addCustomerEleRef: AddCustomerComponent;
    pager: any = {};
    isLoading: boolean;
    customerDetails: CustomerDetails[] = [];
    filtercustomerDetails: CustomerDetails[] = [];
    pagedItems: CustomerDetails[];
    selectedId: string;
    message: any;
    logdata = new LoginData();
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    CustomersData: any[] = [];
    searchText: any;
    mPageNo: number;
    currency:currency;
    setInterVar: any;
    IsSearchCustomer: any;

    constructor(
        private allservice: AllService,
        private pagerService: PagerService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private sortPipe: SortPipe,
    ) {
    }

    ngOnInit(): void {
        this.mPageNo = PageNo;
        this.currency = FunctionUtils.getCurrency();
        this.isLoading = true;
        this.message = '';
        this.GetCustomerDetails();
    }

    openCustomerModel(){
        this.addCustomerEleRef.openCustomerModel();
    }
    GetCustomerDetails() {
        this.message = this.stringUtility.loadingMessage;
        this.isLoading = true;
        
        this.allservice.SearchCustomerUserMgnt().subscribe(
            data => {
                if (data.length > 0) {
                    this.logService.log('CustomerManagmentComponent','GetCustomerDetails()','response-',data)
                    const proarry = [];        
                    map(data,item => {
                        if (item) {
                            proarry.push(new CustomerDetails(item));
                        }
                    });
                  
                    this.customerDetails = [...this.customerDetails, ...proarry];
                    this.logService.log('CustomerManagmentComponent','GetCustomerDetails()','customer Details-',this.customerDetails)
                    if(!this.IsSearchCustomer){
                        this.filtercustomerDetails = [...this.customerDetails];
                        const pageNo = this.pager.currentPage || 1;
                        this.setPage(pageNo);
                        }
                   
                  this.message ='';
                } else {
                    this.logService.warn('CustomerManagmentComponent','GetCustomerDetails()','empty response-',data)
                    this.message =this.stringUtility.unAvailableMessage ;
                 
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.error('CustomerManagmentComponent','GetCustomerDetails()','error-',error)
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.message= this.stringUtility.errorMessage;
                this.isLoading = false;
                return throwError(error);
            });
    }
  
    SearchCustomer(value) {
        if (!value) {
            this.IsSearchCustomer = false;
            this.filtercustomerDetails = this.customerDetails;
        } else {
            this.IsSearchCustomer = true;
            this.filtercustomerDetails = [];
            this.filtercustomerDetails = this.customerDetails.filter((item) => {
            
                return ((new RegExp(value, 'i').test(item.FirstName + ' '+item.LastName)) || (new RegExp(value, 'i').test(String(item.Id))) ||
                (new RegExp(value, 'i').test(item.EMail)) || (new RegExp(value, 'i').test(String(item.Mobile_No))) ||  (new RegExp(value, 'i').test(item.GSTNo)));
            });
          
        }
        if (!this.filtercustomerDetails.length ) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';
        this.setPage(1);
      

    }
   
  

    setPage(page: number) {
       
        this.pager = this.pagerService.getPager(this.filtercustomerDetails.length, page);
        this.pagedItems = this.filtercustomerDetails.slice(this.pager.startIndex, this.pager.endIndex + 1);

    }
   

    updateCustomerDetails(event:any){
        if(event){
            const data = {...event};
            const newData = new CustomerDetails(data);
            if(this.customerDetails && this.customerDetails.length)
            this.customerDetails = this.customerDetails.filter(data1 => data1.Id !== newData.Id )
            this.customerDetails = [newData,...this.customerDetails];
            this.filtercustomerDetails = this.customerDetails;
            this.setPage(1);
            this.setInterVar=  setTimeout(()=>{
                this.customerDetails.map(data => {
                    data.IsNewData = false;
                });
                this.customerDetails = this.sortPipe.transform(this.customerDetails, Key_Name.ascending, Key_Name.FirstName);
               this.filtercustomerDetails = [...this.customerDetails];
               const pageNo = this.pager.currentPage || 1;
               this.setPage(pageNo);
               clearInterval(this.setInterVar)
            }, 60000);
        }
      
    }
   
    EditCustomer(data){
        this.addCustomerEleRef.EditCustomer(data);
    }
   

    ngOnDestroy(){
   
    }

}

