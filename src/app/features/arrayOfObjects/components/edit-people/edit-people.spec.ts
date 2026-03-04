import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPeople } from './edit-people';

describe('EditPeople', () => {
  let component: EditPeople;
  let fixture: ComponentFixture<EditPeople>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPeople]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditPeople);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
