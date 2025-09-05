import { StringUtility } from './StringUtility';
import { isNumeric } from 'rxjs/internal-compatibility';
import * as CryptoJS from 'crypto-js';
import { Key_Name, UserType, IndustryType, Status_Array, Status_Class_Array, Inventory_Status_Code, File_Size_Limit, Messsage, PO_Status_Code, ThermalPrinterPageSize, PageOrientation, Exclusive_Array, Exclusive, Inventory_Status_Array, Expiry_Status_Classes, ExpiryProStatus, GstType_IdStatus, currency, Country } from 'app/constants/AllConstrants';
import { Injectable, ElementRef } from '@angular/core';
import JsBarcode from 'jsbarcode/bin/JsBarcode'
import { UpiDetails } from 'app/_models';

@Injectable()

export class FunctionUtils {
  static encryptSecretKey = Key_Name.EncryptSecretKey;



  static sortUsersBynameAndUserType(a, b) {
    let firstUserName: string = a.FirstName;
    let secondUserName: string = b.FirstName;
    let returnValueOfUserTypeSort: number;
    let returnValue: number;
    if (!StringUtility.isEmpty(firstUserName)) {
      firstUserName = firstUserName.toUpperCase();
    }
    if (!StringUtility.isEmpty(secondUserName)) {
      secondUserName = secondUserName.toUpperCase();
    }
    const returnValueofFirstNameSort = (firstUserName > secondUserName) ? 1 : -1;
    if ((a.UserType) && (b.UserType)) {
      returnValueOfUserTypeSort = (a.UserType > b.UserType) ? 1 : -1;
      returnValue = (a.UserType === b.UserType) ? returnValueofFirstNameSort : returnValueOfUserTypeSort;

    } else {
      returnValueOfUserTypeSort = (a.UserType < b.UserType) ? 1 : -1;
      returnValue = (a.UserType === b.UserType) ? returnValueofFirstNameSort : returnValueOfUserTypeSort;

    }

    return returnValue;
  }


  static roundDecimal(value, precision) {
    const multiplier = Math.pow(10, precision || 0);
    return Math.round(value * multiplier) / multiplier;
  }


  static IsPositiveInteger(number: number) {
    return Number.isInteger(number) && number > 0;
  }

  static IsPositiveNumber(value: any): boolean {
  return !isNaN(value) && Number(value) > 0;
  }
  static userTypeCheck(userType: number): string {
    let userTypeValue: string;
    switch (userType) {
      case UserType.SuperAdmin: {
        userTypeValue = 'Super Admin';
        break;
      }
      case UserType.Admin: {
        userTypeValue = 'Admin';
        break;
      }
      case UserType.Employee: {
        userTypeValue = 'Employee';
        break;
      }
      case UserType.Retailer: {
        userTypeValue = 'Retailer';
        break;
      }
      case UserType.SmaketUser: {
        userTypeValue = 'SmaketUser';
        break;
      }
      default: {
        userTypeValue = 'Others';
        break;
      }
    }
    return userTypeValue;
  }


  static IsInteger(data: any) {
    let patt = /^[0-9-]/;
    let result = patt.test(data);
    return result;

  }
  static IsPositiveNum(data: any) {
    let patt = /^[0-9]/;
    let result = patt.test(data);
    return result;

  }

  stringToBoolean(value:string){
    switch(value.toLowerCase().trim()){
        case "true": 
        case "yes": 
        case "1": 
          return true;

        case "false": 
        case "no": 
        case "0": 
        case null: 
          return false;

        default: 
          return Boolean(value);
    }
}

  static encryptData(data) {

    try {
      return CryptoJS.AES.encrypt(JSON.stringify(data), this.encryptSecretKey).toString();
    } catch (e) {
      console.log('catch error in encrypt() e-', e);
    }
  }

  static decryptData(data) {
    try {
      const bytes = CryptoJS.AES.decrypt(data, this.encryptSecretKey);
      if (bytes.toString()) {
        return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      }
      return data;
    } catch (e) {
      console.log('catch error in decrypt() e -', e);
    }
  }
  static IsDecemialNo(n: any): boolean {
    const beforeDecimal = n.toString().split(".")[0];
    const afterDecimal = n.toString().split(".")[1];
    if (isNumeric(beforeDecimal) && isNumeric(afterDecimal)) {
      return ((afterDecimal) && (+afterDecimal >= 0))
    }

  }
  notAcceptSpace(event){
    return event.code != Key_Name.SPACE;
  }
  static number_test(n: any): number {
    const result = Math.sign(n);
    if (isNumeric(n)) {
      return result;
    } else
      return -2;


  }
  static filterUpiDetails(upiDetails:UpiDetails[]):UpiDetails[]{
    if(!(upiDetails && upiDetails.length)) return upiDetails;
    upiDetails.forEach(upi =>{
      upi.filerUpiId=upi.UPI_id;
      const upiIdUrl=upi.UPI_id;
      upi.upiIdUrl=upiIdUrl;
      var regExp=/[&=]+/;
      if(upiIdUrl.includes("upi://pay?pa=")){
        let upiIdSubString = upiIdUrl.split(regExp);
       upi.filerUpiId= upiIdSubString[1];
        }else{
          upi.upiIdUrl='upi://pay?pa='+upi.filerUpiId+'&pn=test'
        }
    });
    return upiDetails;
  }

