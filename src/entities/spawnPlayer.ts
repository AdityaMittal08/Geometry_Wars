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
        visualComponent = k.polygon([
            k.vec2(0, -18), k.vec2(-18, 18), k.vec2(18, 18)
        ]);
    } else if (shapeType === "square") {
        visualComponent = k.rect(36, 36);
    } else {
        visualComponent = k.circle(18);
    }

    

    return k.add([
        visualComponent,
        k.pos(k.width() / 2, k.height() / 2),
        k.anchor("center"),
        k.area(),
        k.rotate(),
        k.color(0, 255, 255),
        "player", 
        playerMovement(k, stats.speed), 
        playerShoot(k, stats.fireRate),
        health(stats.hp, (obj: GameObj) => {
            console.log("Player Died! Game Over logic goes here.");
            // Hide the player instead of destroying
            obj.paused = true;
            obj.hidden = true;
        }),
        {
            maxHp: stats.hp,
            faction: shapeType
        }
    ]);
}