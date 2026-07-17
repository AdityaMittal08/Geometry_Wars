// src/components/health.ts
import type { Comp, GameObj } from "kaplay";

export interface HealthComp extends Comp {
    hp: number;
    hurt(damage: number): void;
}

// FIX: Update the parameter to accept (obj: GameObj)
export function health(initialHp: number, onDeath?: (obj: GameObj) => void): HealthComp {
    return {
        id: "health",
        hp: initialHp,
        
        hurt(this: GameObj<HealthComp>, damage: number) {
            this.hp -= damage;
            if (this.hp <= 0) {
                if (onDeath) {
                    onDeath(this); // Passes the entity to the callback
                } else {
                    this.destroy(); 
                }
            }
        },
    };
}