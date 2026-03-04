import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNames } from './add-names';

describe('AddNames', () => {
  let component: AddNames;
  let fixture: ComponentFixture<AddNames>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNames]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNames);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
