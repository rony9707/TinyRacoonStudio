import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Other2 } from './other2';

describe('Other2', () => {
  let component: Other2;
  let fixture: ComponentFixture<Other2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Other2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Other2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
