import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Nation } from '../../models/vehicle.model';

@Component({
  selector: 'app-nation-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nation-tabs.component.html',
  styleUrls: ['./nation-tabs.component.scss'],
})
export class NationTabsComponent {
  @Input({ required: true }) nations!: Nation[];
  @Input({ required: true }) selectedNationId!: string;
  @Output() nationSelected = new EventEmitter<string>();
}
