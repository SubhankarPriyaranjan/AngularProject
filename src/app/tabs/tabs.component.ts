import {
    Component,
    ContentChildren,
    QueryList,
    AfterContentInit,

  } from '@angular/core';

  import { TabComponent } from './tab.component';


  @Component({
    // bottomEleDiv
    selector: 'my-tabs',
    template: `
    <div class="tabComponentDiv">
    <div class="">
    <ul class="nav nav-tabs">
    <li *ngFor="let tab of tabs" (click)="selectTab(tab)" [class.active]="tab.active">
      <a class="" href="javascript:void(0)">{{tab.title}}</a>
    </li>
  </ul>
    </div>
  <div class="tabContent">  <ng-content></ng-content></div>

  </div>




    `,
    styles: [
      `
      ul.nav-tabs{
          padding:0px !important;
          margin-left:10px;
      }
      .pane{
        padding:0px !important;
      }
      ul.nav-tabs li{

        padding: 5px 10px;
        border-width: 0px 1px 0px 1px;
        border-style: solid;
        border-color: #9e9898;
        color:#fff;

      }
      ul.nav-tabs li.active{

        border-width: 3px 3px 0px 3px !important;
        border-color:#1d2345;
      }
      ul.nav-tabs li a:hover{
        font-weight:bold;
        color:#000;
      }
      ul.nav-tabs li a{

        color:#000;
      }
     ul.nav-tabs li.active a{
        font-weight:bold;
          color:#00f;
      }

      .tab-close {
        color: gray;
        text-align: right;
        cursor: pointer;
      }
      `
    ]
  })
  export class TabsComponent implements AfterContentInit {

    @ContentChildren(TabComponent) tabs: QueryList<TabComponent>;

    // contentChildren are set
    ngAfterContentInit() {
      // get all active tabs
      let activeTabs = this.tabs.filter((tab)=>tab.active);

      // if there is no active tab set, activate the first
      if(activeTabs.length === 0) {
        this.selectTab(this.tabs.first);
      }
    }

    selectTab(tab: any){
      // deactivate all tabs
      this.tabs.toArray().forEach(tab => tab.active = false);

      // activate the tab the user has clicked on.
      tab.active = true;
    }
  }
