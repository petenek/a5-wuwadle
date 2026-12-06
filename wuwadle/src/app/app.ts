import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { getProfile, profileName } from './data/collection';
import { getCoins, coinBalance } from './data/coins';
import { iconUrl } from './data/icons';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('wuwadle');
  profile = profileName;
  coins = coinBalance;

  async ngOnInit() {
    coinBalance.set(await getCoins());
    profileName.set(await getProfile());
  }

  iconFor(name: string) {
    return iconUrl(name);
  }
}