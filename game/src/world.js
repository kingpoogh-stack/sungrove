// SUNGROVE 3D World & Scene Setup

const THREE = window.THREE;
import { CONFIG } from './config.js';
import { createPlantMesh } from './plants.js';

export class World {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xddeeff);
    this.scene.fog = new THREE.FogExp2(0xddeeff, 0.015);

    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 10, 12);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.beds = [];
    this.bedMeshes = [];
    this.plantGroups = [];

    this.setupLighting();
    this.setupEnvironment();
    this.setupBeds();

    window.addEventListener('resize', () => this.onWindowResize());
  }

  setupLighting() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfff5e6, 1.2);
    sun.position.set(10, 20, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 50;
    const d = 12;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    this.scene.add(sun);
  }

  setupEnvironment() {
    // Ground plane (grass)
    const groundGeo = new THREE.PlaneGeometry(60, 60);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x77aa44, roughness: 0.9 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Stone pathway / courtyard center
    const pathGeo = new THREE.PlaneGeometry(14, 10);
    const pathMat = new THREE.MeshStandardMaterial({ color: 0xbbbbaa, roughness: 0.8 });
    const path = new THREE.Mesh(pathGeo, pathMat);
    path.rotation.x = -Math.PI / 2;
    path.position.set(0, -0.02, 0);
    path.receiveShadow = true;
    this.scene.add(path);

    // Decorative background trees & bushes
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const r = 18 + Math.random() * 4;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      this.createTree(x, z);
    }
  }

  createTree(x, z) {
    const group = new THREE.Group();
    const trunkGeo = new THREE.CylinderGeometry(0.3, 0.4, 2, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b });
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 1;
    trunk.castShadow = true;
    group.add(trunk);

    const leavesGeo = new THREE.SphereGeometry(1.2 + Math.random() * 0.5, 8, 8);
    const leavesMat = new THREE.MeshStandardMaterial({ color: 0x338822, roughness: 0.7 });
    const leaves = new THREE.Mesh(leavesGeo, leavesMat);
    leaves.position.y = 2.5;
    leaves.castShadow = true;
    group.add(leaves);

    group.position.set(x, 0, z);
    this.scene.add(group);
  }

  setupBeds() {
    const startX = -((CONFIG.gridCols - 1) * CONFIG.bedSpacing) / 2;
    const startZ = -((CONFIG.gridRows - 1) * CONFIG.bedSpacing) / 2 - 0.5;

    let id = 0;
    for (let r = 0; r < CONFIG.gridRows; r++) {
      for (let c = 0; c < CONFIG.gridCols; c++) {
        const x = startX + c * CONFIG.bedSpacing;
        const z = startZ + r * CONFIG.bedSpacing;

        const bedData = {
          id: id++,
          row: r,
          col: c,
          x,
          z,
          cropId: null,
          growthStage: 0,
          growthProgress: 0,
          moisture: 100, // 0-100
        };
        this.beds.push(bedData);

        // Bed mesh (soil + wooden frame)
        const bedGroup = new THREE.Group();

        // Wooden frame
        const frameGeo = new THREE.BoxGeometry(CONFIG.bedSize, 0.2, CONFIG.bedSize);
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.8 });
        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.position.y = 0.1;
        frame.castShadow = true;
        frame.receiveShadow = true;
        bedGroup.add(frame);

        // Soil patch
        const soilGeo = new THREE.PlaneGeometry(CONFIG.bedSize - 0.3, CONFIG.bedSize - 0.3);
        const soilMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
        const soil = new THREE.Mesh(soilGeo, soilMat);
        soil.rotation.x = -Math.PI / 2;
        soil.position.y = 0.21;
        soil.receiveShadow = true;
        bedGroup.add(soil);

        bedGroup.position.set(x, 0, z);
        this.scene.add(bedGroup);
        this.bedMeshes.push(bedGroup);

        // Plant container group inside bed
        const plantGroup = new THREE.Group();
        plantGroup.position.set(x, 0.21, z);
        this.scene.add(plantGroup);
        this.plantGroups.push(plantGroup);
      }
    }
  }

  updatePlantVisuals(bedsData) {
    for (let i = 0; i < bedsData.length; i++) {
      const bed = bedsData[i];
      const pGroup = this.plantGroups[i];
      // clear old children
      while (pGroup.children.length > 0) {
        pGroup.remove(pGroup.children[0]);
      }
      if (bed.cropId && bed.growthStage > 0) {
        const mesh = createPlantMesh(bed.cropId, bed.growthStage);
        pGroup.add(mesh);
      }
    }
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
