import { Component, OnInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { throwError } from 'rxjs';
import { AllService, PagerService, LogService } from '../_services/index';
import {   LoginData,  SuppliersDetails } from '../_models/index';
import { map} from 'underscore';

import { HttpEventType } from '@angular/common/http';
import { Key_Name, ROW_COUNT, PageNo } from 'app/constants/AllConstrants';
import { AlertUtility, StringUtility, FunctionUtils } from 'app/Utils';
import { SortPipe } from 'app/pipes'
import { AddSupplierComponent } from './addSupplier.component';

@Component({
    moduleId: module.id,
    templateUrl: 'supplier.component.html'
})

export class SupplierComponent implements OnInit {

    @ViewChild('supplierCloseBtn', { static: false }) supplierCloseBtn: ElementRef;
    @ViewChildren('uploadImgCloseBtn') uploadImgCloseBtn: QueryList<ElementRef>;
    @ViewChild('addSupplierchildCom', { static: true }) addSupplierchildComRef: AddSupplierComponent;




    pager: any = {};
    // paged items
    supplierDetails: SuppliersDetails[] = [];
    pagedItems: any[];

    logdata = new LoginData();
    filterSuppliers: any[];
    hideMe: any = {};
    fileUploadProgress: any;
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    message: any;
    isLoading: boolean;
    mPageNo: number;
    setInterVar: any;
    IsSearchSupplier: boolean;
    supplierDetailObj:SuppliersDetails = null;
    IsProgress: boolean;
    constructor(
        private allService: AllService,

        private pagerService: PagerService,
        private logService: LogService,
        private sortPipe: SortPipe,
        private functionUtil: FunctionUtils,
    ) {
    }


    ngOnInit(): void {
        this.message = '';
        this.isLoading = false;
        this.mPageNo = PageNo;
        this.hideMe = {};
        this.IsSearchSupplier = false;
        this.GetSuppliers();
    }




    GetSuppliers(pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1) {
            this.isLoading = true;
            this.supplierDetails = this.filterSuppliers = [];
            this.message = this.stringUtility.loadingMessage;
        }

        this.allService.GetSuppliers(pageNumber, rowCount).subscribe(
            data => {
                // this.message = this.stringUtility.waitingMessage;
                if (data.length > 0) {
                    this.logService.log('SupplierComponent', 'GetSuppliers()', 'onSuccess ', 'supplier data-', data);
                    const proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new SuppliersDetails(item));
                        }
                    });
                    this.supplierDetails = [...this.supplierDetails, ...proarry];
                    this.supplierDetails = this.sortPipe.transform(this.supplierDetails, "asc", "SupplierName");
                    this.logService.log('SupplierComponent', 'GetSuppliers()', 'supplier data in local array-', this.supplierDetails);
                  if(!this.IsSearchSupplier){
                    this.filterSuppliers = [...this.supplierDetails];
                    const pageNo = this.pager.currentPage || 1;
                    this.setPage(pageNo);
                  }
                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.GetSuppliers(this.mPageNo, ROW_COUNT);
                    } else {
                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }
                } else {
                    this.logService.warn('SupplierComponent', 'GetSuppliers()', 'no suppliers available');
                    this.message = (pageNumber === 1) ?  this.stringUtility.unAvailableMessage:'';
                }
                this.isLoading = false;
                return true;
            },
            error => {
                this.logService.error('SupplierComponent', 'GetSuppliers()', 'onError()', 'error-', error)
                if (pageNumber === 1) {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.message= this.stringUtility.errorMessage;
                  }else
                  this.message = '';
                this.isLoading = false;
                return throwError(error);
            });
    }

    SearchSupplier(value) {
        if (!value) {
            this.IsSearchSupplier = false;
            this.filterSuppliers = this.supplierDetails;
        } else {
            this.IsSearchSupplier = true;
            this.filterSuppliers = [];
            this.filterSuppliers = this.supplierDetails.filter((item) => {
                return ((new RegExp(value, 'i').test(item.SupplierName)) || (new RegExp(value, 'i').test(item.id))
                || (new RegExp(value, 'i').test(item.ContactNo)) || (new RegExp(value, 'i').test(item.EmailId)) ||
                 (new RegExp(value, 'i').test(item.ContactPersonName)));
            });
        }
        this.setPage(1);
        if (!this.filterSuppliers.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';

    }


    setPage(page: number) {
        if(this.filterSuppliers.length){
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.filterSuppliers.length, page);
        this.pagedItems = this.filterSuppliers.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }

    onUploadImage(fileData: File, id: string) {
        this.IsProgress= true;
        this.allService.UploadSupplierImage(fileData, id)
            .subscribe(events => {
                switch (events.type) {
                    case HttpEventType.UploadProgress: {
                        this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
                        break;
                    }
                    case HttpEventType.Response: {
                        this.IsProgress= false;
                        this.fileUploadProgress = '';
                        // alert('SUCCESS !!');
                        this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
                        this.uploadImgCloseBtn.forEach(ele =>{
                            if(ele && ele.nativeElement)
                            ele.nativeElement.click();
                        })
                        this.IsSearchSupplier = false;
                        this.GetSuppliers();
                        break;
                    }
                }

            },
                error => {
                    this.IsProgress= false;
                    this.fileUploadProgress = this.stringUtility.errorMessage;
                    this.logService.error('SupplierComponent', 'onUploadImage()', 'onError()', error);
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.error.error);
                    }
                    return throwError(error);

                });
    }
    onLongPressSupplierImage(index) {
        this.pagedItems[index].IsDbClick = !this.pagedItems[index].IsDbClick;

    }
    openSupplierDetailModal(data:any){
        this.supplierDetailObj = null;
        this.supplierDetailObj = {...data};
    }

    updateSupplierList(data:SuppliersDetails){
        if(this.supplierDetails && this.supplierDetails.length)
            this.supplierDetails = this.supplierDetails.filter(data1 => data1.id !== data.id )

         //   this.supplierDetails.splice(existIndex,1,data)

        this.supplierDetails = [data,...this.supplierDetails];
        this.logService.log('SupplierComponent', 'updateSupplierList()', 'supplier data in local array-', this.supplierDetails);
        this.filterSuppliers = [...this.supplierDetails];
        this.setPage(1);
        this.setInterVar=  setTimeout(()=>{
            this.supplierDetails.map(data => {
                data.IsNewSupplier = false;
            });
            this.supplierDetails = this.sortPipe.transform(this.supplierDetails, "asc", "SupplierName");
            this.filterSuppliers = [...this.supplierDetails];
            const pageNo = this.pager.currentPage || 1;
            this.setPage(pageNo);
           clearInterval(this.setInterVar)
        }, 60*1000);
    }

    ngOnDestroy(){

        this.uploadImgCloseBtn.forEach(eleRef =>{
            this.functionUtil.closeModal(eleRef);
        });
       this.functionUtil.closeModal(this.supplierCloseBtn)
    }


}
