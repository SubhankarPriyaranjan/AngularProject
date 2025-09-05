import { Component, OnInit, ViewEncapsulation, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { Router,  NavigationEnd } from '@angular/router';
import { Key_Name } from 'app/constants/AllConstrants';
import { LoaderService } from 'app/services/loader.service';
import { CanonicalService, LogService } from 'app/_services';
@Component({

  templateUrl: './public.component.html',
  styleUrls: [
    '../../assets/css/custom.scss','public.component.scss'
  ],
  encapsulation: ViewEncapsulation.None
})

export class PublicComponent implements OnInit {
  @ViewChild('demoTxt', { static: false }) inp: ElementRef;
  public url = '';
  currentYear: number;
  constructor(
    private loaderService: LoaderService,
    private router: Router,
    private renderer: Renderer2,
    private logService:LogService,
    private canonicalService: CanonicalService
    ) {
    this.canonicalService.updateCanonicalUrl();
    this.router.events.subscribe((val) => {
      if (val instanceof NavigationEnd) {
        //     console.log(val.url);
        this.url = val.url;
      }

    });
  }


  ngOnInit() {
    this.currentYear = new Date().getFullYear();
    setTimeout(() => {
      this.loaderService.loaderShowAndHide(false)
    }, 2000)
  }
  private goToSelectedDiv(elementId:string){
    this.logService.log('PublicComponent','goToSelectedDiv()','call internally','elementId-',elementId);
    document.getElementById(elementId).scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "nearest"
    });
  }
  scrollById(targetId:string){
    this.logService.log('PublicComponent','scrollById()','onClick','targetId-',targetId);
    if(document.getElementById(targetId) != null){
      this.logService.log('PublicComponent','scrollById()','onClick','target element   present');
      this.goToSelectedDiv(targetId);

}else{
  this.logService.log('PublicComponent','scrollById()','onClick','target element   not found');
  this.router.navigate(['/home']);
  setTimeout(()=>{
    this.goToSelectedDiv(targetId);
  },1)
  
}
   
  }
  goToDemoForm() {
    // let demoEvt = document.querySelector("#demoText");  
    if (this.url === '/home') {
      const demoEvt = this.renderer.selectRootElement('#demoText');
      if (demoEvt) {
        demoEvt.scrollIntoView();
        demoEvt.focus();
      } else {
        this.router.navigate(['/']);
      }
    } else {
      this.router.navigate(['/home']);
    }
  }

}
