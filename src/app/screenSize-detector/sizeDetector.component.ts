import { AfterViewInit, Component, ElementRef, HostListener } from "@angular/core";
import { SCREEN_SIZE } from "app/constants/AllConstrants";
import { ResizeService } from "app/_services/resize.service";
@Component({
  selector:'app-size-detector',
  templateUrl:'sizeDetector.component.html'
})
export class SizeDetectorComponent implements AfterViewInit {
    constructor(private elementRef: ElementRef, private resizeSvc: ResizeService) { }
  prefix = 'is-';
  sizes:any[];
  

  @HostListener("window:resize", [])
  private onResize() {
    this.detectScreenSize();
  }
  ngOnInit(){
    this.sizes = [
      {
        id: SCREEN_SIZE.XS, name: 'xs', css: `d-block d-sm-none`
      },
      {
        id: SCREEN_SIZE.SM, name: 'sm', css: `d-none d-sm-block d-md-none`
      },
      {
        id: SCREEN_SIZE.MD, name: 'md', css: `d-none d-md-block d-lg-none`
      },
      {
        id: SCREEN_SIZE.LG, name: 'lg', css: `d-none d-lg-block d-xl-none`
      },
      {
        id: SCREEN_SIZE.XL, name: 'xl', css: `d-none d-xl-block`
      },
    ];
    setTimeout(()=>{
      this.detectScreenSize();
    },1000)
  
}
  ngAfterViewInit() {
    this.detectScreenSize();
  }


private detectScreenSize() {

    const currentSize = this.sizes.find(x => {
      // get the HTML element
      const el = this.elementRef.nativeElement.querySelector(`.${this.prefix}${x.id}`);

      // check its display property value
      const isVisible = window.getComputedStyle(el).display != 'none';

      return isVisible;
    });

    this.resizeSvc.onResize(currentSize.id);
}


}
