import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import {Layout } from './pages/layout/layout';
import { AllTrips } from './pages/all-trips/all-trips';
import { MyTrips } from './pages/my-trips/my-trips';
import { TripDetails } from './pages/trip-details/trip-details';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register},
  {
    path: 'home',
    component: Layout ,
    children: [
      { path: '', redirectTo: 'all-trips', pathMatch: 'full' },
      { path: 'all-trips', component: AllTrips},
      { path: 'my-trips', component: MyTrips}, 
      { path: 'trip-details/:id', component: TripDetails}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }