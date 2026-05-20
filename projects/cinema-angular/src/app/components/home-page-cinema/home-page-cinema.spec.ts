import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePageCinema } from './home-page-cinema';

describe('HomePageCinema', () => {
  let component: HomePageCinema;
  let fixture: ComponentFixture<HomePageCinema>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageCinema],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePageCinema);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