  sortTransactionsByDate(a, b) {
    return (<any>new Date(b.TransactionDate) - <any>new Date(a.TransactionDate));
  }
  sortDraftByDate(a, b) {
    return (<any>new Date(b.draftDate) - <any>new Date(a.draftDate));
  }
sortCreditNoteByReturnDate(a,b){
  return (<any>new Date(b.Return_date) - <any>new Date(a.Return_date));
}
calculateTotalTaxPercentage(gstTypeId,gstPer,cessPercentage,nonGstTax):number{
  let totalTax=0;
  switch(gstTypeId){
    case 4:{
      totalTax = cessPercentage + nonGstTax;
      break;
    }
    case 5:{
      totalTax = cessPercentage;

      break;
    }
    default:{
     
      totalTax =gstPer + cessPercentage ;
      break;
    }
  }
  return totalTax
}

calculateTaxandSubtotal(totalItemPrice: number, cgstPercentage: number, sgstPercentage: number, igstPercentage: number,gstPercentage:number, cessPercentage:number, nonGstTax:number, discount: number, IsInclusive: boolean,gstTypeId:number) {
  let cgstValue: number = 0;
  let sgstValue: number = 0;
  let igstValue: number = 0;
  let gstValue: number = 0;
  let subTotal: number = 0;
  let subTotalWithoutDiscount=0;
  let reverseGstValue: number = 0;
  let revSubTotal = 0;
  let revSubTotalWithDiscount = 0;
  let cessValue: number = 0;
  let nonGstTaxValue = 0;
  let totalPriceWithDiscount = totalItemPrice - discount;
  totalPriceWithDiscount = FunctionUtils.roundDecimal(totalPriceWithDiscount,2);
 let totalTax = 0;
 let reverseTotalTax = 0;
 let revGst= 0;
 const gst = gstPercentage;
 let basePrice = totalItemPrice;
  switch(gstTypeId){
    case 4:{
      totalTax = cessPercentage + nonGstTax;
      sgstPercentage =cgstPercentage =igstPercentage=gstPercentage=0;
      break;
    }
    case 5:{
      totalTax = cessPercentage;
      revGst = gstPercentage;
      reverseTotalTax =cessPercentage;
      sgstPercentage =cgstPercentage =igstPercentage=gstPercentage=0;
      nonGstTax = 0;
      break;
    }
    default:{
      nonGstTax = 0;
      totalTax =gst + cessPercentage ;
      break;
    }
  }

//   if (IsInclusive) {
//     basePrice =((totalItemPrice * 100) / (100 + totalTax));
//   subTotalWithoutDiscount =  ((totalPriceWithDiscount * 100) / (100 + totalTax));
//  const  discountWithoutGst = ((discount * 100)/(100 + totalTax));
//   const discountRate =  (discountWithoutGst * totalTax)/100;
//   subTotal = basePrice + discountRate ;
//   revSubTotal =((totalItemPrice * 100) / (100 + reverseTotalTax));
//   const  revDiscountWithoutGst = ((discount * 100)/(100 + reverseTotalTax));
//   const revDiscountRate =  (revDiscountWithoutGst  *  reverseTotalTax)/100;
//   revSubTotal =revSubTotal+ revDiscountRate;
//   revSubTotalWithDiscount = ((totalPriceWithDiscount * 100) / (100 + reverseTotalTax))

//   } else {
    basePrice = totalItemPrice;
    subTotal=revSubTotal = totalItemPrice;
    subTotalWithoutDiscount=revSubTotalWithDiscount=totalPriceWithDiscount;
  // }
  sgstValue = (subTotalWithoutDiscount * sgstPercentage) / 100;
  cgstValue = (subTotalWithoutDiscount * cgstPercentage) / 100;
  igstValue = (subTotalWithoutDiscount * igstPercentage) / 100;
  gstValue = (subTotalWithoutDiscount * gstPercentage) / 100;
  reverseGstValue = (revSubTotalWithDiscount * revGst) / 100;
  cessValue = (subTotalWithoutDiscount * cessPercentage) / 100;
  nonGstTaxValue = (subTotalWithoutDiscount * nonGstTax) / 100;
  basePrice = FunctionUtils.roundDecimal(basePrice,2)
  subTotal = FunctionUtils.roundDecimal(subTotal, 2);
  sgstValue = FunctionUtils.roundDecimal(sgstValue, 2);
  cgstValue = FunctionUtils.roundDecimal(cgstValue, 2);
  igstValue = FunctionUtils.roundDecimal(igstValue, 2);
  gstValue = FunctionUtils.roundDecimal(gstValue, 2);
  revSubTotal = FunctionUtils.roundDecimal(revSubTotal, 2);
  reverseGstValue = FunctionUtils.roundDecimal(reverseGstValue, 2);
  cessValue = FunctionUtils.roundDecimal(cessValue,2);
  nonGstTaxValue = FunctionUtils.roundDecimal(nonGstTaxValue,2);
  return {
    totalPriceWithDiscount : totalPriceWithDiscount,
    cgstValue: cgstValue,
    sgstValue: sgstValue,
    igstValue: igstValue,
    basePrice: basePrice,
    reverseGstValue: reverseGstValue,
    gstValue: gstValue,
    subTotal: subTotal,
    cessValue:cessValue,
    nonGstTaxValue: nonGstTaxValue

  };

}



