import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NotFoudComponent } from './not-foud/not-foud.component';

const routes: Routes = [
  {path : 'products' , component: HomeComponent},
  {path : '' , redirectTo :'products' , pathMatch : 'full'},// route par defaut
  {path: 'suggestions', loadChildren: () => import('./features/suggestions/suggestions.module').then(m => m.SuggestionsModule) },
  {path : 'users', loadChildren: () => import('./features/user/user.module')
    .then(m => m.UserModule) },
  {path : '**' , component: NotFoudComponent}, // route notFound

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
