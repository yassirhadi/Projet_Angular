import { Routes } from '@angular/router';
import { Catalogue } from './catalogue/catalogue';
import { Formulaire } from './formulaire/formulaire';

export const routes: Routes = [
  { path: '', component: Catalogue, pathMatch: 'full' },
  { path: 'formulaire', component: Formulaire },
];
