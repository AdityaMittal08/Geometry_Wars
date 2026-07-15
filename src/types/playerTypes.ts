export type ShapeType = "triangle" | "square" | "circle";

export interface PlayerStats {
  speed: number;
  hp: number;
  firerate: number; // it will be bullets per second
}

export const SHAPE_STATS: Record<ShapeType, PlayerStats> = {
  triangle: {speed: 500, hp:100, firerate: 5},
  square: {speed: 350, hp:200, firerate: 2},
  circle: {speed: 250, hp: 150, firerate: 8},
}