  calculateTotalPriceandTax(cgst: number[], sgst: number[], igst: number[], gst: number[],cess:number[],nonGst:number[], subTotal: number[], discount: number[],reverseTax:number[]) {
    cgst.push[0];
    sgst.push[0];
    igst.push[0];
    gst.push[0];
    subTotal.push[0];
    discount.push[0];
    cess.push[0];
    nonGst.push[0];
    reverseTax.push[0];
    let cgstValue = cgst.reduce((a, b) => a + b);
    cgstValue = FunctionUtils.roundDecimal(cgstValue, 2);
    let sgstValue = sgst.reduce((a, b) => a + b);
    sgstValue = FunctionUtils.roundDecimal(sgstValue, 2);
    let reverseTaxValue = reverseTax.reduce((a, b) => a + b);
    reverseTaxValue = FunctionUtils.roundDecimal(reverseTaxValue, 2);
    let cessValue = cess.reduce((a, b) => a + b);
    cessValue = FunctionUtils.roundDecimal(cessValue, 2);
    let nonGstTaxAmount = nonGst.reduce((a, b) => a + b);
    nonGstTaxAmount = FunctionUtils.roundDecimal(nonGstTaxAmount, 2);
    let igstValue = igst.reduce((a, b) => a + b);
    igstValue = FunctionUtils.roundDecimal(igstValue, 2);
    let subTotals = subTotal.reduce((a, b) => a + b);
    subTotals = FunctionUtils.roundDecimal(subTotals, 2);
    let gstValue = gst.reduce((a, b) => a + b);
    gstValue = FunctionUtils.roundDecimal(gstValue, 2);
    let discounts = discount.reduce((a, b) => a + b);
    discounts = FunctionUtils.roundDecimal(discounts, 2);
    let GrandTotal: number = 0;
    let grandTotalWithoutRoundOff: number = 0;
    // let promoDiscount = 0;
    const totalTaxAmount = gstValue + cessValue + nonGstTaxAmount;

    if (subTotals) {
    //  GrandTotal = ((subTotals + totalTaxAmount) - (discounts + promoDiscount));
    GrandTotal = subTotals + totalTaxAmount -discounts;
    grandTotalWithoutRoundOff = GrandTotal;
    grandTotalWithoutRoundOff = FunctionUtils.roundDecimal(grandTotalWithoutRoundOff, 2);
      GrandTotal = FunctionUtils.roundDecimal(GrandTotal, 0);
    }

    return {
      cgstValue: cgstValue,
      sgstValue: sgstValue,
      igstValue: igstValue,
      discounts: discounts,
      gstValue:gstValue,
      subTotals: subTotals,
      GrandTotal: GrandTotal,
      grandTotalWithoutRoundOff: grandTotalWithoutRoundOff,
      cessValue: cessValue,
      nonGstTaxAmount: nonGstTaxAmount,
      totalTaxAmount: totalTaxAmount,
      reverseTaxValue:reverseTaxValue
    };
  }

  calculateRoundOff(actualTotal :number, roundOffValue :number=null){
    let roundOffTotal = 0;
    if(roundOffValue==null){
      roundOffTotal=  FunctionUtils.roundDecimal(actualTotal, 0);
      roundOffValue= roundOffTotal - actualTotal;
    }else{
      roundOffTotal= actualTotal+ roundOffValue;
    };
    roundOffValue= FunctionUtils.roundDecimal(roundOffValue, 2);
    return{
      roundOffTotal: roundOffTotal,
      roundOffValue: roundOffValue
    };
  }
  calculateTotalDiscountPercent(totalDiscountInAmount:number,GrandTotal:number){
  let totalDiscountInPercent : number = 0;
      totalDiscountInPercent = (totalDiscountInAmount*100) / GrandTotal;
      totalDiscountInPercent= FunctionUtils.roundDecimal(totalDiscountInPercent, 3);
    totalDiscountInAmount=FunctionUtils.roundDecimal(totalDiscountInAmount, 3);
   return{
    totalDiscountInPercent,
    totalDiscountInAmount
  };  
  }
  calculateTotalDiscountAmount(totalDiscountInPercent:number,GrandTotal:number){
    let totalDiscountInAmount : number = 0;
    totalDiscountInAmount = (GrandTotal*totalDiscountInPercent)/100;
    totalDiscountInAmount= FunctionUtils.roundDecimal(totalDiscountInAmount, 3);
    totalDiscountInPercent=FunctionUtils.roundDecimal(totalDiscountInPercent, 3);
     return{
      totalDiscountInPercent,
      totalDiscountInAmount
    };  
    }

