import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Users, LoginData, UserDetails, CustomerDetails } from 'app/_models';
import { PagerService, AllService, LogService } from 'app/_services';
import { throwError } from 'rxjs';
import { map } from 'underscore';
import { StringUtility, AlertUtility, FunctionUtils } from 'app/Utils';
import { Key_Name, ROW_COUNT, PageNo,  UserType, currency } from 'app/constants/AllConstrants'
import { AddUserComponent } from './addUser.component';
import { AddCustomerComponent } from './addCustomer.component';
import { SortPipe } from 'app/pipes';
@Component({
    moduleId: module.id,
    templateUrl: 'usermanagement.component.html'
})

export class UserManagementComponent implements OnInit {

    @ViewChild('addUsers', { static: false }) addUsers: ElementRef;
    @ViewChild('SearchUserModalCloseBtn', { static: false }) SearchUserModalCloseBtn: ElementRef;
    @ViewChild('addUserChildComRef', { static: true }) addUserChildComRef: AddUserComponent;
    @ViewChild('addCustomerEleRef',{ static: true }) addCustomerEleRef: AddCustomerComponent;
    model = new Users();
    pager: any = {};
    pager1: any = {};
    isLoading: boolean;
    availableUsers: UserDetails[] = [];
    availableUsersAdmin: UserDetails[] = [];
    availableUsersB2B: UserDetails[] = [];
    notAvailableUsers: any[] = [];
    filterAvailableUsers: UserDetails[] = [];
    pagedItems: UserDetails[];
    pagedItems1: UserDetails[];

    selectedId: string;
    message: any;
    logdata = new LoginData();
    stringUtility = new StringUtility();
    alertUtility = new AlertUtility();
    filterNotAvailableUsers: any[] = [];
    UsersData: any[] = [];
    filterUsers: any[];
    searchText: any;
    filterUserData: any[];
    noUsers: boolean;
    openDetails: boolean;
    isSelected: boolean;
    isUserExist: boolean;
    mPageNo: number;
    IsSearchUser: boolean;
    retailerId: number;
    currency:currency;
    loginUserType: number;
    distributorId: UserType;
    setInterVar: any;
    IsUserDataAvailable:boolean;
    UserType: typeof UserType;
    IsUserTypeClient: number;
    IsUserTypeAdd: number;
    pagerCustomer: any = {};
    customerDetails: CustomerDetails[] = [];
    filtercustomerDetails: CustomerDetails[] = [];
    pagedItemsCustomer: CustomerDetails[];
    CustomersData: any[] = [];
    mPageNoCustomer: number;
    setInterVarCustomer: any;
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
        this.IsUserTypeClient = 2;
        this.retailerId = UserType.Retailer;
        this.distributorId = UserType.Employee;
        this.mPageNo = PageNo;
        this.isSelected = true;

        this.isUserExist = false;

        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
        }
        this.loginUserType = +this.logdata.UserType;
        this.currency = FunctionUtils.getCurrency();
        this.isLoading = true;
        this.message = '';
        this.IsSearchUser = false;
        this.IsUserDataAvailable = true;
        this.GetUsers();
        this.IsUserTypeAdd = UserType.Retailer;
        this.mPageNoCustomer = PageNo;
        this.GetCustomerDetails();
    }


    canAddUser(): boolean {
    // Employee cannot add users when on Admin/Employee page
    if (this.loginUserType === UserType.Employee && this.IsUserTypeClient === 1) {
        return false;
    }
    return true;
}
    OpenAddUser() {
        this.closeSearchData();
      this.addUserChildComRef.openAddUser();
    }
updateNotAssociateUsers(data:any){
        this.notAvailableUsers = [...this.addUserChildComRef.notAvailableUsers];
        this.filterNotAvailableUsers = [...this.notAvailableUsers];
        const pageNo = this.pager1.currentPage || 1;
        this.setPage1(pageNo);
}
getUserTypeClient(){
    this.IsUserTypeClient = 2;
    this.IsUserTypeAdd = UserType.Retailer;
    this.filterAvailableUsers = [...this.availableUsersB2B];
    this.addUserChildComRef.availableUsers =  [...this.availableUsersB2B];
    this.setPage(1);
                        
}
getUserTypeOther(){
    this.IsUserTypeClient = 1;
    this.IsUserTypeAdd = UserType.Admin;
    this.filterAvailableUsers = [...this.availableUsersAdmin];
    this.addUserChildComRef.availableUsers =  [...this.availableUsersAdmin];
    this.setPage(1);
}
getUserTypeB2cClient(){
    this.IsUserTypeClient = 3;
    // this.IsUserTypeAdd = UserType.Customer;
}

