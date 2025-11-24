import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnlaceBoolComponent } from './enlace-bool.component';

describe('EnlaceBoolComponent', () => {
  let component: EnlaceBoolComponent;
  let fixture: ComponentFixture<EnlaceBoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnlaceBoolComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EnlaceBoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
