import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameMode } from '../../models/vehicle.model';

@Component({
  selector: 'app-game-mode-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-mode-select.component.html',
  styleUrls: ['./game-mode-select.component.scss'],
})
export class GameModeSelectComponent {
  @Input() selectedMode: GameMode = 'realistic';
  @Output() modeChanged = new EventEmitter<GameMode>();

  readonly modes: { value: GameMode; label: string }[] = [
    { value: 'arcade', label: 'Ground Arcade' },
    { value: 'realistic', label: 'Ground Realistic' },
    { value: 'simulator', label: 'Ground Simulator' },
  ];

  onChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as GameMode;
    this.modeChanged.emit(value);
  }
}
