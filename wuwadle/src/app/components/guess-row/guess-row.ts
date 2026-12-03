import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-guess-row',
  imports: [],
  templateUrl: './guess-row.html',
  styleUrl: './guess-row.css',
})
export class GuessRow {
  @Input() guess: any;

  symbolFor(status: string): string {
    if (status === 'match') {
      return '✓';
    }
    if (status === 'partial') {
      return '~';
    }
    return '✗';
  }
}