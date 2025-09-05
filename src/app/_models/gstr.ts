export class GSTR1Model{
    objGSTReportDetailsB2B:GSTReportDetails[];
    objGSTReportDetailsB2CL:GSTReportDetails[];
    objGSTReportDetailsB2CS:GSTReportDetails[];
}
export class GSTR1Details{
    objGSTReportDetailsB2B:GSTReportDetails[];
    objGSTReportDetailsB2CL:GSTReportDetails[];
    objGSTReportDetailsB2CS:GSTReportDetails[];

    constructor(data){

        this.objGSTReportDetailsB2B = data.objGSTReportDetailsB2B;
                    if(this.objGSTReportDetailsB2B && this.objGSTReportDetailsB2B.length){
                        const proarry = []
                             this.objGSTReportDetailsB2B.forEach(data1 => {
                                proarry.push(new GSTReportDetails(data1));
                                     })
                        this.objGSTReportDetailsB2B = proarry;
                     }else{
                         this.objGSTReportDetailsB2B = [];
                        }
        this.objGSTReportDetailsB2CL = data.objGSTReportDetailsB2CL;
                    if(this.objGSTReportDetailsB2CL && this.objGSTReportDetailsB2CL.length){
                        const proarry = []
                            this.objGSTReportDetailsB2CL.forEach(data1 => {
                                proarry.push(new GSTReportDetails(data1));
                                    })
                        this.objGSTReportDetailsB2CL = proarry;
                    }else{
                        this.objGSTReportDetailsB2CL = [];
                        }

        this.objGSTReportDetailsB2CS = data.objGSTReportDetailsB2CS;
                    if(this.objGSTReportDetailsB2CS && this.objGSTReportDetailsB2CS.length){
                        const proarry = []
                            this.objGSTReportDetailsB2CS.forEach(data1 => {
                                proarry.push(new GSTReportDetails(data1));
                                    })
                        this.objGSTReportDetailsB2CS = proarry;
                    }else{
                        this.objGSTReportDetailsB2CS = [];
                        }
    }

}

export class GSTReportDetails{
    objGSTFinalBillDetail:GSTFinalBillDetail;
    lstGSTReturnDetails:GSTReturnDetails[];
    constructor(data){
        this.objGSTFinalBillDetail = new GSTFinalBillDetail(data.objGSTFinalBillDetail);
        this.lstGSTReturnDetails = data.lstGSTReturnDetails;
        if(this.lstGSTReturnDetails && this.lstGSTReturnDetails.length){
            const proarry = []
        this.lstGSTReturnDetails.forEach(data1 => {
             proarry.push(new GSTReturnDetails(data1));
        })
       this.lstGSTReturnDetails = proarry;
    }else{
        this.lstGSTReturnDetails = [];
    }
    }

}

export class GSTR2Details{
  Name:string;
  CINNumber:number;
  Address1:string;
  Address2:string;
  City:string;
  FromDate:Date;
  EndDate:Date;
  lstGSTR2Details:lstGSTR2Details[];
  constructor(data){
    this.Name = data.Name;
    this.CINNumber = data.CINNumber;
    this.Address1 = data.Address1;
    this.Address2 = data.Address2;
    this.City = data.City;
    this.FromDate = data.FromDate;
    this.EndDate = data.EndDate;
    this.lstGSTR2Details = data.lstGSTR2Details;
    if(this.lstGSTR2Details && this.lstGSTR2Details.length){
      const proarry = []
  this.lstGSTR2Details.forEach(data1 => {
       proarry.push(new lstGSTR2Details(data1));
  })
 this.lstGSTR2Details = proarry;
}else
  this.lstGSTR2Details = [];
  }

}
export class lstGSTR2Details{
  SupplierName:string;
  GSTNo:string;
  BillNo:string;
  BillDate:Date;
  TotalInvoiceValue:number;
  PlaceOfSupply:number;
  Status:string;
  TotalTaxableAmount:number;
  IntegreatedTaxAmount:number;
  ITCAvailableIntegreatedTax:number;
  CentralTaxAmount:number;
  ITCAvailableCentralTax:number;
  StateTaxAmount:number;
  ITCAvailableStatetax:number;
  Cess:number;
  ITCAvailableCessAmount:number;
  constructor(data){
    this.SupplierName = data.SupplierName;
    this.GSTNo = data.GSTNo;
    this.BillNo = data.BillNo;
    this.BillDate = data.BillDate;
    this.TotalInvoiceValue = data.TotalInvoiceValue;
    this.PlaceOfSupply = data.PlaceOfSupply;
    this.Status = data.Status;
    this.TotalTaxableAmount = data.TotalTaxableAmount;
    this.IntegreatedTaxAmount = data.IntegreatedTaxAmount;
    this.ITCAvailableIntegreatedTax = data.ITCAvailableIntegreatedTax;
    this.CentralTaxAmount = data.CentralTaxAmount;
    this.ITCAvailableCentralTax = data.ITCAvailableCentralTax;
    this.StateTaxAmount = data.StateTaxAmount;
    this.ITCAvailableStatetax = data.ITCAvailableStatetax;
    this.Cess = data.Cess;
    this.ITCAvailableCessAmount = data.ITCAvailableCessAmount;
  }
}

