import { Component } from '@angular/core';
import { CHARACTERS } from '../../data/characters';

@Component({
  selector: 'app-daily',
  imports: [],
  templateUrl: './daily.html',
  styleUrl: './daily.css',
})
export class Daily {
  characters = CHARACTERS;
}
