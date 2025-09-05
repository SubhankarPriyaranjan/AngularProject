import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { currency, Key_Name } from 'app/constants/AllConstrants';
import { SortPipe } from 'app/pipes';
import { AlertUtility, FunctionUtils, StringUtility } from 'app/Utils';
import { ServicesDetails } from 'app/_models/service';
import { AllService, LogService, PagerService } from 'app/_services';
import { throwError } from 'rxjs';
import {  map } from 'underscore';
import { AddServicesComponent } from './addServices.component';


@Component({
    moduleId: module.id,
    templateUrl: 'servicesManagment.component.html'
})

export class ServicesManagmentComponent implements OnInit {
    @ViewChild('addServicesEleRef', { static: true }) addServicesEleRef: AddServicesComponent;
    @ViewChildren('readMoreDiv') readMoreDiv: QueryList<ElementRef>;
    @ViewChildren('detailDiv') detailDiv: QueryList<ElementRef>;
    message: string;
    IsLoading: boolean;
    pager: any = {};
    serviceDetails: ServicesDetails[] = [];
    filterServiceDetails: ServicesDetails[] = [];
    pagedItems: ServicesDetails[]=[];
    selectedId: string;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    searchText: any;
    mPageNo: number;
    currency: currency;
    setInterVar: any;
    IsSearchService: any;


    constructor(
        private allservice: AllService,
        private pagerService: PagerService,
        private functionUtil: FunctionUtils,
        private logService: LogService,
        private sortPipe: SortPipe,
    ) {
    }

    ngOnInit(): void {

        this.message = '';
        this.currency = FunctionUtils.getCurrency();
        this.getServiceDetails();

    }

    openAddServicesModel() {
        this.addServicesEleRef.openServiceModel();
    }

    getServiceDetails() {
        this.message = this.stringUtility.loadingMessage;
        this.IsLoading = true;

        this.allservice.GetServiceDetails().subscribe(
            data => {
                if (data.length > 0) {
                    this.logService.log('ServicesManagmentComponent', 'GetServiceDetails()', 'response-', data)
                    const proarry = [];
                    map(data, item => {
                        if (item) {
                            proarry.push(new ServicesDetails(item));
                        }
                    });

                    this.serviceDetails = [...this.serviceDetails, ...proarry];
                    this.logService.log('ServicesManagmentComponent', 'GetServiceDetails()', 'Service Details-', this.serviceDetails)
                    if (!this.IsSearchService) {
                        this.filterServiceDetails = [...this.serviceDetails];
                        const pageNo = this.pager.currentPage || 1;
                        this.setPage(pageNo);
                    }

                    this.message = '';
                } else {
                    this.logService.warn('ServicesManagmentComponent', 'GetServiceDetails()', 'empty response-', data)
                    this.message = this.stringUtility.unAvailableMessage;

                }
                this.IsLoading = false;
                return true;
            },
            error => {
                this.logService.error('ServicesManagmentComponent', 'GetServiceDetails()', 'error-', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.message = this.stringUtility.errorMessage;
               
                this.IsLoading = false;
                return throwError(error);
            }
                );
    }


    SearchServices(value) {
        if (!value) {
            this.IsSearchService = false;
            this.filterServiceDetails = this.serviceDetails;
        } else {
            this.IsSearchService = true;
            this.filterServiceDetails = [];
            this.filterServiceDetails = this.serviceDetails.filter((item) => {

                return ((new RegExp(value, 'i').test(item.Service_Name)) || (new RegExp(value, 'i').test(String(item.Id))) ||
                    (new RegExp(value, 'i').test(item.Service_Details)));
            });

        }
        if (!this.filterServiceDetails.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';
        this.setPage(1);


    }



    setPage(page: number) {

        this.pager = this.pagerService.getPager(this.filterServiceDetails.length, page);
        this.pagedItems = this.filterServiceDetails.slice(this.pager.startIndex, this.pager.endIndex + 1);

    }

    updateServiceDetails(event: any) {
        this.logService.log('ServicesManagmentComponent', 'updateServiceDetails()', 'new data-', event)
        if (event) {
            const data = {...event};
            const newData = new ServicesDetails(data);
            if (this.serviceDetails && this.serviceDetails.length)
                this.serviceDetails = this.serviceDetails.filter(data1 => data1.Id !== newData.Id)
            this.serviceDetails = [newData, ...this.serviceDetails];
            this.message = '';
            this.filterServiceDetails = [...this.serviceDetails];
            this.logService.log('ServicesManagmentComponent', 'updateServiceDetails()', 'update services data-', this.filterServiceDetails)
            this.setPage(1);
            this.setInterVar = setTimeout(() => {
                this.serviceDetails.map(data => {
                    data.IsNewData = false;
                });
                
                this.serviceDetails = this.sortPipe.transform(this.serviceDetails, Key_Name.ascending, 'Service_Name');
                this.filterServiceDetails = [...this.serviceDetails];
                this.logService.log('ServicesManagmentComponent', 'updateServiceDetails()', 'update services data after timeout-', this.filterServiceDetails)
                const pageNo = this.pager.currentPage || 1;
                this.setPage(pageNo);
                clearInterval(this.setInterVar)
            }, 60000);
        }

    }

    EditService(data) {
        this.addServicesEleRef.EditService(data);
    }

    readMore(index) {
        this.functionUtil.readMore(index, this.readMoreDiv, this.detailDiv);
    }

    ngOnDestroy() {

    }

}

