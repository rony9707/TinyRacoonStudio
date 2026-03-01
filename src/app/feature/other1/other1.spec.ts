import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Other1 } from './other1';

describe('Other1', () => {
  let component: Other1;
  let fixture: ComponentFixture<Other1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Other1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Other1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
