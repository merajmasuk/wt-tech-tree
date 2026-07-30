import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameMode, RankGroup } from '../../models/vehicle.model';
import { VehicleColumnComponent } from '../vehicle-column/vehicle-column.component';
import { VehicleCardComponent } from '../vehicle-card/vehicle-card.component';

@Component({
  selector: 'app-rank-section',
  standalone: true,
  imports: [CommonModule, VehicleColumnComponent, VehicleCardComponent],
  templateUrl: './rank-section.component.html',
  styleUrls: ['./rank-section.component.scss'],
})
export class RankSectionComponent {
  @Input({ required: true }) rankGroup!: RankGroup;
  @Input({ required: true }) gameMode!: GameMode;
}