export class GSTFinalBillDetail{
    TotalTaxableValue:number;
    TotalInvoiceValue:number;
    NoOfInvoices:number;
    NoofRecipients:number;
    Total_GST_Amount:number;
    Total_Cess_Amount:number;
    Total_SGST_Amount:number;
    Total_CGST_Amount:number;
    Total_IGST_Amount:number;
    Words:string;
    StartDate:Date;
    EndDate:Date;

    constructor(data:any){
        this.TotalTaxableValue = data.TotalTaxableValue;
        this.TotalInvoiceValue = data.TotalInvoiceValue;
        this.NoOfInvoices = data.NoOfInvoices;
        this.NoofRecipients = data.NoofRecipients;
        this.Total_GST_Amount = data.Total_GST_Amount;
        this.Total_Cess_Amount = data.Total_Cess_Amount;
        this.Total_SGST_Amount = data.Total_SGST_Amount;
        this.Total_CGST_Amount = data.Total_CGST_Amount;
        this.Total_IGST_Amount = data.Total_IGST_Amount;
        this.Words = data.Words;
        this.StartDate = data.StartDate;
        this.EndDate = data.EndDate;
    }
}

export class GSTReturnDetails{
    GSTNO:string;
    InvoiceNO:string;
    InvoiceType:string;
    InvoiceDate:Date;
    place:string;
    Reversecharge:string;
    ReceiverName:string;
    GST_Amount:number;
    SGST_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    Rate:number;
    Cess_Amount:number;
    TaxableValue:number;
    InvoiceValue:number;
    Type:string;

    constructor(data:any){
        this.GSTNO = data.GSTNO;
        this.InvoiceNO = data.InvoiceNO;
        this.InvoiceType = data.InvoiceType;
        this.InvoiceDate = data.InvoiceDate;
        this.place = data.place;
        this.Reversecharge = data.Reversecharge;
        this.ReceiverName = data.ReceiverName;
        this.GST_Amount = data.GST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.CGST_Amount;
        this.Rate = data.Rate;
        this.Cess_Amount = data.Cess_Amount;
        this.TaxableValue = data.TaxableValue;
        this.InvoiceValue = data.InvoiceValue;
        this.Type = data.Type;

    }
}

export class CDNRReportDetails{
    objGSTCDNRReportDetailsReg:GSTCDNRReportDetails[];
    objGSTReportDetailsUnReg:GSTCDNRReportDetails[];
    constructor(data){

        this.objGSTCDNRReportDetailsReg = data.objGSTCDNRReportDetailsReg;
        if(this.objGSTCDNRReportDetailsReg && this.objGSTCDNRReportDetailsReg.length){
            const proarry = []
        this.objGSTCDNRReportDetailsReg.forEach(data1 => {
             proarry.push(new GSTCDNRReportDetails(data1));
        })
       this.objGSTCDNRReportDetailsReg = proarry;
    }
        this.objGSTReportDetailsUnReg = data.objGSTReportDetailsUnReg;
        if(this.objGSTReportDetailsUnReg && this.objGSTReportDetailsUnReg.length){
            const proarry = []
        this.objGSTReportDetailsUnReg.forEach(data2 => {
             proarry.push(new GSTCDNRReportDetails(data2));
        })
       this.objGSTReportDetailsUnReg = proarry;
    }

    }

}


