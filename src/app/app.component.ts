import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';
import { ActivationEnd, Router } from '@angular/router';
import { LoaderService } from './services/loader.service';
import { HttpCancelService } from './share';
import { IdbService } from './_services/idb.service';
import{ Messsage } from 'app/constants/AllConstrants';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})

export class AppComponent implements OnInit, AfterViewInit  {
  title = 'Market Miles!';
  isLoading: boolean;
  constructor(
    private router: Router,
    private httpCancelService: HttpCancelService,
    private loaderService: LoaderService,
    private cdref: ChangeDetectorRef,
    private idbService: IdbService,
    private _snackBar: MatSnackBar
  ) {
    this.loaderService.loaderShowAndHide(true);
    this.loaderService.loaderStatus.subscribe(isloader => this.isLoading = isloader);
 //   this.idbService.connectToDb();
  }
  ngAfterViewInit(): void {
    this.loaderService.loaderStatus.subscribe(isloader => {this.isLoading = isloader
      this.cdref.detectChanges();
    });
  }

  ngOnInit() {
    if (!navigator.onLine){
      this.checkNetwork(false);
 }
 this.addEventListener();
  // this.checkNetwork(!navigator.onLine);

    this.router.events.subscribe(event => {
      if (event instanceof ActivationEnd) {
        this.httpCancelService.cancelPendingRequests();
      }
    })
  }

  checkNetwork(network: boolean){
    if(network){
      this._snackBar.open(Messsage.Online_Message,'',{
        duration: 5*1000,
        verticalPosition: 'top',
        horizontalPosition: 'right',
        panelClass: ['green-snackbar-backGround'],
         })
    }else{
      this._snackBar.open(Messsage.Offline_Message,'',{
        verticalPosition: 'top',
        horizontalPosition: 'right',
        duration: 10*1000,
        panelClass: ['red-snackbar-backGround'],
      })
    }
  }
  private addEventListener(){
    addEventListener('offline',(e)=>{
   this.checkNetwork(false);
    });
    addEventListener('online',(e)=>{
  this.checkNetwork(true);
    });
  }
}
