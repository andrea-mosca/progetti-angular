import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrazioneAdminComponentComponent } from './registrazione-admin-component.component';

describe('RegistrazioneAdminComponentComponent', () => {
  let component: RegistrazioneAdminComponentComponent;
  let fixture: ComponentFixture<RegistrazioneAdminComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrazioneAdminComponentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrazioneAdminComponentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