export class GSTCDNRReportDetails{
    objGSTFinalBillDetail:CDNRFinalBillDetail;
    lstGSTReturnDetails:CDNRReturnDetails[];
    constructor(data){
        this.objGSTFinalBillDetail = new CDNRFinalBillDetail(data.objGSTFinalBillDetail);
        this.lstGSTReturnDetails = data.lstGSTReturnDetails;
        if(this.lstGSTReturnDetails && this.lstGSTReturnDetails.length){
            const proarry = []
        this.lstGSTReturnDetails.forEach(data2 => {
             proarry.push(new CDNRReturnDetails(data2));
        })
       this.lstGSTReturnDetails = proarry;
    }

    }

}

export class CDNRReturnDetails{
    ReceiverName:string;
    GSTNO:string;
    NoteNO:string;
    NoteType:string;
    NoteDate:Date;
    place:string;
    GST_Amount:number;
    SGST_Amount:number;
    CGST_Amount:number;
    IGST_Amount:number;
    Rate:number;
    TaxableValue:number;
    NoteValue:number;
    Reversecharge:string;
    Note_Supply_Type:string;
    UR_Type:string;
    Cess_Amount:number;


    constructor(data){
        this.ReceiverName = data.ReceiverName;
        this.GSTNO = data.GSTNO;
        this.NoteNO = data.NoteNO;
        this.NoteType = data.NoteType;
        this.NoteDate = data.NoteDate;
        this.place = data.place;
        this.GST_Amount = data.GST_Amount;
        this.SGST_Amount = data.SGST_Amount;
        this.CGST_Amount = data.CGST_Amount;
        this.IGST_Amount = data.IGST_Amount;
        this.Rate = data.Rate;
        this.TaxableValue = data.TaxableValue;
        this.NoteValue = data.NoteValue;
        this.Reversecharge = data.Reversecharge;
        this.Note_Supply_Type = data.Note_Supply_Type;
        this.UR_Type = data.UR_Type;
        this.Cess_Amount = data.Cess_Amount;

    }
}

export class CDNRFinalBillDetail{
    TotalTaxableValue:number;
    TotalNoteValue:number;
    NoOfNotes:number;
    NoofRecipients:number;
    Total_GST_Amount:number;

    Total_SGST_Amount:number;
    Total_CGST_Amount:number;
    Total_IGST_Amount:number;
    Total_CESS_Amount:number;
    Words:string;
    StartDate:Date;
    EndDate:Date;

    constructor(data:any){

        this.TotalTaxableValue = data.TotalTaxableValue;
        this.TotalNoteValue = data.TotalNoteValue;
        this.NoofRecipients = data.NoofRecipients;
        this.Total_GST_Amount = data.Total_GST_Amount;

        this.Total_SGST_Amount = data.Total_SGST_Amount;
        this.Total_CGST_Amount = data.Total_CGST_Amount;
        this.Total_IGST_Amount = data.Total_IGST_Amount;
        this.Total_CESS_Amount = data.Total_CESS_Amount || 0;
        this.Words = data.Words;
        this.StartDate = data.StartDate;
        this.EndDate = data.EndDate;
        this.NoOfNotes = data.NoOfNotes;
}
}
export class GstR1HsnReportdetails{
    objGSTHSN:GstR1HsnSummaryDetails;
    lstGSTHsndata:GSTR1HSNItemDetails[];
    constructor(data){
        this.objGSTHSN = new GstR1HsnSummaryDetails(data.objGSTHSN);
        this.lstGSTHsndata = data.lstGSTHsndata;
        if(this.lstGSTHsndata && this.lstGSTHsndata.length){
            const proarry = []
        this.lstGSTHsndata.forEach(data2 => {
             proarry.push(new GSTR1HSNItemDetails(data2));
        })
       this.lstGSTHsndata = proarry;
    }
    }
}

