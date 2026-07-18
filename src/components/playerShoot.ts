// src/components/playerShoot.ts
import type { KAPLAYCtx, Comp, GameObj, PosComp } from "kaplay";
import { spawnBullet } from "../utils/bulletPool";

export function playerShoot(k: KAPLAYCtx, fireRate: number): Comp {
    let timer = 0;
    return {
        id: "playerShoot",
        require: ["pos"],
        
        update(this: GameObj<PosComp>) {
            timer += k.dt();
            
            const cooldown = 1 / fireRate;
            
            if (k.isMouseDown("left") && timer >= cooldown) {
                timer = 0;
                
                const mousePos = k.mousePos();
                const dir = mousePos.sub(this.pos).unit();
                
                // --- TIP OFFSET MATH ---
                // Adjust this number based on how large your sprite + scale is. 
                // E.g., if the scale is 3, a tipOffset of 45 pushes the bullet 45 pixels out from the center.
                const tipOffset = 30; 
                
                // Add the direction multiplied by the offset to the current position
                const spawnPos = this.pos.add(dir.scale(tipOffset));
                
                // Pass the newly calculated spawnPos to the bullet pool
                spawnBullet(k, spawnPos, dir, dir.angle());
            }
        }
    };
}