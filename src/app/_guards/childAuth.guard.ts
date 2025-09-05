import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot,RouterStateSnapshot, UrlTree, CanActivateChild, ActivatedRoute } from '@angular/router';
import { Key_Name, Messsage } from 'app/constants/AllConstrants';
import { FunctionUtils } from 'app/Utils';
import { LoginData } from 'app/_models';
import { LogService } from 'app/_services';
 
 
@Injectable()
export class ChildAuthGuard implements  CanActivate {
 
    constructor(private router:Router ,
                private logService:LogService,
                ) {
 
    }
    padTo2Digits(num) {
        return num.toString().padStart(2, '0');
      }
      
      formatDate(date) {
        return [
          this.padTo2Digits(date.getMonth() + 1),
          this.padTo2Digits(date.getDate()),
          date.getFullYear(),
        ].join('/');
      }

    canActivate(route: any,
                    state: RouterStateSnapshot): boolean|UrlTree {
                
                        if (localStorage.getItem(Key_Name.CurrentUser)) {
                            this.logService.log('TokenInterceptor', 'AuthGuardService', 'canActivateChild() method called-');
                            const decreptedData:LoginData = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
                            this.logService.log('TokenInterceptor', 'AuthGuardService', 'canActivateChild()','decreptedData-',decreptedData);
                          
                             let expirtDate:any=(decreptedData.ExpiryTime != null ) ?new Date(decreptedData.ExpiryTime): new Date();
                             expirtDate = new Date(this.formatDate(expirtDate));
                            //  expirtDate=expirtDate.toLocaleDateString('en-US', {
                            //     month: '2-digit',day: '2-digit',year: 'numeric'});
                           
                            // console.log("data check 001 expirtDate",expirtDate);
                            // expirtDate=new Date(expirtDate +"UTC").toISOString();
                            // console.log("data check 002 expirtDate",expirtDate);
                            this.logService.log('TokenInterceptor', 'AuthGuardService', 'canActivateChild()','expirtDate-',expirtDate);
                            let nowDate:Date=new Date();
                            // nowDate1=new Date(nowDate1.toLocaleDateString('en-US', {
                            //     month: '2-digit',day: '2-digit',year: 'numeric'})+"UTC").toISOString();
                            //     console.log("data check 001 nowdate1",nowDate1)
                            // nowDate=new Date(this.formatDate(nowDate)+"UTC").toISOString();
                            nowDate = new Date(this.formatDate(nowDate));
                   
                            this.logService.log('TokenInterceptor', 'AuthGuardService', 'canActivateChild()','now date-', nowDate);
                            if(expirtDate && expirtDate >= nowDate)
                            return true;
                            else{
                                this.logService.log('TokenInterceptor', 'AuthGuardService', 'canActivateChild()','package has been expired expired-','expiry date-',expirtDate,'now date-', nowDate);
                                alert(Messsage.UNAUTHORISED_ACCESS);
                                const returnPath=`/${route._urlSegment.segments[0].path}/${route._urlSegment.segments[1].path}/orgSubscription`
                                this.router.navigate([`${returnPath}`]);
                                return false;
                            }
                            
                        }
                        this.router.navigate(['/login'], { queryParams: { returnUrl: state.url }});
                     return false;
}
 
}