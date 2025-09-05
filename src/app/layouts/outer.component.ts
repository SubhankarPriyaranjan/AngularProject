import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { LoaderService } from 'app/services/loader.service';

@Component({

  templateUrl: './outer.component.html',
  styleUrls: [
    '../../assets/css/custom.scss',
  ],
  encapsulation: ViewEncapsulation.None
})

export class OuterComponent implements OnInit {

  constructor(
    private loaderService: LoaderService,
  ){}
  ngOnInit(){
    this.loaderService.loaderShowAndHide(false);
  }
}
