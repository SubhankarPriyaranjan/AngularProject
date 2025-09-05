import { Component } from "@angular/core";
import { LogService } from 'app/_services/log.service';
      
@Component({
  selector: "app-log",
  moduleId: module.id,
  templateUrl: "logger.component.html"
})
export class LoggerComponent {
  constructor(private logger: LogService) {
  }
      
  collectLog(): void {
    this.logger.log(LoggerComponent.name,"inside collectLog()","Test 2 Parameters",
    "Paul", "Smith");
this.logger.debug(LoggerComponent.name,"inside collectLog()","Test Mixed Parameters",
      true, false, "Paul", "Smith");
let values = ["1", "Paul", "Smith"];
this.logger.warn(LoggerComponent.name,"inside collectLog()","Test String and Array",
     "Some log entry", values);
this.logger.info(LoggerComponent.name,"inside collectLog()","this is info message");
this.logger.error(LoggerComponent.name,"inside collectLog()",'this is error message',typeof LoggerComponent.name);
this.logger.fatal(LoggerComponent.name,"inside collectLog()","this is fatal error");
  }
  clearLog(){
    this.logger.clear();
  }
}