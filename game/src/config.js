// SUNGROVE Configuration

export const CONFIG = {
  gridCols: 4,
  gridRows: 3,
  bedSize: 2.2,
  bedSpacing: 2.8,
  totalDays: 12,
  dayDurationSec: 45, // real seconds per day
  startingCoins: 50,
  startingWater: 100,
};

export const CROPS = {
  radish: {
    id: 'radish',
    name: 'Sun Radish',
    seedCost: 10,
    sellPrice: 22,
    growthTime: 2, // days
    waterNeeded: 1,
    color: 0xff5555,
    description: 'Fast-growing root crop. Ready in 2 days.',
  },
  carrot: {
    id: 'carrot',
    name: 'Amber Carrot',
    seedCost: 20,
    sellPrice: 48,
    growthTime: 4,
    waterNeeded: 2,
    color: 0xff8833,
    description: 'Reliable orange root. Ready in 4 days.',
  },
  pumpkin: {
    id: 'pumpkin',
    name: 'Golden Pumpkin',
    seedCost: 45,
    sellPrice: 120,
    growthTime: 7,
    waterNeeded: 4,
    color: 0xffaa00,
    description: 'Valuable prize gourd. Ready in 7 days.',
  },
  sunflower: {
    id: 'sunflower',
    name: 'Solar Bloom',
    seedCost: 30,
    sellPrice: 75,
    growthTime: 5,
    waterNeeded: 3,
    color: 0xffee22,
    description: 'Radiant flower that thrives in mid-season.',
  },
};
