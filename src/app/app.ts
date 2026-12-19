import { Component } from '@angular/core';
import { Header } from './header/header';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Aside } from './aside/aside';


@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet, Footer, Aside],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