export class GstR1HsnSummaryDetails{
    NoofHSN:number;
    TotalTaxableValue:number;
    TotalValue:number;
    Total_SGST_Amount:number;
    Total_CGST_Amount:number;
    Total_IGST_Amount:number;
    Total_CESS_Amount:number;
    StartDate:Date;
    EndDate:Date;
    constructor(data){
        this.NoofHSN = data.NoofHSN;
        this.TotalTaxableValue = data.TotalTaxableValue;
        this.TotalValue = data.TotalValue;
        this.Total_SGST_Amount = data.Total_SGST_Amount;
        this.Total_CGST_Amount = data.Total_CGST_Amount;
        this.Total_IGST_Amount = data.Total_IGST_Amount;
        this.Total_CESS_Amount = data.Total_CESS_Amount;
        this.StartDate = data.StartDate;
        this.EndDate = data.EndDate;
    }
}
export class GSTR1HSNItemDetails{
  HSNCode:string;
  Description:string;
  UQC:string;
  TotalQuantity:number;
  TotalValue:number;
  Rate:number;
  TaxableValue:number;
  Total_IGST:number;
  Total_CGST:number;
  Total_SGST:number;
  Total_CESS:number;
constructor(data){
  this.HSNCode = data.HSNCode;
  this.Description = data.Description;
  this.UQC = data.UQC;
  this.TotalQuantity = data.TotalQuantity;
  this.TotalValue = data.TotalValue;
  this.Rate = data.Rate;
  this.TaxableValue = data.TaxableValue;
  this.Total_IGST = data.Total_IGST;
  this.Total_SGST = data.Total_SGST;
  this.Total_CGST = data.Total_CGST;
  this.Total_CESS = data.Total_CESS;

}

}
export class GstR1DocReportdetails{
    Summry :string;
    TotalAmount :number;
    TotalCanceled :number;
    lstInvoiceOutwardSupply:lstInvoiceOutwardSupply[];
    constructor(data){
        this.Summry=data.Summry;
        this.TotalAmount=data.TotalAmount;
        this.TotalCanceled=data.TotalCanceled;
        this.lstInvoiceOutwardSupply = data.lstInvoiceOutwardSupply;
        if(this.lstInvoiceOutwardSupply && this.lstInvoiceOutwardSupply.length){
            const proarry = []
        this.lstInvoiceOutwardSupply.forEach(data2 => {
             proarry.push(new lstInvoiceOutwardSupply(data2));
        })
       this.lstInvoiceOutwardSupply = proarry;
     }
    }
}
export class lstInvoiceOutwardSupply{
    NatureOfDocument : string;
    SrNoFrom : string;
    SrNoTo : string;
    TotalNumber : number;
    Canceled : number;
  
    constructor(data){
      this.NatureOfDocument = data.NatureOfDocument;
      this.SrNoFrom = data.SrNoFrom;
      this.SrNoTo = data.SrNoTo;
      this.TotalNumber = data.TotalNumber;
      this.Canceled = data.Canceled;     
  
    }
  }
export class GstR1ExemptedReportdetails{
    Summary:string;
    exemptedSummries: GSTExemptedSummaryDetails;
    lstGSTExempted:GSTExemptedReportDetails[];
    constructor(data){
        this.Summary=data.Summary;
        this.exemptedSummries=new GSTExemptedSummaryDetails(data.exemptedSummries);
        this.lstGSTExempted = data.lstGSTExempted;
        if(this.lstGSTExempted && this.lstGSTExempted.length){
            const proarry = []
        this.lstGSTExempted.forEach(data2 => {
             proarry.push(new GSTExemptedReportDetails(data2));
        })
       this.lstGSTExempted = proarry;
     }
    }
}
export class GSTExemptedSummaryDetails{
    TotalNilRatedSupply:number;
    TotalExemptedSupply:number;
    TotalNonGstSupply:number;
  constructor(data){
    this.TotalNilRatedSupply = data.TotalNilRatedSupply;
    this.TotalExemptedSupply = data.TotalExemptedSupply;
    this.TotalNonGstSupply = data.TotalNonGstSupply;
  }
}
export class GSTExemptedReportDetails{
  Description:string;
  TotalNilRated:number;
  TotalExempted:number;
  TotalNonGst:number;

  constructor(data){
    this.Description = data.Description;
    this.TotalNilRated = data.TotalNilRated;
    this.TotalExempted = data.TotalExempted;
    this.TotalNonGst = data.TotalNonGst;

  }
}


