import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class LoaderService {

  private isLoading = new BehaviorSubject(false);
  loaderStatus = this.isLoading.asObservable();

  constructor() { }

  loaderShowAndHide(isLoad: boolean) {
    this.isLoading.next(isLoad)
  }

}
