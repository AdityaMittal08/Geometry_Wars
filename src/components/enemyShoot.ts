import type { KAPLAYCtx, Comp, GameObj, PosComp } from "kaplay";
import { spawnEnemyBullet } from "../utils/enemyBulletPool";

export function enemyShoot(k: KAPLAYCtx, fireRate: number): Comp {
    let timer = 0;
    
    return {
        id: "enemyShoot",
        require: ["pos"],
        
        update(this: GameObj<PosComp> & { active?: boolean }) {
            // Do not run logic if the enemy is recycled in the pool
            if (this.active === false) return;
            
            // k.dt() ensures delta-time scaling for timers
            timer += k.dt(); 
            
            const cooldown = 1 / fireRate;
            
            if (timer >= cooldown) {
                timer = 0; // Reset timer
                
                // Directions for the 4 vertices (Top-Left, Top-Right, Bottom-Left, Bottom-Right)
                const dirs = [
                    k.vec2(-1, -1).unit(), 
                    k.vec2(1, -1).unit(),  
                    k.vec2(-1, 1).unit(),  
                    k.vec2(1, 1).unit()    
                ];
                
                // The square is 24x24, so the offset from the center is 12
                const vertexOffset = 12;

                // Fire a bullet from each vertex
                dirs.forEach(dir => {
                    const startPos = this.pos.add(dir.scale(vertexOffset));
                    spawnEnemyBullet(k, startPos, dir);
                });
            }
        }
    };
}