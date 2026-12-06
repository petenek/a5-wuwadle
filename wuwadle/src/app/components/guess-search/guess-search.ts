import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { iconUrl } from '../../data/icons';

@Component({
  selector: 'app-guess-search',
  imports: [FormsModule],
  templateUrl: './guess-search.html',
  styleUrl: './guess-search.css',
})
export class GuessSearch {
  @Input() characters: any[] = [];
  @Input() guessedIds: number[] = [];
  @Output() picked = new EventEmitter<string>();

  text = '';
  open = false;

  get matches() {
    const query = this.text.trim().toLowerCase();
    if (query === '') {
      return [];
    }
    return this.characters
      .filter((c) => !this.guessedIds.includes(c.id))
      .filter((c) => c.name.toLowerCase().includes(query))
      .slice(0, 6);
  }

  iconFor(name: string): string {
    return iconUrl(name);
  }

  choose(name: string) {
    this.picked.emit(name);
    this.text = '';
    this.open = false;
  }

  onEnter() {
    const first = this.matches[0];
    if (first) {
      this.choose(first.name);
    } else {
      this.picked.emit(this.text);
    }
  }
}