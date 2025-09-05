import { Component, OnInit, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import { throwError } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormValidator } from '../validators/validators';
import { AllService, DataService, PagerService, LogService } from '../_services/index';
import { Warehouse, Rack, AjData, Common, Address, Countries, Cities, States, LoginData, WarehouseDetails, Districts, RackDetails } from '../_models/index';
import { map } from 'underscore';
import { AlertUtility, StringUtility, FunctionUtils } from 'app/Utils';
import { Key_Name, Messsage, ROW_COUNT, PageNo, UserType } from 'app/constants/AllConstrants'
import { HttpEventType } from '@angular/common/http';
import { SortPipe } from "app/pipes/sort.pipe";



@Component({
    moduleId: module.id,
    templateUrl: 'warehouse.component.html'
})

export class WareHouseComponent implements OnInit {
    @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
    @ViewChildren('uploadImgCloseBtn') uploadImgCloseBtn: QueryList<ElementRef>;
    @ViewChild('rackform', { static: false }) rackform: ElementRef;
    public selectUndefinedOptionValue: any;
    public IsWareHouse = true;
    public IsUpdate = false;
    model = new Warehouse();
    modelrack = new Rack();
    AjData = new AjData();
    form: FormGroup;
    form1: FormGroup;
    common: Common[];
    country: Countries[];
    state: States[];
    city: Cities[];
    district: Districts[];
    logdata = new LoginData();
    // items: any=[];
    // paged items
    WareHouseDetails: WarehouseDetails[] = [];
    pagedItems: WarehouseDetails[];
    pager: any = {};
    filterWareHouse: WarehouseDetails[];
    filterWareHouseRack: RackDetails[];
    alertUtility = new AlertUtility();
    fileUploadProgress: any;
    stringUtility = new StringUtility();
    warehouseMessage: string;
    rackMessage: string;
    IsRackDetailsOpen: boolean;
    WarehouseRackDetails: RackDetails[] = [];
    rackPager: any = {};
    rackPagedItems: RackDetails[];
    IsUpdateRack: boolean;
    IsAddRack: boolean;
    IsLoading: boolean;
    IsAddRackLoading: boolean;
    mPageNo: number;
    UserType: typeof UserType;
    logDataUserType:number;
    IsAddWarehouseVisible: boolean;
    setInterVar: any;
    IsSearchWarehouse: boolean;
    IsSearchWarehouseRack: boolean;
    IsProgress: boolean;
    selectedWarehouseDetails: WarehouseDetails;
    constructor(
        private AllService: AllService,
        private Formvalidate: FormValidator,
        public dataserve: DataService,
        public formBuilder: FormBuilder,
        public formBuilder1: FormBuilder,
        private pagerService: PagerService,
        private logService: LogService,
        private sortPipe: SortPipe,
        private functionUtil: FunctionUtils,
    ) {
    }
    buildForm() {
        this.form = this.formBuilder.group({
            WareHouseName: ['', Validators.required,this.Formvalidate.OrganisationNameValidation()],
            ContactPersonName: [''],
            ContactNo: ['', Validators.required, this.Formvalidate.mobileValidator()],
            EmailId: ['', Validators.required, this.Formvalidate.emailValidation()],
            // items: this.formBuilder.array([this.createItem()]),
            Address: this.formBuilder.group({
                Address1: ['', Validators.required,this.Formvalidate.AddressValidation()],
                Address2: [''],
                CountryId: [0, Validators.required, this.Formvalidate.selectTagValidation()],
                StateId: [0, Validators.required, this.Formvalidate.selectTagValidation()],
                City: [0, Validators.required, this.Formvalidate.selectTagValidation()],
                District: [0, Validators.required, this.Formvalidate.selectTagValidation()],
                Pin: ['', Validators.required, this.Formvalidate.PinValidation()],
            }),
        });
    }
    buildForm1() {
        this.form1 = this.formBuilder.group({
            WarehouseID: [0, Validators.required],
            Rackname: ['', Validators.required, this.Formvalidate.alphanumericNameValidator()],
            NoofRows: [0, Validators.required],
            NoofColumns: [0, Validators.required]
        });
    }

    get address() {
        return this.form.controls.Address as FormGroup;
    }


