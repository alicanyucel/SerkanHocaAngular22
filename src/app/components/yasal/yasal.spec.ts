import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Yasal } from './yasal';

describe('Yasal', () => {
  let component: Yasal;
  let fixture: ComponentFixture<Yasal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yasal],
    }).compileComponents();

    fixture = TestBed.createComponent(Yasal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
