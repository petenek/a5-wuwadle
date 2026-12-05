import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CHARACTERS } from '../../data/characters';
import { Character } from '../../data/character';
import { compareCharacters } from '../../data/compare';
import { GuessRow } from '../../components/guess-row/guess-row';
import { GuessHeader } from '../../components/guess-header/guess-header';

@Component({
  selector: 'app-daily',
  imports: [FormsModule, GuessRow, GuessHeader],
  templateUrl: './daily.html',
  styleUrl: './daily.css',
})

export class Daily {
  characters = CHARACTERS;
  guessText = '';
  guesses: any[] = [];
  message = '';
  answer = this.pickDailyAnswer();
  won = false;
  

  submitGuess() {
    if (this.won) {
      return;
    }

    const found = this.characters.find(
      (c) => c.name.toLowerCase() === this.guessText.trim().toLowerCase()
    );

    if (!found) {
      this.message = 'No character with that name.';
      return;
    }

    if (this.guesses.some((g) => g.character.id === found.id)) {
      this.message = 'You already guessed that one.';
      return;
    }

    this.guesses.unshift({character: found, hints: compareCharacters(found, this.answer),});
    this.guessText = '';
    this.message = '';

    if (found.id === this.answer.id) {
      this.won = true;
      this.message = 'You got it in ' + this.guesses.length + ' guesses! The answer was ' + this.answer.name;
    }
  }

  pickDailyAnswer(): Character {
    const start = new Date(2026, 0, 1);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((today.getTime() - start.getTime()) / 86400000);
    return this.characters[days % this.characters.length];
  }
}