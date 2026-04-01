import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loanofficers } from './loanofficers';

describe('Loanofficers', () => {
  let component: Loanofficers;
  let fixture: ComponentFixture<Loanofficers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loanofficers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Loanofficers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
