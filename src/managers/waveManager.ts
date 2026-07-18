// src/managers/waveManager.ts
import type { KAPLAYCtx } from "kaplay";
import { spawnSpecificEnemy, activeEnemyCount } from "../utils/enemyPool";
import type { WaveConfig, EnemyType } from "../types/enemyTypes"; // UPDATED IMPORT

const WAVES: WaveConfig[] = [
    { grunts: 5, dashers: 0, tanks: 0, spawnRate: 1.5 },
    { grunts: 8, dashers: 4, tanks: 0, spawnRate: 1.2 },
    { grunts: 10, dashers: 8, tanks: 1, spawnRate: 1.0 },
    { grunts: 15, dashers: 12, tanks: 3, spawnRate: 0.8 },
];

export function initWaveSystem(k: KAPLAYCtx) {
    let currentWaveIdx = 0;
    let spawnQueue: EnemyType[] = [];
    let spawnTimer = 0;
    let waveInProgress = false;

    const waveText = k.add([
        k.text("Wave 1 Starting...", { size: 24 }),
        k.pos(k.width() / 2, 50),
        k.anchor("center"),
        k.color(255, 255, 255),
        k.fixed()
    ]);

    function startWave(index: number) {
        if (index >= WAVES.length) {
            waveText.text = "VICTORY!";
            return;
        }

        waveText.text = `Wave ${index + 1}`;
        const wave = WAVES[index];
        
        spawnQueue = [];
        for (let i = 0; i < wave.grunts; i++) spawnQueue.push("grunt");
        for (let i = 0; i < wave.dashers; i++) spawnQueue.push("dasher");
        for (let i = 0; i < wave.tanks; i++) spawnQueue.push("tank");
        
        spawnQueue.sort(() => Math.random() - 0.5);
        waveInProgress = true;
    }

    k.add([
        {
            id: "waveLogic",
            update() {
                if (!waveInProgress) return;

                const wave = WAVES[currentWaveIdx];
                spawnTimer += k.dt();

                if (spawnTimer >= wave.spawnRate && spawnQueue.length > 0) {
                    spawnTimer = 0;
                    const typeToSpawn = spawnQueue.pop();
                    if (typeToSpawn) {
                        spawnSpecificEnemy(k, typeToSpawn);
                    }
                }

                if (spawnQueue.length === 0 && activeEnemyCount === 0) {
                    waveInProgress = false;
                    currentWaveIdx++;
                    waveText.text = "Wave Cleared!";
                    
                    k.wait(3, () => {
                        startWave(currentWaveIdx);
                    });
                }
            }
        }
    ]);

    k.wait(2, () => startWave(0));
}