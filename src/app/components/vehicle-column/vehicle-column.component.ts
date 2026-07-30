import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameMode, Vehicle } from '../../models/vehicle.model';
import { VehicleCardComponent } from '../vehicle-card/vehicle-card.component';

@Component({
  selector: 'app-vehicle-column',
  standalone: true,
  imports: [CommonModule, VehicleCardComponent],
  templateUrl: './vehicle-column.component.html',
  styleUrls: ['./vehicle-column.component.scss'],
})
export class VehicleColumnComponent {
  @Input({ required: true }) vehicles!: Vehicle[];
  @Input({ required: true }) gameMode!: GameMode;
}
