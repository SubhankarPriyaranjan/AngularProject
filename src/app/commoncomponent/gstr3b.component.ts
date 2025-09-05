import { DatePipe } from "@angular/common";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { currency, File_Prefix, GstTypes, Key_Name } from "app/constants/AllConstrants";
import { AlertUtility, FunctionUtils, StringUtility } from "app/Utils";
import { FormValidator } from "app/validators/validators";
import {  GSTR3BDetails, Gstr3BItcInputModel } from "app/_models";
import { AllService,LogService } from "app/_services";
import { Workbook } from "exceljs";
import * as fs from 'file-saver';

@Component({
  moduleId:module.id,
  templateUrl:'gstr3b.component.html',
  providers:[DatePipe]
})
export class GSTR3BComponent{
  @ViewChild('gstr3bITCInputBtn', { static: false }) gstr3bITCInputBtn: ElementRef;
  stringUtility = new StringUtility();
  alertUtility = new AlertUtility();
  message: string;
  isLoading: boolean;
  IsUserSelectDate: boolean;
  minToDate: Date;
  fromDate: Date;
  toDate: Date;
  today: Date;
  maxFromDate: Date;
  selectedOption: string;
  startDate: Date;
  endDate: Date;
  currency: currency;
 GSTR3Details: GSTR3BDetails;
 form:FormGroup;
 model= new Gstr3BItcInputModel();
//5.1
Description:string;
IntegratedTax: number;
CentralTax: number;
StateUTTax: number;
Cess: number;
selectDateValue:string;

 constructor(
  private AllServices: AllService,
  private functionUtil: FunctionUtils,
  private logService: LogService,
  private datePipe: DatePipe,
  private  formBuilder: FormBuilder,
  private formValidator: FormValidator,

) { }
buildForm() {
  this.form = this.formBuilder.group({
      reverseCGST: ['',Validators.min(0)],
      reverseSGST: ['',Validators.min(0)],
      reverseIGST: ['',Validators.min(0)],
      reverseCESS: ['',Validators.min(0)],
      ineligibleCGST: ['',Validators.min(0)],
      ineligibleSGST: ['',Validators.min(0)],
      ineligibleIGST: ['',Validators.min(0)],
      ineligibleCESS: ['',Validators.min(0)],
      IntegratedTax: ['',Validators.min(0)],
      CentralTax: ['',Validators.min(0)],
      StateUTTax: ['',Validators.min(0)],
      Cess: ['',Validators.min(0)],
      Description:[],
  });
}

ngOnInit(): void {
  this.buildForm();
  this.today = new Date();
this.currency = FunctionUtils.getCurrency();
this.selectDateValue = Key_Name.SelectDateFromCalender;
this.onChangeDate(Key_Name.SelectDateFromCalender);
}

getGSTR3B(startDate?: Date, endDate?: Date) {
  this.message = this.stringUtility.loadingMessage;
  this.isLoading = true;
  this.AllServices.GetGSTR3ByOrganization(startDate, endDate).subscribe(
    data => {

      this.logService.log('GSTR3BComponent', 'getGSTR3B()', 'gstr3b details-', data);
      if (data) {
        this.GSTR3Details = data;
        this.openGst3bItcInputModel();
       this.message ='';

        this.logService.log('GSTR3BComponent', 'getGSTR3b()', 'data in local ', this.GSTR3Details);
      } else {
        this.message = this.stringUtility.unAvailableMessage;
        this.logService.warn('GSTR3BComponent', 'getGSTR3B()', 'no data available-', data);
      }
      this.isLoading = false;     
    },
    error => {
      this.isLoading = false;
      this.message = this.stringUtility.errorMessage;
      this.logService.error('GSTR3BComponent', 'getGSTR3B()', 'error details-', error);
    }
  )
}

onChangeDate(value: any) {
  this.IsUserSelectDate = false;
  this.fromDate = null;
  this.toDate = null;
  this.minToDate = this.today;
  this.maxFromDate = this.today;
  this.isLoading = true;
  this.GSTR3Details = null;


  switch (value) {
    case Key_Name.YTD: {
      const currentYear = this.today.getFullYear();
      const date2 = (new Date('1/1/' + currentYear))
      const date1 = this.today;
      this.selectedOption = 'Year To Date'
      this.startDate = date2;
      this.endDate = date1;
      this.getGSTR3B(date1, date2);

      break;
    }
    case Key_Name.Today: {
      const date2 = new Date(this.datePipe.transform(this.today, 'shortDate'));
      const date1 = this.today;
      this.selectedOption = 'Today'
      this.startDate = date2;
      this.endDate = date1;
      this.getGSTR3B(date1, date2);

      break;
    }
    case Key_Name.LastOneMonth: {
      const todayDate = new Date();
      const last1monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 1))
      const date2 = last1monthDay;
      const date1 = this.today;
      this.selectedOption = 'Last One Month'
      this.startDate = date2;
      this.endDate = date1;
      this.getGSTR3B(date1, date2);


      break;
    }
    case Key_Name.LastThreeMonth: {
      const todayDate = new Date();
      const last3monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 3))
      const date2 = last3monthDay;
      const date1 = this.today;
      this.selectedOption = 'Last Three Month'
      this.startDate = date2;
      this.endDate = date1;
      this.getGSTR3B(date1, date2);

      break;
    }
    case Key_Name.LastSixMonth: {
      const todayDate = new Date();
      const last6monthDay = new Date(todayDate.setMonth(todayDate.getMonth() - 6))
      const date2 = last6monthDay;
      const date1 = this.today;
      this.selectedOption = 'Last Six Month'
      this.startDate = date2;
      this.endDate = date1;
      this.getGSTR3B(date1, date2);

      break;
    }
    case Key_Name.LastOneYear: {
      const todayDate = new Date();
      const last1yearDay = new Date(todayDate.setFullYear(todayDate.getFullYear() - 1))
      const date2 = last1yearDay;
      const date1 = this.today;
      this.selectedOption = 'Last 1 Year'
      this.startDate = date2;
      this.endDate = date1;
      this.getGSTR3B(date1, date2);

      break;
    }
    case Key_Name.CurrentFiscalYear: {  
      const todayDate = new Date();
       const date1 = this.today; 
      const month = todayDate.getMonth();
      const year= month < 3 ? todayDate.getFullYear()-1 : todayDate.getFullYear();
      this.selectedOption = 'Current Fiscal Year';
      const date2 = new Date(year,3,1);
       this.startDate = date2;
       this.endDate = date1;
       this.getGSTR3B(date1, date2);
      break;
    }
    case Key_Name.SelectDateFromCalender: {
      this.isLoading = false;
      this.message = '';
      this.IsUserSelectDate = true;
      break;
    }
    default: {
      this.selectedOption = 'All';
      this.startDate = null;
      this.endDate = this.today;
      this.getGSTR3B();
    break;
    }
  }

}