  calculateSalePrice(buyingCost: number, cgstPer: number, sgstPer: number, igstPer: number,gstPer:number, cessPer:number,nonGstTax:number, profitLossValue: number, discount: number,IsInclusiveTax= false,gstType:number) {
    discount = FunctionUtils.roundDecimal(discount, 2);
    profitLossValue = FunctionUtils.roundDecimal(profitLossValue, 2);
    let basicPrice = 0;
    let subTotal=0;
    let cgstValue = 0;
    let  sgstValue = 0;
    let igstValue = 0;
    let gstValue = 0;
    let cessValue = 0;
    let SalePrice = 0;
    let nonGstTaxAmount = 0;

    if(IsInclusiveTax){

      const totaltax = gstPer + cessPer +nonGstTax;
      basicPrice = ((buyingCost * 100)/(100+totaltax));
       subTotal = basicPrice + profitLossValue;
       cgstValue = ((basicPrice * cgstPer) / 100);
       sgstValue = ((basicPrice * sgstPer) / 100);
       igstValue = ((basicPrice * igstPer) / 100);
       gstValue =  ((basicPrice * gstPer) / 100);
       if(gstType != 5)
       cessValue = ((basicPrice * cessPer) / 100);
       else{
       const  basicPrice1 = ((buyingCost * 100)/(100+cessPer));
        const subTotal1 = basicPrice1 + profitLossValue;
        cessValue = ((basicPrice * cessPer) / 100);
       }
       nonGstTaxAmount = ((basicPrice * nonGstTax) / 100);
       SalePrice = buyingCost + profitLossValue - discount;

    }else{
      basicPrice = buyingCost;
     subTotal = buyingCost + profitLossValue;

     cgstValue = ((basicPrice * cgstPer) / 100);

     sgstValue = ((basicPrice * sgstPer) / 100);

     igstValue = ((basicPrice * igstPer) / 100);
     gstValue = ((basicPrice * gstPer) / 100);

     cessValue = ((basicPrice * cessPer) / 100);
     nonGstTaxAmount = ((basicPrice * nonGstTax) / 100);
    const totalTax = gstValue + cessValue + nonGstTaxAmount;
     SalePrice = subTotal + totalTax - discount;

    }
    basicPrice = FunctionUtils.roundDecimal(basicPrice, 2);
    subTotal = FunctionUtils.roundDecimal(subTotal, 2);
    cgstValue = FunctionUtils.roundDecimal(cgstValue, 2);
    sgstValue = FunctionUtils.roundDecimal(sgstValue, 2);
    igstValue = FunctionUtils.roundDecimal(igstValue, 2);
    gstValue = FunctionUtils.roundDecimal(gstValue, 2);
    cessValue = FunctionUtils.roundDecimal(cessValue,2);
    SalePrice = FunctionUtils.roundDecimal(SalePrice, 2);
    nonGstTaxAmount = FunctionUtils.roundDecimal(nonGstTaxAmount,2);
    return {
      discount: discount,
      profitLossValue: profitLossValue,
      basicPrice: basicPrice,
      subTotal: subTotal,
      cgstValue: cgstValue,
      sgstValue: sgstValue,
      igstValue: igstValue,
      cessValue: cessValue,
      gstValue: gstValue,
      SalePrice: SalePrice,
      nonGstTaxAmount:nonGstTaxAmount
    }
  }

calculatePurchaseCost(buyingCost: number, cgstPer: number, sgstPer: number, igstPer: number,discount = 0){
  let cgstValue = ((buyingCost * cgstPer) / 100);
  cgstValue = FunctionUtils.roundDecimal(cgstValue, 2);
  let sgstValue = ((buyingCost * sgstPer) / 100);
  sgstValue = FunctionUtils.roundDecimal(sgstValue, 2);
  let igstValue = ((buyingCost * igstPer) / 100);
  igstValue = FunctionUtils.roundDecimal(igstValue, 2);
  const gstValue = cgstValue + sgstValue + igstValue;
  let PurchaseCost = buyingCost + gstValue + discount;
  PurchaseCost = FunctionUtils.roundDecimal(PurchaseCost, 2);
  return PurchaseCost;
}

  getInventoryStatusCode(totalQty: number, inTransitQty: number) {
    let statusCode: number = Inventory_Status_Code.OutOfStock;
    if (((totalQty != null) && (totalQty > -1))) {
      switch (totalQty) {
        case 0: {
          if ((inTransitQty != null)) {
            switch (inTransitQty) {
              case 0: {
                statusCode = Inventory_Status_Code.OutOfStock;
                break;
              }
              default: {
                statusCode = Inventory_Status_Code.InTransit;
                break;
              }
            }
          } else {
            statusCode = Inventory_Status_Code.OutOfStock;
            break;
          }
          break;
        }
        default: {
          statusCode = Inventory_Status_Code.Stock;
          break;
        }
      }
    } else {
      statusCode = Inventory_Status_Code.OutOfStock;
    }
    return statusCode;

  }
  getGstType(GSTTypeID){
        switch(GSTTypeID){
            case 4:{
              return GstType_IdStatus.SEZ;
              break;
            }
            case 3:{
              return GstType_IdStatus.Register_Composite
              break;
            }
            case 1:{
              return GstType_IdStatus.Register
              break;
            }
            default:{
              return GstType_IdStatus.Un_Register
              break;
            }
          }
       
  
    
}
  getInventoryStatusClass(inventoryStatusCode: number) {
    let statusClass = Status_Class_Array[2];
    let status = Inventory_Status_Array[2];
    let statusColor = 'red';
    switch (inventoryStatusCode) {
      case Inventory_Status_Code.Stock:
        status=Inventory_Status_Array[0];
        statusClass = Status_Class_Array[0];
        statusColor = 'green';
        break;
      case Inventory_Status_Code.InTransit:
        status=Inventory_Status_Array[1];
        statusClass = Status_Class_Array[1];
        statusColor = 'yellow';
        break;
      case Inventory_Status_Code.OutOfStock:
        status=Inventory_Status_Array[2];
        statusClass = Status_Class_Array[2];
        statusColor = 'red';
        break;
      default:
        status=Inventory_Status_Array[2];
        statusClass = Status_Class_Array[2];
        statusColor = 'red';
        break;
    }

    return {
      status:status,
      statusClass:statusClass,
      statusColor:statusColor,

    };
  }

