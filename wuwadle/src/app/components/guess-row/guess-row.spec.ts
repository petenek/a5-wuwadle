import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuessRow } from './guess-row';

describe('GuessRow', () => {
  let component: GuessRow;
  let fixture: ComponentFixture<GuessRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuessRow],
    }).compileComponents();

    fixture = TestBed.createComponent(GuessRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
