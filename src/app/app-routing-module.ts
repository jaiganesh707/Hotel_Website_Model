import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Content } from './content/content';
import { Menu } from './menu/menu';
import { Offers } from './offers/offers';
import { Contact } from './contact/contact';

const routes: Routes = [
{path:'home',component:Content},
{path:'menu',component:Menu},
{path:'offers',component:Offers},
{path:'contact',component:Contact},
{ path: '', redirectTo: '/home', pathMatch: 'full' }, // Default route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
