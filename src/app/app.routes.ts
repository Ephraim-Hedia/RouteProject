import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Brands } from './brands/brands';
import { Category } from './category/category';
import { Login } from './login/login';
import { Register } from './register/register';
import { Notfound } from './notfound/notfound';
import { ReactiveFormsModule } from '@angular/forms';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    {path: '', redirectTo: 'register', pathMatch: 'full'},
    { path: 'home', canActivate:[authGuard], component: Home},
    {path: 'product',canActivate:[authGuard], component: Product},
    {path: 'brands',canActivate:[authGuard], component: Brands},
    {path: 'category',canActivate:[authGuard], component: Category},
    {path: 'login', component: Login},
    {path: 'register', component: Register},
    {path: '**', component: Notfound},
]