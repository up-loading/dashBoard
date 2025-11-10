import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from '../../interfaces/menu-item.interface';

@Component({
  selector: 'app-navigation-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navigation-menu.component.html',
  styleUrl: './navigation-menu.component.css'
})
export class NavigationMenuComponent {
  @Input() menuItems: MenuItem[] = [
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

  onMenuItemClick(item: MenuItem): void {
    // Desactivar todos los elementos
    this.menuItems.forEach(menuItem => menuItem.isActive = false);
    // Activar el elemento seleccionado
    item.isActive = true;
    
    // Aquí se puede emitir un evento o navegar
    console.log('Navegando a:', item.route);
  }
}