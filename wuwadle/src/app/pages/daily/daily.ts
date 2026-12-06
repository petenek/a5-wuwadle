import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { CHARACTERS } from '../../data/characters';
import { Character } from '../../data/character';
import { compareCharacters } from '../../data/compare';
import { GuessRow } from '../../components/guess-row/guess-row';
import { GuessHeader } from '../../components/guess-header/guess-header';
import { saveData, loadData } from '../../data/storage';
import { addCoins } from '../../data/coins';
import { recordWin } from '../../data/stats';
import { GuessSearch } from '../../components/guess-search/guess-search';

@Component({
  selector: 'app-daily',
  imports: [GuessSearch, GuessRow, GuessHeader],
  templateUrl: './daily.html',
  styleUrl: './daily.css',
})

export class Daily implements OnInit {
  characters = CHARACTERS;
  guesses: any[] = [];
  message = '';
  answer = this.pickDailyAnswer();
  won = false;
  private cdr = inject(ChangeDetectorRef);
  
  get guessedIds(): number[] {
    return this.guesses.map((g) => g.character.id);
  }

  onPick(name: string) {
    this.submitGuess(name);
  }

  submitGuess(name: string) {
    if (this.won) {
      return;
    }

    const found = this.characters.find(
      (c) => c.name.toLowerCase() === name.trim().toLowerCase()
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
    this.saveProgress();
    this.message = '';

    if (found.id === this.answer.id) {
      this.won = true;
      this.awardCoins();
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

  storageKey(): string {
    const now = new Date();
    return 'daily-' + now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
  }

  saveProgress() {
    const ids = this.guesses.map((g) => g.character.id).reverse();
    saveData(this.storageKey(), ids);
  }

  async awardCoins() {
    await addCoins(160);
    await recordWin('daily', this.guesses.length);
    this.cdr.markForCheck();
  }

  async ngOnInit() {
    const saved = await loadData(this.storageKey());
    if (!saved) {
      return;
    }

    for (const id of saved) {
      const character = this.characters.find((c) => c.id === id);
      if (character) {
        this.guesses.unshift({
          character: character,
          hints: compareCharacters(character, this.answer),
        });
        if (character.id === this.answer.id) {
          this.won = true;
          this.message = 'You got it! The answer was ' + this.answer.name + ', in ' + this.guesses.length + ' guesses.';
        }
      }
    }
    this.cdr.markForCheck();
  }
}