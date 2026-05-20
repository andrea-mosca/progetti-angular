import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcquistoModale } from './acquisto-modale';

describe('AcquistoModale', () => {
  let component: AcquistoModale;
  let fixture: ComponentFixture<AcquistoModale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcquistoModale],
    }).compileComponents();

    fixture = TestBed.createComponent(AcquistoModale);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
