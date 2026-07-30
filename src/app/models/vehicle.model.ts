export type VehicleClass = 'researchable' | 'premium' | 'squadron' | 'gift';

export type GameMode = 'arcade' | 'realistic' | 'simulator';

export interface BattleRating {
  arcade: number;
  realistic: number;
  simulator: number;
}

export interface Vehicle {
  id: string;
  name: string;
  imageUrl: string;
  br: BattleRating;
  rank: number;
  nationId: string;
  vehicleClass: VehicleClass;
  requires?: string;   // id of the vehicle directly above it in the same column (for the arrow)
  column: number;      // which horizontal column/lane this vehicle sits in
}

export interface Nation {
  id: string;
  name: string;
}

export interface RankGroup {
  rank: number;
  label: string;               // "Rank I", "Rank II"...
  researchColumns: Vehicle[][]; // index = column, value = stack of vehicles top->bottom
  premium: Vehicle[];
}

export interface TechTree {
  nationId: string;
  ranks: RankGroup[];
}
