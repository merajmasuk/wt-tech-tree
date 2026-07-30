import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TechTreeService } from '../../services/tech-tree.service';
import { GameMode, Nation, TechTree } from '../../models/vehicle.model';
import { NationTabsComponent } from '../nation-tabs/nation-tabs.component';
import { RankSectionComponent } from '../rank-section/rank-section.component';
import { GameModeSelectComponent } from '../game-mode-select/game-mode-select.component';

@Component({
  selector: 'app-tech-tree-page',
  standalone: true,
  imports: [CommonModule, NationTabsComponent, RankSectionComponent, GameModeSelectComponent],
  templateUrl: './tech-tree-page.component.html',
  styleUrls: ['./tech-tree-page.component.scss'],
})
export class TechTreePageComponent implements OnInit {
  nations: Nation[] = [];
  selectedNationId = 'usa';
  gameMode: GameMode = 'realistic';
  techTree: TechTree | null = null;
  loading = false;

  constructor(private techTreeService: TechTreeService) {}

  ngOnInit(): void {
    this.nations = this.techTreeService.nations;
    this.loadTree(this.selectedNationId);
  }

  onNationSelected(nationId: string): void {
    this.selectedNationId = nationId;
    this.loadTree(nationId);
  }

  onGameModeChanged(mode: GameMode): void {
    this.gameMode = mode;
  }

  private loadTree(nationId: string): void {
    this.loading = true;
    this.techTreeService.getTechTree(nationId).subscribe({
      next: (tree) => {
        this.techTree = tree;
        this.loading = false;
      },
      error: () => {
        this.techTree = null;
        this.loading = false;
      },
    });
  }
}
