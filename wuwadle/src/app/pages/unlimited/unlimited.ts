import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { CHARACTERS } from '../../data/characters';
import { compareCharacters } from '../../data/compare';
import { GuessRow } from '../../components/guess-row/guess-row';
import { GuessHeader } from '../../components/guess-header/guess-header';
import { getCoins, addCoins } from '../../data/coins';
import { recordWin } from '../../data/stats';
import { GuessSearch } from '../../components/guess-search/guess-search';

@Component({
  selector: 'app-unlimited',
  imports: [GuessSearch, GuessRow, GuessHeader],
  templateUrl: './unlimited.html',
  styleUrl: './unlimited.css',
})
export class Unlimited implements OnInit {
  characters = CHARACTERS;
  guessText = '';
  guesses: any[] = [];
  message = '';
  answer = this.pickRandomAnswer();
  won = false;
  coins = 0;
  private cdr = inject(ChangeDetectorRef);

  get guessedIds(): number[] {
    return this.guesses.map((g) => g.character.id);
  }

  onPick(name: string) {
    this.guessText = name;
    this.submitGuess();
  }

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
      this.awardCoins();
      this.message = 'You got it! The answer was ' + this.answer.name + ', in ' + this.guesses.length + ' guesses.';
    }
  }

  async ngOnInit() {
    this.coins = await getCoins();
    this.cdr.markForCheck();
  }

  rewardFor(guessCount: number): number {
    return Math.max(10, 50 - (guessCount - 1) * 10);
  }

  async awardCoins() {
    const reward = this.rewardFor(this.guesses.length);
    this.coins = await addCoins(reward);
    await recordWin('unlimited', this.guesses.length);
    this.message = this.message + ' +' + reward + ' coins!';
    this.cdr.markForCheck();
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