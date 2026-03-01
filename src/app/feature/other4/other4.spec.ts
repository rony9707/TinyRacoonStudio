import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Other4 } from './other4';

describe('Other4', () => {
  let component: Other4;
  let fixture: ComponentFixture<Other4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Other4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Other4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
