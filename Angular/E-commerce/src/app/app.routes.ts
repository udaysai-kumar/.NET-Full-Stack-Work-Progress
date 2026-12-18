import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import {Register} from './pages/register/register';
import { About } from './pages/about/about';
import { Cart } from './pages/cart/cart';
import {Contact} from './pages/contact/contact';
import { Dashboard } from './pages/dashboard/dashboard';
import { ProductsComponent } from './pages/products/products';
import { NotFound } from './components/not-found/not-found';
import { Unauthorized } from './components/un-authorized/un-authorized';
import { userAuthGuard } from './guards/user-auth-guard';
import { Profile } from './pages/profile/profile';
import { Privacy } from './pages/profile/privacy/privacy';
import { Settings } from './pages/profile/settings/settings';
import { Theme } from './pages/profile/theme/theme';
export const routes: Routes = [
  
  { path: '', redirectTo:"login",pathMatch:'full' },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'about', component: About },
  { path: 'dashboard', 
    canActivate:[userAuthGuard],
    data:{role:['admin']},
    component: Dashboard
    },
  { path: 'cart', component: Cart },
  { path: 'contact',
     canActivate:[userAuthGuard],
     data:{role:["user"]},
     component: Contact 
    },
  { path: 'products', component: ProductsComponent },

  { path: 'products/:id', component: ProductsComponent },
  { path: "profile",
    canActivate:[userAuthGuard],
     data:{role:["user","admin"]},children:[
    { path : "settings",component:Settings},
    { path : "privacy",component: Privacy},
    { path : "theme",component : Theme},
  ],component:Profile
  },
  //protected route
  { path : 'unauthorized', component: Unauthorized},
  { path: '**', component: NotFound }, // wild card route
];