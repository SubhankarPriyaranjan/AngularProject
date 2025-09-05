import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, CanDeactivate } from '@angular/router';
import { Observable } from 'rxjs';
import { IDeactivateComponent } from '.';

@Injectable()
export class DeactivateGuard implements CanDeactivate<IDeactivateComponent>{
    component: Object;
    route: ActivatedRouteSnapshot;

   constructor(){
   }

   canDeactivate(component:IDeactivateComponent,
                route: ActivatedRouteSnapshot, 
                state: RouterStateSnapshot,
                nextState: RouterStateSnapshot) : Observable<boolean> | Promise<boolean> | boolean {
        
        return component.canExit ? component.canExit() : true;
  }
 
}
