// SUNGROVE DOM HUD & UI Overlay

import { CROPS } from './config.js';

export class HUD {
  constructor() {
    this.createDomElements();
  }

  createDomElements() {
    // Main container
    const container = document.createElement('div');
    container.id = 'hud-container';
    container.innerHTML = `
      <style>
        #hud-container {
          position: absolute;
          inset: 0;
          font-family: system-ui, -apple-system, sans-serif;
          pointer-events: none;
          user-select: none;
          color: #222;
        }
        .hud-panel {
          position: absolute;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(6px);
          padding: 12px 18px;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.15);
          pointer-events: auto;
          border: 1px solid rgba(255,255,255,0.6);
        }
        #top-bar {
          top: 20px;
          left: 20px;
          right: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 700;
          font-size: 18px;
        }
        .badge {
          background: #33a853;
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        #bottom-bar {
          bottom: 25px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 12px;
          align-items: center;
        }
        .seed-slot {
          background: white;
          border: 2px solid #ccc;
          border-radius: 10px;
          padding: 8px 14px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 14px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        .seed-slot.active {
          border-color: #33a853;
          background: #e8f5e9;
          transform: translateY(-3px);
        }
        #calendar-panel {
          top: 90px;
          right: 20px;
          width: 220px;
          font-size: 13px;
        }
        #title-screen, #end-screen {
          position: absolute;
          inset: 0;
          background: rgba(20, 30, 40, 0.85);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          pointer-events: auto;
          text-align: center;
          padding: 20px;
          backdrop-filter: blur(8px);
          z-index: 100;
        }
        #title-screen h1, #end-screen h1 {
          font-size: 48px;
          margin-bottom: 10px;
          color: #88ff66;
          text-shadow: 0 4px 20px rgba(136,255,102,0.4);
        }
        .btn {
          background: #33a853;
          color: white;
          border: none;
          padding: 14px 32px;
          font-size: 18px;
          font-weight: 700;
          border-radius: 30px;
          cursor: pointer;
          margin-top: 20px;
          box-shadow: 0 6px 20px rgba(51,168,83,0.4);
          transition: transform 0.2s, background 0.2s;
        }
        .btn:hover {
          background: #288a42;
          transform: scale(1.05);
        }
        .controls-hint {
          margin-top: 15px;
          font-size: 14px;
          color: #ccc;
          line-height: 1.6;
        }
      </style>

      <!-- Top Bar -->
      <div id="top-bar" class="hud-panel">
        <div>🌱 <span id="hud-title">SUNGROVE</span></div>
        <div>🪙 <span id="hud-coins">50</span> Coins</div>
        <div>📅 Day <span id="hud-day">1</span> / 12 (<span id="hud-season">Early Spring</span>)</div>
        <div>🌤️ <span id="hud-weather">Sunny</span></div>
        <div>💧 Water: <span id="hud-water">100</span>%</div>
      </div>

      <!-- Right Calendar Panel -->
      <div id="calendar-panel" class="hud-panel">
        <h3 style="margin:0 0 8px 0; font-size:15px; border-bottom:1px solid #ddd; padding-bottom:6px;">🌾 Crop Guide</h3>
        <div id="crop-guide-list" style="display:flex; flex-direction:column; gap:6px;">
          <div>🔴 <b>Radish</b>: 2d ($22)</div>
          <div>🟠 <b>Carrot</b>: 4d ($48)</div>
          <div>🟡 <b>Pumpkin</b>: 7d ($120)</div>
          <div>🌻 <b>Sunflower</b>: 5d ($75)</div>
        </div>
        <div style="margin-top: 12px; font-size: 12px; color: #666;">
          <b>Controls:</b><br>
          • 1-4: Select Seed<br>
          • Click Bed: Plant / Water / Harvest<br>
          • Space / N: Next Day<br>
          • R: Restart
        </div>
      </div>

      <!-- Bottom Bar: Seed Selection -->
      <div id="bottom-bar">
        <div class="seed-slot active" data-seed="radish" id="slot-radish">
          <div>🔴 Sun Radish</div>
          <div style="font-size:12px; color:#666;">Cost: 10 | Stock: <span id="stock-radish">3</span></div>
        </div>
        <div class="seed-slot" data-seed="carrot" id="slot-carrot">
          <div>🟠 Amber Carrot</div>
          <div style="font-size:12px; color:#666;">Cost: 20 | Stock: <span id="stock-carrot">2</span></div>
        </div>
        <div class="seed-slot" data-seed="pumpkin" id="slot-pumpkin">
          <div>🟡 Golden Pumpkin</div>
          <div style="font-size:12px; color:#666;">Cost: 45 | Stock: <span id="stock-pumpkin">1</span></div>
        </div>
        <div class="seed-slot" data-seed="sunflower" id="slot-sunflower">
          <div>🌻 Solar Bloom</div>
          <div style="font-size:12px; color:#666;">Cost: 30 | Stock: <span id="stock-sunflower">2</span></div>
        </div>
        <button id="btn-next-day" class="btn" style="margin-top:0; padding:10px 20px; font-size:15px;">Next Day ⏭️</button>
      </div>

      <!-- Title Screen -->
      <div id="title-screen">
        <h1>SUNGROVE</h1>
        <p style="font-size: 20px; max-width: 500px; margin-bottom: 20px;">
          Tend your peaceful 3D walled garden. Plant seeds, water crops daily, watch them grow through stages, and harvest for gold before summer ends!
        </p>
        <button id="start-btn" class="btn">Enter Garden ✨</button>
        <div class="controls-hint">
          <b>Mouse & Keyboard:</b> Click garden beds to plant & harvest. Press 1-4 for seeds.<br>
          Watering can in hand automatically waters when clicking dry beds.
        </div>
      </div>

      <!-- End / Season-Report Screen -->
      <div id="end-screen" style="display: none;">
        <h1>SEASON REPORT</h1>
        <p id="end-summary" style="font-size: 18px; max-width: 500px; margin-bottom: 15px;">
          Your 12-day gardening season has concluded successfully!
        </p>
        <div id="end-stats" style="background: rgba(255,255,255,0.1); padding: 15px 25px; border-radius: 12px; margin-bottom: 20px; font-size: 16px; text-align: left;">
          <div>🪙 Total Coins Earned: <span id="end-coins">0</span></div>
          <div>🌾 Total Harvests: <span id="end-harvests">0</span></div>
          <div>🏆 Garden Rating: <span id="end-rating">Master Master Gardener</span></div>
        </div>
        <button id="restart-btn" class="btn">Play Again 🔄</button>
      </div>
    `;
    document.body.appendChild(container);
  }

  update(state) {
    document.getElementById('hud-coins').innerText = state.inventory.coins;
    document.getElementById('hud-day').innerText = state.season.day;
    document.getElementById('hud-season').innerText = state.season.seasonName;
    document.getElementById('hud-weather').innerText = state.season.weather;
    document.getElementById('hud-water').innerText = state.waterEnergy;

    for (const key of ['radish', 'carrot', 'pumpkin', 'sunflower']) {
      const stockEl = document.getElementById(`stock-${key}`);
      if (stockEl) stockEl.innerText = state.inventory.seeds[key] || 0;
    }
  }

  showTitle(show) {
    document.getElementById('title-screen').style.display = show ? 'flex' : 'none';
  }

  showEnd(show, stats) {
    const screen = document.getElementById('end-screen');
    screen.style.display = show ? 'flex' : 'none';
    if (show && stats) {
      document.getElementById('end-coins').innerText = stats.totalEarned;
      document.getElementById('end-harvests').innerText = stats.totalHarvests;
      document.getElementById('end-rating').innerText = stats.rating;
    }
  }
}
