// SUNGROVE Main Entrypoint & Game Loop

const THREE = window.THREE;
import { World } from './world.js';
import { Player } from './player.js';
import { Inventory } from './inventory.js';
import { SeasonSystem } from './seasons.js';
import { HUD } from './hud.js';
import { audio } from './audio.js';
import { CROPS, CONFIG } from './config.js';
import { setupShotPose } from './shots.js';

class Game {
  constructor() {
    this.container = document.getElementById('game');
    this.world = new World(this.container);
    this.player = new Player(this.world.scene);
    this.inventory = new Inventory();
    this.season = new SeasonSystem();
    this.hud = new HUD();

    this.selectedSeed = 'radish';
    this.waterEnergy = 100;
    this.totalHarvestsCount = 0;
    this.isPlaying = false;

    this.setupListeners();
    setupShotPose(this);

    // Initial render
    this.world.updatePlantVisuals(this.world.beds);
    this.hud.update(this.getState());

    this.animate();
  }

  getState() {
    return {
      inventory: this.inventory,
      season: this.season,
      waterEnergy: this.waterEnergy,
    };
  }

  setupListeners() {
    // Start game button
    document.getElementById('start-btn').addEventListener('click', () => {
      audio.startMusic();
      audio.playClick();
      this.isPlaying = true;
      this.hud.showTitle(false);
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
      audio.playClick();
      window.location.href = window.location.pathname;
    });

    document.getElementById('btn-next-day').addEventListener('click', () => {
      this.advanceDay();
    });

    // Seed selection slots
    const slots = document.querySelectorAll('.seed-slot');
    slots.forEach(slot => {
      slot.addEventListener('click', (e) => {
        slots.forEach(s => s.classList.remove('active'));
        slot.classList.add('active');
        this.selectedSeed = slot.getAttribute('data-seed');
        audio.playClick();
      });
    });

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
      if (e.key === '1') this.selectSeedSlot('radish');
      if (e.key === '2') this.selectSeedSlot('carrot');
      if (e.key === '3') this.selectSeedSlot('pumpkin');
      if (e.key === '4') this.selectSeedSlot('sunflower');
      if (e.code === 'Space' || e.key === 'n' || e.key === 'N') {
        if (!this.season.isEnded()) this.advanceDay();
      }
      if (e.key === 'r' || e.key === 'R') {
        window.location.href = window.location.pathname;
      }
      if (!this.isPlaying && (e.code === 'Space' || e.key === 'Enter')) {
        audio.startMusic();
        this.isPlaying = true;
        this.hud.showTitle(false);
      }
    });

    // Raycasting for clicking garden beds
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    window.addEventListener('pointerdown', (e) => {
      if (!this.isPlaying) return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, this.world.camera);
      const intersects = raycaster.intersectObjects(this.world.scene.children, true);

      if (intersects.length > 0) {
        // Find closest bed
        let clickedBed = null;
        for (const hit of intersects) {
          // check if hit belongs to a bed
          const pos = hit.point;
          for (const bed of this.world.beds) {
            const dx = bed.x - pos.x;
            const dz = bed.z - pos.z;
            if (Math.abs(dx) < CONFIG.bedSize / 2 && Math.abs(dz) < CONFIG.bedSize / 2) {
              clickedBed = bed;
              break;
            }
          }
          if (clickedBed) break;
        }

        if (clickedBed) {
          this.interactWithBed(clickedBed);
        }
      }
    });
  }

  selectSeedSlot(cropId) {
    this.selectedSeed = cropId;
    document.querySelectorAll('.seed-slot').forEach(s => {
      if (s.getAttribute('data-seed') === cropId) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
    audio.playClick();
  }

  interactWithBed(bed) {
    this.player.moveTo(bed.x, bed.z);
    this.player.targetBedIndex = bed.id;

    if (bed.cropId === null) {
      // Plant seed
      if (this.inventory.useSeed(this.selectedSeed)) {
        bed.cropId = this.selectedSeed;
        bed.growthStage = 1;
        bed.growthProgress = 0;
        audio.playPlant();
        this.world.updatePlantVisuals(this.world.beds);
        this.hud.update(this.getState());
      }
    } else if (bed.growthStage >= 4) {
      // Harvest
      const harvestedCrop = bed.cropId;
      this.inventory.addHarvest(harvestedCrop);
      this.totalHarvestsCount++;
      bed.cropId = null;
      bed.growthStage = 0;
      bed.growthProgress = 0;
      audio.playHarvest();
      this.world.updatePlantVisuals(this.world.beds);
      this.hud.update(this.getState());
    } else {
      // Water
      if (this.waterEnergy >= 10) {
        this.waterEnergy -= 10;
        bed.moisture = 100;
        audio.playWater();
        // Advance growth stage if watered
        if (bed.growthStage < 4) {
          bed.growthStage++;
        }
        this.world.updatePlantVisuals(this.world.beds);
        this.hud.update(this.getState());
      }
    }
  }

  advanceDay() {
    if (this.season.isEnded()) return;

    // Advance all growing beds
    for (const bed of this.world.beds) {
      if (bed.cropId && bed.growthStage < 4) {
        bed.growthProgress++;
        const cropConfig = CROPS[bed.cropId];
        const requiredDays = cropConfig ? cropConfig.growthTime : 3;
        const progressRatio = bed.growthProgress / requiredDays;
        bed.growthStage = Math.min(4, Math.floor(progressRatio * 4) + 1);
      }
    }

    this.waterEnergy = 100; // refill daily energy
    const hasMoreDays = this.season.nextDay();
    this.world.updatePlantVisuals(this.world.beds);
    this.hud.update(this.getState());

    if (!hasMoreDays || this.season.isEnded()) {
      this.endGame();
    }
  }

  endGame() {
    audio.stopMusic();
    const rating = this.inventory.totalEarned > 300 ? 'Master Grand Botanist 🌿' : this.inventory.totalEarned > 150 ? 'Skilled Gardener 🌻' : 'Novice Sprout 🌱';
    this.hud.showEnd(true, {
      totalEarned: this.inventory.totalEarned,
      totalHarvests: this.totalHarvestsCount,
      rating,
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    this.world.render();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new Game();
});
