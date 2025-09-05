import { Component, OnInit } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { FunctionUtils } from 'app/Utils';
import { filter } from 'rxjs/operators';
import { IDeactivateComponent } from 'app/_guards';
import { AllService, LogService, DataService } from 'app/_services';
import { LoginData, OrganisationDetails, UserDetails } from 'app/_models';
import { Key_Name, Messsage } from 'app/constants/AllConstrants';
import { map } from 'underscore';
import { throwError } from 'rxjs';


@Component({
    moduleId: module.id,
    templateUrl: 'distributorAdmin.component.html'
})

export class DistributorAdminComponent implements OnInit, IDeactivateComponent {
    IstoggleLeftMenu: boolean;
    IsPopstate: boolean;
    logdata = new LoginData();
    userDetailsObj: UserDetails = null;
    orgDetailsObj: OrganisationDetails=null;
    constructor(
        private router: Router,
        private functionUtil: FunctionUtils,
        private AllServices: AllService,
        private logService: LogService,
        private dataService: DataService,
    ) {
        router.events
            .pipe(
                filter(
                    (event: any) => {
                        return (event instanceof NavigationStart);
                    }
                )
            )
            .subscribe(
                (event: NavigationStart) => {
                    if (event.navigationTrigger === 'popstate') {
                        this.IsPopstate = true;
                    }
                }
            );
    }
    ngOnInit(): void {
        this.IsPopstate = false;
        this.IstoggleLeftMenu = false;
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data//JSON.parse(localStorage.getItem(Key_Name.CurrentUser)).data;
        }
        this.getUserDetails();
        this.getOrgDetails();

    }
    canExit(): boolean {
        const IsLogOut = this.dataService.IsLogOut;
        const returnValue: boolean = this.functionUtil.canLogOut(this.IsPopstate,IsLogOut);
        this.IsPopstate = this.IsPopstate ? false : this.IsPopstate;
        this.dataService.IsLogOut = returnValue;
        return returnValue;
    }

    getUserDetails() {
        this.AllServices.GetUserById(this.logdata.Id).subscribe(
            data => {
                this.logService.log('DistributorAdminComponent', 'getUserDetails()', 'onSuccess', 'data-', data)
            
                if (data.length > 0) {
                    const proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new UserDetails(item));
                        }
                    });
                    this.userDetailsObj = proarry[0];
                    this.logService.log('DistributorAdminComponent', 'getUserDetails()', 'UserDetail in local obj-', this.userDetailsObj)
                    localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(this.userDetailsObj.OrgId));
                } else {
                    this.logService.warn('DistributorAdminComponent', 'getUserDetails()', 'onSuccess', 'user details is empty')
                   
                }
            
                return true;
            },
            error => {
                this.logService.error('DistributorAdminComponent', 'getUserDetails()', 'onError', error)
              
                return throwError(error);
            });

    }
    getOrgDetails() {
        this.AllServices.getOrgDetails().subscribe(
          data => {
            this.logService.log('DistributorAdminComponent', 'getOrgDetails()', 'onSuccess', data)
            this.orgDetailsObj = Object.assign(new OrganisationDetails(data));
            this.logService.log('DistributorAdminComponent', 'getOrgDetails()', 'data in local obj', this.orgDetailsObj)
            return true;
          },
          error => {
           this.logService.error('DistributorAdminComponent', 'getOrgDetails()', 'onError', error)
            return throwError(error);
          });
      }

      toggleNavTree(event) {
        this.functionUtil.toggleNavTree(event);
       }
      Logout() {
        if (confirm(Messsage.LogOutConfirmMsg)) {
          //  localStorage.removeItem('currentUser');
          this.dataService.IsLogOut = true;
          this.router.navigateByUrl('/');
          return true
        } else
          return false
    
      }
}
