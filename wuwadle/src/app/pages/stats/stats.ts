import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { getCoins } from '../../data/coins';
import { getStats } from '../../data/stats';

@Component({
  selector: 'app-stats',
  imports: [],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats implements OnInit {
  coins = 0;
  dailyWins = 0;
  unlimitedWins = 0;
  totalGuesses = 0;
  private cdr = inject(ChangeDetectorRef);

  async ngOnInit() {
    this.coins = await getCoins();
    const stats = await getStats();
    this.dailyWins = stats.dailyWins;
    this.unlimitedWins = stats.unlimitedWins;
    this.totalGuesses = stats.totalGuesses;
    this.cdr.markForCheck();
  }

  get totalWins() {
    return this.dailyWins + this.unlimitedWins;
  }

  get averageGuesses() {
    if (this.totalWins === 0) {
      return '-';
    }
    return (this.totalGuesses / this.totalWins).toFixed(1);
  }
}