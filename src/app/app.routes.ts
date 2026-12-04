import { Routes } from '@angular/router';
import {Home} from './pages/home/home';
import { About } from './pages/about/about';
import { Gallery } from './pages/gallery/gallery';

import { Latest } from './pages/latest/latest';
import { BehindTheLens } from './pages/behind-the-lens/behind-the-lens';
export const routes: Routes = [
    {   
    path:'',
    component:Home,
    title: 'My Portfolio'
    },
    {   
    path:'about',
    component:About,
    title: 'About | My Portfolio'
    },
    {   
    path:'gallery',
    component:Gallery,
    title: 'Gallery | My Portfolio'
    },
   
    {   
    path:'latest',
    component:Latest,
    title: 'Latest | My Portfolio'
    },
    {
    path: 'behind-the-lens',
    component: BehindTheLens,
    title: 'Behind the Lens | Vishakha Singh'
    },
    {
    path: '**',
    redirectTo: ''
  }
];
