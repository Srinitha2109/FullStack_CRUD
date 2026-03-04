import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowFlights } from './show-flights';

describe('ShowFlights', () => {
  let component: ShowFlights;
  let fixture: ComponentFixture<ShowFlights>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowFlights]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowFlights);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
