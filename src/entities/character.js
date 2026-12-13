import * as THREE from 'three';
import { clamp, lerp, damp } from '../core/utils.js';

const GEO = {
  torso: new THREE.CapsuleGeometry(0.2, 0.36, 4, 8),
  hips: new THREE.CapsuleGeometry(0.19, 0.12, 4, 8),
  head: new THREE.SphereGeometry(0.135, 14, 12),
  neck: new THREE.CylinderGeometry(0.07, 0.08, 0.12, 8),
  upperArm: new THREE.CapsuleGeometry(0.062, 0.2, 3, 6),
  lowerArm: new THREE.CapsuleGeometry(0.052, 0.2, 3, 6),
  hand: new THREE.SphereGeometry(0.055, 8, 6),
  thigh: new THREE.CapsuleGeometry(0.082, 0.26, 3, 6),
  shin: new THREE.CapsuleGeometry(0.062, 0.3, 3, 6),
  foot: new THREE.BoxGeometry(0.12, 0.09, 0.25),
  eye: new THREE.SphereGeometry(0.02, 6, 5),
  brow: new THREE.BoxGeometry(0.05, 0.012, 0.015),
  mouth: new THREE.BoxGeometry(0.055, 0.012, 0.012),
  hairCap: new THREE.SphereGeometry(0.142, 12, 9, 0, Math.PI * 2, 0, Math.PI * 0.62),
  hairLong: new THREE.BoxGeometry(0.25, 0.34, 0.1),
  beard: new THREE.SphereGeometry(0.115, 10, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.42),
  pistol: new THREE.BoxGeometry(0.05, 0.1, 0.24),
  pistolGrip: new THREE.BoxGeometry(0.05, 0.13, 0.07),
  dress: new THREE.CylinderGeometry(0.2, 0.34, 0.5, 10, 1, true),
};

function mat(color, rough = 0.82) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 });
}

export class Character {
  constructor(opts = {}) {
    this.gender = opts.gender || 'male';
    this.skin = opts.skin ?? (this.gender === 'female' ? 0xb98763 : 0x9c6f50);
    this.hairColor = opts.hairColor ?? 0x241a12;
    this.hairStyle = opts.hairStyle ?? (this.gender === 'female' ? 'long' : 'short');
    this.beard = opts.beard ?? this.gender === 'male';
    this.colors = {
      shirt: opts.shirt ?? 0x2b3b4a,
      pants: opts.pants ?? 0x252a30,
      shoes: opts.shoes ?? 0x15181b,
      accent: opts.accent ?? 0x5ee7df,
    };
    this.scale = this.gender === 'female' ? 0.94 : 1;
    this.materials = {
      skin: mat(this.skin, 0.72),
      hair: mat(this.hairColor, 0.9),
      shirt: mat(this.colors.shirt, 0.88),
      pants: mat(this.colors.pants, 0.9),
      shoes: mat(this.colors.shoes, 0.6),
      accent: mat(this.colors.accent, 0.6),
      eye: mat(0x101418, 0.35),
      mouth: mat(0x6b3f3a, 0.8),
      metal: new THREE.MeshStandardMaterial({ color: 0x2a2e33, metalness: 0.8, roughness: 0.35 }),
    };
    this.walkPhase = 0;
    this.time = Math.random() * 10;
    this.state = 'idle';
    this.speedNorm = 0;
    this.punchT = 0;
    this.aim = false;
    this.sitting = false;
    this.driving = false;
    this.swimming = false;
    this.crouching = false;
    this.dancing = false;
    this.armed = false;
    this.dead = false;
    this.visibleDetail = true;
    this.build();
  }

