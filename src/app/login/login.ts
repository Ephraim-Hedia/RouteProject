import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule,Validators } from '@angular/forms';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone : true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private _AuthService:Auth,private _Router : Router){}

  loading:boolean = false ;
  errMessage:string = ''
  loginForm:FormGroup = new FormGroup({
    email: new FormControl(null,[Validators.required,Validators.email]),
    password: new FormControl(null,[Validators.required,Validators.minLength(6),Validators.pattern(/^[A-Z][a-z0-9!@#$%^&*]{3,15}$/)])
  })


  submitLogin(loginFormData:FormGroup)
  {
    this.loading = true
    this._AuthService.login(loginFormData.value).subscribe({
      next: (data)=>{
        console.log(data)
        if(data.message == "success")
        {
          this._AuthService.saveUserData(data.user)
          localStorage.setItem("token",data.token)
          // navigate to the home page
          this._Router.navigate(['/home'])

        }
      },
      error: (err)=>{
        this.errMessage = err.error.message
        this.loading = false
        console.log(err.error.message)
      },
      complete: ()=>{
        this.loading = false
      },
    })
  }
}