  getPOStatusCode(status: string): number {
    let statusCode: number = PO_Status_Code.Open;
    if (!StringUtility.isEmpty(status)) {
      switch (status.toLowerCase()) {
        case Status_Array[0].toLowerCase(): {
          statusCode = PO_Status_Code.Open;
          break;
        }
        case Status_Array[1].toLowerCase(): {
          statusCode = PO_Status_Code.Partial_Delivered;
          break;
        }
        case Status_Array[2].toLowerCase(): {
          statusCode = PO_Status_Code.Short_Closed;
          break;
        }
        case Status_Array[3].toLowerCase(): {
          statusCode = PO_Status_Code.Delivered;
          break;
        }
        default: {
          statusCode = PO_Status_Code.Open;
          break;
        }
      }
    }
    return statusCode;

  }
  getExclusiveStatus(value:number): string {
    let status = Exclusive_Array[0];
    if (!StringUtility.isEmpty(status)) {
      switch (value) {
        case Exclusive.Exclusive_All: {
          status = Exclusive_Array[0];
          break;
        }
        case Exclusive.Exclusive_in_Group: {
          status = Exclusive_Array[1];
          break;
        }
        case Exclusive.Exclusive_in_Other: {
          status = Exclusive_Array[2];
          break;
        }
        case Exclusive.Exclusive_in_Product_Level: {
          status = Exclusive_Array[3];
          break;
        }
        case Exclusive.Exclusive_on_Top_of_Other_Promo: {
          status = Exclusive_Array[4];
          break;
        }
        default: {
          status = Exclusive_Array[0];
          break;
        }
      }
    }
    return status;

  }

  getPOStatus(statusCode: number): string {
    let statusClass: string = Status_Class_Array[3];
    switch (statusCode) {
      case PO_Status_Code.Open: {
        statusClass = Status_Class_Array[3];
        break;
      }
      case PO_Status_Code.Partial_Delivered: {
        statusClass = Status_Class_Array[4];
        break;
      }
      case PO_Status_Code.Short_Closed: {
        statusClass = Status_Class_Array[5];
        break;
      }
      case PO_Status_Code.Delivered: {
        statusClass = Status_Class_Array[5]
        break;
      }
      default: {
        statusClass = Status_Class_Array[3]
        break;
      }
    }
    return statusClass

  }
  getExpiryStatus(status: string): string {
    let statusClass: string = Expiry_Status_Classes[1];
    switch (status) {
      case ExpiryProStatus.Expired: {
        statusClass = Expiry_Status_Classes[0];
        break;
      }
      case ExpiryProStatus.Today: {
        statusClass = Expiry_Status_Classes[1];
        break;
      }
      case ExpiryProStatus.Tomorrow: {
        statusClass = Expiry_Status_Classes[1];
        break;
      }

      default: {
        statusClass = Expiry_Status_Classes[1];
        break;
      }
    }
    return statusClass

  }


  static getIndustypes(industypeId: number[]): string[] {
    let indtypes: string[] = [];
    if ((industypeId != null) && (industypeId.length > 0)) {
      industypeId.forEach(data => {
        let industypename: string = '';
        switch (data) {
          case IndustryType.Construction: {
            industypename = 'Construction';
            break;
          }
          case IndustryType.Consumer_Products: {
            industypename = 'Consumer Products';
            break;
          }
          case IndustryType.Pharmaceutical: {
            industypename = 'Pharmaceutical';
            break;
          }
          default: {
            industypename = 'Others';
            break;
          }
        }
        indtypes = [...indtypes, industypename];
      });
    }

    return indtypes;
  }


  sortInventoryProductByName(a, b) {
    let firstProductName: string = a.ProductName;
    let secondProductname: string = b.ProductName;
    if (!StringUtility.isEmpty(firstProductName)) {
      firstProductName = firstProductName.toUpperCase();
    }
    if (!StringUtility.isEmpty(secondProductname)) {
      secondProductname = secondProductname.toUpperCase();
    }
    return (firstProductName > secondProductname) ? 1 : -1;

  }
  sortProductByStatusAndName(a, b): number {
    let firstProductName: string = a.ProductName;
    let secondProductName: string = b.ProductName;
    let returnValueOfStatusSort: number;
    if (!StringUtility.isEmpty(firstProductName)) {
      firstProductName = firstProductName.toUpperCase();
    }
    if (!StringUtility.isEmpty(secondProductName)) {
      secondProductName = secondProductName.toUpperCase();
    }
    const returnValueofFirstNameSort = (firstProductName > secondProductName) ? 1 : -1;
    returnValueOfStatusSort = (a.StatusCode > b.StatusCode) ? 1 : -1;
    return ((a.StatusCode === b.StatusCode) ? returnValueofFirstNameSort : returnValueOfStatusSort);
  }

