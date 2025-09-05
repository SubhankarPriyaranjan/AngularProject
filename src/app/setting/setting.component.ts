import { Component, OnInit } from "@angular/core";

@Component({
    moduleId:module.id,
    templateUrl:'setting.component.html',
    styleUrls:['setting.component.scss']
})

export class SettingComponent implements OnInit{
    IsStrictMode:boolean;
    constructor(){

    }
    ngOnInit(){
        this.IsStrictMode=false;
    }
    onChangeStrictMode(){
        console.log(this.IsStrictMode)
    }
}