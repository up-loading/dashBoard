import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SystemStatus } from '../../interfaces/system-status.interface';

@Component({
  selector: 'app-system-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './system-status.component.html',
  styleUrl: './system-status.component.css'
})
export class SystemStatusComponent {
  @Input() statusItems: SystemStatus[] = [
    {
      label: 'Sistema',
      value: 'Online',
      status: 'online'
    },
    {
      label: 'Conexión',
      value: 'Estable',
      status: 'online'
    },
    {
      label: 'CPU',
      value: '45%',
      status: 'online'
    }
  ];

  getStatusClass(status: string): string {
    switch (status) {
      case 'online':
        return 'status-online';
      case 'offline':
        return 'status-offline';
      case 'warning':
        return 'status-warning';
      default:
        return 'status-online';
    }
  }
}