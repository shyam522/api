import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { Shop } from './shop/shop';

export const routes: Routes = [
 
    {
        path:'shop/:id',
        component:Shop
    },
    
    {
        path:'contact',
        component:Contact
    },
    {
        path:"product",
        component:Product
    },
    


];
