import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjDesc } from './obj-desc';

describe('ObjDesc', () => {
  let component: ObjDesc;
  let fixture: ComponentFixture<ObjDesc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjDesc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjDesc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
