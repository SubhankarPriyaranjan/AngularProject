
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import 'rxjs/add/operator/do';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Messsage, Key_Name, Status_Code } from './constants/AllConstrants';
import { catchError, switchMap, filter, take, finalize, retry } from 'rxjs/operators';
import { throwError, BehaviorSubject, Observable } from 'rxjs';
import { AllService, LogService, DataService } from './_services';
import { AlertUtility, FunctionUtils } from './Utils';
@Injectable()
export class TokenInterceptor implements HttpInterceptor {
    private isRefreshing = false;
    private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
    alertUtility = new AlertUtility();
    constructor(private router: Router,
        private allServices: AllService,
        private logService: LogService,
        private dataService: DataService,
    ) { }
    private addToken(request: HttpRequest<any>, access_token: string) {
        this.logService.log('TokenInterceptor', 'addToken()', 'access_token: ', access_token);
        if (request.method === 'POST') {
            this.logService.log('TokenInterceptor', 'addToken()', 'request type is post ');
            if (request.headers.get('Req-Type') === 'Upload-Image') {
                this.logService.log('TokenInterceptor', 'addToken()', 'set header for upload image ');
                return request.clone({
                    headers: request.headers
                        .set('Authorization', `Bearer ${access_token}`)
                });
            } else {
                this.logService.log('TokenInterceptor', 'addToken()', 'set header for post request ');
                const headers = request.headers
                    .set('Content-Type', 'application/json')
                    .set('Authorization', `Bearer ${access_token}`);
                return request.clone({ headers });
            }
        } else {
            this.logService.log('TokenInterceptor', 'addToken()', 'set header for GET post request type ');
            return request.clone({
                headers: request.headers.set('Authorization', `Bearer ${access_token}`)
            });
        }
    }

    private handle401Error(request: HttpRequest<any>, next: HttpHandler, refreshToken: string) {
        this.logService.warn('TokenInterceptor', 'handle401Error()', ' access token expired for this request-', request);

        if (!this.isRefreshing) {
            this.logService.log('TokenInterceptor', 'handle401Error()', 'isRefreshing =', this.isRefreshing);
            this.isRefreshing = true;
            this.refreshTokenSubject.next(null);

            return this.allServices.reLogin(refreshToken)
                .pipe(
                    switchMap((data: any) => {
                        this.logService.log('TokenInterceptor', 'handle401Error()', 'relogin api call- onSuccess data-', data);
                        //   this.isRefreshing = false;
                        localStorage.removeItem(Key_Name.CurrentUser);
                        const encryptedData = FunctionUtils.encryptData({ data });
                        localStorage.setItem(Key_Name.CurrentUser, encryptedData)
                        this.logService.log('TokenInterceptor', 'handle401Error()', 'new currentUser data set in local storage');
                        this.refreshTokenSubject.next(data.AccessToken);
                        this.logService.log('TokenInterceptor', 'handle401Error() ', 'store new accesstoken in refreshTokenSubject accesstoken-', data.AccessToken);
                        request = this.addToken(request, data.AccessToken);
                        this.logService.log('TokenInterceptor', 'handle401Error()', 'after addToken()', 'new request details-', request);
                        return next.handle(request)
                        .do(
                            succ => {
                                this.logService.log('TokenInterceptor', 'intercept()','handle401Error() .do()', 'inside isrefreshing-',this.isRefreshing, 'when request handle onSuccess inside .do data-', succ);  
                             },
                             err => {
                                if(err.status === Status_Code.BAD_PARAM){
                                    return   this.handle400Error(err); 
                                   }
                             }
                        );
                    }),
                    catchError(err => {
                        //  this.isRefreshing = false;
                        this.logService.error(TokenInterceptor.name, 'handle401Error()', 'on catchError()', 'error-', err);
                        if (err.status === Status_Code.UNAUTHORISED ) {
                          return  this.logoutUser();
                        }else if(err.status === Status_Code.BAD_PARAM){
                         return   this.handle400Error(err); 
                        }
                        return throwError(err);

                    }),
                    finalize(() => {
                        this.isRefreshing = false;
                    })
                )


        } else {
            return this.refreshTokenSubject.pipe(
                filter(token => token != null),
                take(1),
                switchMap(accToken => {
                    this.logService.log('TokenInterceptor', 'handle401Error()', 'inside isrefreshing=', this.isRefreshing);
                    this.logService.log('TokenInterceptor', 'handle401Error()', 'refreshTokenSubject data-', accToken);
                    request = this.addToken(request, accToken);
                    this.logService.log('TokenInterceptor', 'handle401Error()', 'after addToken() new request-', request);
                    return next.handle(request).do(
                        succ => {
                            this.logService.log('TokenInterceptor', 'intercept()','handle401Error() .do()', 'inside isrefreshing-',this.isRefreshing, 'when request handle onSuccess inside .do data-', succ);  
                         },
                         err => {}
                    );
                }),
                catchError(err => {
                    //  this.isRefreshing = false;
                    this.logService.error(TokenInterceptor.name, 'handle401Error()','catchError()','refreshTokenSubject process failed', 'error-', err);
                    if (err.status === Status_Code.BAD_PARAM) {
                        this.handle400Error(err);
                    }else if(err.status === Status_Code.UNAUTHORISED) {
                        this.logoutUser();
                    }
                    return throwError(err);
                })
            );
        }
    }
    handle400Error(error) {
        this.logService.error(TokenInterceptor.name, 'handle400Error()', 'error details-', error);
        if (error && error.status === 400 && error.error && error.error.error === 'invalid_grant') {
            this.logService.error(TokenInterceptor.name, 'handle400Error()', 'if error status', error.status, 'and msg-', 'error.error.error');
            // If we get a 400 and the error message is 'invalid_grant', the token is no longer valid so logout.
            return this.logoutUser();
        }
        return throwError(error);
    }

