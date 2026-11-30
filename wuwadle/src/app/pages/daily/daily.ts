import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CHARACTERS } from '../../data/characters';
import { Character } from '../../data/character';

@Component({
  selector: 'app-daily',
  imports: [FormsModule],
  templateUrl: './daily.html',
  styleUrl: './daily.css',
})

export class Daily {
  characters = CHARACTERS;
  guessText = '';
  guesses: Character[] = [];
  message = '';

  submitGuess() {
    const found = this.characters.find(
      (c) => c.name.toLowerCase() === this.guessText.trim().toLowerCase()
    );

    if (!found) {
      this.message = 'No character with that name.';
      return;
    }

    if (this.guesses.includes(found)) {
      this.message = 'You already guessed that one.';
      return;
    }

    this.guesses.unshift(found);
    this.guessText = '';
    this.message = '';
  }
}