  sortPODetailsByStatusAndDate(a, b) {
    let returnValueOfStatusSort: number;
    let returnValue: number;
    const returnValueofDateSort = (<any>new Date(b.OrderDate) - <any>new Date(a.OrderDate));
    returnValueOfStatusSort = (a.StatusCode > b.StatusCode) ? 1 : -1;
    returnValue = (a.StatusCode === b.StatusCode) ? returnValueofDateSort : returnValueOfStatusSort;
    return returnValue;
  }

  readMore(index, readMoreDivEle: any, detailDivEle: any) {
    readMoreDivEle.forEach((e1, i) => {
      if (i === index) {

        const innerText = e1.nativeElement.innerHTML;
        if (innerText === 'Read More...') {
          detailDivEle.forEach((e2, j) => {
            if (j === index) {
              e2.nativeElement.classList.remove('desc-text-overflow-ellipsis');
            }
          })
          e1.nativeElement.innerHTML = 'Read Less...'
        } else {
          detailDivEle.forEach((e2, j) => {
            if (j === index) {
              e2.nativeElement.classList.add('desc-text-overflow-ellipsis');
            }
          })
          e1.nativeElement.innerHTML = 'Read More...'
        }
      }
    })
  }

  setFocus(ele) {
    if (ele) {
      ele.focus();
    }
  }
  changeClass(value) {
    value.classList.add('showDiv');
    value.classList.remove('none');
}
setDefaultInputValue(element: ElementRef, value?: number) {
  let data = value;
  if (value == null) {
      data = value || 0;
  }
  if(element)
  element.nativeElement.value = data;
}
changeHideClass(eleRef) {
  eleRef.classList.add('showDiv');
  eleRef.classList.remove('none');
}
changeShowClass(eleRef) {
  eleRef.classList.add('none');
  eleRef.classList.remove('showDiv');
}

textToBase64Barcode(text) {
  const canvas = document.createElement("canvas");
  JsBarcode(canvas, text, {
      format: "CODE128",

       margin: 0,
     // marginBottom: 2,
     // marginTop: 2,
     // marginLeft:0,
     // marginRight:0,
      // fontOptions: "bold",
      height: 20,
      width: 1,
      // fontSize : 10,   
      displayValue: false,

  });
  return canvas.toDataURL("image/png");
}

