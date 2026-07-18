export type EnemyType = "grunt" | "dasher" | "tank";

export interface WaveConfig {
    grunts: number;
    dashers: number;
    tanks: number;
    spawnRate: number; // Seconds between spawns
}