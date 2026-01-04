import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


import { ServiciosService } from './servicios.service';
import { CitaStateService } from '../../core/services/cita-state.service';
import { Servicio } from './servicios.model';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css',
})
export class ServiciosComponent {

  servicios: Servicio[] = [];

  constructor(
    private serviciosService: ServiciosService,
    private citaState: CitaStateService,
    private router: Router
  ) {
    this.servicios = this.serviciosService.getServicios();
  }

  seleccionar(servicio: Servicio) {
    // guardamos el servicio seleccionado
    this.citaState.setServicio(servicio);

    // limpiamos fecha y hora por seguridad
    this.citaState.setFecha('');
    this.citaState.setHora('');

    // navegamos a cita
    this.router.navigate(['/cita']);
  }
}
