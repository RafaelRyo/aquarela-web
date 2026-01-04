import { Injectable } from '@angular/core';
import { Servicio } from './servicios.model';

@Injectable({
  providedIn: 'root',
})
export class ServiciosService {

  private servicios: Servicio[] = [
    { id: 1, nombre: 'Corte de cabello', duracion: 30, precio: 15000 },
    { id: 2, nombre: 'Uñas', duracion: 60, precio: 25000 },
    { id: 3, nombre: 'Tinte', duracion: 90, precio: 60000 },
  ];

  getServicios(): Servicio[] {
    return this.servicios;
  }
}
