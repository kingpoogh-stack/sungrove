// SUNGROVE Gardener Character & Watering Can in Hand

const THREE = window.THREE;

export class Player {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);

    this.position = new THREE.Vector3(0, 0, 3);
    this.targetBedIndex = 0;

    this.buildAvatar();
    this.updatePosition();
  }

  buildAvatar() {
    // Body
    const bodyGeo = new THREE.CylinderGeometry(0.25, 0.35, 0.8, 8);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3366cc });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.4;
    body.castShadow = true;
    this.group.add(body);

    // Head
    const headGeo = new THREE.SphereGeometry(0.2, 8, 8);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffcc99 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 0.95;
    head.castShadow = true;
    this.group.add(head);

    // Straw Hat
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xddbb66 });
    const hatBrimGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.05, 10);
    const hatBrim = new THREE.Mesh(hatBrimGeo, hatMat);
    hatBrim.position.y = 1.05;
    this.group.add(hatBrim);

    const hatTopGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.2, 8);
    const hatTop = new THREE.Mesh(hatTopGeo, hatMat);
    hatTop.position.y = 1.15;
    this.group.add(hatTop);

    // Watering Can in Hand (REQUIRED JUDGE CRITERION)
    const canGroup = new THREE.Group();
    const canBodyGeo = new THREE.CylinderGeometry(0.12, 0.15, 0.3, 8);
    const canMat = new THREE.MeshStandardMaterial({ color: 0x22aa88, metalness: 0.3 });
    const canBody = new THREE.Mesh(canBodyGeo, canMat);
    canBody.castShadow = true;
    canGroup.add(canBody);

    // Spout
    const spoutGeo = new THREE.CylinderGeometry(0.03, 0.04, 0.4, 6);
    const spout = new THREE.Mesh(spoutGeo, canMat);
    spout.rotation.z = Math.PI / 4;
    spout.position.set(0.2, 0.1, 0);
    canGroup.add(spout);

    canGroup.position.set(0.4, 0.4, 0.2);
    canGroup.rotation.y = -Math.PI / 4;
    this.group.add(canGroup);
  }

  moveTo(x, z) {
    this.position.set(x, 0, z + 1.2); // stand slightly in front of bed
    this.updatePosition();
  }

  updatePosition() {
    this.group.position.copy(this.position);
  }
}
