import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { getCoins } from '../../data/coins';
import { getStats } from '../../data/stats';
import { getCollection } from '../../data/collection';
import { CHARACTERS } from '../../data/characters';
import { tierOf } from '../../data/prizes';
import { TIER_ORDER } from '../../data/chest-config';
import { iconUrl } from '../../data/icons';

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
  collection: Record<string, number> = {};
  total = CHARACTERS.length;
  private cdr = inject(ChangeDetectorRef);

  async ngOnInit() {
    this.coins = await getCoins();
    const stats = await getStats();
    this.dailyWins = stats.dailyWins;
    this.unlimitedWins = stats.unlimitedWins;
    this.totalGuesses = stats.totalGuesses;
    this.collection = await getCollection();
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

  get ownedCount() {
    return CHARACTERS.filter((c) => this.countOf(c.name) > 0).length;
  }

  get sortedCharacters() {
    return [...CHARACTERS].sort((a, b) => {
      const tierDiff =
        TIER_ORDER.indexOf(this.tierFor(b.name)) - TIER_ORDER.indexOf(this.tierFor(a.name));
      if (tierDiff !== 0) {
        return tierDiff;
      }
      return a.name.localeCompare(b.name);
    });
  }

  countOf(name: string): number {
    return this.collection[name] ?? 0;
  }

  tierFor(name: string): string {
    return tierOf(name) ?? 'rare';
  }

  iconFor(name: string): string {
    return iconUrl(name);
  }
}