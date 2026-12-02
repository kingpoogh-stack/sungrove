// SUNGROVE Deterministic Screenshot Poses

export function setupShotPose(game) {
  const urlParams = new URLSearchParams(window.location.search);
  const shot = urlParams.get('shot');
  if (!shot) return;

  if (shot === 'start') {
    // Title screen is already shown on boot
    game.hud.showTitle(true);
    game.hud.showEnd(false);
  } else if (shot === 'play') {
    // Dismiss title screen
    game.hud.showTitle(false);
    game.hud.showEnd(false);
    // Populate some beds with mixed growth stages so it looks vibrant
    if (game.world.beds.length >= 4) {
      game.world.beds[0].cropId = 'radish';
      game.world.beds[0].growthStage = 4; // Ripe
      game.world.beds[1].cropId = 'carrot';
      game.world.beds[1].growthStage = 2; // Leafy
      game.world.beds[2].cropId = 'pumpkin';
      game.world.beds[2].growthStage = 1; // Sprout
      game.world.beds[3].cropId = 'sunflower';
      game.world.beds[3].growthStage = 3; // Flowering
      game.world.updatePlantVisuals(game.world.beds);
    }
    game.season.day = 6;
    game.season.updateSeasonName();
    game.inventory.coins = 145;
    game.inventory.seeds.radish = 5;
    game.inventory.seeds.carrot = 3;
    game.hud.update(game.getState());
  } else if (shot === 'end') {
    game.hud.showTitle(false);
    game.hud.showEnd(true, {
      totalEarned: 480,
      totalHarvests: 14,
      rating: 'Master Grand Botanist 🌿',
    });
  }
}
