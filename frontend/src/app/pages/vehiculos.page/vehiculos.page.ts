import { Component } from '@angular/core';
import { Vehiculosadd } from '../../components/vehiculos/vehiculosadd/vehiculosadd';
import { Vehiculoslist } from '../../components/vehiculos/vehiculoslist/vehiculoslist';

@Component({
  selector: 'app-vehiculos.page',
  imports: [Vehiculosadd, Vehiculoslist],
  templateUrl: './vehiculos.page.html',
})
export class VehiculosPage {}
