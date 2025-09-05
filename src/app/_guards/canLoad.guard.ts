import { Injectable } from "@angular/core";
import { CanLoad, Route, Router, RouterStateSnapshot, UrlSegment } from "@angular/router";
import { Key_Name } from "app/constants/AllConstrants";

@Injectable()
export class CanActiveAuthService implements CanLoad {
  constructor(private router: Router) {
  }
 
  canLoad(route: Route,segments:UrlSegment[]) {
   
    if (localStorage.getItem(Key_Name.CurrentUser)) {
        // logged in so return true
        return true;
    }
    const returnUrl = segments.reduce((path, currentSegment) => {
                        return `${path}/${currentSegment.path}`;
                            }, '');
    // not logged in so redirect to login page with the return url
    this.router.navigate(['/login'], { queryParams: { returnUrl: returnUrl }});
    return false;
  }
} 