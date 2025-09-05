import { Injectable } from '@angular/core';

import { NewJobAdComponent, AdItem } from '../Ad-banner/index';

@Injectable()
export class AdService {
  getAds() {
    return [
      new AdItem(NewJobAdComponent,   {})
    ];
  }
}