onChooseDate(date, data) {
//  this.GSTR1Details = null
  switch (data) {
    case 'from': {
      this.fromDate = new Date(date);
      this.minToDate = date;
      break;
    }
    case 'to': {
      this.toDate = new Date(date);
      this.maxFromDate = date;

      break;
    }
  }
}
openGst3bItcInputModel(){
  this.isLoading = true;
  //if (this.fromDate != null && this.toDate != null) {
    this.model = new Gstr3BItcInputModel();
    this.buildForm();
    this.gstr3bITCInputBtn.nativeElement.click();
 // } else {
  //  this.isLoading = false;
 //   return false;
 // }
}
resetLateFeedata(){
  this.Description='';
  this.IntegratedTax=0.00;
  this.CentralTax=0.00;
  this.StateUTTax=0.00;
  this.Cess=0.00;

}
goToChooseDate() {
  this.isLoading = true;
  if (this.fromDate != null && this.toDate != null) {
    if (this.fromDate > this.toDate) {
      this.isLoading = false;
      return false;
    } else {
    //  this.buildForm();
      const date2 = this.fromDate;
      const date1 = this.toDate;
      this.selectedOption = ''
      this.startDate = date2;
      this.endDate = date1;
      this.resetLateFeedata();
       this.getGSTR3B(date1, date2);

      return true;
    }
  } else {
    this.isLoading = false;
    return false;
  }
}
onSkipItcInput(){
  this.resetLateFeedata();
  this.model = new Gstr3BItcInputModel();
  this.calculateNetItc();
}
setDefaultValue(){
  this.model.ineligibleCESS = this.model.ineligibleCESS || 0;
  this.model.ineligibleCGST = this.model.ineligibleCGST || 0;
  this.model.ineligibleSGST = this.model.ineligibleSGST || 0;
  this.model.ineligibleIGST = this.model.ineligibleIGST || 0;
  this.model.reverseCESS = this.model.reverseCESS || 0;
  this.model.reverseCGST = this.model.reverseCGST || 0;
  this.model.reverseSGST = this.model.reverseSGST || 0;
  this.model.reverseIGST = this.model.reverseIGST || 0;

}
calculateNetItc(){
  this.IntegratedTax= this.IntegratedTax? +this.IntegratedTax.toFixed(2): 0.00;
  this.CentralTax= this.CentralTax? +this.CentralTax.toFixed(2): 0.00;
  this.StateUTTax= this.StateUTTax? +this.StateUTTax.toFixed(2): 0.00;
  this.Cess= this.Cess? +this.Cess.toFixed(2): 0.00;

this.setDefaultValue();
  const itcsgst = [0];
  const itccgst = [0];
  const itcigst = [0];
  const itccess = [0];
  const reversesgst = [0];
  const reversecgst = [0];
  const reverseigst = [0];
  const reversecess = [0];
  let netcgst=0;
  let netsgst=0
  let netigst=0
  let netcess=0
  let remainingItcIgst = 0;
 
  this.logService.log('GSTR3BComponent', 'calculateNetItc()', 'model details-',this.model );
 if(this.GSTR3Details.lstITCAvailable ){
  this.GSTR3Details.lstITCAvailable.forEach(data =>{
    itccess.push(data.Cess);
    itccgst.push(data.CentralTax);
    itcsgst.push(data.StateUTTax);
    itcigst.push(data.IntegratedTax);
  })
 }
  if( this.GSTR3Details.lstITCReversed ){
    this.GSTR3Details.lstITCReversed.forEach((data,index) =>{
     if(!index){
      data.CentralTax = this.model.reverseCGST;
      data.Cess = this.model.reverseCESS;
      data.StateUTTax = this.model.reverseSGST;
      data.IntegratedTax = this.model.reverseIGST;
     }
     if(index < 2){
      reversecess.push(data.Cess);
      reversecgst.push(data.CentralTax);
      reversesgst.push(data.StateUTTax);
      reverseigst.push(data.IntegratedTax);
     }else{
       const totalitccgst = itccgst.reduce((a, b) => a + b);
       const totalitcsgst = itcsgst.reduce((a, b) => a + b);
       const totalitcigst = itcigst.reduce((a, b) => a + b);
       const totalitccess = itccess.reduce((a, b) => a + b);
       const totalreversecgst = reversecgst.reduce((a, b) => a + b);
       const totalreversesgst = reversesgst.reduce((a, b) => a + b);
       const totalreverseigst = reverseigst.reduce((a, b) => a + b);
       const totalreversecess = reversecess.reduce((a, b) => a + b);
       netcgst = totalitccgst-totalreversecgst;
       netsgst = totalitcsgst-totalreversesgst;
       netigst = totalitcigst-totalreverseigst;
       netcess = totalitccess-totalreversecess;
       netcgst = FunctionUtils.roundDecimal(netcgst,2);
       netsgst = FunctionUtils.roundDecimal(netsgst,2);
       netigst = FunctionUtils.roundDecimal(netigst,2);
       netcess = FunctionUtils.roundDecimal(netcess,2);
       data.CentralTax = netcgst;
       data.Cess = netcess;
       data.IntegratedTax = netigst;
       data.StateUTTax = netsgst;
     }
      

    })
  }
  if( this.GSTR3Details.lstIneligibleITC ){
    this.GSTR3Details.lstIneligibleITC.forEach((data,index) =>{
      if(!index){
        data.CentralTax = this.model.ineligibleCGST;
        data.Cess = this.model.ineligibleCESS;
        data.StateUTTax = this.model.ineligibleSGST;
        data.IntegratedTax = this.model.ineligibleIGST;
      }
     
    })
  }
if(this.GSTR3Details.lstPaymentOfTax){
  remainingItcIgst = netigst;
  this.GSTR3Details.lstPaymentOfTax.forEach((data,index)=>{
    switch(data.Description){
      case GstTypes.IGST:{
        data.ITCCentralTax = 0;
          data.ITCState_UTTax = 0;
          data.ITCCess = 0;
          if(netigst < 0){
            data.ITCIGST = 0;
            data.TaxPayble += Math.abs(netigst);
            remainingItcIgst =0;
          }else{
            data.ITCIGST = Math.min(netigst,data.TaxPayble);
            remainingItcIgst -=data.ITCIGST
          }
         
          
          break;
      }
      case GstTypes.CGST:{
        data.TaxPayble=(netcgst < 0)?(data.TaxPayble + Math.abs(netcgst)):data.TaxPayble;
          data.ITCState_UTTax = 0;
          data.ITCCess = 0;
          if(netigst < 0){
            data.ITCIGST = 0;
            data.ITCCentralTax = (netcgst < 0)?0:Math.min(data.ITCCentralTax,netcgst);
            remainingItcIgst =0;
          }else{
            data.ITCIGST = (remainingItcIgst > 0)?Math.min(remainingItcIgst,data.TaxPayble):0;
            data.ITCCentralTax =(netcgst < 0)?0:Math.min((data.TaxPayble - data.ITCIGST),netcgst);
            remainingItcIgst -= data.ITCIGST;
          }
          break;
      }
      case GstTypes.SGST:{
        data.TaxPayble=(netsgst < 0)?(data.TaxPayble + Math.abs(netsgst)):data.TaxPayble;
        data.ITCCentralTax = 0;
        data.ITCCess = 0;
        if(netigst < 0){
          data.ITCIGST = 0;
          data.ITCState_UTTax = (netsgst < 0)?0:Math.min(data.ITCState_UTTax,netsgst);
          remainingItcIgst =0;
        }else{
          data.ITCIGST = (remainingItcIgst > 0)?Math.min(remainingItcIgst,data.TaxPayble):0;
          data.ITCState_UTTax =(netsgst < 0)?0:Math.min((data.TaxPayble - data.ITCIGST),netsgst);

        }
        break;
    }
    case GstTypes.CESS:{
      data.TaxPayble=(netcess < 0)?(data.TaxPayble + Math.abs(netcess)):data.TaxPayble;
      data.ITCIGST = 0;
      data.ITCState_UTTax = 0;
      data.ITCCentralTax = 0;
      data.ITCCess = (netcess < 0)?0:Math.min(data.TaxPayble,netcess)
    }
    }
  })
}

  this.message='';
}
  exportExcel(){
    if(this.GSTR3Details){
      const workbook = new Workbook();
      const worksheet1 = workbook.addWorksheet('GSTR3B');
      worksheet1.mergeCells('A1:L1');
      worksheet1.getCell('A1').value ='Form GSTR-3B';
      worksheet1.getRow(1).alignment = { vertical: 'middle', horizontal: 'center'  };
      worksheet1.mergeCells('A2:L2');
      worksheet1.getCell('A2').value ='[See Rule 61(5)]';
      worksheet1.getRow(2).alignment = { vertical: 'middle', horizontal: 'center'  };
      worksheet1.mergeCells('A5:J5');
      worksheet1.getCell('A5').value = 'GSTIN : '+ ((this.GSTR3Details.GSTIN)?this.GSTR3Details.GSTIN:'');
        worksheet1.getCell('K5').value = 'Year';
        worksheet1.getCell('L5').value = this.GSTR3Details.Year;
        worksheet1.getCell('K6').value = 'Month';
        worksheet1.getCell('L6').value = this.GSTR3Details.Month;
        worksheet1.mergeCells('A7:J7');
        worksheet1.getCell('A7').value = '2. Legal name of the registered person :'+this.GSTR3Details.LegalName;
        worksheet1.mergeCells('A8:L8');
        worksheet1.getCell('A8').value = '3.1  Detail of Outward supplies and inward supplies liable to reverse charges';
        worksheet1.getRow(9).values = ['Nature of Supplies','Total Taxable Value', 'Integrated Tax',
          'Central Tax', 'State/UT Tax', 'Cess'
        ]
        worksheet1.columns = [
          { key: 'NatureOfSupplies', width: 40, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
          { key: 'TotalTaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
          { key: 'IntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
          { key: 'CentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
          { key: 'StateTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
          { key: 'Cess', width: 15, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },

        ];
        worksheet1.addRow({
          NatureOfSupplies: 1,
          TotalTaxableValue:2,
          IntegratedTax:3,
          CentralTax: 4,
          StateTax: 5,
          Cess:6,

        }, "n");

        if (this.GSTR3Details.lstOutWardInwardSupplies && this.GSTR3Details.lstOutWardInwardSupplies.length) {
          this.GSTR3Details.lstOutWardInwardSupplies.forEach((e, i) => {
            worksheet1.addRow({
              NatureOfSupplies: e.NatureOfSupplies,
              TotalTaxableValue:e.TotalTaxable.toFixed(2),
              IntegratedTax: (e.NatureOfSupplies == '(c)Other outward supplies, (Nil rated,exempted)') || (e.NatureOfSupplies == '(e)Non-GST Outward supplies') ? '':e.IntegratedTax.toFixed(2),
              CentralTax: (e.NatureOfSupplies == '(b)Outward taxable supplies (zero rated)') || (e.NatureOfSupplies == '(c)Other outward supplies, (Nil rated,exempted)') || (e.NatureOfSupplies == '(e)Non-GST Outward supplies')? '':e.CentralTax.toFixed(2),
              StateTax: (e.NatureOfSupplies == '(b)Outward taxable supplies (zero rated)') || (e.NatureOfSupplies == '(c)Other outward supplies, (Nil rated,exempted)') || (e.NatureOfSupplies == '(e)Non-GST Outward supplies')? '': e.StateUTTax.toFixed(2),
              Cess: (e.NatureOfSupplies == '(c)Other outward supplies, (Nil rated,exempted)') || (e.NatureOfSupplies == '(e)Non-GST Outward supplies') ? '' :e.Cess.toFixed(2),
              
            }, "n");
          });

        } else
          worksheet1.addRow("n");

          worksheet1.addRow({
            NatureOfSupplies: 'Total',
            TotalTaxableValue: this.GSTR3Details.totalOutWardInwardSupplies.TotalTaxable,
            IntegratedTax:this.GSTR3Details.totalOutWardInwardSupplies.TotalIntegratedTax,
            CentralTax: this.GSTR3Details.totalOutWardInwardSupplies.TotalCentralTax,
            StateTax: this.GSTR3Details.totalOutWardInwardSupplies.TotalState_UTTax,
            Cess: this.GSTR3Details.totalOutWardInwardSupplies.TotalCess,
  
          }, "n");

          const outWardSuppCount= this.GSTR3Details.lstOutWardInwardSupplies.length;
          const newRowIterSupplierNo = outWardSuppCount + 13;
          
            // const InterStateSuppliesCount= this.GSTR3Details.lstInterStateSuppliesToUnregisteredPerson.length +2;
            const InterStateSuppliesCount= this.GSTR3Details.lstOutWardInwardSupplies.length +2;
          const newRowInterStateSupplies = newRowIterSupplierNo + InterStateSuppliesCount +6;

          worksheet1.mergeCells(`A+${newRowIterSupplierNo}+:L+${newRowIterSupplierNo}`);
          worksheet1.getCell('A'+newRowIterSupplierNo).value = '4. Eligible ITC';
          worksheet1.getRow(newRowIterSupplierNo+1).values = ['Details','Integrated Tax', 'Central Tax','State/UT Tax','Cess']
          worksheet1.columns = [
            { key: 'Details', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' } } },
            { key: 'IntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            { key: 'CentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
            { key: 'StateTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
            { key: 'Cess', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },

          ];

          worksheet1.addRow({
            Details:1,
            IntegratedTax: 2,
            CentralTax:3,
            StateTax: 4,
            Cess:5
          }, "n");

          worksheet1.addRow({
            Details:'(A) ITC available (whether in full or part)',
            IntegratedTax: '',
            CentralTax:'',
            StateTax: '',
            Cess:''
          }, "n");
          if (this.GSTR3Details.lstITCAvailable && this.GSTR3Details.lstITCAvailable.length) {
            this.GSTR3Details.lstITCAvailable.forEach((e, i) => {
              worksheet1.addRow({
                Details:e.Details,
                IntegratedTax: e.IntegratedTax.toFixed(2),
                CentralTax: ((e.Details == '(1) Import of Goods') || (e.Details == '(2) Import of Services')) ? '':e.CentralTax.toFixed(2),
                StateTax: ((e.Details == '(1) Import of Goods') || (e.Details == '(2) Import of Services'))? '':e.StateUTTax.toFixed(2),
                Cess:e.Cess.toFixed(2)
              }, "n");
            });

          } else
            worksheet1.addRow("n");
         
          worksheet1.addRow({
            Details:'(B) ITC reversed',
            IntegratedTax: '',
            CentralTax:'',
            StateTax: '',
            Cess:''
          }, "n");
          if (this.GSTR3Details.lstITCReversed && this.GSTR3Details.lstITCReversed.length) {
            this.GSTR3Details.lstITCReversed.forEach((e, i) => {
              worksheet1.addRow({
                Details:e.Details,
                IntegratedTax: e.IntegratedTax.toFixed(2),
                CentralTax:e.CentralTax.toFixed(2),
                StateTax: e.StateUTTax.toFixed(2),
                Cess:e.Cess.toFixed(2)
              }, "n");
            });

          } else
            worksheet1.addRow("n");
        
          worksheet1.addRow({
            Details:'(d) Ineligible ITC',
            IntegratedTax: '',
            CentralTax:'',
            StateTax: '',
            Cess:''
          }, "n");
          if (this.GSTR3Details.lstIneligibleITC && this.GSTR3Details.lstIneligibleITC.length) {
            this.GSTR3Details.lstIneligibleITC.forEach((e, i) => {
              worksheet1.addRow({
                Details:e.Details,
                IntegratedTax: e.IntegratedTax.toFixed(2),
                CentralTax:e.CentralTax.toFixed(2),
                StateTax: e.StateUTTax.toFixed(2),
                Cess:e.Cess.toFixed(2)
              }, "n");
            });

          } else
            worksheet1.addRow("n");
        

          worksheet1.addRow("n");
          // const newRowCount = newRowInterStateSupplies+22
          const newRowCount = newRowInterStateSupplies+this.GSTR3Details.lstITCReversed.length+this.GSTR3Details.lstIneligibleITC.length+6;
          worksheet1.mergeCells(`A+${newRowCount}+:L+${newRowCount}`);
          worksheet1.getCell('A'+newRowCount).value = '5. Values of exempt,nil-rated and non-gst inward supplies';
          worksheet1.getRow(newRowCount+1).values = ['Nature of Supplies','Inter-state supplies', 'Intra-State supplies']
          worksheet1.columns = [
            { key: 'NatureOfSupplies', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            { key: 'InterStateSupplies', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            { key: 'IntraStateSupplies', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },

          ];
          worksheet1.addRow({
            NatureOfSupplies:1,
            InterStateSupplies: 2,
            IntraStateSupplies:3,

          }, "n");
          if (this.GSTR3Details.lstExemptNilRatedNonGstInward && this.GSTR3Details.lstExemptNilRatedNonGstInward.length) {
            this.GSTR3Details.lstExemptNilRatedNonGstInward.forEach((e, i) => {
              worksheet1.addRow({
                NatureOfSupplies:e.NatureOfSupplies,
                InterStateSupplies: e.InterState.toFixed(2),
                IntraStateSupplies:e.IntraState.toFixed(2),

              }, "n");
            });

          } else
            worksheet1.addRow("n");
            worksheet1.addRow({
              NatureOfSupplies:'Total',
            InterStateSupplies: this.GSTR3Details.totalExemptNilRatedNonGstInward.TotalInterState,
            IntraStateSupplies: this.GSTR3Details.totalExemptNilRatedNonGstInward.TotalIntraState,
    
            }, "n");
       

            worksheet1.addRow("n");
            const newRowCount1 = newRowCount+this.GSTR3Details.lstIneligibleITC.length+6;
          worksheet1.mergeCells(`A+${newRowCount1}+:L+${newRowCount1}`);
          worksheet1.getCell('A'+newRowCount1).value = '	5.1 Interest & late fee payable';
          worksheet1.getRow(newRowCount1+1).values = ['Description','Integrated Tax', 'Central Tax', 'State/UT Tax', 'Cess']
          worksheet1.columns = [
            { key: 'Description', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'IntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'CentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'StateUTTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'Cess', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

          ];
          worksheet1.addRow({
            Description:1,
            IntegratedTax: 2,
            CentralTax:3,
            StateUTTax:4,
            Cess:5,

          }, "n");
         
              worksheet1.addRow({
            Description:this.Description,
            IntegratedTax:this.IntegratedTax.toFixed(2),
            CentralTax:this.CentralTax.toFixed(2),
            StateUTTax:this.StateUTTax.toFixed(2),
            Cess:this.Cess.toFixed(2),

              }, "n");
           

         
            worksheet1.addRow("n");
           
              // previous Implementation
            // const outWardSuppCount1= this.GSTR3Details.lstOutWardInwardSupplies.length;
          const newRowIterSupplierNo1 =newRowCount+this.GSTR3Details.lstIneligibleITC.length+12;

          worksheet1.mergeCells(`A+${newRowIterSupplierNo1}+:L+${newRowIterSupplierNo1}`);
          worksheet1.getCell('A'+newRowIterSupplierNo1).alignment = { horizontal: 'left' };
          worksheet1.getCell('A'+newRowIterSupplierNo1).value = '3.2 of the supplies show in 3.1(a) above,details of inter-state supplies made to unregistered persons, composition taxable persons and UIN holders';
          const RowCount1=newRowIterSupplierNo1 + 2;
            // worksheet1.mergeCells(`A+${RowCount1}+:A+${RowCount1+1}`);
            // worksheet1.getCell('A'+RowCount1).value = 'Place of Supply(State/UT)'
            worksheet1.mergeCells(`B+${RowCount1}+:C+${RowCount1}`);
            worksheet1.getCell('B'+RowCount1).alignment = { horizontal: 'center' };
            worksheet1.getCell('B'+RowCount1).value = 'Supplies made to Unregistered Persons';
            worksheet1.mergeCells(`D+${RowCount1}+:E+${RowCount1}`);
            worksheet1.getCell('D'+RowCount1).alignment = { horizontal: 'center' };
            worksheet1.getCell('D'+RowCount1).value = 'Supplies made to Composition Taxable Persons';
            worksheet1.mergeCells(`F+${RowCount1}+:G+${RowCount1}`);
            worksheet1.getCell('F'+RowCount1).alignment = { horizontal: 'center' };
            worksheet1.getCell('F'+RowCount1).value = 'Supplies made to UIN holders';

          worksheet1.getRow(RowCount1+1).values = ['Place of Supply(State/UT)','Total Taxable Value', 'Amount of Integrated Tax','Total Taxable Value', 'Amount of Integrated Tax','Total Taxable Value', 'Amount of Integrated Tax']
          worksheet1.columns = [
            { key: 'PlaceOfSupply', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'unregTotalTaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'unregAmountOfIntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'compTotalTaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'compAmountOfIntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'uinTotalTaxableValue', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },
            { key: 'uinAmountOfIntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'center' }, } },

          ];

          worksheet1.addRow({
            PlaceOfSupply:1,
            unregTotalTaxableValue: 2,
            unregAmountOfIntegratedTax:3,
            compTotalTaxableValue: 4,
            compAmountOfIntegratedTax:5,
            uinTotalTaxableValue: 6,
            uinAmountOfIntegratedTax:7,
            
          }, "n");
          if (this.GSTR3Details.otherFormatOfInterStateSuppliesToUnregisteredPeople && this.GSTR3Details.otherFormatOfInterStateSuppliesToUnregisteredPeople.length) {
            this.GSTR3Details.otherFormatOfInterStateSuppliesToUnregisteredPeople.forEach((e, i) => {
              worksheet1.addRow({
            PlaceOfSupply:e.Place,
            unregTotalTaxableValue: e.suppliesmadetoUnregisteredPersons.Taxablevalues.toFixed(2),
            unregAmountOfIntegratedTax:e.suppliesmadetoUnregisteredPersons.IntegratedTax.toFixed(2),
            compTotalTaxableValue: e.composit.Taxablevalues.toFixed(2),
            compAmountOfIntegratedTax:e.composit.IntegratedTax.toFixed(2),
            uinTotalTaxableValue: e.Uin.Taxablevalues.toFixed(2),
            uinAmountOfIntegratedTax:e.Uin.IntegratedTax.toFixed(2),
              }, "n");
            });

          } else
            worksheet1.addRow("n");
            worksheet1.addRow({
              PlaceOfSupply:"Total",
              unregTotalTaxableValue: this.GSTR3Details.totalOnOtherFormatOfInterStatePlaceofSupply.TotalTaxablevalues.toFixed(2),
              unregAmountOfIntegratedTax:this.GSTR3Details.totalOnOtherFormatOfInterStatePlaceofSupply.TotalIntegratedTax.toFixed(2),
              compTotalTaxableValue: this.GSTR3Details.totalOnOtherFormatOfInterStatePlaceofSupply.TotalCompositionTaxablevalues.toFixed(2),
              compAmountOfIntegratedTax:this.GSTR3Details.totalOnOtherFormatOfInterStatePlaceofSupply.TotalCompositionIntegerated.toFixed(2),
              uinTotalTaxableValue: this.GSTR3Details.totalOnOtherFormatOfInterStatePlaceofSupply.TotalUINTaxablevalues.toFixed(2),
              uinAmountOfIntegratedTax:this.GSTR3Details.totalOnOtherFormatOfInterStatePlaceofSupply.TotalUINIntegerated.toFixed(2),
    
            }, "n");

          // Old Implementation
            // const newNilRatedRowCount = newRowCount+this.GSTR3Details.lstExemptNilRatedNonGstInward.length + 12;
            // worksheet1.mergeCells(`A+${newNilRatedRowCount}+:L+${newNilRatedRowCount}`);
            // worksheet1.getCell('A'+newNilRatedRowCount).value = '6.1  Payment of Tax';
            // worksheet1.mergeCells(`C+${newNilRatedRowCount+1}+:F+${newNilRatedRowCount+1}`);
            // worksheet1.getRow(newNilRatedRowCount+1).values = ['Description','Tax payble','', 'Paid through ITC','','','Tax paid TDS/TCS','Tax/cess paid in cash','interest','Late fee'];
            // worksheet1.getRow(newNilRatedRowCount+2).values =['','','Integrated Tax','Central Tax','State/UT Tax','Cess','','','','']
            // worksheet1.columns = [
            //   { key: 'Description', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'TaxPayble', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'IntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
            //   { key: 'CentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
            //   { key: 'StateTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'Cess', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'TaxPaidTDS', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'TaxCessPaidCash', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'Interest', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'LateFee', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },

            // ];
            // worksheet1.addRow({
            //   Description:1,
            //   TaxPayble: 2,
            //   IntegratedTax:3,
            //   CentralTax:4,
            //   StateTax: 5,
            //   Cess:6,
            //   TaxPaidTDS:7,
            //   TaxCessPaidCash:8,
            //   Interest: 9,
            //   LateFee:10,

            // }, "n");
            // if (this.GSTR3Details.lstPaymentOfTax && this.GSTR3Details.lstPaymentOfTax.length) {
            //   this.GSTR3Details.lstPaymentOfTax.forEach((e, i) => {
            //     worksheet1.addRow({
            //       Description:e.Description,
            //       TaxPayble: e.TaxPayble.toFixed(2),
            //       IntegratedTax:e.ITCIGST.toFixed(2),
            //       CentralTax:e.ITCCentralTax.toFixed(2),
            //       StateTax: e.ITCState_UTTax.toFixed(2),
            //       Cess:e.ITCCess.toFixed(2),
            //       TaxPaidTDS:e.TaxPaidTDS_TCS.toFixed(2),
            //       TaxCessPaidCash:e.Tax_Cess_PaidInCash.toFixed(2),
            //       Interest: e.Interest.toFixed(2),
            //       LateFee:e.LateFee.toFixed(2),
            //     }, "n");
            //   });
  
            // } else
            //   worksheet1.addRow("n");
           

            // worksheet1.addRow("n");

            
            // const tdsRowCount = newNilRatedRowCount +6+this.GSTR3Details.lstPaymentOfTax.length;


            // worksheet1.mergeCells(`A+${tdsRowCount}+:L+${tdsRowCount}`);
            // worksheet1.getCell('A'+tdsRowCount).value = '6.2  TDS/TCS Credit';

            // worksheet1.getRow(tdsRowCount+1).values = ['Details','Integrated Tax ', 'Central Tax','State/UT Tax'];

            // worksheet1.columns = [
            //   { key: 'Details', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            //   { key: 'IntegratedTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
            //   { key: 'CentralTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'right' }, } },
            //   { key: 'StateTax', width: 25, style: { alignment: { vertical: 'middle', horizontal: 'left' }, } },
            // ];
            // worksheet1.addRow({
            //   Details:1,
            //   IntegratedTax:2,
            //   CentralTax:3,
            //   StateTax: 4,
            // }, "n");

            // if (this.GSTR3Details.lstTDSTCSCredit && this.GSTR3Details.lstTDSTCSCredit.length) {
            //   this.GSTR3Details.lstTDSTCSCredit.forEach((e, i) => {
            //     worksheet1.addRow({
            //       Details:e.Details,
            //   IntegratedTax:e.IntegratedTax.toFixed(2),
            //   CentralTax:e.CentralTax.toFixed(2),
            //   StateTax: e.StateUTTax.toFixed(2),
            //     }, "n");
            //   });
  
            // } else
            //   worksheet1.addRow("n");
            worksheet1.addRow("n");
            worksheet1.addRow("n");
            worksheet1.addRow("n");
            worksheet1.addRow("n");
            const bottomRowCount = RowCount1+this.GSTR3Details.otherFormatOfInterStateSuppliesToUnregisteredPeople.length+6;
            // const bottomRowCount = tdsRowCount +8;
            worksheet1.mergeCells(`A+${bottomRowCount}+:L+${bottomRowCount}`);
            worksheet1.getCell('A'+bottomRowCount).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount).value = 'Verification (by Authorised signatory)';
           const bottomRowCount1=bottomRowCount + 1;
            worksheet1.mergeCells(`A+${bottomRowCount1}+:L+${bottomRowCount1}`);
            worksheet1.getCell('A'+bottomRowCount1).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount1).value = 'I hereby solemnly affirm and declare that the information given herein above is true and';
            const bottomRowCount2=bottomRowCount+2;
            worksheet1.mergeCells(`A+${bottomRowCount2}+:L+${bottomRowCount2}`);
            worksheet1.getCell('A'+bottomRowCount2).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount2).value = 'correct to the best of my knowledge and belief and nothing has been concealed there from.';
            const bottomRowCount3=bottomRowCount+6;
            worksheet1.mergeCells(`A+${ bottomRowCount3}+:L+${ bottomRowCount3}`);
            worksheet1.getCell('A'+ bottomRowCount3).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+ bottomRowCount3).value = 'Instructions :';
            const bottomRowCount4=bottomRowCount+7;
            worksheet1.mergeCells(`A+${bottomRowCount4}+:L+${bottomRowCount4}`);
            worksheet1.getCell('A'+bottomRowCount4).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount4).value = '1) Value of Taxable Supplies = Value of invoices + value of Debit Notes - value of credit notes ';
            const bottomRowCount5=bottomRowCount+8;
            worksheet1.mergeCells(`A+${bottomRowCount5}+:L+${bottomRowCount5}`);
            worksheet1.getCell('A'+bottomRowCount5).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount5).value = '+ value of advances received for which invoices have not been issued in the same ';
            const bottomRowCount6=bottomRowCount+9;
            worksheet1.mergeCells(`A+${bottomRowCount6}+:L+${bottomRowCount6}`);
            worksheet1.getCell('A'+bottomRowCount6).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount6).value = 'month - value of advances adjusted against invoices';
            const bottomRowCount7=bottomRowCount+11;
            worksheet1.mergeCells(`A+${bottomRowCount7}+:L+${bottomRowCount7}`);
            worksheet1.getCell('A'+bottomRowCount7).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount7).value = '2) Details of advances as well as adjustment of same against invoices to be adjusted and not shown separately';
            const bottomRowCount8=bottomRowCount+13;
            worksheet1.mergeCells(`A+${bottomRowCount8}+:L+${bottomRowCount8}`);
            worksheet1.getCell('A'+bottomRowCount8).alignment = { horizontal: 'left' };
            worksheet1.getCell('A'+bottomRowCount8).value = '3) Amendment in any details to be adjusted and not shown separately.';

          const name = this.functionUtil.getSheetName(this.startDate,this.endDate,File_Prefix.GSTR3B_RETURN_);
          workbook.xlsx.writeBuffer().then((data) => {
            let blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            fs.saveAs(blob, name);
          });

      }else
      return false;
  }

}
