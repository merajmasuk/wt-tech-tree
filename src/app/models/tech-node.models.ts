export interface TechNode {
  id: string;
  title: string;
  br?: string | number;
  rank: number; // 1-based
  col: number; // column index within rank (for horizontal positioning)
  image?: string; // optional image URL
}

export interface Edge { from: string; to: string }
