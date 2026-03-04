import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoveFlight } from './remove-flight';

describe('RemoveFlight', () => {
  let component: RemoveFlight;
  let fixture: ComponentFixture<RemoveFlight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoveFlight]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemoveFlight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
