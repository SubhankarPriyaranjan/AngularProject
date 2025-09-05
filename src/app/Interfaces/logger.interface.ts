import { LogLevel } from 'app/constants/AllConstrants';

export interface ILoggerService {
    writeToLog(className:string, functionName:string,msg: string,level: LogLevel,params: any[]):void;
    clear():void;
    shouldLog(level: LogLevel): boolean;
}
