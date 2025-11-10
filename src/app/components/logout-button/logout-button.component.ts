import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-logout-button',
  standalone: true,
  imports: [],
  templateUrl: './logout-button.component.html',
  styleUrl: './logout-button.component.css'
})
export class LogoutButtonComponent {
  @Output() logoutClick = new EventEmitter<void>();

  onLogoutClick(): void {
    this.logoutClick.emit();
    console.log('Cerrando sesión...');
  }
}