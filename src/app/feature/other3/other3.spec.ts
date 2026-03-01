import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Other3 } from './other3';

describe('Other3', () => {
  let component: Other3;
  let fixture: ComponentFixture<Other3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Other3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Other3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
