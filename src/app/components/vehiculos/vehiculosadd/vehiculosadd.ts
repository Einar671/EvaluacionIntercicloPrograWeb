import { Component, inject, output, signal } from '@angular/core';
import { VehiculosService } from '../../../services/vehiculos.service';

@Component({
  selector: 'app-vehiculosadd',
  imports: [],
  templateUrl: './vehiculosadd.html',
})
export class Vehiculosadd {
  private readonly vehiculoService = inject(VehiculosService);
  
  readonly vehiculoCreado = output<void>();
  placa = signal('');
  propietario = signal('');
  marca = signal ('');
  fabricacion = signal(0);
  valor = signal(0);
  readonly mensaje = signal('');
  readonly guardando = signal(false);

  crear(): void {
    const placa = this.placa().trim();
    const propietario = this.propietario();
    const marca = this. marca();
    const fabricacion = this.fabricacion();
    const valor = this.valor();
    if (!placa || !propietario|| ! marca || !fabricacion || !valor ) {
      this.mensaje.set('Completa el nombre y la contraseña.');
      return;
    }

    this.guardando.set(true);
    this.mensaje.set('');
    this.vehiculoService.crear({ placa: placa, propietario: propietario,marca: marca, fabricacion:fabricacion, valor: valor }).subscribe({
      next: (respuesta) => {
        this.mensaje.set(respuesta.mensaje);
        this.placa.set('');
        this.propietario.set(''); 
        this.marca.set('');
        this.fabricacion.set(0);
        this.valor.set(0);
        this.guardando.set(false);
        this.vehiculoCreado.emit();
      },
      error: (error) => {
        this.mensaje.set(error.error?.mensaje ?? 'No se pudo crear el usuario.');
        this.guardando.set(false);
      }
    });
  }
}
