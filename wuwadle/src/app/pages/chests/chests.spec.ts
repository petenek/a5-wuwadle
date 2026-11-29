import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chests } from './chests';

describe('Chests', () => {
  let component: Chests;
  let fixture: ComponentFixture<Chests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chests],
    }).compileComponents();

    fixture = TestBed.createComponent(Chests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
