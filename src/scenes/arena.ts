// src/scenes/arena.ts
import type { KAPLAYCtx } from "kaplay";
import { spawnPlayer } from "../entities/spawnPlayer";
import { initBulletPool } from "../utils/bulletPool";
import { initEnemyPools } from "../utils/enemyPool"; 
import { initEnemyBulletPool } from "../utils/enemyBulletPool"; 
import { initWaveSystem } from "../managers/waveManager"; 

export function loadArenaScene(k: KAPLAYCtx) {
    k.scene("arena", () => {
        
        // 1. Initialize ALL high-performance pools
        initBulletPool(k);
        initEnemyBulletPool(k); 
        
        // 2. Spawn the player
        const player = spawnPlayer(k, "triangle");
        
        // 3. Initialize enemy pools with the player reference
        initEnemyPools(k, player); 
        
        // 4. Start the escalating wave logic
        initWaveSystem(k);

        // --- UI: HEALTH BAR ---
        const uiPadding = 20;
        const barWidth = 200;
        
        const bgTex = k.getSprite("bg")!.data!.tex;
        const scaleX = k.width() / bgTex.width;
        const scaleY = k.height() / bgTex.height;
        // Math.max ensures the image scales uniformly and covers the entire screen
        const uniformScale = Math.max(scaleX, scaleY);
        // Dark background of the health bar
        k.add([
            k.sprite("bg"),
            k.pos(k.width() / 2, k.height() / 2),
            k.anchor("center"),
            k.z(-100), 
            k.fixed(), 
            // Apply the single uniform scale number
            k.scale(uniformScale)
        ]);

        // The dynamic green foreground of the health bar
        const healthBarUI = k.add([
            k.sprite("health_bar_100"), // Start at full health
            // Position it in the top right corner. Adjust the '20's to change padding.
            k.pos(k.width() - 70, 0), 
            k.anchor("topright"), 
            k.fixed(),
            k.scale(8), // Adjust this if your pixel art looks too small
            k.z(100), // Ensures it stays on top of the clouds and enemies
        ]);

        // src/scenes/arena.ts

        // Constantly update the health bar visual
        healthBarUI.onUpdate(() => {
            // Stop updating if the player is dead/removed
            if (!player.exists()) return;
            
            // 1. Calculate the current health percentage (0 to 100)
            // Note: Update 'maxHp' and 'hp()' to match whatever your actual component variables are named
            const hpPercent = (player.hp / player.maxHp) * 100;
            
            // 2. Round to the nearest multiple of 5 (e.g., 87 becomes 85, 99 becomes 100)
            let spriteStep = Math.round(hpPercent / 5) * 5;
            
            // 3. Clamp the value just to be safe so it never tries to load hp_-5 or hp_105
            spriteStep = k.clamp(spriteStep, 0, 100);
            
            // 4. Swap to the correct custom sprite
            healthBarUI.use(k.sprite(`health_bar_${spriteStep}`));
        });

        // --- COLLISIONS ---

        // Player Bullet hitting Enemy
        k.onCollide("bullet", "enemy", (bullet, enemy) => {
            if (!(bullet as any).active || !(enemy as any).active) return;
            
            // Recycle the player bullet
            (bullet as any).active = false;
            bullet.paused = true;
            bullet.hidden = true;
            (bullet as any).pos = k.vec2(-1000);
            
            // Damage the enemy
            (enemy as any).hurt((bullet as any).damage);
        });

        // Enemy kamikaze hitting Player
        k.onCollide("enemy", "player", (enemy, p) => {
            if (!(enemy as any).active) return;
            
            // Damage player
            (p as any).hurt((enemy as any).damage);
            
            // Force the handleDeath logic to maintain accurate active counts in the wave manager
            (enemy as any).hurt((enemy as any).hp); 
        });

        // Enemy Bullet hitting Player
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