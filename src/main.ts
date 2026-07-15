// src/main.ts
import kaplay from "kaplay";
import { spawnPlayer } from "./entities/spawnPlayer";
import { loadArenaScene } from "./scenes/arena";

const k = kaplay({
    width: 1920,
    height: 1080,
    background: [15, 15, 20], 
    global: false,            
});

// The main gameplay scene
loadArenaScene(k)

k.go("arena");