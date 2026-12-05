import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CHARACTERS } from '../../data/characters';
import { compareCharacters } from '../../data/compare';
import { GuessRow } from '../../components/guess-row/guess-row';
import { GuessHeader } from '../../components/guess-header/guess-header';

@Component({
  selector: 'app-unlimited',
  imports: [FormsModule, GuessRow, GuessHeader],
  templateUrl: './unlimited.html',
  styleUrl: './unlimited.css',
})
export class Unlimited {
  characters = CHARACTERS;
  guessText = '';
  guesses: any[] = [];
  message = '';
  answer = this.pickRandomAnswer();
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

    this.guesses.unshift({
      character: found,
      hints: compareCharacters(found, this.answer),
    });
    this.guessText = '';
    this.message = '';

    if (found.id === this.answer.id) {
      this.won = true;
      this.message = 'You got it! The answer was ' + this.answer.name + ', in ' + this.guesses.length + ' guesses.';
    }
  }

  pickRandomAnswer() {
    const index = Math.floor(Math.random() * this.characters.length);
    return this.characters[index];
  }

  newGame() {
    this.answer = this.pickRandomAnswer();
    this.guesses = [];
    this.guessText = '';
    this.message = '';
    this.won = false;
  }
}