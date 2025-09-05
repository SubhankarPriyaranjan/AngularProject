import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { LogService } from './log.service';
import { ServerBaseUrl } from 'app/constants/AllConstrants';

@Injectable({
  providedIn: 'root'
})
export class CanonicalService {
    canonicalUrl: string;
  constructor(private router: Router, 
    private meta: Meta,
    private logService: LogService,
) {}

  updateCanonicalUrl() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
          this.canonicalUrl = canonicalTag.getAttribute('href');
          this.logService.info('CanonicalService', 'updateCanonicalUrl()', 'canonicalUrl', this.canonicalUrl);
          const canonicalUrlnew = `${ServerBaseUrl.WebProductionUrl}${this.router.url}`;
          canonicalTag.setAttribute('href', canonicalUrlnew);
        }
      }
    });
  }
}
