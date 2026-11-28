import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Yonetimiceri } from './yonetimiceri';

describe('Yonetimiceri', () => {
  let component: Yonetimiceri;
  let fixture: ComponentFixture<Yonetimiceri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yonetimiceri],
    }).compileComponents();

    fixture = TestBed.createComponent(Yonetimiceri);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
