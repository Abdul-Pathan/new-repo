import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ErrorService {
  constructor() { }

 public errorHandle(error) {
    switch (error.status) {
      case 400:
        if (error.hasOwnProperty('error')) {
          this.openSnackBar(error.error.message, 'OK');
        } else {
          this.openSnackBar(error.message, 'OK');
        }
        break;
      case 415:
        this.openSnackBar('Error occured! please try again', 'OK');
        break;
      case 401:
        this.openSnackBar('Unauthorized User: Access denied due to invalid credentials.', 'OK');
        break;
      case 404:
        if (error.hasOwnProperty('error')) {
          this.openSnackBar(error.error.message, 'OK');
        } else {
          this.openSnackBar('Data not available.', 'OK');
        }
        break;
      case 403:
        this.openSnackBar('You don\'t have the required privilege to perform this operation !!!', 'OK');
        break;
      case 500:
        this.openSnackBar('Error occured, please try again!!!', 'OK');
        break;
    } 
  }

  public openSnackBar(message: string, action: string) {
      console.log(message, action); 
    // this.matSnackBar.open(message, action, { duration: 3000, });
  }
}
