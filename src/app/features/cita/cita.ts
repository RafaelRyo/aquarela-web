import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaStateService } from '../../core/services/cita-state.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cita',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cita.html',
  styleUrl: './cita.css',
})
export class CitaComponent {

  servicio = computed(() => this.citaState.getServicio());
  fecha = computed(() => this.citaState.getFecha());
  hora = computed(() => this.citaState.getHora());

  horasDisponibles = computed(() => {
    if (!this.servicio() || !this.fecha()) return [];

    const duracion = this.servicio()!.duracion; // minutos
    const inicioDia = 9 * 60;   // 09:00
    const finDia = 18 * 60;     // 18:00
    const intervalo = 30;

    const horas: string[] = [];

    for (let t = inicioDia; t + duracion <= finDia; t += intervalo) {
      horas.push(this.minutosAHora(t));
    }

    return horas;
  });

  constructor(
    private citaState: CitaStateService,
    private router: Router
  ) {
    if (!this.citaState.getServicio()) {
      this.router.navigate(['/servicios']);
    }
  }

  seleccionarFecha(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.citaState.setFecha(value);
  }

  seleccionarHora(hora: string) {
    this.citaState.setHora(hora);
  }

  minutosAHora(min: number): string {
    const h = Math.floor(min / 60).toString().padStart(2, '0');
    const m = (min % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  continuar() {
    console.log('Cita completa', {
      servicio: this.servicio(),
      fecha: this.fecha(),
      hora: this.hora(),
    });
  }
}
