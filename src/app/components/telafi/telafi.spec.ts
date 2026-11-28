import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Telafi } from './telafi';

describe('Telafi', () => {
  let component: Telafi;
  let fixture: ComponentFixture<Telafi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Telafi],
    }).compileComponents();

    fixture = TestBed.createComponent(Telafi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
