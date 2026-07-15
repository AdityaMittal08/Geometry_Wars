import type { KAPLAYCtx, Comp, GameObj, PosComp, RotateComp } from "kaplay";
export function playerMovement(k: KAPLAYCtx, speed: number): Comp{
  return {
    id:"playerMovement",
    require: ["pos", "area"],

    update(this: GameObj <PosComp & RotateComp>){
      let moveX = 0;
      let moveY = 0;

      if (k.isKeyDown("left") || k.isKeyDown("a"))  moveX -= 1;
      if (k.isKeyDown("right") || k.isKeyDown("d")) moveX += 1;
      if (k.isKeyDown("up") || k.isKeyDown("w"))    moveY -= 1;
      if (k.isKeyDown("down") || k.isKeyDown("s"))  moveY += 1;

      let moveDir = k.vec2(moveX, moveY)

      if(moveDir.len() > 0){
        moveDir = moveDir.unit()

        this.move(moveDir.scale(speed))
      }

      const mousePos = k.mousePos();

      if(this.pos){
        this.angle = this.pos.angle(mousePos) + 90
      }
    }
  }
}