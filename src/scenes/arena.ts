import type { KAPLAYCtx } from "kaplay";
import { spawnPlayer } from "../entities/spawnPlayer";

export function loadArenaScene(k: KAPLAYCtx){
  k.scene("arena", () => {
    spawnPlayer(k, "triangle")
    k.add([
      k.text(`Faction triangle loaded`, {size: 16}),
      k.pos(20, 20),
    ])
  })
}