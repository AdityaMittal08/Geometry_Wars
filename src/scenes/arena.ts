// src/scenes/arena.ts
import type { KAPLAYCtx } from "kaplay";
import { spawnPlayer } from "../entities/spawnPlayer";
import { initBulletPool } from "../utils/bulletPool";
import { initEnemyPool, spawnEnemy } from "../utils/enemyPool";
import { initEnemyBulletPool } from "../utils/enemyBulletPool";

export function loadArenaScene(k: KAPLAYCtx) {
    k.scene("arena", () => {
        
        // Initialize ALL high-performance pools
        initBulletPool(k);
        initEnemyBulletPool(k); // NEW
        
        const player = spawnPlayer(k, "triangle");
        initEnemyPool(k, player);
        
        k.loop(1.5, () => spawnEnemy(k));

        // --- UI: HEALTH BAR ---
        const uiPadding = 20;
        const barWidth = 200;
        
        // Dark background of the health bar
        k.add([
            k.rect(barWidth, 20),
            k.pos(k.width() - barWidth - uiPadding, uiPadding),
            k.color(50, 50, 50),
            k.fixed(), // Keeps it locked to the screen, ignoring camera movement
        ]);

        // The dynamic green foreground of the health bar
        const healthBar = k.add([
            k.rect(barWidth, 20),
            k.pos(k.width() - barWidth - uiPadding, uiPadding),
            k.color(0, 255, 0),
            k.fixed(),
        ]);

        // HP Text overlay
        const hpText = k.add([
            k.text(`HP: ${player.hp}`, { size: 16 }),
            k.pos(k.width() - (barWidth / 2) - uiPadding, uiPadding + 10),
            k.anchor("center"),
            k.color(255, 255, 255),
            k.fixed(),
        ]);

        // Update the Health Bar dynamically
        healthBar.onUpdate(() => {
            if (player.exists()) {
                // Calculate percentage
                const hpPercent = Math.max((player as any).hp / (player as any).maxHp, 0);
                healthBar.width = barWidth * hpPercent;
                hpText.text = `HP: ${(player as any).hp}`;
                
                // Change color if HP gets critically low
                if (hpPercent < 0.3) {
                    healthBar.use(k.color(255, 50, 50));
                } else {
                    healthBar.use(k.color(0, 255, 0));
                }
            }
        });

        // --- COLLISIONS ---

        // Bullet hitting Enemy
        k.onCollide("bullet", "enemy", (bullet, enemy) => {
            if (!(bullet as any).active || !(enemy as any).active) return;
            
            (bullet as any).active = false;
            bullet.paused = true;
            bullet.hidden = true;
            (bullet as any).pos = k.vec2(-1000);
            
            (enemy as any).hurt((bullet as any).damage);
        });

        // Enemy kamikaze hitting Player
        k.onCollide("enemy", "player", (enemy, p) => {
            if (!(enemy as any).active) return;
            
            (p as any).hurt((enemy as any).damage);
            
            (enemy as any).active = false;
            enemy.paused = true;
            enemy.hidden = true;
            (enemy as any).pos = k.vec2(-1000);
        });

        // NEW: Enemy Bullet hitting Player
        k.onCollide("enemy_bullet", "player", (bullet, p) => {
            if (!(bullet as any).active) return;
            
            // Damage player
            (p as any).hurt((bullet as any).damage);
            
            // Recycle the enemy bullet
            (bullet as any).active = false;
            bullet.paused = true;
            bullet.hidden = true;
            (bullet as any).pos = k.vec2(-1000);
        });
    });
}