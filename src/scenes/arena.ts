// src/scenes/arena.ts
import type { KAPLAYCtx } from "kaplay";
import { spawnPlayer } from "../entities/spawnPlayer";
import { initBulletPool } from "../utils/bulletPool";
import { spawnEnemy } from "../entities/spawnEnemy";

export function loadArenaScene(k: KAPLAYCtx) {
    k.scene("arena", () => {
        // 1. Initialize our high-performance bullet pool
        initBulletPool(k);

        // 2. Spawn the player
        const player = spawnPlayer(k, "triangle");
        
        // 3. Enemy spawn loop (spawns 1 enemy every 1.5 seconds)
        k.loop(1.5, () => {
            spawnEnemy(k, player);
        });

        k.add([
            k.text(`Faction: Triangle - Swarm Incoming`, { size: 16 }),
            k.pos(20, 20),
        ]);
    });
}