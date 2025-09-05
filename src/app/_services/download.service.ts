import { Injectable } from '@angular/core';
import * as JSZip from 'jszip';
import * as fs from 'file-saver';

@Injectable()
export class DownloadService{
    private setting = {
        element: {
          dynamicDownload: null as HTMLElement
        }
      }
    
    
      
      dynamicDownloadTxt(fileName:string,data:any) {
          this.dyanmicDownloadByHtmlTag({
            fileName: fileName,
            text: JSON.stringify(data)
          });
    
    
      }
    
      dynamicDownloadJson(fileName:string,data:any) {
       
          this.dyanmicDownloadByHtmlTag({
            fileName: fileName,
            text: JSON.stringify(data)
          });
        
      }
      
      
    
      private dyanmicDownloadByHtmlTag(arg: {
        fileName: string,
        text: string
      }) {
        if (!this.setting.element.dynamicDownload) {
          this.setting.element.dynamicDownload = document.createElement('a');
        }
        const element = this.setting.element.dynamicDownload;
        const fileType = arg.fileName.indexOf('.json') > -1 ? 'text/json' : 'text/plain';
        element.setAttribute('href', `data:${fileType};charset=utf-8,${encodeURIComponent(arg.text)}`);
        element.setAttribute('download', arg.fileName);
    
        var event = new MouseEvent("click");
        element.dispatchEvent(event);
      }


    downloadCSVFile(data, filename='name', header) {
      let csvData = this.ConvertToCSV(data, header);
      let blob = new Blob(['\ufeff' + csvData], { type: 'text/csv;charset=utf-8;' });
      let dwldLink = document.createElement("a");
      let url = URL.createObjectURL(blob);
      let isSafariBrowser = navigator.userAgent.indexOf('Safari') != -1 && navigator.userAgent.indexOf('Chrome') == -1;
      if (isSafariBrowser) {  //if Safari open in new window to save file with random filename.
          dwldLink.setAttribute("target", "_blank");
      }
      dwldLink.setAttribute("href", url);
      dwldLink.setAttribute("download", filename + ".csv");
      dwldLink.style.visibility = "hidden";
      document.body.appendChild(dwldLink);
      dwldLink.click();
      document.body.removeChild(dwldLink);
  }
    downloadZIPFile(data, filename='name',reportType:boolean) {
      const subHeader = reportType ? ["B2B","B2CL","B2CS","CDNR","CDNUR","EXEMP","HSN","B2BA","B2CLA","B2CSA","CDNRA","CDNURA","EXP","EXPA","AT","ATA","ATADJ","ATADJA","DOCS"]: ["GSTR2 Voucher Register"];
      var zip = new JSZip();
      data.forEach(dataFromArray);
      function dataFromArray(value,index){      
        zip.file(subHeader[index]+ ".csv",value);
      }   
      zip.generateAsync({ type: "blob" })
      .then(function (content) {
        fs.saveAs(content, filename+".zip");
      });
  }
  ConvertToCSV(objArray, headerList) {
    let array = typeof objArray != 'object' ? JSON.parse(objArray) : objArray;
    let str = '';
    let row = 'S.No,';

    for (let index in headerList) {
        row += headerList[index] + ',';
    }
    row = row.slice(0, -1);
    str += row + '\r\n';
    for (let i = 0; i < array.length; i++) {
        let line = (i+1)+'';
        for (let index in headerList) {
           let head = headerList[index];

            line += ',' + array[i][head];
        }
        str += line + '\r\n';
    }
    return str;
    }     
}