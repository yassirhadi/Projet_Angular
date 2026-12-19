import { Component, inject } from '@angular/core';

import { RouterLink } from '@angular/router';
import { Cart } from '../cart';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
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
