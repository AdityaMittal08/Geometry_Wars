// src/utils/bulletPool.ts
import type { KAPLAYCtx, GameObj, PosComp, RectComp, AreaComp, RotateComp } from "kaplay";

const POOL_SIZE = 100;
const bullets: GameObj<PosComp | RectComp | AreaComp | RotateComp | any>[] = [];
let bulletIndex = 0;

export function initBulletPool(k: KAPLAYCtx) {
    for (let i = 0; i < POOL_SIZE; i++) {
        const bullet = k.add([
            k.sprite("player_bullets"),
            k.scale(2), // Optional: Adjust this number if your bullet pixel art is too small
            k.rotate(90),
            k.area(),
            k.pos(-1000, -1000),
            k.anchor("center"),
            k.rotate(0),
            "bullet",
            {
                active: false,
                speed: 800,
                dir: k.vec2(0, 0),
                damage: 20,
            }
        ]);
        
        // FIX: Remove from physics and rendering loops immediately
        bullet.paused = true;
        bullet.hidden = true;
        
        bullet.onUpdate(() => {
            if (!bullet.active) return;
            bullet.move(bullet.dir.scale(bullet.speed));
            
            if (
                bullet.pos.x < 0 || bullet.pos.x > k.width() || 
                bullet.pos.y < 0 || bullet.pos.y > k.height()
            ) {
                // FIX: Pause and hide when recycling
                bullet.active = false;
                bullet.paused = true;
                bullet.hidden = true;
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
    
    // FIX: Wake the bullet up
    bullet.paused = false;
    bullet.hidden = false;
    
    bullet.pos.x = startPos.x;
    bullet.pos.y = startPos.y;
    bullet.dir = direction;
    bullet.angle = angle + 90

    bulletIndex = (bulletIndex + 1) % POOL_SIZE;
}