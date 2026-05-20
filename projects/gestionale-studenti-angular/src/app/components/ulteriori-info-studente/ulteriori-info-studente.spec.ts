import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UlterioriInfoStudente } from './ulteriori-info-studente';

describe('UlterioriInfoStudente', () => {
  let component: UlterioriInfoStudente;
  let fixture: ComponentFixture<UlterioriInfoStudente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UlterioriInfoStudente],
    }).compileComponents();

    fixture = TestBed.createComponent(UlterioriInfoStudente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