EditUser(data){
this.addUserChildComRef.EditUser(data);
}
      updateUserList(data:UserDetails){
    //    this.availableUsers =[...this.addUserChildComRef.availableUsers]
       this.availableUsers = (data.IsUpdateUser)?[...this.addUserChildComRef.availableUsers]: [data,...this.addUserChildComRef.availableUsers]
        this.filterAvailableUsers = [...this.availableUsers];
        if(data.IsUpdateUser){
        const pageNo = this.pager.currentPage || 1;
        this.setPage(pageNo);
        }else
        this.setPage(1);
        this.setInterVar=  setTimeout(()=>{
            this.availableUsers.map(data => {
                data.IsNewUser = false;
            });

            this.availableUsers = this.availableUsers.sort(FunctionUtils.sortUsersBynameAndUserType);
           this.filterAvailableUsers = [...this.availableUsers];
           const pageNo = this.pager.currentPage || 1;
           this.setPage(pageNo);
           clearInterval(this.setInterVar)
        }, 60000);
      }

    GetUsers(pageNumber = PageNo, rowCount = ROW_COUNT) {
        if (pageNumber === 1) {
            this.availableUsers = this.notAvailableUsers = this.filterAvailableUsers = this.filterNotAvailableUsers = [];
        }
        if (!this.availableUsers.length){
            this.message = this.stringUtility.loadingMessage;
            this.isLoading = true;
        }
        this.allservice.GetUsers(pageNumber, rowCount).subscribe(
            data => {
                if (data.length > 0) {
                    const proarry = [];
                    let arr1 = [];
                    const arr0 = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new UserDetails(item));
                        }
                    });
                    proarry.forEach((item) => {
                        if (item.UserStatus) {
                            arr1.push(item);

                        } else {
                            arr0.push(item);
                        }
                    });
                    this.availableUsers = [...this.availableUsers, ...arr1];
                    if(arr1.length){
                  //  this.availableUsers = this.availableUsers.sort(FunctionUtils.sortUsersBynameAndUserType);
                  this.availableUsers = this.availableUsers.filter(user => (user.UserType && user.FirstName));
                  this.availableUsersAdmin = this.availableUsers.filter(user => (user.UserType !== UserType.Retailer));
                  this.availableUsersB2B = this.availableUsers.filter(user => (user.UserType == UserType.Retailer));
                    }
                    this.notAvailableUsers = [...this.notAvailableUsers, ...arr0];
                    this.addUserChildComRef.availableUsers = (this.IsUserTypeClient == 2)? [...this.availableUsersB2B]:[...this.availableUsersAdmin];
                    this.addUserChildComRef.notAvailableUsers = [...this.notAvailableUsers];
                    if(!this.IsSearchUser){
                        this.filterAvailableUsers = (this.IsUserTypeClient == 2)? [...this.availableUsersB2B]:[...this.availableUsersAdmin];
                        const pageNo = this.pager.currentPage || 1;
                        this.setPage(pageNo);
                        this.filterNotAvailableUsers = [...this.notAvailableUsers];
                        const pageNo1 = this.pager1.currentPage || 1;
                        this.setPage1(pageNo1);
                        }
                    this.isLoading = false;
                    const totalRowCount = proarry[0].totalRowCount;
                    let totalPageCount = Math.floor((totalRowCount / ROW_COUNT));
                    if ((totalRowCount % ROW_COUNT) > 0) {
                        ++totalPageCount;
                    }
                    if (++this.mPageNo <= totalPageCount) {
                        this.GetUsers(this.mPageNo, ROW_COUNT);
                    } else {

                        //Reset to 1 once fetched
                        this.mPageNo = 1;
                    }

                } else {
                    this.message = (pageNumber === 1) ? this.stringUtility.unAvailableMessage : '';
                    this.isLoading = false;
                }
                return true;
            },
            error => {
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
    EditCreditScore(data){
        this.addUserChildComRef.EditCreditScore(data);
    }
    SearchUser(value) {
        if (!value) {
            this.IsSearchUser = false;
            this.filterAvailableUsers = this.availableUsers;
            this.filterNotAvailableUsers = this.notAvailableUsers;
        } else {
            this.IsSearchUser = true;
            this.filterNotAvailableUsers = [];
            this.filterAvailableUsers = [];
            let userarry: UserDetails[] = [];
            userarry = (this.IsUserTypeClient == 2)? [...this.availableUsersB2B]:[...this.availableUsersAdmin];
            this.filterAvailableUsers = userarry.filter((item) => {
               if(item.UserTypeValue.toLowerCase() === value.toLowerCase()){
                   return true;
               }
                return ((new RegExp(value, 'i').test(item.FirstName)) || (new RegExp(value, 'i').test(item.LastName)) || (new RegExp(value, 'i').test(item.FullName)) || (new RegExp(value, 'i').test(item.CompanyName)) || (new RegExp(value, 'i').test(item.UserId)) ||
                (new RegExp(value, 'i').test(item.EmailId)) || (new RegExp(value, 'i').test(item.Mobile)));
            });
            this.filterNotAvailableUsers = this.notAvailableUsers.filter((item) => {
                return new RegExp(value, 'i').test(item.UserId);
            });
        }
        if (!this.filterAvailableUsers.length && !this.filterNotAvailableUsers.length) {
            this.message = this.stringUtility.unAvailableMessage;
        } else
            this.message = '';
        this.setPage(1);
        this.setPage1(1);

    }
    searchExistingUsers(value) {
        this.openDetails = false;
        this.noUsers = true;
        if (!value) {
            this.filterUserData = [];
            //    this.noUsers = true;
        } else {
            this.filterUserData = this.availableUsers.filter((item) => {
                return (new RegExp(value, 'i').test(item.FirstName) || new RegExp(value, 'i').test(item.UserId)
                || (new RegExp(value, 'i').test(item.EmailId)) || (new RegExp(value, 'i').test(item.Mobile)));
            });
            /*
            if (this.filterUserData.length) {
              //  this.noUsers = false;
                this.filterUserData.forEach((data) => {
                    if (data.UserStatus) {
                        this.updatUser = false;

                    } else {
                        this.updatUser = true;
                    }
                })

            } else {
            //    this.noUsers = true;
            }
            */
        }
    }
    DetailsUser(data) {
        this.searchText = '';
        this.openDetails = true;
        const user = {...data}
        this.model = user;
        this.model.Address = {...user.Address};
        // console.log('"open form"', this.model);
    }
    updateUser() {
        this.openDetails = false;
        this.closeSearchData();
      //  this.EditUser(this.model);
    }


    setPage(page: number) {
        if(this.filterAvailableUsers.length){
            this.message = '';
        }
        this.pager = this.pagerService.getPager(this.filterAvailableUsers.length, page);
        this.pagedItems = this.filterAvailableUsers.slice(this.pager.startIndex, this.pager.endIndex + 1);

    }
    setPage1(page: number) {
        this.pager1 = this.pagerService.getPager(this.filterNotAvailableUsers.length, page,12);
        this.pagedItems1 = this.filterNotAvailableUsers.slice(this.pager1.startIndex, this.pager1.endIndex + 1);
    }

    onAdd() {
        this.filterUserData = [];
        this.openDetails = false;
        this.searchText = '';
        this.noUsers = false;
        this.addUsers.nativeElement.style.display = 'block';
        this.addUsers.nativeElement.className = 'modal  model-form model-sm show';

    }

    closeSearchData() {
        this.filterUserData = [];
        this.addUsers.nativeElement.style.display = 'none';
        this.addUsers.nativeElement.className = 'modal  model-form model-sm hide';
    }


    onClickAssociateUser(){
        return alert('This User is Associated');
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
                        const pageNo = this.pagerCustomer.currentPage || 1;
                        this.setPageCustomer(pageNo);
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
        this.setPageCustomer(1);
      

    }
   
  

    setPageCustomer(page: number) {
       
        this.pagerCustomer = this.pagerService.getPager(this.filtercustomerDetails.length, page);
        this.pagedItemsCustomer = this.filtercustomerDetails.slice(this.pagerCustomer.startIndex, this.pagerCustomer.endIndex + 1);

    }
   

    updateCustomerDetails(event:any){
        if(event){
            const data = {...event};
            const newData = new CustomerDetails(data);
            if(this.customerDetails && this.customerDetails.length)
            this.customerDetails = this.customerDetails.filter(data1 => data1.Id !== newData.Id )
            this.customerDetails = [newData,...this.customerDetails];
            this.filtercustomerDetails = this.customerDetails;
            this.setPageCustomer(1);
            this.setInterVarCustomer=  setTimeout(()=>{
                this.customerDetails.map(data => {
                    data.IsNewData = false;
                });
                this.customerDetails = this.sortPipe.transform(this.customerDetails, Key_Name.ascending, Key_Name.FirstName);
               this.filtercustomerDetails = [...this.customerDetails];
               const pageNo = this.pagerCustomer.currentPage || 1;
               this.setPageCustomer(pageNo);
               clearInterval(this.setInterVarCustomer)
            }, 60000);
        }
      
    }
   
    EditCustomer(data){
        this.addCustomerEleRef.EditCustomer(data);
    }

    ngOnDestroy(){
        this.functionUtil.closeModal(this.SearchUserModalCloseBtn);
    }

}

