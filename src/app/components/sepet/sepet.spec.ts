import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sepet } from './sepet';

describe('Sepet', () => {
  let component: Sepet;
  let fixture: ComponentFixture<Sepet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sepet],
    }).compileComponents();

    fixture = TestBed.createComponent(Sepet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