export class GSTR3BDetails {
  GSTIN: string;
  LegalName: string;
  Year: number;
  Month: number;
  lstOutWardInwardSupplies: OutWardInwardSuppliesDetails[] = [];
  lstInterStateSuppliesToUnregisteredPerson: InterStateSuppliesToUnregisteredPerson[] = [];
  lstITCAvailable:ITCAvailable[]=[];
  lstITCReversed:ITCAvailable[]=[];
  lstIneligibleITC:ITCAvailable[]=[];
  lstExemptNilRatedNonGstInward: ExemptNilRatedNonGstInward[] = [];
  lstPaymentOfTax:PaymentOfTaxDetails[]=[];
  lstTDSTCSCredit:TDSTCSCreditDetails[]=[];
  totalOutWardInwardSupplies : totalOutWardInwardSupplies;
  totalExemptNilRatedNonGstInward : totalExemptNilRatedNonGstInward;
  otherFormatOfInterStateSuppliesToUnregisteredPeople : otherFormatOfInterStateSuppliesToUnregisteredPeople[] = [];
  totalOnOtherFormatOfInterStatePlaceofSupply : totalOnOtherFormatOfInterStatePlaceofSupply;
  constructor(data: any) {
    this.GSTIN = data.GSTIN;
    this.LegalName = data.LegalName;
    this.Year = data.Year;
    this.Month = data.Month;
    this.lstOutWardInwardSupplies = data.lstOutWardInwardSupplies;
    this.lstInterStateSuppliesToUnregisteredPerson = data.lstInterStateSuppliesToUnregisteredPerson;
    this.lstITCAvailable = data.lstITCAvailable;
    this.lstITCReversed = data.lstITCReversed;
    this.lstIneligibleITC = data.lstIneligibleITC;
    this.lstExemptNilRatedNonGstInward = data.lstExemptNilRatedNonGstInward;
    this.lstPaymentOfTax = data.lstPaymentOfTax;
    this.lstTDSTCSCredit = data.lstTDSTCSCredit;
    

    if (this.lstOutWardInwardSupplies && this.lstOutWardInwardSupplies.length) {
      const proarry = []
      this.lstOutWardInwardSupplies.forEach(data2 => {
        proarry.push(new OutWardInwardSuppliesDetails(data2));
      })
      this.lstOutWardInwardSupplies = proarry;
    }

    if (this.lstInterStateSuppliesToUnregisteredPerson && this.lstInterStateSuppliesToUnregisteredPerson.length) {
      const proarry = []
      this.lstInterStateSuppliesToUnregisteredPerson.forEach(data2 => {
        proarry.push(new InterStateSuppliesToUnregisteredPerson(data2));
      })
      this.lstInterStateSuppliesToUnregisteredPerson = proarry;
    }
    if (this.otherFormatOfInterStateSuppliesToUnregisteredPeople && this.otherFormatOfInterStateSuppliesToUnregisteredPeople.length) {
      const proarry = []
      this.otherFormatOfInterStateSuppliesToUnregisteredPeople.forEach(data2 => {
        proarry.push(new otherFormatOfInterStateSuppliesToUnregisteredPeople(data2));
      })
      this.otherFormatOfInterStateSuppliesToUnregisteredPeople = proarry;
    }

    if (this.lstExemptNilRatedNonGstInward && this.lstExemptNilRatedNonGstInward.length) {
      const proarry = []
      this.lstExemptNilRatedNonGstInward.forEach(data2 => {
        proarry.push(new ExemptNilRatedNonGstInward(data2));
      })
      this.lstExemptNilRatedNonGstInward = proarry;
    }

  }
}

export class ITCAvailable{
    Details:string;
    IntegratedTax:number;
    CentralTax:number;
    StateUTTax:number;
    Cess:number;
}

export class PaymentOfTaxDetails{
    Description:string;
    TaxPayble:number;
    ITCIGST:number;
    ITCCentralTax:number;
    ITCState_UTTax:number;
    ITCCess:number;
    TaxPaidTDS_TCS:number;
    Tax_Cess_PaidInCash:number;
    Interest:number;
    LateFee:number;

}
export class totalExemptNilRatedNonGstInward{
    Total:number;
    TotalInterState:number;
    TotalIntraState:number;
}
export class totalOnOtherFormatOfInterStatePlaceofSupply{
    TotalTaxablevalues:number;
    TotalIntegratedTax:number;
    TotalCompositionTaxablevalues:number;
    TotalCompositionIntegerated:number;
    TotalUINTaxablevalues:number;
    TotalUINIntegerated:number;
}
export class totalOutWardInwardSupplies{
    TotalTaxable:number;
    TotalIntegratedTax:number;
    TotalCentralTax:number;
    TotalState_UTTax:number;
    TotalCess:number;
}
export class TDSTCSCreditDetails{
    Details:string;
    IntegratedTax:number;
    CentralTax:number;
    StateUTTax:number;
}
export class OutWardInwardSuppliesDetails {
  NatureOfSupplies: string;
  TotalTaxable: number;
  IntegratedTax: number;
  CentralTax: number;
  StateUTTax: number;
  Cess: number;
  constructor(data) {
    this.NatureOfSupplies = data.NatureOfSupplies;
    this.TotalTaxable = data.TotalTaxable;
    this.IntegratedTax = data.IntegratedTax;
    this.CentralTax = data.CentralTax;
    this.StateUTTax = data.StateUTTax;
    this.Cess = data.Cess;
  }

}


