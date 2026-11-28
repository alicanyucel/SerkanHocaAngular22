import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sayfa } from './sayfa';

describe('Sayfa', () => {
  let component: Sayfa;
  let fixture: ComponentFixture<Sayfa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sayfa],
    }).compileComponents();

    fixture = TestBed.createComponent(Sayfa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
