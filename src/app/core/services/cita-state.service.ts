import { Injectable, signal } from '@angular/core';
import { Servicio } from '../../features/servicios/servicios.model';

@Injectable({ providedIn: 'root' })
export class CitaStateService {

  private _servicio = signal<Servicio | null>(null);
  private _fecha = signal<string | null>(null);
  private _hora = signal<string | null>(null);

  setServicio(servicio: Servicio) {
    this._servicio.set(servicio);
  }

  getServicio() {
    return this._servicio();
  }

  setFecha(fecha: string) {
    this._fecha.set(fecha);
  }

  getFecha() {
    return this._fecha();
  }

  setHora(hora: string) {
    this._hora.set(hora);
  }
  
  getHora() {
    return this._hora();
  }
}