export class otherFormatOfInterStateSuppliesToUnregisteredPeople {
    suppliesmadetoUnregisteredPersons: suppliesmadetoUnregisteredPersons;
    composit: suppliesmadetoUnregisteredPersons;
    Uin: suppliesmadetoUnregisteredPersons;  
    Place: string;

  constructor(data) {
    this.suppliesmadetoUnregisteredPersons = data.suppliesmadetoUnregisteredPersons;
    this.composit = data.composit;
    this.Uin = data.Uin;
    this.Place = data.Place;

  }


}
export class suppliesmadetoUnregisteredPersons{
    Taxablevalues:number;
    IntegratedTax:number;
    
}
export class InterStateSuppliesToUnregisteredPerson {
  IntegretedTax: number;
  Taxable_Value: number;
  Place: string;

  constructor(data) {
    this.IntegretedTax = data.IntegretedTax;
    this.Taxable_Value = data.Taxable_Value;
    this.Place = data.Place;

  }


}

export class ExemptNilRatedNonGstInward {
  NatureOfSupplies: string;
  InterState: number;
  IntraState: number;

  constructor(data) {
    this.NatureOfSupplies = data.NatureOfSupplies;
    this.InterState = data.InterState;
    this.IntraState = data.IntraState;
  }
}


export class Gstr3BItcInputModel{
    reverseCGST:number;
    reverseSGST:number;
    reverseIGST:number;
    reverseCESS:number;
    ineligibleCGST:number;
    ineligibleSGST:number;
    ineligibleIGST:number;
    ineligibleCESS:number;
    description:string;
}


export class GSTR1JSON {
  gstin: string;
  fp: string;
  version: string;
  hash: string;
  b2b: B2BJsonDetails[] = [];
  nil: nilJsonDetails;
  hsn: hsnGstr1Details;
  doc_issue: docDetails;
  constructor() {
    this.gstin = '';
    this.fp = '';
    this.version = '';
    this.hash = '';
    this.b2b.push(new B2BJsonDetails());
    this.nil = new nilJsonDetails();
    this.hsn = new hsnGstr1Details();
    this.doc_issue = new docDetails();
  }

}
export class docDetails{
    doc_det:doc_detDetails[]=[];
    constructor(){
        this.doc_det.push(new doc_detDetails());
    }
}

export class doc_detDetails{
    doc_num:number;
    doc_typ:string;
    docs:doc_doc_issue_Details[]= [];
    constructor(){
        this.doc_num = 0;
        this.doc_typ = '';
        this.docs.push(new doc_doc_issue_Details());
    }
}
export class doc_doc_issue_Details{
    num:number;
    from:string;
    to:string;
    totnum:number;
    cancel:number;
    net_issue:number;

    constructor(){
        this.num = 0;
        this.from = '';
        this.to = '';
        this.totnum = 0;
        this.cancel = 0;
        this.net_issue = 0;
    }
}

export class hsnGstr1Details{
    data:hsnData[]=[];
    constructor(){
        this.data.push(new hsnData());
    }
}
export class hsnData{
    num:number;
    hsn_sc:string;
    desc:string;
    uqc:string;
    qty:number;
    val:number;
    txval:number;
    iamt:number;
    samt:number;
    camt:number;
    csamt:number;
    constructor(){
        this.num = 0;
        this.hsn_sc = '';
        this.desc = '';
        this.uqc = '';
        this.qty = 0;
        this.val = 0;
        this.txval = 0;
        this.iamt = 0;
        this.samt = 0;
        this.camt = 0;
        this.csamt = 0;
    }


}

export class nilJsonDetails{
    inv:invNilDetails[] = [];
    constructor(){
        this.inv.push(new invNilDetails());
    }
}

export class invNilDetails{
    sply_ty:string;
    expt_amt:number;
    nil_amt:number;
    ngsup_amt:number;

