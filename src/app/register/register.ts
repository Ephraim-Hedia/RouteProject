import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule,Validators } from '@angular/forms';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
 
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  constructor(private _AuthService:Auth,private _Router : Router){}

  loading:boolean = false ;
  errMessage:string = ''
  registerForm:FormGroup = new FormGroup({
    name: new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
    email: new FormControl(null,[Validators.required,Validators.email]),
    password: new FormControl(null,[Validators.required,Validators.minLength(6),Validators.pattern(/^[A-Z][a-z0-9!@#$%^&*]{3,15}$/)]),
    rePassword: new FormControl(null,[Validators.required]),
    phone: new FormControl(null,[Validators.required,Validators.pattern(/^(01)[0-2,5]{1}[0-9]{8}$/)])
  })
  
  submitRegister(registerFormData:FormGroup)
  {
    this.loading = true
    this._AuthService.register(registerFormData.value).subscribe({
      next: (data)=>{
        console.log(data)
        if(data.message == "success")
        {
          // navigate to the login page
          this._Router.navigate(['/login'])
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
