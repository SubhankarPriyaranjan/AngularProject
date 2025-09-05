import { Component,  OnInit,} from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { IDeactivateComponent } from 'app/_guards';
import { Key_Name, Messsage } from 'app/constants/AllConstrants';
import { filter } from 'rxjs/operators';
import { FunctionUtils, AlertUtility } from 'app/Utils';
import { AllService, LogService, DataService } from 'app/_services';
import { LoginData, OrganisationDetails, UserDetails } from 'app/_models';
import { map } from 'underscore';
import { throwError } from 'rxjs';

@Component({
    moduleId: module.id,
    templateUrl: 'superadmin.component.html',
})

export class SuperAdminComponent implements OnInit, IDeactivateComponent {
    IstoggleLeftMenu: boolean;
    IsPopstate: any;
    logdata = new LoginData();
    userDetailsObj: UserDetails = null;
    orgDetailsObj: OrganisationDetails=null;
    alertUtility = new AlertUtility();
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
            if(event.navigationTrigger === 'popstate'){
           this.IsPopstate = true;
            }
          }
          );
      }
    ngOnInit() {
        this.IsPopstate = false;
        this.IstoggleLeftMenu = false;
        if (localStorage.getItem(Key_Name.CurrentUser)) {
          this.logdata = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data//JSON.parse(localStorage.getItem(Key_Name.CurrentUser)).data;
      }
      this.getOrgDetails();
      this.getUserDetails();
    }
    canExit(): boolean {
      const IsLogOut = this.dataService.IsLogOut;
        const returnValue:boolean =  this.functionUtil.canLogOut(this.IsPopstate,IsLogOut);
        this.IsPopstate = this.IsPopstate ? false:this.IsPopstate;
        this.dataService.IsLogOut = returnValue;
        return returnValue;
      }
      getUserDetails() {
        this.AllServices.GetUserById(this.logdata.Id).subscribe(
            data => {
                this.logService.log('SuperAdminComponent', 'getUserDetails()', 'onSuccess', 'data-', data)
            
                if (data.length > 0) {
                    const proarry = [];
                    map(data, (item, i) => {
                        if (item) {
                            proarry.push(new UserDetails(item));
                        }
                    });
                    this.userDetailsObj = proarry[0];
                    localStorage.setItem(Key_Name.ORG_ID,FunctionUtils.encryptData(this.userDetailsObj.OrgId));
                    this.logService.log('SuperAdminComponent', 'getUserDetails()', 'UserDetail in local obj-', this.userDetailsObj)
                   
                } else {
                    this.logService.warn('SuperAdminComponent', 'getUserDetails()', 'onSuccess', 'user details is empty')
                   
                }
            
                return true;
            },
            error => {
                this.logService.error('SuperAdminComponent', 'getUserDetails()', 'onError', error)
              
                return throwError(error);
            });

    }
    getOrgDetails() {
      this.AllServices.getOrgDetails().subscribe(
        data => {
          this.logService.log('SuperAdminComponent', 'getOrgDetails()', 'onSuccess', data)
          this.orgDetailsObj = Object.assign(new OrganisationDetails(data));
          this.logService.log('SuperAdminComponent', 'getOrgDetails()', 'data in local obj', this.orgDetailsObj)
          return true;
        },
        error => {
         this.logService.error('SuperAdminComponent', 'getOrgDetails()', 'onError', error)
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
