// src/components/playerShoot.ts
import type { KAPLAYCtx, Comp, GameObj, PosComp } from "kaplay";
import { spawnBullet } from "../utils/bulletPool";

export function playerShoot(k: KAPLAYCtx, fireRate: number): Comp {
    let lastShootTime = 0;
    
    return {
        id: "playerShoot",
        require: ["pos"],
        
        update(this: GameObj<PosComp>) {
            const cooldown = 1 / fireRate; // Convert bullets-per-second to delay
            
            if (k.isMouseDown("left")) {
                const currentTime = k.time();
                
                if (currentTime - lastShootTime >= cooldown) {
                    lastShootTime = currentTime;
                    
                    const mousePos = k.mousePos();
                    const dir = mousePos.sub(this.pos).unit();
                    const angle = this.pos.angle(mousePos) + 90;
                    
                    spawnBullet(k, this.pos, dir, angle);
                }
            }
        }
    };
}