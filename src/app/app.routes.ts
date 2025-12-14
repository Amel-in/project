import { Routes } from '@angular/router';
import { Contact } from './Pages/contact/contact';
import { Cloud } from './Pages/cloud/cloud';
import { Data } from './Pages/data/data';
import { Gis } from './Pages/gis/gis';
import { Dev } from './Pages/dev/dev';
import { Cyber } from './Pages/cyber/cyber';
import { Home } from './Pages/home/home';


export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'contact',component:Contact},
    {path:'cloud',component:Cloud},
    {path:'data',component:Data},
    {path:'gis',component:Gis},
    {path:'dev',component:Dev},
    {path:'cyber',component:Cyber},
    {path:'home',component:Home},
    {path:'readcloud',component:Cloud},
    {path:'readcyber',component:Cyber},
    {path:'readdata',component:Data},
    {path:'readdev',component:Dev},
    {path:'readgis',component:Gis}

];
