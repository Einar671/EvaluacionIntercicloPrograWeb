import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehiculosService, Vehiculo } from '../../../services/vehiculos.service';

@Component({
  selector: 'app-vehiculoslist',
  imports: [CommonModule],
  templateUrl: './vehiculoslist.html',
  styleUrl: './vehiculoslist.css',
})
export class Vehiculoslist {
  private readonly vehiculosService = inject(VehiculosService);

  readonly vehiculos = signal<Vehiculo[]>([]);
  readonly cargando = signal(false);
  readonly mensaje = signal('');

  constructor() {
    this.actualizar();
  }

  actualizar(): void {
    this.cargando.set(true);
    this.mensaje.set('');
    this.vehiculosService.listar().subscribe({
      next: (registros) => {
        this.vehiculos.set(registros);
        this.cargando.set(false);
      },
      error: () => {
        this.mensaje.set('No se pudieron cargar los vehículos.');
        this.cargando.set(false);
      },
    });
  }
}