 async getBase64FromUrl(url) {
  const data = await fetch(
    url,
    {
        method: 'GET',
        headers: { "Cache-Control": 'no-cache' },
    }
);
  const blob = await data.blob();
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = function() {
      const base64data = reader.result;
      resolve(base64data);
    }
  });
}
static async getBase64FromUrl(url) {
  const data = await fetch(url);
  const blob = await data.blob();
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = function() {
      const base64data = reader.result;
      resolve(base64data);
    }
  });
}
getBase64ImageFromURL(url) {
  return new Promise((resolve, reject) => {
    var img = new Image();
    img.setAttribute("crossOrigin", "anonymous");

    img.onload = () => {
      var canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;


      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      var dataURL = canvas.toDataURL("image/png");

      resolve(dataURL);
    };

    img.onerror = error => {
      reject(error);
    };

    img.src = url;
  });
}
clearLocalStorageData(){
  if (localStorage.getItem(Key_Name.ImageUploadFlag))
  localStorage.removeItem(Key_Name.ImageUploadFlag);
if(localStorage.getItem(Key_Name.IS_STRICT_MODE))
localStorage.removeItem(Key_Name.IS_STRICT_MODE)
if(localStorage.getItem(Key_Name.DEFAULT_BILLING_MODE))
localStorage.removeItem(Key_Name.DEFAULT_BILLING_MODE)
if(localStorage.getItem(Key_Name.IshideSmaketLogo))
localStorage.removeItem(Key_Name.IshideSmaketLogo)
if(localStorage.getItem(Key_Name.IsShippingAddress))
localStorage.removeItem(Key_Name.IsShippingAddress)
if(localStorage.getItem(Key_Name.IsBankDetails))
localStorage.removeItem(Key_Name.IsBankDetails)
if(localStorage.getItem(Key_Name.IsUPIQR))
localStorage.removeItem(Key_Name.IsUPIQR)
if(localStorage.getItem(Key_Name.IsDetailsQR))
localStorage.removeItem(Key_Name.IsDetailsQR)
if(localStorage.getItem(Key_Name.IsAuthorizedSignature))
localStorage.removeItem(Key_Name.IsAuthorizedSignature)
if(localStorage.getItem(Key_Name.IsBalanceSheet))
localStorage.removeItem(Key_Name.IsBalanceSheet)
if (localStorage.getItem(Key_Name.IsPaymentDetails))
localStorage.removeItem(Key_Name.IsPaymentDetails);
if (localStorage.getItem(Key_Name.IsHsnGrouping))
localStorage.removeItem(Key_Name.IsHsnGrouping);
if (localStorage.getItem(Key_Name.IsMRP))
localStorage.removeItem(Key_Name.IsMRP);
if (localStorage.getItem(Key_Name.IsProductSize))
localStorage.removeItem(Key_Name.IsProductSize);
if (localStorage.getItem(Key_Name.IsProductModelNumber))
localStorage.removeItem(Key_Name.IsProductModelNumber);
if (localStorage.getItem(Key_Name.IsProductColor))
localStorage.removeItem(Key_Name.IsProductColor);
if (localStorage.getItem(Key_Name.IsProductBrandName))
localStorage.removeItem(Key_Name.IsProductBrandName);
if (localStorage.getItem(Key_Name.IsProductExpiryDate))
localStorage.removeItem(Key_Name.IsProductExpiryDate);
if (localStorage.getItem(Key_Name.IsProductManufactureDate))
localStorage.removeItem(Key_Name.IsProductManufactureDate);
if (localStorage.getItem(Key_Name.noOfPdfColumnSelected))
localStorage.removeItem(Key_Name.noOfPdfColumnSelected);
if (localStorage.getItem(Key_Name.isMrpUI))
localStorage.removeItem(Key_Name.isMrpUI);
if (localStorage.getItem(Key_Name.isSizeUI))
localStorage.removeItem(Key_Name.isSizeUI);
if (localStorage.getItem(Key_Name.isBrandUI))
localStorage.removeItem(Key_Name.isBrandUI);
if (localStorage.getItem(Key_Name.isModelNoUI))
localStorage.removeItem(Key_Name.isModelNoUI);
if (localStorage.getItem(Key_Name.isColorUI))
localStorage.removeItem(Key_Name.isColorUI);
if (localStorage.getItem(Key_Name.isMfgDateUI))
localStorage.removeItem(Key_Name.isMfgDateUI);
if (localStorage.getItem(Key_Name.isExpDateUI))
localStorage.removeItem(Key_Name.isExpDateUI);
if (localStorage.getItem(Key_Name.noOfUIColumnSelected))
localStorage.removeItem(Key_Name.noOfUIColumnSelected);
if (localStorage.getItem(Key_Name.IsOrgShortName))
localStorage.removeItem(Key_Name.IsOrgShortName);
if (localStorage.getItem(Key_Name.ORG_ID))
localStorage.removeItem(Key_Name.ORG_ID);
if (localStorage.getItem(Key_Name.IsIndTypeJewellery))
localStorage.removeItem(Key_Name.IsIndTypeJewellery);
if (localStorage.getItem(Key_Name.IsGrossWeight))
localStorage.removeItem(Key_Name.IsGrossWeight);
if (localStorage.getItem(Key_Name.IsNetWeight))
localStorage.removeItem(Key_Name.IsNetWeight);
if (localStorage.getItem(Key_Name.IsMakingCharges))
localStorage.removeItem(Key_Name.IsMakingCharges);
if (localStorage.getItem(Key_Name.IsPurity))
localStorage.removeItem(Key_Name.IsPurity);
if (localStorage.getItem(Key_Name.IsQty))
localStorage.removeItem(Key_Name.IsQty);
if (localStorage.getItem(Key_Name.IsOrnamentCatagory))
localStorage.removeItem(Key_Name.IsOrnamentCatagory);
if (localStorage.getItem(Key_Name.IsStone))
localStorage.removeItem(Key_Name.IsStone);
if (localStorage.getItem(Key_Name.IsLenthWidthColShow))
localStorage.removeItem(Key_Name.IsLenthWidthColShow);
if (localStorage.getItem(Key_Name.IsAddProductSeparate))
localStorage.removeItem(Key_Name.IsAddProductSeparate);
if (localStorage.getItem(Key_Name.IsShowOrgLogo))
localStorage.removeItem(Key_Name.IsShowOrgLogo);


}
  canLogOut(isPopState: boolean,IsLogOut=false): any {
    if (isPopState && !IsLogOut) {
      isPopState = false;
      if (confirm("Do you wish to log out Please Confirm")) {
        localStorage.removeItem(Key_Name.CurrentUser);
        this.clearLocalStorageData();
        return true
      }
      else {
        return false
      }
    } else {

      if (localStorage.getItem(Key_Name.CurrentUser)) {
        localStorage.removeItem(Key_Name.CurrentUser);
        this.clearLocalStorageData();
      }
      return true

    }

  }

