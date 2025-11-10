export interface SystemStatus {
  label: string;
  value: string;
  status: 'online' | 'offline' | 'warning';
  icon?: string;
}