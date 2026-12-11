import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../enviroments/environment';


export interface Vehiculo {
  placa: string;
  propietario: string;
  marca: string;
  fabricacion: number;
  valor_comercial: number;
  impuesto: number;
  codigo_revision: string;
}

export interface vehiculosInput{
  placa : string,
  propietario: string,
  marca: string,
  fabricacion : number,
  valor : number
};


export interface vehiculosMutationResponse { ok: boolean; mensaje: string; laboratorio: Vehiculo; }

@Injectable({
  providedIn: 'root',
})
export class VehiculosService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl;

  listar(): Observable<Vehiculo[]> { return this.http.get<Vehiculo[]>(this.url); }
  crear(datos: vehiculosInput): Observable<vehiculosMutationResponse> {
    return this.http.post<Vehiculo>(this.url, {
      placa: datos.placa,
      propietario: datos.propietario,
      marca: datos.marca,
      fabricacion: datos.fabricacion,
      valor_comercial: datos.valor,
    }).pipe(map((vehiculo) => ({
      ok: true,
      mensaje: 'Vehículo registrado correctamente.',
      laboratorio: vehiculo,
    })));
  }
}
