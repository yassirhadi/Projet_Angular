import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  imports: [FormsModule],
  templateUrl: './formulaire.html',
})
export class Formulaire {
  email = signal('');
  nom = model('');
  soumis = signal(false);

  afficher(): void {
    this.soumis.set(true);
  }
}