    logoutUser() {
        alert(Messsage.SESSION_EXPIRE_MSG);
        // Route to the login page 
        this.logService.warn(TokenInterceptor.name, 'logoutUser()', 'refresh token  expired');
        this.dataService.IsLogOut = true;
        this.router.navigateByUrl('/login');
        return throwError("session expire");
    }
    handleErrorBeforLogin(error) {
        let errorMessage = '';
        if (error.error instanceof ErrorEvent) {
            // client-side error
            errorMessage = `Error: ${error.error.message}`;
            console.error('TokenInterceptor','handleError() before login','client side errorMessage',errorMessage);
        } else {
            // server-side error
            errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
            console.error('TokenInterceptor','handleError() before login','server side errorMessage',errorMessage);
        }
       
        return throwError(error);
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this.logService.log('TokenInterceptor', 'intercept()', 'http request details-', req);
        if (req.headers.get('No-Auth') === 'True') {
            this.logService.log('TokenInterceptor', 'intercept()', 'before login');
            if (req.method === 'POST') {
                this.logService.log('TokenInterceptor', 'intercept()', 'before login', 'request type is POST');
                const headers = req.headers
                    .set('Content-Type', 'application/json');
                req = req.clone({ headers });
                return next.handle(req)
                .pipe(
                    retry(1),
                    catchError(this.handleErrorBeforLogin)
                )
                
                .do(
                    succ => {
                        this.logService.log('TokenInterceptor', 'intercept()', 'onSuccess() in  before login','inside .do()  data-', succ);
                     },
                    err => {
                  //      this.logService.error('TokenInterceptor', 'intercept()', 'before login', 'when request handle and get error in .do()-', err);
                 
                    }
                );
                
            } else {
                this.logService.log('TokenInterceptor', 'intercept()', 'before login', 'request type is GET');
                return next.handle(req.clone())
                .pipe(
                    retry(1),
                    catchError(this.handleErrorBeforLogin)
                )
                
                    .do(
                        succ => {
                            this.logService.log('TokenInterceptor', 'intercept()', 'onSuccess() in  before login','inside .do()  data-', succ);
                         },
                        err => {
                    //        this.logService.error('TokenInterceptor', 'intercept()', 'before login', 'when request handle and get error in .do()-', err);
                     
                        }
                    );
                    
            }
        }
        if (localStorage.getItem(Key_Name.CurrentUser)) {
            this.logService.log('TokenInterceptor', 'intercept', 'after login', 'get current user data-', localStorage.getItem(Key_Name.CurrentUser));

            const decreptedData = FunctionUtils.decryptData(localStorage.getItem(Key_Name.CurrentUser)).data;
            const accessToken = decreptedData.AccessToken;
            const refreshToken = decreptedData.RefreshToken;
            if (accessToken != null && refreshToken != null) {
                req = this.addToken(req, accessToken);
                this.logService.log('TokenInterceptor', 'intercept()', 'after token add req-', req);
                return next.handle(req).pipe(
                    retry(1),
                    catchError<any, any>(error => {
                        let errorMessage = '';
                        if (error.error instanceof ErrorEvent) {
                            // client-side error
                            errorMessage = `Error: ${error.error.message}`;
                            this.logService.error('TokenInterceptor', 'intercept()','client side errorMessage',errorMessage);
                        } else {
                            // server-side error
                            errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
                            this.logService.error('TokenInterceptor', 'intercept()','server side errorMessage',errorMessage);
                        }

                        if (error instanceof HttpErrorResponse) {
                            this.logService.error('TokenInterceptor', 'intercept()', 'when req handle catchError()-', error);
                            switch ((<HttpErrorResponse>error).status) {
                                case Status_Code.UNAUTHORISED:
                                    return this.handle401Error(req, next, refreshToken);
                                    
                                default:
                                    return throwError(error);
                            }
                        } else {
                            this.logService.error('TokenInterceptor', 'intercept()', 'when request handle and error get inside catchError err-', error);
                            return throwError(error);
                        }
                    }))
                    .do(
                        succ => {
                            this.logService.log('TokenInterceptor', 'intercept()', 'onSuccess() after login ','inside .do()  data-', succ);  
                         },
                         err => {}
                    );

            } else
                alert(Messsage.ADMIN_DATA_Not_Access);
        } else {
            this.logService.log('TokenInterceptor', 'intercept()', 'onSuccess() after login ','current user not found');  
            alert(Messsage.DEFAULT_ERROR_MSG);
            this.dataService.IsLogOut = true;
            this.router.navigateByUrl('/login');
        }
    }

}
