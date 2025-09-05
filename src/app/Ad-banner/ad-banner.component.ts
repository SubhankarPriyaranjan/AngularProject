import { Component, Input, OnInit, ViewChild, ComponentFactoryResolver, OnDestroy , ComponentRef, ElementRef} from '@angular/core';

import { AdDirective, AdItem , AdComponent} from './index';

@Component({
  selector: 'app-ad-banner',
  template: `
              <div class="ad-banner">
              <button type="button" class="close ad-banner-close pull-right"  (click)="removeComponent()" #closeBtn>
              <span aria-hidden="true">&times;</span></button>
                <ng-template ad-host>
              </ng-template>
              </div>
              <!--
              <button (click)="removeComponent()">Remove Component</button>
              -->
            `
})
export class AdBannerComponent implements OnInit, OnDestroy {
  @Input() ads: AdItem[];
  currentAdIndex = -1;
  @ViewChild(AdDirective, { static: true }) adHost: AdDirective;
  @ViewChild('closeBtn', { static: false }) closeBtn: ElementRef;
  interval: any;
ref: ComponentRef<any>;
  constructor(private componentFactoryResolver: ComponentFactoryResolver) { }

  ngOnInit() {
    this.loadComponent();
    this.getAds();
    //  this.removeAllAdvertisment();
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

  loadComponent() {
    this.currentAdIndex = (this.currentAdIndex + 1) % this.ads.length;
    const adItem = this.ads[this.currentAdIndex];

    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(adItem.component);

    const viewContainerRef = this.adHost.viewContainerRef;
    viewContainerRef.clear();

    const componentRef = viewContainerRef.createComponent(componentFactory);
     this.ref = componentRef;
    (<AdComponent>componentRef.instance).data = adItem.data;
  }

  removeComponent() {
    try {
      this.ref.destroy();
       clearInterval(this.interval);
       this.closeBtn.nativeElement.style.display = 'none'

    } catch (e) {

    }
        //  this.ref.destroy();
  }
  removeAllAdvertisment() {
    if (this.ref !== null) {
    setTimeout(() => {
      this.removeComponent();
    }, 10000)
    }
  }

  getAds() {
    this.interval = setInterval(() => {
      this.loadComponent();
    }, 3000);
  }
}

