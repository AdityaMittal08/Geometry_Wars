import type { KAPLAYCtx, GameObj, PosComp, RectComp, AreaComp } from "kaplay";

const POOL_SIZE = 200;
const enemyBullets: GameObj<PosComp | RectComp | AreaComp | any>[] = [];
let bulletIndex = 0;

export function initEnemyBulletPool(k: KAPLAYCtx) {
    for (let i = 0; i < POOL_SIZE; i++) {
        const bullet = k.add([
            k.circle(4), // Round bullets for enemies to distinguish them
            k.color(255, 150, 0), // Orange
            k.area(),
            k.pos(-1000, -1000),
            k.anchor("center"),
            "enemy_bullet",
            {
                active: false,
                speed: 300,
                dir: k.vec2(0, 0),
                damage: 5, // Damage per bullet
            }
        ]);
        
        // Start paused and hidden for performance
        bullet.paused = true;
        bullet.hidden = true;
        
        bullet.onUpdate(() => {
            if (!bullet.active) return;
            bullet.move(bullet.dir.scale(bullet.speed));
            
            // Recycle if off-screen
            if (
                bullet.pos.x < 0 || bullet.pos.x > k.width() || 
                bullet.pos.y < 0 || bullet.pos.y > k.height()
            ) {
                bullet.active = false;
                bullet.paused = true;
                bullet.hidden = true;
                bullet.pos.x = -1000;
                bullet.pos.y = -1000;
            }
        });

        enemyBullets.push(bullet);
    }
}

export function spawnEnemyBullet(k: KAPLAYCtx, startPos: any, direction: any) {
    const bullet = enemyBullets[bulletIndex];
    
    bullet.active = true;
    bullet.paused = false;
    bullet.hidden = false;
    
    bullet.pos.x = startPos.x;
    bullet.pos.y = startPos.y;
    bullet.dir = direction;

    bulletIndex = (bulletIndex + 1) % POOL_SIZE;
}