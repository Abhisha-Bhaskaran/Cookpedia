import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ContactComponent } from './contact/contact.component';
import { PnfComponent } from './pnf/pnf.component';


export const routes: Routes = [
    {path:"", component:HomeComponent, title:"home"},
    {path:"about", component:AboutComponent, title:"about"},
    {path:'contact',component:ContactComponent, title:"contact"},
    {path:'**',component:PnfComponent, title:"page not found"}

];
