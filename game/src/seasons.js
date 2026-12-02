// SUNGROVE Seasons & Calendar Management

import { CONFIG } from './config.js';

export class SeasonSystem {
  constructor() {
    this.day = 1;
    this.maxDays = CONFIG.totalDays;
    this.weather = 'Sunny'; // Sunny, Rainy, Warm
    this.seasonName = 'Early Spring';
  }

  nextDay() {
    if (this.day < this.maxDays) {
      this.day++;
      this.updateSeasonName();
      this.updateWeather();
      return true;
    }
    return false; // season ended
  }

  updateSeasonName() {
    if (this.day <= 4) this.seasonName = 'Early Spring';
    else if (this.day <= 8) this.seasonName = 'Late Spring';
    else this.seasonName = 'Summer Harvest';
  }

  updateWeather() {
    const rand = Math.random();
    if (rand < 0.25) {
      this.weather = 'Rainy 🌧️';
    } else if (rand < 0.6) {
      this.weather = 'Warm ☀️';
    } else {
      this.weather = 'Sunny 🌤️';
    }
  }

  isEnded() {
    return this.day > this.maxDays;
  }
}
