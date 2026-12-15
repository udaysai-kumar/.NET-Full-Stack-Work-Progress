import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import {Register} from './pages/register/register';
import { About } from './pages/about/about';
import { Cart } from './pages/cart/cart';
import {Contact} from './pages/contact/contact';
import { Dashboard } from './pages/dashboard/dashboard';
import { ProductsComponent } from './pages/products/products';

export const routes: Routes = [
    {path:"", component:Register},
    {path:"login",component:Login},
    {path:"about",component:About},
    {path:"dashboard",component:Dashboard},
    {path:"cart",component:Cart},
    {path:"contact",component:Contact},
    {path:"products",component:ProductsComponent},
    { path: 'products/:id', component: ProductsComponent },
    
];