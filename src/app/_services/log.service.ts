import { Injectable } from '@angular/core';
import { LogLevel } from 'app/constants/AllConstrants';
import { LogEntry } from 'app/logger/logEntry';
import { LogPublisher } from 'app/logger';
import { LogPublishersService } from 'app/logger/log-publishers.service';
import { ILoggerService } from 'app/Interfaces/logger.interface';
 
@Injectable()
export class LogService implements ILoggerService {
  level: LogLevel = LogLevel.All;
  logWithDate: boolean = true;
  publishers: LogPublisher[];
  constructor(private publishersService:
    LogPublishersService) {
    // Set publishers
    this.publishers = this.publishersService.publishers;
  }

  debug(className: string, functionName: string, msg: string, ...optionalParams: any[]) {
    this.writeToLog(className, functionName, msg, LogLevel.Debug,optionalParams); 
  }

  info(className: string, functionName: string, msg: string, ...optionalParams: any[]) {
    this.writeToLog(className, functionName, msg, LogLevel.Info,optionalParams);
  }

  warn(className: string, functionName: string, msg: string, ...optionalParams: any[]) { 
    this.writeToLog(className, functionName, msg, LogLevel.Warn,optionalParams); 
  }

  error(className: string, functionName: string, msg: string, ...optionalParams: any[]) { 
    this.writeToLog(className, functionName, msg, LogLevel.Error,optionalParams);  
  }

  fatal(className: string, functionName: string, msg: string, ...optionalParams: any[]) {
    this.writeToLog(className, functionName, msg, LogLevel.Fatal,optionalParams);
    
  }

  log(className: string, functionName: string, msg: string, ...optionalParams: any[]) {
    this.writeToLog(className, functionName, msg, LogLevel.All,optionalParams);
  }
  clear() {
    for (let logger of this.publishers) {
      logger.clear();
    }
  }

   writeToLog(className: string, functionName: string, msg: string, level: LogLevel, params: any[]) {
    if (this.shouldLog(level)) {
      let entry: LogEntry = new LogEntry();
      entry.className = className;
      entry.functionName = functionName;
      entry.message = msg;
      entry.level = level;
      entry.extraInfo = params;
      entry.logWithDate = this.logWithDate;
      for (let logger of this.publishers) {
        logger.log(entry)
          .subscribe(
            /*
            response =>
                     console.log(response)
                     */
          );
      }

    }
  }
  shouldLog(level: LogLevel): boolean {
    let ret: boolean = false;
    if ((level >= this.level &&
      level !== LogLevel.Off) ||
      this.level === LogLevel.All) {
      ret = true;
    }
    return ret;
  }

}