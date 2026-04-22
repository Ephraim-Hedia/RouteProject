import { Component ,OnInit} from '@angular/core';
import { RouterLink } from "@angular/router";
import { Auth } from '../auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit{

  constructor(private _AuthService : Auth) {
    
  }

  isLogin:any 
  ngOnInit():void{
    this._AuthService.userData.subscribe({
      next : (data) => {
        console.log(data)
        this.isLogin = data
      },
      error : () => {},
      complete : () => {},
    })
  }

  logOut()
  {
    this._AuthService.logOut()
  }
}
