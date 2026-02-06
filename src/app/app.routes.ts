import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blog } from './blog/blog';
import { About } from './about/about';
import { All } from './all/all';
import { BlogDetail } from './blog-detail/blog-detail';

export const routes: Routes = [
    {path:'' , redirectTo:'home',pathMatch:'full' },
    {path:'home' , component:Home},
    {path:'blog', component:Blog , children:[
        {path:'' , component:All},
        {path:':category' , component:All},
        
    ]},
   {path:'post/:id', component:BlogDetail},
    {path:'about', component:About},
    {path:'**' , loadComponent:()=> import('./error/error').then((c)=>c.Error )}
];
