import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BannerUtente } from './banner-utente';

describe('BannerUtente', () => {
  let component: BannerUtente;
  let fixture: ComponentFixture<BannerUtente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BannerUtente],
    }).compileComponents();

    fixture = TestBed.createComponent(BannerUtente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