  build() {
    const M = this.materials;
    const root = new THREE.Group();
    this.root = root;
    root.scale.setScalar(this.scale);
    const body = new THREE.Group();
    body.position.y = 0.92;
    root.add(body);
    this.body = body;

    const hips = new THREE.Mesh(GEO.hips, M.pants);
    hips.position.y = -0.02;
    body.add(hips);

    const torso = new THREE.Mesh(GEO.torso, M.shirt);
    torso.position.y = 0.26;
    torso.scale.set(this.gender === 'female' ? 0.92 : 1.06, 1, this.gender === 'female' ? 0.88 : 0.94);
    torso.castShadow = true;
    body.add(torso);
    this.torso = torso;

    // chest accent
    if (this.gender === 'female') {
      const d = new THREE.Mesh(GEO.dress, M.accent);
      d.position.y = -0.12;
      d.scale.set(1, 1.35, 1);
      body.add(d);
      this.dressMesh = d;
    }

    const neck = new THREE.Mesh(GEO.neck, M.skin);
    neck.position.y = 0.53;
    body.add(neck);
    const headPivot = new THREE.Group();
    headPivot.position.y = 0.62;
    this.headPivot = headPivot;
    body.add(headPivot);
    const head = new THREE.Mesh(GEO.head, M.skin);
    head.scale.set(0.94, 1.05, 0.98);
    head.castShadow = true;
    headPivot.add(head);
    this.head = head;

    // face
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(GEO.eye, M.eye);
      eye.position.set(s * 0.05, 0.024, 0.122);
      headPivot.add(eye);
      const brow = new THREE.Mesh(GEO.brow, M.hair);
      brow.position.set(s * 0.05, 0.062, 0.122);
      brow.rotation.z = s * -0.08;
      headPivot.add(brow);
    }
    const mouth = new THREE.Mesh(GEO.mouth, M.mouth);
    mouth.position.set(0, -0.05, 0.126);
    headPivot.add(mouth);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.023, 0.05, 5), M.skin);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, -0.005, 0.137);
    headPivot.add(nose);

    // hair
    const hairCap = new THREE.Mesh(GEO.hairCap, M.hair);
    hairCap.position.y = 0.012;
    hairCap.rotation.x = -0.15;
    headPivot.add(hairCap);
    if (this.hairStyle === 'long') {
      const long = new THREE.Mesh(GEO.hairLong, M.hair);
      long.position.set(0, -0.13, -0.07);
      headPivot.add(long);
      const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.14), M.hair);
      sideL.position.set(-0.12, -0.1, 0.01);
      headPivot.add(sideL);
      const sideR = sideL.clone(); sideR.position.x = 0.12; headPivot.add(sideR);
    } else if (this.hairStyle === 'bun') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), M.hair);
      bun.position.set(0, 0.11, -0.11);
      headPivot.add(bun);
    } else if (this.hairStyle === 'bald') {
      hairCap.visible = false;
    }
    if (this.beard) {
      const beard = new THREE.Mesh(GEO.beard, M.hair);
      beard.position.set(0, -0.03, 0.01);
      beard.scale.set(0.96, 0.92, 0.96);
      headPivot.add(beard);
      this.beardMesh = beard;
    }
    // ear
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), M.skin);
      ear.position.set(s * 0.132, -0.01, 0);
      headPivot.add(ear);
    }

    // arms
    const mkArm = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.27 * (this.gender === 'female' ? 0.92 : 1.05), 0.43, 0);
      body.add(shoulder);
      const upper = new THREE.Mesh(GEO.upperArm, M.shirt);
      upper.position.y = -0.13;
      upper.castShadow = true;
      shoulder.add(upper);
      const elbow = new THREE.Group();
      elbow.position.y = -0.28;
      shoulder.add(elbow);
      const lower = new THREE.Mesh(GEO.lowerArm, M.skin);
      lower.position.y = -0.13;
      lower.castShadow = true;
      elbow.add(lower);
      const hand = new THREE.Group();
      hand.position.y = -0.28;
      elbow.add(hand);
      const handMesh = new THREE.Mesh(GEO.hand, M.skin);
      hand.add(handMesh);
      return { shoulder, elbow, hand };
    };
    this.armL = mkArm(-1);
    this.armR = mkArm(1);
    this.armL.shoulder.rotation.z = 0.07;
    this.armR.shoulder.rotation.z = -0.07;

    // legs
    const mkLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.11, -0.03, 0);
      body.add(hip);
      const thigh = new THREE.Mesh(GEO.thigh, M.pants);
      thigh.position.y = -0.17;
      thigh.castShadow = true;
      hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.36;
      hip.add(knee);
      const shin = new THREE.Mesh(GEO.shin, M.pants);
      shin.position.y = -0.18;
      shin.castShadow = true;
      knee.add(shin);
      const foot = new THREE.Mesh(GEO.foot, M.shoes);
      foot.position.set(0, -0.36, 0.05);
      knee.add(foot);
      return { hip, knee, foot };
    };
    this.legL = mkLeg(-1);
    this.legR = mkLeg(1);

    // pistol
    this.weapon = new THREE.Group();
    const slide = new THREE.Mesh(GEO.pistol, M.metal);
    slide.position.set(0, -0.02, 0.08);
    const grip = new THREE.Mesh(GEO.pistolGrip, new THREE.MeshStandardMaterial({ color: 0x1a1d21, roughness: 0.7 }));
    grip.position.set(0, -0.09, -0.02);
    grip.rotation.x = 0.2;
    this.weapon.add(slide, grip);
    this.weapon.visible = false;
    this.armR.hand.add(this.weapon);
    this.weapon.rotation.x = Math.PI / 2;

    // tattoo sleeve
    this.tattoo = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.18, 6), M.accent);
    this.tattoo.position.y = -0.12;
    this.tattoo.visible = false;
    this.armL.shoulder.add(this.tattoo);

    this.root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.torso.castShadow = true;
  }

  setOutfit(o = {}) {
    if (o.shirt != null) { this.colors.shirt = o.shirt; this.materials.shirt.color.set(o.shirt); }
    if (o.pants != null) { this.colors.pants = o.pants; this.materials.pants.color.set(o.pants); }
    if (o.shoes != null) { this.colors.shoes = o.shoes; this.materials.shoes.color.set(o.shoes); }
    if (o.hairColor != null) { this.hairColor = o.hairColor; this.materials.hair.color.set(o.hairColor); }
    if (o.accent != null) { this.colors.accent = o.accent; this.materials.accent.color.set(o.accent); }
    if (o.hairStyle != null) {
      this.hairStyle = o.hairStyle;
      // quick rebuild of hair is costly; hide/show proxies via children not tracked
    }
    if (o.beard != null) {
      this.beard = o.beard;
      if (this.beardMesh) this.beardMesh.visible = o.beard;
    }
  }

  equipWeapon(v) {
    this.armed = v;
    this.weapon.visible = v;
  }

  setTattoo(v) { this.tattoo.visible = v; }

  update(dt, opts = {}) {
    this.time += dt;
    const st = opts.state || 'idle';
    this.state = st;
    const speedNorm = clamp(opts.speedNorm ?? 0, 0, 1.6);
    this.speedNorm = speedNorm;
    this.aim = !!opts.aim;
    this.driving = st === 'drive';
    this.sitting = st === 'sit';
    this.swimming = st === 'swim';
    this.crouching = st === 'crouch';
    this.dancing = st === 'dance';
    this.dead = st === 'dead';

    if (this.dead) {
      this.root.rotation.x = damp(this.root.rotation.x, -Math.PI / 2.05, 6, dt);
      this.root.position.y = damp(this.root.position.y, 0.22, 6, dt);
      return;
    }
    this.root.rotation.x = damp(this.root.rotation.x, 0, 8, dt);

    // base pose
    const body = this.body;
    const hipBase = this.driving ? 0.52 : this.sitting ? 0.55 : this.crouching ? 0.62 : 0.92;
    let bob = 0;
    let lean = 0;
    let legA = 0, legB = 0, kneeA = 0, kneeB = 0;
    let armA = 0, armB = 0, elbowA = -0.18, elbowB = -0.18;
    let armZA = 0.07, armZB = -0.07;

    if (this.swimming) {
      body.rotation.x = damp(body.rotation.x, -1.25, 6, dt);
      body.position.y = damp(body.position.y, 0.55, 6, dt);
      const s = Math.sin(this.time * 6);
      armA = -1.2 + s * 0.9;
      armB = -1.2 - s * 0.9;
      legA = Math.sin(this.time * 7) * 0.4;
      legB = -legA;
      this.armL.shoulder.rotation.x = armA;
      this.armR.shoulder.rotation.x = armB;
      this.armL.elbow.rotation.x = -0.3;
      this.armR.elbow.rotation.x = -0.3;
      this.legL.hip.rotation.x = legA;
      this.legR.hip.rotation.x = legB;
      this.legL.knee.rotation.x = 0.1;
      this.legR.knee.rotation.x = 0.1;
      this.headPivot.rotation.x = 1.1;
      return;
    }
    body.rotation.x = damp(body.rotation.x, this.driving || this.sitting ? -0.04 : 0, 6, dt);
    this.headPivot.rotation.x = damp(this.headPivot.rotation.x, 0, 6, dt);

    if (this.driving) {
      body.position.y = damp(body.position.y, hipBase, 8, dt);
      legA = -1.35; legB = -1.35; kneeA = 1.45; kneeB = 1.45;
      armA = -1.25; armB = -1.25; elbowA = -0.55; elbowB = -0.55;
      armZA = -0.25; armZB = 0.25;
    } else if (this.sitting) {
      body.position.y = damp(body.position.y, hipBase, 8, dt);
      legA = -1.45; legB = -1.45; kneeA = 1.4; kneeB = 1.4;
      armA = -0.4; armB = -0.4; elbowA = -0.5; elbowB = -0.5;
      armZA = 0.18; armZB = -0.18;
    } else if (this.dancing) {
      body.position.y = hipBase + Math.abs(Math.sin(this.time * 4.2)) * 0.05;
      body.rotation.z = Math.sin(this.time * 2.1) * 0.12;
      armA = -2.2 + Math.sin(this.time * 4.2) * 0.5;
      armB = -2.2 - Math.sin(this.time * 4.2) * 0.5;
      armZA = -0.6; armZB = 0.6;
      elbowA = -0.5; elbowB = -0.5;
      legA = Math.sin(this.time * 4.2) * 0.25;
      legB = -legA;
    } else if (this.crouching) {
      body.position.y = damp(body.position.y, hipBase, 8, dt);
      legA = -0.9; legB = -0.9; kneeA = 1.5; kneeB = 1.5;
      lean = 0.32;
      armA = -0.6; armB = -0.6; elbowA = -0.7; elbowB = -0.7;
    } else if (speedNorm > 0.04) {
      this.walkPhase += dt * (4.4 + speedNorm * 4.6);
      const p = this.walkPhase;
      const amp = 0.42 + speedNorm * 0.34;
      legA = Math.sin(p) * amp;
      legB = -Math.sin(p) * amp;
      kneeA = Math.max(0, -Math.sin(p)) * (0.55 + speedNorm * 0.55);
      kneeB = Math.max(0, Math.sin(p)) * (0.55 + speedNorm * 0.55);
      armA = -Math.sin(p) * (0.42 + speedNorm * 0.42);
      armB = Math.sin(p) * (0.42 + speedNorm * 0.42);
      elbowA = -0.25 - speedNorm * 0.5;
      elbowB = -0.25 - speedNorm * 0.5;
      bob = Math.abs(Math.sin(p)) * (0.02 + speedNorm * 0.035);
      lean = speedNorm * 0.15;
      body.position.y = hipBase + bob;
    } else {
      // idle breathing
      body.position.y = damp(body.position.y, hipBase + Math.sin(this.time * 1.7) * 0.008, 6, dt);
      armA = Math.sin(this.time * 1.5) * 0.03;
      armB = -Math.sin(this.time * 1.5) * 0.03;
      elbowA = -0.2; elbowB = -0.2;
      body.rotation.z = damp(body.rotation.z, 0, 4, dt);
    }

    if (this.aim && !this.driving && !this.sitting) {
      armB = -1.5;
      elbowB = -0.05;
      armZB = 0.05;
      armA = -0.9;
      elbowA = -1.2;
    }

    body.rotation.x = damp(body.rotation.x, lean - (this.driving ? 0.05 : 0), 8, dt);
    if (!this.dancing) body.rotation.z = damp(body.rotation.z, 0, 4, dt);

    this.legL.hip.rotation.x = damp(this.legL.hip.rotation.x, legA, 18, dt);
    this.legR.hip.rotation.x = damp(this.legR.hip.rotation.x, legB, 18, dt);
    this.legL.knee.rotation.x = damp(this.legL.knee.rotation.x, kneeA, 18, dt);
    this.legR.knee.rotation.x = damp(this.legR.knee.rotation.x, kneeB, 18, dt);
    this.armL.shoulder.rotation.x = damp(this.armL.shoulder.rotation.x, armA, 16, dt);
    this.armR.shoulder.rotation.x = damp(this.armR.shoulder.rotation.x, armB, 16, dt);
    this.armL.elbow.rotation.x = damp(this.armL.elbow.rotation.x, elbowA, 14, dt);
    this.armR.elbow.rotation.x = damp(this.armR.elbow.rotation.x, elbowB, 14, dt);
    this.armL.shoulder.rotation.z = damp(this.armL.shoulder.rotation.z, armZA, 12, dt);
    this.armR.shoulder.rotation.z = damp(this.armR.shoulder.rotation.z, armZB, 12, dt);
    this.headPivot.rotation.y = damp(this.headPivot.rotation.y, opts.headYaw || 0, 5, dt);
    this.headPivot.rotation.x = damp(this.headPivot.rotation.x, 0, 5, dt);
    if (opts.lookYaw != null) this.headPivot.rotation.y = clamp(opts.lookYaw, -0.9, 0.9);
  }

  punch() {
    this.punchT = 0.28;
  }

  updatePunch(dt) {
    if (this.punchT > 0) {
      this.punchT -= dt;
      const t = clamp(1 - this.punchT / 0.28, 0, 1);
      const ext = Math.sin(t * Math.PI);
      this.armR.shoulder.rotation.x = -1.5 * ext;
      this.armR.elbow.rotation.x = -0.12;
      this.armL.shoulder.rotation.x = 0.4 * ext;
    }
  }

  dispose() {
    this.root.traverse((o) => { if (o.isMesh) { o.geometry?.dispose?.(); } });
  }
}

export function outfitFor(style, i = 0) {
  const sets = [
    { shirt: 0x2b3b4a, pants: 0x252a30, shoes: 0x15181b },
    { shirt: 0x8a3f3a, pants: 0x2a3040, shoes: 0xd8d4c8 },
    { shirt: 0xd8d2c4, pants: 0x3a4a5a, shoes: 0x2a2622 },
    { shirt: 0x3f7a5a, pants: 0x2c2c30, shoes: 0x1a1c1e },
    { shirt: 0xc8a04a, pants: 0x4a443a, shoes: 0x2a2420 },
    { shirt: 0x8a6ab8, pants: 0x2a2c36, shoes: 0x1a1a20 },
    { shirt: 0x4a6a9a, pants: 0x30343a, shoes: 0xe0dcd0 },
    { shirt: 0xd85a7a, pants: 0x3a3644, shoes: 0x1a1a20 },
  ];
  return sets[i % sets.length];
}
