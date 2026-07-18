// src/main.ts
import kaplay from "kaplay";
import { loadArenaScene } from "./scenes/arena";

const k = kaplay({
    width: 1920,
    height: 1080,
    letterbox: true, // Turn this off
    stretch: true,    // Add this to force the canvas to stretch to the window edges
    background: [15, 15, 20],
    global: false,
});

// Start downloading the background image
k.loadSprite("bg", "/sky_background.png");

// Load Player Sprites
k.loadSprite("tri_up", "/triangle/tri_up.png");
k.loadSprite("tri_down", "/triangle/tri_down.png");
k.loadSprite("tri_up_left", "/triangle/tri_up_left.png");
k.loadSprite("tri_up_right", "/triangle/tri_up_right.png");
k.loadSprite("tri_down_left", "/triangle/tri_down_left.png");
k.loadSprite("tri_down_right", "/triangle/tri_down_right.png");
k.loadSprite("tri_left", "/triangle/tri_left.png")
k.loadSprite("tri_right", "/triangle/tri_right.png")
k.loadSprite("tri_front", "/triangle/tri_front.png")



k.loadSprite("square_up", "/square/square_up.png");
k.loadSprite("square_down", "/square/square_down.png");
k.loadSprite("square_left", "/square/square_left.png");
k.loadSprite("square_right", "/square/square_right.png");
k.loadSprite("square_up_left", "/square/square_up_left.png");
k.loadSprite("square_up_right", "/square/square_up_right.png");
k.loadSprite("square_down_left", "/square/square_down_left.png");
k.loadSprite("square_down_right", "/square/square_down_right.png");

// Dasher (Diamond) Sprites
k.loadSprite("diamond_up", "/diamond/dia_up.png");
k.loadSprite("diamond_down", "/diamond/dia_down.png");
k.loadSprite("diamond_left", "/diamond/dia_left.png");
k.loadSprite("diamond_right", "/diamond/dia_right.png");
k.loadSprite("diamond_up_left", "/diamond/dia_up_left.png");
k.loadSprite("diamond_up_right", "/diamond/dia_up_right.png");
k.loadSprite("diamond_down_left", "/diamond/dia_down_left.png");
k.loadSprite("diamond_down_right", "/diamond/dia_down_right.png");

//bullet Sprite
k.loadSprite("player_bullets", "/bullets/player_bullet.png");
k.loadSprite("enemy_bullets", "/bullets/enemy_bullet.png");

//hp sprite
// src/main.ts

// Load all Health Bar Sprites (100 down to 0 in steps of 5)
for (let i = 0; i <= 100; i += 5) {
    k.loadSprite(`health_bar_${i}`, `/health_bar/health_bar_${i}.png`);
}
// Register scenes
loadArenaScene(k);

// FIX: Wait for all assets to finish downloading before starting the arena!
k.onLoad(() => {
    k.go("arena");
});