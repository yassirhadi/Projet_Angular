import { Component, inject } from '@angular/core';

import { Cart } from '../cart';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  panier = inject(Cart);
  title = 'TaskFlow';
  canDelete = true;

  rename(): void {
    this.title = 'Mes tâches';
  }

  delete(): void {
    this.title = '';
  }
}
