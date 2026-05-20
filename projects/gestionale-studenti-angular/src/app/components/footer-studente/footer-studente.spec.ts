import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterStudente } from './footer-studente';

describe('FooterStudente', () => {
  let component: FooterStudente;
  let fixture: ComponentFixture<FooterStudente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterStudente],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterStudente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
