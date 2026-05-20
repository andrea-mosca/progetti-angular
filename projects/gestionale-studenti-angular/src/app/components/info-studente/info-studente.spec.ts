import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoStudente } from './info-studente';

describe('InfoStudente', () => {
  let component: InfoStudente;
  let fixture: ComponentFixture<InfoStudente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoStudente],
    }).compileComponents();

    fixture = TestBed.createComponent(InfoStudente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