    constructor(){
        this.sply_ty = '';
        this.expt_amt = 0;
        this.nil_amt = 0;
        this.ngsup_amt = 0;
    }
}

export class B2BJsonDetails{
    ctin:number;
    inv: invoiceJsonDetails[] = [];
    constructor(){
        this.ctin = 0;
        this.inv.push(new invoiceJsonDetails());
    }

}

export class invoiceJsonDetails{
    inum:string;
    idt:Date;
    val:number;
    pos:string;
    rchrg:string;
    inv_typ:string;
    itms:itemsJsonDetails[]=[];
    constructor(){
        this.inum = '';
        this.idt = new Date();
        this.val = 0;
        this.pos = '';
        this.rchrg = '';
        this.inv_typ = '';
        this.itms.push(new itemsJsonDetails());

    }
}
export class itemsJsonDetails{
    num:number;
    itm_det:itm_det_JsonDetails[]=[];
    constructor(){
        this.num = 0;
        this.itm_det.push(new itm_det_JsonDetails());
    }

}
export class itm_det_JsonDetails{
    txval:number;
    rt:number;
    camt:number;
    samt:number;
    csamt:number;
    constructor(){
        this.txval = 0;
        this.rt = 0;
        this.camt = 0;
        this.samt = 0;
        this.csamt = 0;
    }
}

export class GSTR3BJSON{
    gstin:string;
    ret_period:string;
    sup_details:sup_details;
    itc_elg:itc_elg;
    inward_sup:inward_sup;
    intr_ltfee:intr_ltfee;
    inter_sup:inter_sup;
    constructor(){
        this.gstin = '';
        this.ret_period= '';
        this.sup_details = new sup_details();
        this.itc_elg = new itc_elg();
        this.inward_sup = new inward_sup();
        this.intr_ltfee = new intr_ltfee();
        this.inter_sup = new inter_sup();
    }
}
export class sup_details{
    osup_det:sup_det;
    osup_zero:sup_det;
    osup_nil_exmp:sup_det;
    isup_rev:sup_det;
    osup_nongst:sup_det;
    constructor(){
        this.osup_det = new sup_det();
        this.osup_zero = new sup_det();
        this.osup_nil_exmp = new sup_det();
        this.isup_rev = new sup_det();
        this.osup_nongst = new sup_det();
    }

}
export class inward_sup{
    isup_details:isup_details[] = [];
    constructor(){
        this.isup_details.push(new isup_details());
    }


}
export class inter_sup{
    unreg_details = [];
    comp_details=[];
    uin_details=[];
}

export class intr_ltfee{
    intr_details:intr_details;
    ltfee_details:any;

    constructor(){
        this.intr_details = new intr_details();
        this.ltfee_details = {};
    }
}
export class intr_details{
    iamt:number;
    camt:number;
    samt:number;
    csamt:number;

    constructor(){
        this.iamt= 0;
        this.csamt = 0;
        this.samt = 0;
        this.csamt = 0;
    }
}
export class isup_details{
    ty:string;
    inter:number;
    intra:number;
    constructor(){
        this.ty = '';
        this.inter = 0;
        this.intra = 0;
    }

}
export class itc_elg{
    itc_avl:tc_avl[] = [];
    itc_rev:tc_avl[] = [];
    itc_net:tc_net ;
    itc_inelg:tc_avl[] = [];
    constructor(){
        this.itc_avl.push(new tc_avl());
        this.itc_rev.push(new tc_avl());
        this.itc_net = new tc_net();
        this.itc_inelg.push(new tc_avl());

    }

}
export class tc_avl{
    ty:string;
    iamt:number;
    camt:number;
    samt:number;
    csamt:number;
    constructor(){
        this.ty = '';
        this.iamt = 0;
        this.camt = 0;
        this.samt = 0;
        this.csamt = 0;
    }

}


export class tc_net{
    iamt:number;
    camt:number;
    samt:number;
    csamt:number;
    constructor(){
        this.iamt = 0;
        this.camt = 0;
        this.samt = 0;
        this.csamt = 0;
    }
}

export class sup_det{
    txval:number;
    iamt:number;
    camt:number;
    samt:number;
    csamt:number;

    constructor(){
        this.txval = 0;
        this.iamt = 0;
        this.camt = 0;
        this.samt = 0;
        this.csamt = 0;
    }

}
