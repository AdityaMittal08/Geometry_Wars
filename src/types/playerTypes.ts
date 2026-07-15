export type ShapeType = "triangle" | "square" | "circle";

export interface PlayerStats {
  speed: number;
  hp: number;
  fireRate: number; // it will be bullets per second
}

export const SHAPE_STATS: Record<ShapeType, PlayerStats> = {
  triangle: {speed: 500, hp:100, fireRate: 5},
  square: {speed: 350, hp:200, fireRate: 2},
  circle: {speed: 250, hp: 150, fireRate: 8},
}