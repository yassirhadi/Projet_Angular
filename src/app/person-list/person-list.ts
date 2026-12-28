import { Component, signal } from '@angular/core';
import { Person } from '../person/person';

@Component({
  selector: 'app-person-list',
  imports: [Person],
  templateUrl: './person-list.html',
})
export class PersonList {
  persons = signal([
    { name: 'Yassir', age: 20, email: 'yassir@example.com' },
    { name: 'Sara', age: 22, email: 'sara@example.com' },
  ]);
}
