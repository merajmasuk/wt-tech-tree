import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameMode, Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vehicle-card.component.html',
  styleUrls: ['./vehicle-card.component.scss'],
})
export class VehicleCardComponent {
  @Input({ required: true }) vehicle!: Vehicle;
  @Input({ required: true }) gameMode!: GameMode;
  @Output() selected = new EventEmitter<Vehicle>();

  get activeBr(): number {
    return this.vehicle.br[this.gameMode];
  }
}
