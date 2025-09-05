import { LogLevel } from 'app/constants/AllConstrants';

export class LogEntry {
    // Public Properties
  entryDate: Date = new Date();
  className: string = '';
  functionName: string = '';
  message: string = "";
  level: LogLevel = LogLevel.Debug;
  extraInfo: any[] = [];
  logWithDate: boolean = true;
      
 private buildLogString(): string {
    let ret: string = "";
      
    if (this.logWithDate) {
      ret = new Date() + " - ";
    }
    ret += "Type: " + LogLevel[this.level];
    ret += ' - Class Name: ' + this.className;
    ret += ' - Function Name: ' + this.functionName;
    ret += " - Message: " + this.message;
    
    if (this.extraInfo.length) {
      ret += " - Extra Info: "
        + this.formatParams(this.extraInfo);
    }
      
    return ret;
  }
      
  private formatParams(params: any[]): string {
    let ret: string = params.join(",");
      
    // Is there at least one object in the array?
    if (params.some(p => typeof p == "object")) {
      ret = "";
      // Build comma-delimited string
      for (let item of params) {
        ret += JSON.stringify(item) + ",";
      }
    }
      
    return ret;
  }

 WriteToLog(){
    switch(this.level){
      case LogLevel.Debug:{
        console.debug(this.buildLogString())
        break
      }
      case LogLevel.Info:{
        console.info(this.buildLogString())
        break
      }
      case LogLevel.Warn:{
        console.warn(this.buildLogString())
        break
      }
      case LogLevel.Error:{
        console.error(this.buildLogString())
        break
      }
     
      default:{
        console.log(this.buildLogString())
        break
      }
    }
  }
}