import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './layouts/admin.component';
import { OuterComponent } from './layouts/outer.component';
import { PublicComponent } from './layouts/public.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { AuthGuard, DeactivateGuard } from './_guards';
import { CanActiveAuthService } from './_guards/canLoad.guard';
const appRoutes: Routes = [
    // { path: '/', redirectTo: '', pathMatch: 'full' },
    // { path: 'home', redirectTo: '', pathMatch: 'full' },
   

    {
        path: '',
        component: PublicComponent,
/*comment for solve loding issue */
//  canActivate: [AuthGuard],
        children: [
            {
                path: '',
                loadChildren: () =>
                    import('./layouts/public.module').then(
                        m => m.PublicModule
                    )
            }]
    },
    {
        path: 'admin',
        component: AdminComponent,
      //  canActivate: [AuthGuard],
        canDeactivate:[DeactivateGuard],
        children: [
            {
                path: '',
                loadChildren: () =>
                    import('./layouts/admin.module').then(
                        m => m.AdminModule
                    ),
                canLoad:[CanActiveAuthService]
            }]
    },
    {
        path: 'outer',
        component: OuterComponent,
        children: [
            {
                path: '',
                loadChildren: () =>
                    import('./layouts/outer.module').then(
                        m => m.OuterModule
                    )
            }]
    },
    {
        path: 'login',
        component: SignInComponent,
      
    },
    
];
@NgModule({
    imports: [
        RouterModule.forRoot(appRoutes)
    ],
    exports: [RouterModule]
})
export class AppRoutingModule { }
