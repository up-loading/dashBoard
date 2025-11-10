import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemStatusComponent } from './system-status.component';

describe('SystemStatusComponent', () => {
  let component: SystemStatusComponent;
  let fixture: ComponentFixture<SystemStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default status items', () => {
    expect(component.statusItems).toBeDefined();
    expect(component.statusItems.length).toBeGreaterThan(0);
  });

  it('should return correct CSS class for status', () => {
    expect(component.getStatusClass('online')).toBe('status-online');
    expect(component.getStatusClass('offline')).toBe('status-offline');
    expect(component.getStatusClass('warning')).toBe('status-warning');
    expect(component.getStatusClass('unknown')).toBe('status-online');
  });
});