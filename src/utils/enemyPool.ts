// src/utils/enemyPool.ts
import type { KAPLAYCtx, GameObj, PosComp, RectComp, AreaComp } from "kaplay";
import { health, type HealthComp } from "../components/health";
import { enemyShoot } from "../components/enemyShoot";
import type { EnemyType } from "../types/enemyTypes"; // UPDATED IMPORT

const POOL_SIZE = 50; 
const pools = {
    grunt: [] as any[],
    dasher: [] as any[],
    tank: [] as any[],
};
const indices = { grunt: 0, dasher: 0, tank: 0 };

export let activeEnemyCount = 0;

export function initEnemyPools(k: KAPLAYCtx, player: GameObj) {
    const handleDeath = (obj: GameObj) => {
        (obj as any).active = false;
        obj.paused = true;
        obj.hidden = true;
        obj.pos.x = -1000;
        obj.pos.y = -1000;
        activeEnemyCount--; 
    };

    for (let i = 0; i < POOL_SIZE; i++) {
        // 1. Grunt (Square)
        const grunt = k.add([
            k.sprite("square_down"), // Starting sprite
            k.scale(3), // Adjust scale to match your player size
            k.pos(-1000, -1000),
            k.anchor("center"),
            k.area({ shape: new k.Rect(k.vec2(-3, -3), 6, 6) }),
            "enemy",
            health(40, handleDeath),
            enemyShoot(k, 0.5), 
            // Added currentDir to track the active sprite
            { active: false, speed: 100, damage: 10, currentDir: "" }
        ]) as GameObj<PosComp | any>;

        grunt.paused = true; grunt.hidden = true;
        grunt.onUpdate(() => {
            if (!grunt.active || !player.exists()) return;
            
            const dir = player.pos.sub(grunt.pos).unit();
            grunt.move(dir.scale(grunt.speed));

            // --- 8-WAY SPRITE SWAPPING ---
            const dirSuffix = getSpriteSuffix(dir);
            // Only swap if the direction has actually changed (better for performance)
            if (grunt.currentDir !== dirSuffix) {
                grunt.currentDir = dirSuffix;
                grunt.use(k.sprite(`square_${dirSuffix}`));
            }
        });
        pools.grunt.push(grunt);

        // 2. Dasher (Diamond)
        // 2. Dasher (Diamond)
        const dasher = k.add([
            k.sprite("diamond_down"),
            k.scale(3),
            k.pos(-1000, -1000),
            k.anchor("center"),
            k.area({ shape: new k.Rect(k.vec2(-4, -4), 8, 8) }),
            // REMOVED k.rotate(45) and k.color()
            "enemy",
            health(15, handleDeath),
            { active: false, speed: 220, damage: 5, currentDir: "" } 
        ]) as GameObj<PosComp | any>; 

        dasher.paused = true; dasher.hidden = true;
        dasher.onUpdate(() => {
            if (!dasher.active || !player.exists()) return;
            
            const baseDir = player.pos.sub(dasher.pos).unit();
            const wobble = Math.sin(k.time() * 10) * 0.8;
            const orthoDir = k.vec2(-baseDir.y, baseDir.x).scale(wobble);
            const finalDir = baseDir.add(orthoDir).unit();
            
            dasher.move(finalDir.scale(dasher.speed));

            // --- 8-WAY SPRITE SWAPPING ---
            // Pass the final wobble direction so the sprite visibly darts side to side!
            const dirSuffix = getSpriteSuffix(finalDir);
            if (dasher.currentDir !== dirSuffix) {
                dasher.currentDir = dirSuffix;
                dasher.use(k.sprite(`diamond_${dirSuffix}`));
            }
        });
        pools.dasher.push(dasher);

        // 3. Tank (Hexagon)
        const tank = k.add([
            k.polygon([k.vec2(0, -20), k.vec2(17, -10), k.vec2(17, 10), k.vec2(0, 20), k.vec2(-17, 10), k.vec2(-17, -10)]),
            k.pos(-1000, -1000),
            k.anchor("center"),
            k.area(),
            k.color(150, 50, 50), 
            "enemy",
            health(200, handleDeath),
            { active: false, speed: 40, damage: 30 } 
        ]) as GameObj<PosComp | any>; // <--- ADD THIS CAST

        tank.paused = true; tank.hidden = true;
        tank.onUpdate(() => {
            if (!tank.active || !player.exists()) return;
            const dir = player.pos.sub(tank.pos).unit();
            tank.move(dir.scale(tank.speed));
        });
        pools.tank.push(tank);
    }
}

export function spawnSpecificEnemy(k: KAPLAYCtx, type: EnemyType) {
    const pool = pools[type];
    const enemy = pool[indices[type]];
    
    enemy.active = true;
    if (type === "grunt") enemy.hp = 40;
    if (type === "dasher") enemy.hp = 15;
    if (type === "tank") enemy.hp = 200;
    
    enemy.paused = false;
    enemy.hidden = false;

    const edge = k.choose(["top", "bottom", "left", "right"]);
    if (edge === "top") { enemy.pos.x = k.rand(0, k.width()); enemy.pos.y = -30; }
    if (edge === "bottom") { enemy.pos.x = k.rand(0, k.width()); enemy.pos.y = k.height() + 30; }
    if (edge === "left") { enemy.pos.x = -30; enemy.pos.y = k.rand(0, k.height()); }
    if (edge === "right") { enemy.pos.x = k.width() + 30; enemy.pos.y = k.rand(0, k.height()); }

    indices[type] = (indices[type] + 1) % POOL_SIZE;
    activeEnemyCount++;
}

function getSpriteSuffix(dir: any): string {
    const angle = dir.angle(); // Returns degrees from -180 to 180
    
    if (angle >= -22.5 && angle < 22.5) return "right";
    if (angle >= 22.5 && angle < 67.5) return "down_right";
    if (angle >= 67.5 && angle < 112.5) return "down";
    if (angle >= 112.5 && angle < 157.5) return "down_left";
    if (angle >= -67.5 && angle < -22.5) return "up_right";
    if (angle >= -112.5 && angle < -67.5) return "up";
    if (angle >= -157.5 && angle < -112.5) return "up_left";
    
    return "left"; // Covers 157.5 to 180 AND -180 to -157.5
}