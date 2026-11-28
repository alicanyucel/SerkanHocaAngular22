import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dersler } from './dersler';

describe('Dersler', () => {
  let component: Dersler;
  let fixture: ComponentFixture<Dersler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dersler],
    }).compileComponents();

    fixture = TestBed.createComponent(Dersler);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
