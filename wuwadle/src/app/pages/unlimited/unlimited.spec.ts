import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unlimited } from './unlimited';

describe('Unlimited', () => {
  let component: Unlimited;
  let fixture: ComponentFixture<Unlimited>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unlimited],
    }).compileComponents();

    fixture = TestBed.createComponent(Unlimited);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
