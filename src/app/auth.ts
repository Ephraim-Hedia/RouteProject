import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { Observable,BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  baseURL:string = " https://ecommerce.routemisr.com"
  constructor(private _HttpClient : HttpClient,private _Router : Router) {
    if(localStorage.getItem("token"))
    {
      let token : string | null = localStorage.getItem("token")
      if(token)
      {
        let data = jwtDecode(token);
        this.saveUserData(data)
      }
    }
  }

  userData: BehaviorSubject<any> = new BehaviorSubject(null) 
  saveUserData(data:any){
    this.userData.next(data)
  }

  register(data : any) : Observable<any>{
    return this._HttpClient.post(`${this.baseURL}/api/v1/auth/signup`,data);
  }
  login(data:any) : Observable<any>{
    return this._HttpClient.post(`${this.baseURL}/api/v1/auth/signin`,data);
  }

  logOut()
  {
    localStorage.removeItem("token")
    this.saveUserData(null)
    this._Router.navigate(['login'])
  }
}
