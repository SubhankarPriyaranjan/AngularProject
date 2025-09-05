import { Component, OnInit } from '@angular/core';
import { PagerService, AllService, LogService } from 'app/_services';
import { Observable, throwError } from 'rxjs';
import { map } from 'underscore';
import { DistributorOrderDetails, DoProductDetails } from 'app/_models';
import { AlertUtility, StringUtility } from 'app/Utils';
import { PageNo, ROW_COUNT } from 'app/constants/AllConstrants';

@Component({
    moduleId: module.id,
    templateUrl: 'distributorOrder.component.html'
})
export class DistributorOrdersComponent implements OnInit {
    distributorOrder: DistributorOrderDetails[];
    pagedItems: DistributorOrderDetails[];
    message: any;
    pager: any = {};
    isLoading: boolean;
    filterDO: DistributorOrderDetails[];
    private stringUtility = new StringUtility();
    private alertUtility = new AlertUtility();
    DistributorOrderDetails = null;
    DoproductDetails: DoProductDetails[];
    isDOdetails: boolean;
    IsSearchDO: boolean;
    mPageNo: number;
    constructor(
        private AllService: AllService,
        private pagerService: PagerService,
        private logService: LogService,
    ) {
    }
    ngOnInit() {
        this.mPageNo = PageNo;
        this.getDistributorOrder();
    }



    getDistributorOrder(pageNumber: number = PageNo, rowCount: number = ROW_COUNT) {
        if (pageNumber === 1) {
            this.isLoading = true;
            this.distributorOrder = [];
            this.filterDO = [];
            this.message = this.stringUtility.loadingMessage;
        }
       
        this.AllService.GetDistributorOrder(pageNumber,rowCount).subscribe(data => {
            this.message = (pageNumber === 1) ? this.stringUtility.waitingMessage : '';
            this.logService.log('DistributorOrderComponent', 'getDistributorOrder()', 'onSuccess()-', data);
            if (data.length) {
                const proarry = [];
                this.distributorOrder = [];
                map(data, (item, i) => {
                    if (item) {
                        proarry.push(new DistributorOrderDetails(item));
                    }
                });
                this.distributorOrder  = [...this.distributorOrder,...proarry];
                if (!this.IsSearchDO) {
                    this.filterDO = [...this.distributorOrder];

                    const pageNo = this.pager.currentPage || 1;
                    this.setPage(pageNo);
                }
                const totalRowCount = proarry[0].totalRowCount;
                let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                if ((totalRowCount % ROW_COUNT) > 0) {
                    ++totalPageCount;
                }
                if (++this.mPageNo <= totalPageCount) {
                    this.getDistributorOrder(this.mPageNo, ROW_COUNT);
                } else {
                    //Reset to 1 once fetched
                    this.mPageNo = 1;
                }
            } else {
                this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                this.logService.warn('DistributorOrderComponent', 'getDistributorOrder()', 'no data available', data);
            }
            this.isLoading = false;
            return true;
        },
            error => {
                this.isLoading = false;
                if (pageNumber === 1) {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.message= this.stringUtility.errorMessage;
                  }else
                  this.message = '';
                this.logService.error('DistributorOrderComponent', 'getDistributorOrder()', 'onError()-', error);
                return throwError(error);
            }
        )
    }


    setPage(page: number) {
        if (this.filterDO.length) {
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.filterDO.length, page);
        this.pagedItems = this.filterDO.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }

    SearchDistributorOrder(value) {
        if (!value) {
            this.IsSearchDO = false;
            this.filterDO = this.distributorOrder;
        } else {
            this.IsSearchDO = true;
            this.filterDO = [];
            this.filterDO = this.distributorOrder.filter((item) => {
                return ((new RegExp(value, 'i').test(String(item.DistributorOrderId))) || (new RegExp(value, 'i').test(item.DistributorName))
                        || (new RegExp(value, 'i').test(item.DistributorId)) ||  (new RegExp(value, 'i').test(item.Mobile)) || (new RegExp(value, 'i').test(item.EmailId)))
            });
        }
        if (!this.filterDO.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else {
            this.message = '';
        }
        this.setPage(1);
    }
    getDoDetails(orderDetails: DistributorOrderDetails) {
        this.isDOdetails = true;
        this.DistributorOrderDetails = orderDetails;
        this.DoproductDetails = orderDetails.lstProductDetails;

    }
    closeDoList() {
        this.isDOdetails = false;
        this.DistributorOrderDetails = null;
        this.DoproductDetails = [];
        if(this.IsSearchDO){
            this.filterDO =[...this.distributorOrder];
           this.setPage(1);
           this.IsSearchDO = false;
           }
    }


}