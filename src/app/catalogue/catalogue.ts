import { Component, inject, signal } from '@angular/core';
import { Cart, Produit } from '../cart';
import { ProduitCard } from '../produit-card/produit-card';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  panier = inject(Cart);

  produits = signal<Produit[]>([
    { id: 1, nom: 'Casque audio', prix: 249 },
    { id: 2, nom: 'Souris sans fil', prix: 89 },
    { id: 3, nom: 'Clavier mécanique', prix: 399 },
    { id: 4, nom: 'Tapis de souris', prix: 49 },
  ]);

  ajouter(produit: Produit): void {
    // this.produits.update(liste => [...liste, produit]);
    this.panier.articles.update(liste => [...liste, produit]);
  }
}
