import { Component } from '@angular/core';
import { ProfileComponent } from '../profile/profile.component';
import { NavigationMenuComponent } from '../navigation-menu/navigation-menu.component';
import { LogoutButtonComponent } from '../logout-button/logout-button.component';
import { SystemStatusComponent } from '../system-status/system-status.component';
import { MenuItem } from '../../interfaces/menu-item.interface';
import { SystemStatus } from '../../interfaces/system-status.interface';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    ProfileComponent, 
    NavigationMenuComponent, 
    LogoutButtonComponent,
    SystemStatusComponent
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fas fa-chart-line',
      route: '/dashboard',
      isActive: true
    },
    {
      id: 'eventos',
      label: 'Eventos',
      icon: 'fas fa-compact-disc',
      route: '/eventos'
    },
    {
      id: 'tickets',
      label: 'Tickets',
      icon: 'fas fa-ticket-alt',
      route: '/tickets'
    },
    {
      id: 'artistas',
      label: 'Artistas',
      icon: 'fas fa-users',
      route: '/artistas'
    },
    {
      id: 'ajustes',
      label: 'Ajustes',
      icon: 'fas fa-cog',
      route: '/ajustes'
    }
  ];

  systemStatusItems: SystemStatus[] = [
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
    },
    {
      label: 'Memoria',
      value: '2.1GB',
      status: 'warning'
    }
  ];

  onLogout(): void {
    console.log('Procesando logout desde sidebar...');
    // Aquí se puede implementar la lógica de logout
    // Por ejemplo: llamar a un servicio de autenticación
  }
}
