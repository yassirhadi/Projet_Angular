import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';

interface Utilisateur {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-utilisateurs',
  templateUrl: './utilisateurs.html',
})
export class Utilisateurs implements OnInit {
  private http = inject(HttpClient);
  utilisateurs = signal<Utilisateur[]>([]);
  erreur = signal('');

  ngOnInit(): void {
    this.http.get<Utilisateur[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: donnees => this.utilisateurs.set(donnees),
        error: () => this.erreur.set('Impossible de charger les utilisateurs.'),
      });
  }
}
