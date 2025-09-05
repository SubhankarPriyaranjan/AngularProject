import { Component, OnInit,  Renderer2 } from '@angular/core';
import { FormBuilder} from '@angular/forms';
import { FormValidator } from '../validators/validators';
import { AllService, DataService, LogService } from '../_services/index';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { AdService } from '../_services/ad.service';
import { AdItem } from '../Ad-banner/index';
import { aboutScema } from 'app/Common/CommonSchema';


@Component({
    moduleId: module.id,
    selector:'app-home',
    templateUrl: 'home.component.html',
})

export class HomeComponent implements OnInit {
    ads: AdItem[];
    message:any;
    aboutDetails: any;
    urlParam:string;

    constructor(private router: Router, private Formvalidate: FormValidator,
        public commonService: AllService,
        public formBuilder: FormBuilder,
        private renderer: Renderer2,
        private adService: AdService,
        private activedRouter: ActivatedRoute,
        public dataserve: DataService,
        private logService: LogService,
    ) {

    }

    ngOnInit() {
        // let demoEvt= this.renderer.selectRootElement('#public');
        // this.renderer.addClass(this.inp1.nativeElement, 'home-menu');
        this.aboutDetails = aboutScema;
        window.scrollTo(0, 0);
        this.activedRouter.queryParams.subscribe((params: Params) => {
            this.urlParam = params['utm_source'];
            this.logService.log('HomeComponent', 'ngOnInit()', 'urlParam-', this.urlParam)
        });
        this.dataserve.srcUrl = this.urlParam ? this.urlParam : null;
        this.ads = this.adService.getAds();
        // this.goToSelectedDiv('MultiCenter');
    }
    private goToSelectedDiv(elementId:string){
        const flavoursContainer = document.getElementById(elementId);
        const flavoursScrollWidth = flavoursContainer.scrollWidth;

        window.addEventListener('load', () => {
            self.setInterval(() => {
                if (flavoursContainer.scrollLeft !== flavoursScrollWidth) {
                    flavoursContainer.scrollTo(flavoursContainer.scrollLeft + 1, 0);
                }
            }, 15);
        });
        // const myDivEle = document.getElementById("MulId")
        // const myDiv = (document.getElementById(elementId));
        // const toWidth : number = (myDiv.scrollWidth / 3)

        // myDiv.scrollLeft = +toWidth.toFixed();
      }


}
