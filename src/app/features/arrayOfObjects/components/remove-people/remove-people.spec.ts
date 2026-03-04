import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemovePeople } from './remove-people';

describe('RemovePeople', () => {
  let component: RemovePeople;
  let fixture: ComponentFixture<RemovePeople>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemovePeople]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemovePeople);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
