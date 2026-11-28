import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Seviyetesti } from './seviyetesti';

describe('Seviyetesti', () => {
  let component: Seviyetesti;
  let fixture: ComponentFixture<Seviyetesti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seviyetesti],
    }).compileComponents();

    fixture = TestBed.createComponent(Seviyetesti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
