import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeStudentiComponent } from './home-studenti.component';

describe('HomeStudentiComponent', () => {
  let component: HomeStudentiComponent;
  let fixture: ComponentFixture<HomeStudentiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeStudentiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeStudentiComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