    ngOnInit(): void {
        this.WareHouseDetails= [];
        this.mPageNo = PageNo;
        this.UserType = UserType;
        // this.items = [];
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
        }
        this.logDataUserType =  +this.logdata.UserType;
        if((this.logDataUserType) && (this.logDataUserType >= this.UserType.SuperAdmin) && (this.logDataUserType < this.UserType.Employee)){
        this.IsAddWarehouseVisible = true;
        this.model.Address = new Address();
        this.buildForm();
        this.buildForm1();
        this.getCountries();
        this.IsWareHouse = true;
        this.IsUpdate = false;
        this.IsAddRack = true;
        this.IsUpdateRack = false;
        this.IsLoading = false;
        this.IsAddRackLoading = false;
        }else{
            this.IsAddWarehouseVisible = false;
        }
        this.IsSearchWarehouse = false;
        this.getWareHouse();
        this.IsRackDetailsOpen = false;
        this.selectedWarehouseDetails = null;
    }
getWarehouseById(id:any){
    this.AllService.GetWarhouseById(id).subscribe(
    data => {
        this.logService.log('WareHouseComponent', 'getWarehouseById()', 'onSuccess ', 'warehouse data-', data);
         const   proarry = new WarehouseDetails(data);
         proarry.IsNewWarehouse= true;
         this.WareHouseDetails = this.WareHouseDetails.filter(data => data.ID !== id)
         this.logService.log('WareHouseComponent','getWarehouseById()','new data-', proarry)
            this.WareHouseDetails = [proarry,...this.WareHouseDetails];
         //   this.WareHouseDetails = this.sortPipe.transform(this.WareHouseDetails, "asc", "WareHouseName");
            this.logService.log('WareHouseComponent', 'getWarehouseById()', 'warehouse data in local array-', this.WareHouseDetails);
            this.filterWareHouse = [...this.WareHouseDetails];
            this.setPage(1);
            this.setInterVar=  setTimeout(()=>{
                this.WareHouseDetails.map(data => {
                    data.IsNewWarehouse = false;
                });
                this.WareHouseDetails = this.sortPipe.transform(this.WareHouseDetails, "asc", "WareHouseName");
                this.filterWareHouse = [...this.WareHouseDetails];
                const pageNo = this.pager.currentPage || 1;
                this.setPage(pageNo);
               clearInterval(this.setInterVar)
            }, 60000);
            return true;

    },
    error => {
        this.logService.error('WareHouseComponent', 'getWarehouseById()', 'onError()', 'error-', error)
        return throwError(error);
    });
}


    getWareHouse(pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1) {
            this.IsLoading = true;
            this.WareHouseDetails = this.filterWareHouse = [];
            this.warehouseMessage = this.stringUtility.loadingMessage;
        }
        this.AllService.getWareHouses(pageNumber,rowCount).subscribe(
            data => {
                if (data.length > 0) {
                    this.warehouseMessage = this.stringUtility.waitingMessage;
                    this.logService.log('WareHouseComponent', 'getWareHouse()', 'onSucess()', 'data-', data)
                    const proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new WarehouseDetails(item));
                        }
                    });
                    this.WareHouseDetails = [...this.WareHouseDetails, ...proarry];
                    this.logService.log('WareHouseComponent', 'getWareHouse()', 'warehouse data in local storage', this.WareHouseDetails)
                   // this.WareHouseDetails = this.sortPipe.transform(this.WareHouseDetails, "asc", "WareHouseName");
                   if(!this.IsSearchWarehouse){
                    this.filterWareHouse = [...this.WareHouseDetails];

                    const pageNo = this.pager.currentPage || 1;
                    this.setPage(pageNo);
                   }
                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.getWareHouse(this.mPageNo, ROW_COUNT);
                    } else {
                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }
                } else
                    this.warehouseMessage =  (pageNumber === 1) ? this.stringUtility.unAvailableMessage:'';

                    this.IsLoading = false;
                return true;
            },
            error => {
                this.logService.error('WareHouseComponent', 'getWareHouse()', 'onerror()', 'error-', error)
                if (pageNumber === 1) {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    this.warehouseMessage = this.stringUtility.errorMessage;
                  }else
                this.warehouseMessage = '';

                this.IsLoading = false;
                return throwError(error);
            });

    }
    SearchWareHouse(value) {
        if (!value) {
            this.IsSearchWarehouse = false;
            this.filterWareHouse = this.WareHouseDetails;
        } else {
            this.IsSearchWarehouse = true;
            this.filterWareHouse = [];
            this.filterWareHouse = this.WareHouseDetails.filter((item) => {
                return ((new RegExp(value, 'i').test(item.WareHouseName)) || (new RegExp(value, 'i').test(String(item.ID))) ||
                (new RegExp(value, 'i').test(item.ContactPersonName)) || (new RegExp(value, 'i').test(item.EmailId)) ||
                 (new RegExp(value, 'i').test(item.ContactNo)));
            });
        }
        if (!this.filterWareHouse.length) {
            this.warehouseMessage = this.stringUtility.unAvailableMessage;
        } else {
            this.warehouseMessage = '';
        }
        this.setPage(1);
    }
    SearchWareHouseRack(value) {
        if (!value) {
            this.IsSearchWarehouseRack = false;
            this.filterWareHouseRack = this.WarehouseRackDetails;
        } else {
            this.IsSearchWarehouseRack = true;
            this.filterWareHouseRack = [];
            this.filterWareHouseRack = this.WarehouseRackDetails.filter((item) => {
                return new RegExp(value, 'i').test(item.Rackname) || new RegExp(value, 'i').test(String(item.Rackid));
            });
        }
        if (!this.filterWareHouseRack.length) {
            this.rackMessage = this.stringUtility.unAvailableMessage;
        } else {
            this.rackMessage = '';
        }
        this.setPageForRack(1);
    }
    setPage(page: number) {
        if(this.filterWareHouse.length){
            this.warehouseMessage = '';
        }
        this.pager = this.pagerService.getPager(this.filterWareHouse.length, page);
        this.pagedItems = this.filterWareHouse.slice(this.pager.startIndex, this.pager.endIndex + 1);
    }
    setPageForRack(page: number) {
        this.rackPager = this.pagerService.getPager(this.filterWareHouseRack.length, page);
        this.rackPagedItems = this.filterWareHouseRack.slice(this.rackPager.startIndex, this.rackPager.endIndex + 1);
    }
    getCountries(): void {
        // giving request for countries
        this.AllService.getCountries().subscribe(
            data => {
                this.country = data;
            });
    }
    getStates() {

        if (this.model.Address.CountryId !== 0) {

            this.AllService.getStates(this.model.Address.CountryId).subscribe(data => {
                this.state = data
            });
        }
    }

    getDistricts() {
        if (this.model.Address.StateId !== 0) {

            this.AllService.getDistricts(this.model.Address.StateId).subscribe(data => {
                this.district = data
            });
        }
    }

    getCity() {
        if (this.model.Address.DistrictId !== 0) {

            this.AllService.getCities(this.model.Address.DistrictId).subscribe(data => {
                this.city = data
            });
        }
    }


    onChangeCountry() {

        if (this.model.Address.CountryId !== 0) {
            this.model.Address.StateId = null;
            this.model.Address.DistrictId = null;
            this.model.Address.City = null;
            this.model.Address.Pin = null;
            this.state = [];
            this.district = [];
            this.city = [];
           this.getStates();
        }
    }

    onChangeState() {
        if (this.model.Address.StateId !== 0) {
            this.model.Address.DistrictId = null;
            this.model.Address.City = null;
            this.model.Address.Pin = null;
            this.district = [];
            this.city = [];
           this.getDistricts();
        }
    }

    onChangeDistrict() {
        if (this.model.Address.DistrictId !== 0) {
            this.model.Address.City = null;
            this.model.Address.Pin = null;
            this.city = [];
           this.getCity();
        }
    }
    onChangeCity(){
        if (this.model.Address.City !== 0)
        this.model.Address.Pin = null;
    }
    openWareHouse() {
        this.setDefaultValues();
        this.IsWareHouse = true;
        this.IsUpdate = false;
    }

    openRack() {
        this.form1.get('WarehouseID').enable();
        this.setDefaultValuesOfRack();
        this.IsAddRack = true;
        this.IsUpdateRack = false;
    }

    AddWareHouse() {
        this.IsLoading = true;
        this.model.Address.Pin = +this.model.Address.Pin;
        this.AllService.addWareHouse(this.model).subscribe(
            data => {
                this.getWarehouseById(data);
                this.dataserve.dataserve = data;
                if(this.IsUpdate){
                    this.alertUtility.successAlert(Key_Name.UPDATE);
                }else
                this.alertUtility.successAlert(Key_Name.ADD);
                this.setDefaultValues();
                this.closeModal();
                this.IsLoading = false;
             
                return true;
            },
            error => {
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsLoading = false;
                return throwError(error);
            });
    }

    AddRack() {
        this.IsAddRackLoading = true;
        this.AllService.addWareHouseRack(this.modelrack).subscribe(
            data => {
                if(this.selectedWarehouseDetails && this.selectedWarehouseDetails.ID)
                this.getWarehouseRackDetails(this.selectedWarehouseDetails.ID);
                this.setDefaultValuesOfRack();
                this.IsAddRackLoading = false;
                this.closeRackModal();
                this.alertUtility.successAlert(Key_Name.SUBMIT);
                return true;
            },
            error => {
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsAddRackLoading = false;
                return throwError(error);
            });
    }
    updateRack(){
        this.IsAddRackLoading = true;
        this.AllService.updateWareHouseRack(this.modelrack).subscribe(
            data => {

                if(this.selectedWarehouseDetails && this.selectedWarehouseDetails.ID)
                this.getWarehouseRackDetails(this.selectedWarehouseDetails.ID);
                this.setDefaultValuesOfRack();
                this.IsAddRackLoading = false;
                this.closeRackModal();
                this.alertUtility.successAlert(Key_Name.UPDATE);
                return true;
            },
            error => {
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.IsAddRackLoading = false;
                return throwError(error);
            });
    }

     DeleteRackdetails(id) {
        if (confirm(Messsage.Delete_Rack_Warning_Msg + id)) {

            this.AllService.deleteWareHouseRack(id).subscribe(
                data => {
                        if(this.selectedWarehouseDetails && this.selectedWarehouseDetails.ID)
                        this.getWarehouseRackDetails(this.selectedWarehouseDetails.ID);
                        this.alertUtility.successAlert(Key_Name.DELETE);
                },
                error => {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    return throwError(error);
                });
        } else
            return false
    }

    DeleteWarehouseDetail(id) {
        if (confirm(Messsage.Delete_Warning_Msg + id)) {
            const WarehouseId = id;
            this.AllService.deleteWarehouseDetails(WarehouseId).subscribe(
                data => {
                    if (data) {
                        this.alertUtility.successAlert(Key_Name.DELETE);
                        this.IsSearchWarehouse = false;
                        this.getWareHouse();
                    }
                },
                error => {
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    return throwError(error);
                });
        } else
            return false
    }

    EditWareHouse(data) {
        const warehouse = { ...data };
        this.model = warehouse;
        this.model.Address = {...warehouse.Address};
        this.model.Address.Address2 = (this.model.Address.Address2) ? this.model.Address.Address2:'';
      //  this.model.ContactNo = (!StringUtility.isEmpty(this.model.ContactNo)) ? this.model.ContactNo.trim(): this.model.ContactNo;
        this.getStates();
        this.getDistricts();
        this.getCity();
        this.IsWareHouse = false;
        this.IsUpdate = true;

    }

    EditWarehouseRack(data) {
        const warehouseRack:RackDetails = {...data};
        this.setDefaultValuesOfRack();
        this.modelrack = warehouseRack;
        this.IsAddRack = false;
        this.IsUpdateRack = true;
        this.form1.get('WarehouseID').disable();


    }

    onUploadImage(fileData, id) {
        this.IsProgress = true;
        this.AllService.UploadWarehouseImage(fileData, id)
            .subscribe(events => {
                switch (events.type) {
                    case HttpEventType.UploadProgress: {
                        this.fileUploadProgress = Math.round(events.loaded / events.total * 100) + '%';
                        break;
                    }
                    case HttpEventType.Response: {
                        this.IsProgress = false;
                        this.fileUploadProgress = '';
                        this.uploadImgCloseBtn.forEach(ele =>{
                            if(ele && ele.nativeElement)
                            ele.nativeElement.click();
                        })
                        this.alertUtility.successAlert(Key_Name.UPLOAD_Image);
                        this.IsSearchWarehouse = false;
                        this.getWareHouse();
                        break;
                    }
                }

            },
                error => {
                    this.IsProgress = false;
                    this.logService.error('WareHouseComponent', 'onUploadImage()', 'onError()', error);
                    this.fileUploadProgress = '';
                    if ((error.status) || error.status === 0) {
                        this.alertUtility.errorAlert(error.status);
                    }
                    return throwError(error);

                });
    }

    /*

        GetWareHouse(name: string) {
            this.AjData.Token = this.logdata.Token;
            this.AjData.Data = name;
            this.AllService.GetSearchproductDetails(this.AjData).subscribe(
                data => {
                    if (data.length > 0) {
                        let proarry = [];
                        this.prodDetails = [];
                        map(data, function (item, i) {
                            if (item) {
                                proarry.push(new ProductDetails(item));
                            }
                        });
                        this.prodDetails = proarry;
                        this.setPage(1);
                        this.isLoading = false;
                    }
                    return true;
                },
                error => {
                    return throwError(error);
                });
        }
        */
    clearSelectedDistAndCity() {
        this.district = [];
        this.city = [];
    }
    setDefaultValues() {
        this.model = new Warehouse();
        this.model.Address = new Address();
    }
    setDefaultValuesOfRack() {
        this.modelrack = new Rack();
    }
    closeModal() {
        this.closeBtn.nativeElement.click();
    }
    closeRackModal() {
        this.rackform.nativeElement.click();
    }
    onLongPressProductImage(index) {
        this.pagedItems[index].IsDbClick = !this.pagedItems[index].IsDbClick;

    }
    getWarehouseRackDetails(warehouseId: number) {
        this.IsLoading = true;
        this.rackMessage = this.stringUtility.loadingMessage;
        this.AllService.getWareHousesRacks(warehouseId).subscribe(
            data => {
                if (data.length > 0) {
                    this.rackMessage = this.stringUtility.waitingMessage;
                    this.logService.log('WareHouseComponent', 'getWareHouseRacks()', 'onSucess()', 'data-', data)
                    const proarry = [];
                    this.WarehouseRackDetails = [];
                    this.filterWareHouseRack = [];
                    map(data, function (item, i) {
                        if (item) {
                            proarry.push(new RackDetails(item));
                        }
                    });
                    this.WarehouseRackDetails = [...proarry];
                    this.logService.log('WareHouseComponent', 'getWareHouseRacks()', 'rack data in local array', this.WarehouseRackDetails)
                   // this.WarehouseRackDetails = this.sortPipe.transform(this.WarehouseRackDetails, "asc", "Rackname");
                    this.filterWareHouseRack = [...this.WarehouseRackDetails];

                    this.rackMessage = '';
                    this.setPageForRack(1);
                } else
                    this.rackMessage = this.stringUtility.unAvailableMessage;
                    this.IsLoading = false;
                return true;
            },
            error => {
                this.logService.error('WareHouseComponent', 'getWareHouseRacks()', 'onerror()', 'error-', error)
                if ((error.status) || error.status === 0) {
                    this.alertUtility.errorAlert(error.status);
                }
                this.rackMessage = this.stringUtility.errorMessage;
                this.IsLoading = false;
                return throwError(error);
            });
    }
    onClickWarehouseDetail(warehouse) {

        this.rackMessage = this.stringUtility.loadingMessage;
        this.selectedWarehouseDetails = {...warehouse};
        this.IsRackDetailsOpen = true;

        this.getWarehouseRackDetails(this.selectedWarehouseDetails.ID);


    }

    closeRackDetails() {
        this.IsRackDetailsOpen = false;
        this.selectedWarehouseDetails = null;
        this.WarehouseRackDetails = [];
        this.rackPagedItems = [];
        this.filterWareHouseRack = [];
        this.setPageForRack(1);
        this.rackMessage = '';
    }
    closeWarehouseModal() {
        this.buildForm();
        this.setDefaultValues();
    }
    closeAddRackModal() {
        this.buildForm1();
        this.setDefaultValuesOfRack();
    }

    ngOnDestroy(){
        this.functionUtil.closeModal(this.closeBtn);
        this.functionUtil.closeModal(this.rackform);
        this.uploadImgCloseBtn.forEach(eleRef =>{
            this.functionUtil.closeModal(eleRef);
        })
    }
}
