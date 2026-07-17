// src/entities/spawnEnemy.ts
import type { KAPLAYCtx, GameObj } from "kaplay";
import { health } from "../components/health";

export function spawnEnemy(k: KAPLAYCtx, player: GameObj) {
  
    // Spawn at a random edge of the screen
    const edge = k.choose(["top", "bottom", "left", "right"]);
    let startX = 0, startY = 0;

    if (edge === "top") { startX = k.rand(0, k.width()); startY = -30; }
    if (edge === "bottom") { startX = k.rand(0, k.width()); startY = k.height() + 30; }
    if (edge === "left") { startX = -30; startY = k.rand(0, k.height()); }
    if (edge === "right") { startX = k.width() + 30; startY = k.rand(0, k.height()); }

    const enemy = k.add([
        k.rect(24, 24),
        k.pos(k.rand(0, k.width()), -30),
        k.anchor("center"),
        k.area(),
        k.color(255, 50, 50),
        "enemy",
        // Attach the health component
        health(40, () => {
            // Optional: Add explosion effect here later
        }),
        {
            speed: 100,
            damage: 10,
        }
    ]);

    // Simple swarm AI: always move toward the player
    enemy.onUpdate(() => {
        if (!player.exists()) return;
        const dir = player.pos.sub(enemy.pos).unit();
        enemy.move(dir.scale(enemy.speed));
    });

    return enemy;
}