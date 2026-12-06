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
  opening = false;
  openingType = '';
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

    this.message = '';
    this.results = [];
    this.opening = true;
    this.openingType = type;
    this.cdr.markForCheck();

    const pulled = openChests(type, count);
    await addToCollection(pulled.map((r) => r.character.name));
    this.coins = await getCoins();
    this.cdr.markForCheck();

    await new Promise((resolve) => setTimeout(resolve, 800));
    this.results = pulled;
    this.opening = false;
    this.cdr.markForCheck();
  }

  // async testCoins() {
  //   this.coins = await addCoins(1000);
  //   this.cdr.markForCheck();
  // }
}