
import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { Injectable } from '@angular/core';
import 'rxjs/Rx';
import 'rxjs/add/operator/catch';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import { FormGroup } from '@angular/forms';
import { AllService } from '../_services/all.service';
import 'rxjs/add/operator/toPromise';
import { FunctionUtils, StringUtility } from 'app/Utils';
import { isNumeric } from 'rxjs/internal-compatibility';
import { ValidationResult } from 'app/Interfaces/ValidationResult.inteface';
@Injectable()
export class FormValidator {
  constructor(private allService: AllService) { }

  matchingPasswords(passwordKey: string, confirmPasswordKey: string) {
    return (group: FormGroup): { [key: string]: any } => {
      const password = group.controls[passwordKey];
      const confirmPassword = group.controls[confirmPasswordKey];

      if (password.value !== confirmPassword.value) {
        return {
          mismatchedPasswords: true
        };
      }
    }
  }
  passwordValidate(control: AbstractControl): { [key: string]: any } {
    const passwordRegexp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;
    if (control.value && !passwordRegexp.test(control.value)) {
      return { wrongformat: true }
    } else {
    }
  }

  nameValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const nameexp = /^[a-z]{1}[a-z ,.'/-]{0,100}$/i  // /^[a-z ,.'-]+$/i; /^((?:[A-Za-z]+ ?){1,3})$/
          if (control.value === '') {
            resolve(null);
          } else if (!nameexp.test(control.value)) {
            resolve({ invalidName: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }

  }
 
  alphanumericNameValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const nameexp = /^[A-Za-z0-9]{1}[\S\sa-z0-9]{0,900}$/; 
          if (control.value === '') {
            resolve(null);
          } else if (!nameexp.test(control.value)) {
            resolve({ invalidAlphanumeric: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }

  }

  OrganisationNameValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const orgNameexp = /^[A-Za-z]{1}[a-zA-Z0-9/()&\s.'-,]{1,100}$/;


          if (control.value === '') {
            resolve(null);
          } else if (!orgNameexp.test(control.value)) {
            resolve({ invalidOrgName: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }

  AddressValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const Addressexp = /^[A-Za-z0-9]{2}[a-zA-Z0-9\s,.'-]{1,200}$/;


          if (StringUtility.isEmpty(control.value)) {
            resolve({ invalidAddress: true });
          } /* else if (!Addressexp.test(control.value)) {
            resolve({ invalidAddress: true });
          } */ else {
            resolve(null);
          }
        });
      return reqProm;
    }

  }


  PinValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const pinexp = /^[1-9][0-9]{5}$/;


          if (control.value === '') {
            resolve(null);
          } else if (!pinexp.test(control.value)) {
            resolve({ invalidPin: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  ShortNameValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const shortNameexp = /^[A-Za-z0-9]{2,5}$/;


          if (control.value === '') {
            resolve(null);
          } else if (!shortNameexp.test(control.value)) {
            resolve({ invalidShortName: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }

  otpValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const otpexp = /^[a-zA-Z0-9]{6}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!otpexp.test(control.value)) {
            resolve({ invalidOTP: true });
          } else {
                  resolve(null);
          }
        });
      return reqProm;
    }
  }

  emailValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const emailRegexp = /^[_a-zA-Z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;  //  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
          if (control.value === '') {
            resolve(null);
          } else if (!emailRegexp.test(control.value)) {
            resolve({ invalidEmail: true });
          } else {
                  resolve(null);
          }
        });
      return reqProm;
    }
  }
  UserEmailExistValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const emailRegexp = /^[_a-zA-Z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
          if (control.value === '') {
            resolve(null);
          } else if (!emailRegexp.test(control.value)) {
            resolve({ invalidEmail: true });
          } else {
            this.allService.checkEmailExist(control.value)
              .subscribe(response => {
                if (response === true) {
                  resolve({ emailexist: true });
                } else {
                  resolve(null);
                }
              });
          }
        });
      return reqProm;
    }
  }
  OrgEmailExistValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const emailRegexp = /^[_a-zA-Z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;
          if (control.value === '') {
            resolve(null);
          } else if (!emailRegexp.test(control.value)) {
            resolve({ invalidEmail: true });
          } else {
            this.allService.checkEmailExistOrg(control.value)
              .subscribe(response => {
                if (response === true) {
                  resolve({ emailexist: true });
                } else {
                  resolve(null);
                }
              });
          }
        });
      return reqProm;
    }
  }

  panortanValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const panexp = /^([a-zA-Z]{5})(\d{4})([a-zA-Z]{1})$/;
          if (control.value === '') {
            resolve(null);
          } else if (!panexp.test(control.value)) {
            resolve({ invalidpanortan: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  tinValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const tinExp = /^([1-9]\d-?\d{7})$/;
          if (control.value === '') {
            resolve(null);
          } else if (!tinExp.test(control.value)) {
            resolve({ invalidTin: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  gstValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const gstExp = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!gstExp.test(control.value)) {
            resolve({ invalidGst: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  selectTagValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!(+(control.value) > 0)) {
            resolve({ invalidOption: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  UserMobileExistValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          // const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{9}$/;
          const mobileexp = /^(\+\d{1,3}[- ]?)?\d{10}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!mobileexp.test(control.value)) {
            resolve({ invalidNumber: true });
          } else {
            this.allService.checkUserMobileExist(control.value)
              .subscribe(response => {
                if (response === true) {
                  resolve({ notexist: true });
                } else {
                  resolve(null);
                }
              });
          }
        });
      return reqProm;
    }
  }
  CustomerMobileExistValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{9}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!mobileexp.test(control.value)) {
            resolve({ invalidNumber: true });
          } else {
            this.allService.SearchCustomer(control.value)
              .subscribe(response => {
                if (response && response.length) {
                  resolve({ notexist: true });
                } else {
                  resolve(null);
                }
              });
          }
        });
      return reqProm;
    }
  }


  UserNameExistValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const userNameExp = /^(?=.{8,20}$)(?:[a-zA-Z\d]+(?:(?:\.|-|_)[a-zA-Z\d])*)+$/;
          if (control.value === '') {
            resolve(null);
          } else if (!userNameExp.test(control.value)) {
            resolve({ invalidUserName: true });
          } else {
            this.allService.checkUserNameExist(control.value)
              .subscribe(response => {
                if (response === true) {
                  resolve({ notexistUser: true });
                } else {
                  resolve(null);
                }
              });
          }
        });
      return reqProm;
    }
  }

  mobileValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          // const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{9}$/; //    /^\(?([1-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/
          // const mobileexp = /^(\+\d{1,3}[- ]?)?[1-9]{1}\d{6,12}$/;
          const mobileexp = /^(\+\d{1,3}[- ]?)?\d{7,13}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!mobileexp.test(control.value)) {
            resolve({ invalidNumber: true });
          } else {
                  resolve(null);
          }
        });
      return reqProm;
    }
  }

  chequeNoValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const chequenoexp = /^[0-9]{6}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!chequenoexp.test(control.value)) {
            resolve({ invalidChequeNo: true });
          } else{
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  cardNoValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          const cardnoexp = /^[0-9]{4}$/;
          if (control.value === '') {
            resolve(null);
          } else if (!cardnoexp.test(control.value)) {
            resolve({ invalidCardNo: true });
          } else{
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  NumericValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!isNumeric(control.value)) {
            resolve({ invalidNumeric: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  PositiveNumericValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!isNumeric(control.value) || !((FunctionUtils.number_test(control.value)) > 0)) {
            resolve({ invalidPositiveNumeric: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  PositiveNumericWithZeroValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!isNumeric(control.value) || !((FunctionUtils.number_test(control.value)) >= 0)) {
            resolve({ invalidPositivewithzeroNumeric: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  PositiveNumberValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!((FunctionUtils.number_test(control.value)) > 0) || (FunctionUtils.IsDecemialNo(control.value))) {
            resolve({ invalidPositiveNumber: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  IntegerNumberValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!((FunctionUtils.number_test(control.value)) >= -1) || (FunctionUtils.IsDecemialNo(control.value))) {
            resolve({ invalidInteger: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }

  DecimalNumberValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if (!(FunctionUtils.IsDecemialNo(control.value))) {
            resolve({ invalidDecimalNo: true });
          } else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }
  PercentageValidation(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if ((!isNumeric(control.value)) || (+control.value < 0) ) {
            resolve({ invalidNumericPer: true });
          } else if(+control.value > 100){
            resolve({ invalidPercentage: true });
          }
           else {
            resolve(null);
          }
        });
      return reqProm;
    }
  }

  cannotContainSpace() : AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationResult> => {
      const reqProm = new Promise<ValidationResult>(
        (resolve, reject) => {
          if (control.value === '') {
            resolve(null);
          } else if ((control.value as string).indexOf(' ') >= 0 ) {
            resolve({ cannotContainSpace: true });
          }else {
            resolve(null);
          }
        });
      return reqProm;
  }
}

IfscValidation(): AsyncValidatorFn {
  return (control: AbstractControl): Promise<ValidationResult> => {
    const reqProm = new Promise<ValidationResult>(
      (resolve, reject) => {
        const ifscexp = /^[A-Za-z]{4}[a-zA-Z0-9]{7}$/;
        if (control.value === '') {
          resolve(null);
        } else if (!ifscexp.test(control.value)) {
          resolve({ invalidIfsc: true });
        } else {
          resolve(null);
        }
      });
    return reqProm;
  }
}

AccountNoValidation(): AsyncValidatorFn {
  return (control: AbstractControl): Promise<ValidationResult> => {
    const reqProm = new Promise<ValidationResult>(
      (resolve, reject) => {
        const accountNoexp = /^\d{9,18}$/;
        if (control.value === '') {
          resolve(null);
        } else if (!accountNoexp.test(control.value)) {
          resolve({ invalidAccountNo: true });
        } else {
          resolve(null);
        }
      });
    return reqProm;
  }
}




}
