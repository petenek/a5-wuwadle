import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { getCollection, removeFromCollection, getProfile, setProfile } from '../../data/collection';
import { getStats } from '../../data/stats';
import { CHARACTERS } from '../../data/characters';
import { tierOf } from '../../data/prizes';
import { TIER_ORDER, SELL_VALUES } from '../../data/chest-config';
import { iconUrl } from '../../data/icons';
import { getCoins, addCoins } from '../../data/coins';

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
  selected = '';
  profile = '';
  message = '';

  tierNames: Record<string, string> = {
    rare: 'Rare',
    superRare: 'Super Rare',
    epic: 'Epic',
    mythic: 'Mythic',
    legendary: 'Legendary',
  };
  private cdr = inject(ChangeDetectorRef);

  async ngOnInit() {
    this.coins = await getCoins();
    const stats = await getStats();
    this.dailyWins = stats.dailyWins;
    this.unlimitedWins = stats.unlimitedWins;
    this.totalGuesses = stats.totalGuesses;
    this.collection = await getCollection();
    this.profile = await getProfile();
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

  select(name: string) {
    if (this.countOf(name) > 0) {
      this.selected = name;
      this.message = '';
    }
  }

  close() {
    this.selected = '';
  }

  sellValue(name: string): number {
    return SELL_VALUES[this.tierFor(name)];
  }

  async sell() {
    const name = this.selected;
    const removed = await removeFromCollection(name);
    if (removed) {
      this.coins = await addCoins(this.sellValue(name));
      this.collection = await getCollection();
      this.message = 'Sold 1 ' + name + ' for ' + this.sellValue(name) + ' coins.';
    }
    this.cdr.markForCheck();
  }

  async makeProfile() {
    const name = this.selected;
    await setProfile(name);
    this.profile = name;
    this.message = name + ' is now your profile picture.';
    this.cdr.markForCheck();
  }
}