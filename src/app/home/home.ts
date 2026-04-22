import { Component } from '@angular/core';
import { Auth } from '../auth';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  constructor(private _AuthService:Auth){
    console.log(_AuthService.userData)

  }

}
