// SUNGROVE Inventory & Economy Management

import { CONFIG, CROPS } from './config.js';
import { audio } from './audio.js';

export class Inventory {
  constructor() {
    this.coins = CONFIG.startingCoins;
    this.seeds = {
      radish: 3,
      carrot: 2,
      pumpkin: 1,
      sunflower: 2,
    };
    this.harvested = {
      radish: 0,
      carrot: 0,
      pumpkin: 0,
      sunflower: 0,
    };
    this.totalEarned = 0;
  }

  hasSeed(cropId) {
    return (this.seeds[cropId] || 0) > 0;
  }

  useSeed(cropId) {
    if (this.hasSeed(cropId)) {
      this.seeds[cropId]--;
      return true;
    }
    return false;
  }

  addHarvest(cropId) {
    if (this.harvested[cropId] !== undefined) {
      this.harvested[cropId]++;
      const crop = CROPS[cropId];
      if (crop) {
        this.coins += crop.sellPrice;
        this.totalEarned += crop.sellPrice;
        audio.playCoin();
      }
    }
  }

  buySeed(cropId, count = 1) {
    const crop = CROPS[cropId];
    if (!crop) return false;
    const cost = crop.seedCost * count;
    if (this.coins >= cost) {
      this.coins -= cost;
      this.seeds[cropId] = (this.seeds[cropId] || 0) + count;
      audio.playClick();
      return true;
    }
    return false;
  }
}
