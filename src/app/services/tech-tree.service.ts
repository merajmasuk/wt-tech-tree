import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Nation, RankGroup, TechTree, Vehicle } from '../models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class TechTreeService {
  readonly nations: Nation[] = [
    { id: 'usa', name: 'USA' },
    { id: 'germany', name: 'Germany' },
    { id: 'ussr', name: 'USSR' },
    { id: 'britain', name: 'Great Britain' },
    { id: 'japan', name: 'Japan' },
    { id: 'china', name: 'China' },
    { id: 'italy', name: 'Italy' },
    { id: 'france', name: 'France' },
    { id: 'sweden', name: 'Sweden' },
    { id: 'israel', name: 'Israel' },
  ];

  constructor(private http: HttpClient) {}

  getTechTree(nationId: string): Observable<TechTree> {
    return this.http.get<Vehicle[]>(`assets-data/${nationId}.json`).pipe(
      map((vehicles) => this.groupByRank(nationId, vehicles))
    );
  }

  private groupByRank(nationId: string, vehicles: Vehicle[]): TechTree {
    const ranks = Array.from(new Set(vehicles.map(v => v.rank))).sort((a, b) => a - b);

    const rankGroups: RankGroup[] = ranks.map((rank) => {
      const vehiclesInRank = vehicles.filter(v => v.rank === rank);

      const research = vehiclesInRank.filter(v => v.vehicleClass === 'researchable');
      const premium = vehiclesInRank.filter(v => v.vehicleClass === 'premium' || v.vehicleClass === 'gift');

      const researchColumns = this.buildColumns(research);

      return {
        rank,
        label: `Rank ${this.toRoman(rank)}`,
        researchColumns,
        premium: premium.sort((a, b) => a.column - b.column),
      };
    });

    return { nationId, ranks: rankGroups };
  }

  private buildColumns(vehicles: Vehicle[]): Vehicle[][] {
    const maxColumn = Math.max(-1, ...vehicles.map(v => v.column));
    const columns: Vehicle[][] = Array.from({ length: maxColumn + 1 }, () => []);

    for (const v of vehicles) {
      columns[v.column].push(v);
    }
    // order each column top-to-bottom by dependency chain
    return columns.map(col => this.orderChain(col));
  }

  private orderChain(vehicles: Vehicle[]): Vehicle[] {
    const byId = new Map(vehicles.map(v => [v.id, v]));
    const roots = vehicles.filter(v => !v.requires || !byId.has(v.requires));
    const ordered: Vehicle[] = [];
    const visit = (v: Vehicle) => {
      ordered.push(v);
      const child = vehicles.find(c => c.requires === v.id);
      if (child) visit(child);
    };
    roots.forEach(visit);
    return ordered;
  }

  private toRoman(n: number): string {
    const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    return numerals[n - 1] ?? String(n);
  }
}
