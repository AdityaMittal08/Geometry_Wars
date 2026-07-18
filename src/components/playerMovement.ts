// src/components/playerMovement.ts
import type { KAPLAYCtx, Comp, GameObj, PosComp, RotateComp, SpriteComp } from "kaplay";

export function playerMovement(k: KAPLAYCtx, speed: number): Comp {
    return {
        id: "playerMovement",
        require: ["pos", "area", "rotate"], 
        
        // Change RotateComp to SpriteComp
        update(this: GameObj<PosComp & RotateComp & SpriteComp>) {
            let moveX = 0;
            let moveY = 0;

            if (k.isKeyDown("left") || k.isKeyDown("a"))  moveX -= 1;
            if (k.isKeyDown("right") || k.isKeyDown("d")) moveX += 1;
            if (k.isKeyDown("up") || k.isKeyDown("w"))    moveY -= 1;
            if (k.isKeyDown("down") || k.isKeyDown("s"))  moveY += 1;

            let moveDir = k.vec2(moveX, moveY);

            if (moveDir.len() > 0) {
                moveDir = moveDir.unit();
                this.move(moveDir.scale(speed));
            }

            // --- SPRITE SWAPPING LOGIC ---
            // Only swap sprites if the faction is the triangle
            if ((this as any).faction === "triangle") {
                if (moveX === -1 && moveY === -1) {
                    this.use(k.sprite("tri_up_left"));
                } else if (moveX === 1 && moveY === -1) {
                    this.use(k.sprite("tri_up_right"));
                } else if (moveX === -1 && moveY === 1) {
                    this.use(k.sprite("tri_down_left"));
                } else if (moveX === 1 && moveY === 1) {
                    this.use(k.sprite("tri_down_right"));
                } else if (moveY === -1) {
                    this.use(k.sprite("tri_up"));
                } else if (moveY === 1) {
                    this.use(k.sprite("tri_down"));
                } else if(moveX === 1){
                    this.use(k.sprite("tri_right"));
                }else if(moveX === -1){
                    this.use(k.sprite("tri_left"));
                }else{
                    this.use(k.sprite("tri_front"))
                }
            }

            const mousePos = k.mousePos();
            if (this.pos) {
                // If your tri_up.png is drawn pointing straight up, +90 offset aligns it with KAPLAY's vector math
                this.angle = this.pos.angle(mousePos) - 90; 
            }

            // --- BOUNDARY CLAMPING ---
            if (this.pos) {
                this.pos.x = k.clamp(this.pos.x, 20, k.width() - 20);
                this.pos.y = k.clamp(this.pos.y, 20, k.height() - 20);
            }
        }
    };
}