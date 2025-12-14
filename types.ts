export interface FilterValues {
  y: number;
  m: number;
  c: number;
}

export interface Correction {
  y: number;
  m: number;
}

export interface GridNodeOffset {
  yOffset: number; // Vertical axis on grid (Magenta)
  xOffset: number; // Horizontal axis on grid (Yellow)
  label: string;
}

export interface OptimizedPack {
  y: number;
  m: number;
  c: number;
  removedNeutralDensity: number;
}
