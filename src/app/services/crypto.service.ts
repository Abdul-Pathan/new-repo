import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EncrDecrService {
  private encryptionKey = 'D@k0.sp@!n@Agilent#ethosh';

  constructor() { }

  encrypt(valueToEncrypt:string){
    try{
      return CryptoJS.AES.encrypt(valueToEncrypt, this.encryptionKey).toString();
    }catch{
       console.error("Error occured while encrypting value, expecting string value as permeter")
    }
  }

  // The set method is use for encrypt the value.
  set(key:string, value:any) {
    if (environment.production) {
      CryptoJS.AES.encrypt(value, this.encryptionKey).toString();
      sessionStorage.setItem(key, value);
    } else {
      sessionStorage.setItem(key, value);
    }
  }

  // The get method is use for decrypt the value.
  get(keys) {
    const abc = sessionStorage.getItem(keys);
    if (environment.production && abc !== null && abc !== undefined && abc !== '') {
      return abc;
    } else {
      return abc;
    }
  }
  
}