// src/utils/enemyPool.ts
import type { KAPLAYCtx, GameObj, PosComp, RectComp, AreaComp } from "kaplay";
import { health, type HealthComp } from "../components/health";
import { enemyShoot } from "../components/enemyShoot"; // NEW IMPORT

const ENEMY_POOL_SIZE = 50;
const enemies: GameObj<PosComp | RectComp | AreaComp | HealthComp | any>[] = [];
let enemyIndex = 0;

export function initEnemyPool(k: KAPLAYCtx, player: GameObj) {
    for (let i = 0; i < ENEMY_POOL_SIZE; i++) {
        const enemy = k.add([
            k.rect(24, 24),
            k.pos(-1000, -1000),
            k.anchor("center"),
            k.area(),
            k.color(255, 50, 50),
            "enemy",
            // FIX: Explicitly type 'obj' as GameObj
            health(40, (obj: GameObj) => {
                (obj as any).active = false;
                obj.paused = true;
                obj.hidden = true;
                obj.pos.x = -1000;
                obj.pos.y = -1000;
            }),
            enemyShoot(k, 0.5), 
            {
                active: false,
                speed: 100,
                damage: 10,
            }
        ]);
        // FIX: Start enemies paused and hidden
        enemy.paused = true;
        enemy.hidden = true;

        enemy.onUpdate(() => {
            if (!enemy.active || !player.exists()) return;
            const dir = player.pos.sub((enemy as any).pos).unit();
            // move is provided at runtime by the k.game object; cast to any to satisfy TypeScript
            (enemy as any).move(dir.scale(enemy.speed));
        });

        enemies.push(enemy);
    }
}

export function spawnEnemy(k: KAPLAYCtx) {
    const enemy = enemies[enemyIndex];
    
    enemy.active = true;
    enemy.hp = 40; 
    
    // FIX: Wake the enemy up
    enemy.paused = false;
    enemy.hidden = false;

    const edge = k.choose(["top", "bottom", "left", "right"]);
    if (edge === "top") { enemy.pos.x = k.rand(0, k.width()); enemy.pos.y = -30; }
    if (edge === "bottom") { enemy.pos.x = k.rand(0, k.width()); enemy.pos.y = k.height() + 30; }
    if (edge === "left") { enemy.pos.x = -30; enemy.pos.y = k.rand(0, k.height()); }
    if (edge === "right") { enemy.pos.x = k.width() + 30; enemy.pos.y = k.rand(0, k.height()); }

    enemyIndex = (enemyIndex + 1) % ENEMY_POOL_SIZE;
}