// src/utils/bulletPool.ts
import type { KAPLAYCtx, GameObj, PosComp, RectComp, AreaComp, RotateComp } from "kaplay";

const POOL_SIZE = 100;
const bullets: GameObj<PosComp | RectComp | AreaComp | RotateComp | any>[] = [];
let bulletIndex = 0;

export function initBulletPool(k: KAPLAYCtx) {
    for (let i = 0; i < POOL_SIZE; i++) {
        const bullet = k.add([
            k.rect(4, 16),
            k.color(255, 255, 0), // Yellow bullets
            k.area(),
            k.pos(-1000, -1000),  // Hide off-screen initially
            k.anchor("center"),
            k.rotate(0),
            "bullet",
            {
                active: false,
                speed: 800,
                dir: k.vec2(0, 0),
            }
        ]);
        
        // Bullet movement logic
        bullet.onUpdate(() => {
            if (!bullet.active) return;
            bullet.move(bullet.dir.scale(bullet.speed));
            
            // Recycle the bullet if it flies off-screen
            if (
                bullet.pos.x < 0 || bullet.pos.x > k.width() || 
                bullet.pos.y < 0 || bullet.pos.y > k.height()
            ) {
                bullet.active = false;
                bullet.pos.x = -1000;
                bullet.pos.y = -1000;
            }
        });

        bullets.push(bullet);
    }
}

export function spawnBullet(k: KAPLAYCtx, startPos: any, direction: any, angle: number) {
    const bullet = bullets[bulletIndex];
    bullet.active = true;
    bullet.pos.x = startPos.x;
    bullet.pos.y = startPos.y;
    bullet.dir = direction;
    bullet.angle = angle;

    // Cycle to the next bullet in the pool
    bulletIndex = (bulletIndex + 1) % POOL_SIZE;
}