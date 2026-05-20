import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValutazioniStudente } from './valutazioni-studente';

describe('ValutazioniStudente', () => {
  let component: ValutazioniStudente;
  let fixture: ComponentFixture<ValutazioniStudente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValutazioniStudente],
    }).compileComponents();

    fixture = TestBed.createComponent(ValutazioniStudente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