closeModal(closeBtnEle:ElementRef){
  if(closeBtnEle != null && closeBtnEle.nativeElement != null)
  closeBtnEle.nativeElement.click();

}
splitStringSearch(data:any){
  let text = data;
  // let searchText = text.replace(/[^\w\s\][^,]/gi, '_');
  let searchText = text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
return {
  searchText:searchText
}
}
splitString(data:any){
  let searchText = data;
  // if(!(StringUtility.isEmpty(searchText))){
  //   let str = searchText;
  //   str = str.trim();
  //   if(str.indexOf('-') > 0){
  //     const splitted = str.split("-");
  //     searchText = splitted[0];

  //   }
  // }
return {
  searchText:searchText
}

}
checkNameFormat(name:string):boolean{
  const nameRegexp= /^[a-z ,.'-]+$/i
  return nameRegexp.test(name);
}
checkEmailFormat(email:string):boolean{
  const emailRegexp = /^[_a-zA-Z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
   return emailRegexp.test(email);
}

checkMobileFormat(mobileNo:string){
  const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{9}$/;
  return mobileexp.test(mobileNo);
}
checkCustMobileFormat(mobileNo:string){
  const mobileexp = /^[0-9]+$/;
  return mobileexp.test(mobileNo);
}

checkPanNoFormat(panNo:string){
  const panexp = /^([a-zA-Z]{5})(\d{4})([a-zA-Z]{1})$/;
  return panexp.test(panNo);
}

checkGstFormat(gstNo:string){
  const gstExp = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/;
  return gstExp.test(gstNo);
}

checkCINFormat(CINNo:string){
  const CINExp = /^([L|U]{1})([0-9]{5})([A-Za-z]{2})([0-9]{4})([A-Za-z]{3})([0-9]{6})$/;
  return CINExp.test(CINNo);
}

formatDecimalNumber(num:number,floor:number):number{
  return +num.toFixed(floor)
}

getQuarter(d: Date) {
  d = d || new Date(); // If no date supplied, use today
  var q = [4, 1, 2, 3];
  return q[Math.floor(d.getMonth() / 3)];
}

getSheetName(startDate:Date,endDate:Date,fileNamePrefix:string): string {

  let fileName = fileNamePrefix;
  const startMonth = startDate.toLocaleString('en-us', { month: 'long' });
  const endMonth = endDate.toLocaleString('en-us', { month: 'long' });
  const startYear = startDate.getFullYear();
  const endYear = endDate.getFullYear();
  const startDay = startDate.getDate();
  const endDay = endDate.getDate();
  const diffYear = endYear - startYear;
  const startQ = this.getQuarter(startDate);
  const endQ = this.getQuarter(endDate);
  const diffQuarter = endQ - startQ;
  const diffMonth = endDate.getMonth() - startDate.getMonth()
  switch (diffYear) {
    case 0: {
      switch (diffMonth) {
        case 0: {
          if (endDay - startDay)
            fileName = fileName + startMonth +'_'+ startYear;
          else
            fileName = fileName + startDay +'_'+ startMonth +'_'+ startYear;
          break;
        }
        default: {
          const countMonth = diffMonth + 1;
          if ((countMonth % 3 === 0) && diffQuarter == 0)
            fileName = fileName +startQ+'_'+'Quarter';
          else
            fileName = fileName + startDay + startMonth + '_'+ startYear + '_to_' + endDay + endMonth+ '_' + endYear;
          break;
        }

      }
      break;
    }
    default: {
      fileName = fileName + startDay + startMonth +'_'+ startYear + '_to_' + endDay + endMonth+'_' + endYear;
      break;
    }
  }


  return fileName;
}


getExcelRowHeaderStyle(cell){
  cell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: {
        argb: 'FFFFFFFF'
    },
    bgColor: {
        argb: 'FFFFFFFF'
    },
};
cell.font = {
    color: {
        argb: '00000000',
    },
    bold: true
}
cell.border = {
    top: {
        style: 'thin'
    },
    left: {
        style: 'thin'
    },
    bottom: {
        style: 'thin'
    },
    right: {
        style: 'thin'
    }
};
}

toggleNavTree(event) {
  const element = event.currentTarget.parentElement;
  const className = element.className;
 Array.from(document.getElementsByClassName('menu-is-opening')).forEach((el) =>{
   if(element.id != 'navTreeView'){
   el.classList.remove('menu-is-opening');
   el.classList.remove('menu-open');
   }
 });

  if (className === 'nav-item') {
    element.classList.add("menu-is-opening");
    element.classList.add("menu-open")
  } else {
    element.classList.remove("menu-is-opening");
    element.classList.remove("menu-open")
  }
}

  sortCommonDataByName(a, b) {
    let fa = a.Name.toLowerCase(),
      fb = b.Name.toLowerCase();

    if (fa < fb) {
      return -1;
    }
    if (fa > fb) {
      return 1;
    }
    return 0;
  }
  static getCurrency() {
    const currencycheck = localStorage.getItem(Key_Name.Currency) ? (localStorage.getItem(Key_Name.Currency)) : Key_Name.INR;
    switch (currencycheck) {
      case Key_Name.INR:
        return currency[Key_Name.INR];
      case Key_Name.USD:
        return currency[Key_Name.USD];
      case Key_Name.AUD: // For Australia
        return currency[Key_Name.AUD];
      case Key_Name.AED: // For UAE
        return currency[Key_Name.AED];
      default:
        return currency[Key_Name.INR]; // Fallback to INR if no match
    }
  }
  checkPinFormat(countryId,pinNo){
    switch (countryId) {
      case Country.India: {
        const pinexp = /^[1-9][0-9]{5}$/;
        return pinexp.test(pinNo);
      }
      case Country.UnitedStates: {
        const pinexp = /^[1-9][0-9]{4}$/;
      return pinexp.test(pinNo);
      }


  //   if(countryId == 101){
  //    const pinexp = /^[1-9][0-9]{5}$/;
  //    return pinexp.test(pinNo);
  //   }else{
  //     const pinexp = /^[1-9][0-9]{4}$/;
  //     return pinexp.test(pinNo);
  //   }
   
   }
}
  stringifyJweleryData(data) {
    return data.map(pro => Object.values(pro).join(" -- ")).join("  | ");
  }
  removePropertyFromObjects(propertyName, inputArray) {
    let newArray = [];

    inputArray.forEach(item => {
        const { [propertyName]: _, ...rest } = item;
        newArray.push(rest);
    });

    return newArray;
  }
}
