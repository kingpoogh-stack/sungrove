// SUNGROVE 3D Plant Meshes & Growth Stages

const THREE = window.THREE;

export function createPlantMesh(cropId, stage) {
  const group = new THREE.Group();

  if (stage === 0) return group; // empty

  // Stage 1: Sprout (tiny green shoot)
  if (stage === 1) {
    const geo = new THREE.SphereGeometry(0.12, 6, 6);
    const mat = new THREE.MeshStandardMaterial({ color: 0x88cc44, roughness: 0.6 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.1;
    group.add(mesh);
    return group;
  }

  // Stage 2: Leafy (larger foliage)
  if (stage === 2) {
    const stemGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.4, 6);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x558833 });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.2;
    group.add(stem);

    const leafGeo = new THREE.SphereGeometry(0.25, 8, 8);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x66bb22, roughness: 0.5 });
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.y = 0.35;
    leaf.scale.set(1, 0.7, 1);
    group.add(leaf);
    return group;
  }

  // Stage 3: Flowering or Pre-ripe
  if (stage === 3) {
    const stemGeo = new THREE.CylinderGeometry(0.05, 0.08, 0.5, 6);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x558833 });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.25;
    group.add(stem);

    const foliageGeo = new THREE.SphereGeometry(0.35, 8, 8);
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x55aa22 });
    const foliage = new THREE.Mesh(foliageGeo, foliageMat);
    foliage.position.y = 0.45;
    group.add(foliage);

    // Flower buds / small fruits
    const fruitGeo = new THREE.SphereGeometry(0.15, 6, 6);
    const fruitColor = cropId === 'radish' ? 0xff4444 : cropId === 'carrot' ? 0xff7722 : cropId === 'pumpkin' ? 0xff9900 : 0xffee00;
    const fruitMat = new THREE.MeshStandardMaterial({ color: fruitColor, roughness: 0.3 });
    const fruit = new THREE.Mesh(fruitGeo, fruitMat);
    fruit.position.set(0, 0.55, 0);
    group.add(fruit);
    return group;
  }

  // Stage 4: Ripe (full harvestable crop)
  if (stage >= 4) {
    const stemGeo = new THREE.CylinderGeometry(0.06, 0.1, 0.6, 6);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x447722 });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.3;
    group.add(stem);

    let mainGeo, mainMat;
    if (cropId === 'radish') {
      mainGeo = new THREE.SphereGeometry(0.4, 12, 12);
      mainMat = new THREE.MeshStandardMaterial({ color: 0xff3333, roughness: 0.3, metalness: 0.1 });
    } else if (cropId === 'carrot') {
      mainGeo = new THREE.ConeGeometry(0.35, 0.8, 12);
      mainMat = new THREE.MeshStandardMaterial({ color: 0xff7700, roughness: 0.4 });
    } else if (cropId === 'pumpkin') {
      mainGeo = new THREE.SphereGeometry(0.55, 12, 12);
      mainMat = new THREE.MeshStandardMaterial({ color: 0xff8800, roughness: 0.2 });
    } else { // sunflower
      mainGeo = new THREE.CylinderGeometry(0.5, 0.1, 0.2, 12);
      mainMat = new THREE.MeshStandardMaterial({ color: 0xffcc00, roughness: 0.3 });
    }

    const mainMesh = new THREE.Mesh(mainGeo, mainMat);
    mainMesh.position.y = cropId === 'carrot' ? 0.4 : 0.5;
    if (cropId === 'carrot') mainMesh.rotation.x = Math.PI;
    group.add(mainMesh);
    return group;
  }

  return group;
}
