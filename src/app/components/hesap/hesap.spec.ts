import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hesap } from './hesap';

describe('Hesap', () => {
  let component: Hesap;
  let fixture: ComponentFixture<Hesap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hesap],
    }).compileComponents();

    fixture = TestBed.createComponent(Hesap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
