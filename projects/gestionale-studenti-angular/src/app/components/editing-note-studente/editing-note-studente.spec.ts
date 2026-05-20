import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditingNoteStudente } from './editing-note-studente';

describe('EditingNoteStudente', () => {
  let component: EditingNoteStudente;
  let fixture: ComponentFixture<EditingNoteStudente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditingNoteStudente],
    }).compileComponents();

    fixture = TestBed.createComponent(EditingNoteStudente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
