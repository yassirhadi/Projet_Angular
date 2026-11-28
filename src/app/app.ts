import { Component } from '@angular/core';
import { Header } from './header/header';
import { Catalogue } from './catalogue/catalogue';
import { Footer } from './footer/footer';
import { Aside } from './aside/aside';

@Component({
  selector: 'app-root',
  imports: [Header, Catalogue, Footer, Aside],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
