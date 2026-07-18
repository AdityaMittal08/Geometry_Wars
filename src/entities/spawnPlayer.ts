// src/entities/spawnPlayer.ts
import type { KAPLAYCtx, GameObj } from "kaplay";
import type { ShapeType } from "../types/playerTypes"; 
import {SHAPE_STATS } from "../types/playerTypes";
import { playerMovement } from "../components/playerMovement";
import { playerShoot } from "../components/playerShoot"; // NEW
import { health } from "../components/health"; // NEW

export function spawnPlayer(k: KAPLAYCtx, shapeType: ShapeType): GameObj {
    const stats = SHAPE_STATS[shapeType];
    
    let visualComponent;
    if (shapeType === "triangle") {
        // Use the new sprite as the default starting visual
        visualComponent = k.sprite("tri_front");
    } else if (shapeType === "square") {
        visualComponent = k.rect(36, 36);
    } else {
        visualComponent = k.circle(18);
    }

    return k.add([
        visualComponent,
        k.pos(k.width() / 2, k.height() / 2),
        k.anchor("center"),
        k.area({ shape: new k.Rect(k.vec2(-6, -6), 12, 12) }),
        
        k.rotate(),

        k.scale(4),
        k.color(255, 255, 255), // Set to white so it doesn't tint your PNG cyan
        "player", 
        playerMovement(k, stats.speed),
        playerShoot(k, stats.fireRate),
        health(stats.hp, (obj: GameObj) => {
            obj.paused = true;
            obj.hidden = true;
        }),
        {
            maxHp: stats.hp, 
            faction: shapeType
        }
    ]);
}