import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DettaglioStudenteComponent } from './dettaglio-studente.component';

describe('DettaglioStudenteComponent', () => {
  let component: DettaglioStudenteComponent;
  let fixture: ComponentFixture<DettaglioStudenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DettaglioStudenteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DettaglioStudenteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
