import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { getCoins, addCoins, spendCoins } from '../../data/coins';
import { addToCollection } from '../../data/collection';
import { openChests, PullResult } from '../../data/pull';
import { CHESTS } from '../../data/chest-config';
import { iconUrl } from '../../data/icons';

@Component({
  selector: 'app-chests',
  imports: [],
  templateUrl: './chests.html',
  styleUrl: './chests.css',
})
export class Chests implements OnInit {
  coins = 0;
  message = '';
  results: PullResult[] = [];
  chests = CHESTS;
  chestTypes = Object.keys(CHESTS);
  private cdr = inject(ChangeDetectorRef);

  tierNames: Record<string, string> = {
    rare: 'Rare',
    superRare: 'Super Rare',
    epic: 'Epic',
    mythic: 'Mythic',
    legendary: 'Legendary',
  };

  async ngOnInit() {
    this.coins = await getCoins();
    this.cdr.markForCheck();
  }

  costOf(type: string, count: number): number {
    return CHESTS[type].cost * count;
  }

  iconFor(name: string): string {
    return iconUrl(name);
  }

  async open(type: string, count: number) {
    const paid = await spendCoins(this.costOf(type, count));
    if (!paid) {
      this.message = 'Not enough coins.';
      this.cdr.markForCheck();
      return;
    }
    this.results = openChests(type, count);
    await addToCollection(this.results.map((r) => r.character.name));
    this.coins = await getCoins();
    this.message = '';
    this.cdr.markForCheck();
  }

  async testCoins() {
    this.coins = await addCoins(1000);
    this.cdr.markForCheck();
  }
}