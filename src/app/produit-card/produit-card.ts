import { Component, input, output } from '@angular/core';
import { Produit } from '../cart';

@Component({
  selector: 'app-produit-card',
  templateUrl: './produit-card.html',
})
export class ProduitCard {
  produit = input.required<Produit>();
  ajout = output<Produit>();

  ajouter(): void {
    this.ajout.emit(this.produit());
  }
}
