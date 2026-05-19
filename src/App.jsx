import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const WORLD_SIZE = 190;
const HALF_WORLD = WORLD_SIZE / 2;
const TEAM_SIZE = 7;
const RELOAD_TIME = 1.18;
const BOT_RELOAD = 1.55;
const TANK_TYPES = {
  pz35t: {
    name: "Pz 35(t)",
    health: 185,
    botHealth: 165,
    speed: 8.1,
    turnSpeed: 2.35,
    botSpeedBonus: 0,
    reload: 1.18,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1,
    armorMultiplier: 1,
    penMin: 102,
    penMax: 112,
    colorBlue: 0x557d68,
    colorRed: 0x8c4b43,
  },
  pz2: {
    name: "Pz II",
    health: 155,
    botHealth: 138,
    speed: 9.4,
    turnSpeed: 2.7,
    botSpeedBonus: 0.75,
    reload: 2.35,
    clipSize: 3,
    intraClip: 0.13,
    shellDamageMultiplier: 0.34,
    armorMultiplier: 0.82,
    penMin: 94,
    penMax: 102,
    colorBlue: 0x4e8ea8,
    colorRed: 0x9c4a3f,
  },
  pz2j: {
    name: "Pz II J",
    health: 225,
    botHealth: 198,
    speed: 6.25,
    turnSpeed: 1.82,
    botSpeedBonus: 0,
    reload: 4.65,
    clipSize: 8,
    intraClip: 0.13,
    shellDamageMultiplier: 0.28,
    armorMultiplier: 1.95,
    penMin: 84,
    penMax: 94,
    colorBlue: 0x596f64,
    colorRed: 0x805249,
  },
  pz3: {
    name: "Pz III",
    health: 235,
    botHealth: 210,
    speed: 7.75,
    turnSpeed: 2.12,
    botSpeedBonus: 0,
    reload: 1.95,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.5,
    armorMultiplier: 1.22,
    penMin: 122,
    penMax: 134,
    colorBlue: 0x5f7568,
    colorRed: 0x845047,
  },
  m3stuart: {
    name: "M3 Stuart",
    health: 175,
    botHealth: 155,
    speed: 8.85,
    turnSpeed: 2.62,
    botSpeedBonus: 0.55,
    reload: 1.02,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 0.92,
    armorMultiplier: 0.9,
    penMin: 104,
    penMax: 114,
    colorBlue: 0x5e8b68,
    colorRed: 0x90604a,
  },
  m5stuart: {
    name: "M5 Stuart",
    health: 215,
    botHealth: 192,
    speed: 9.35,
    turnSpeed: 2.72,
    botSpeedBonus: 0.55,
    reload: 1.18,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.12,
    armorMultiplier: 0.96,
    penMin: 130,
    penMax: 142,
    colorBlue: 0x668765,
    colorRed: 0x93604d,
  },
  bt2: {
    name: "BT-2",
    health: 168,
    botHealth: 150,
    speed: 9.75,
    turnSpeed: 2.92,
    botSpeedBonus: 0.9,
    reload: 1.08,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.06,
    armorMultiplier: 0.76,
    penMin: 108,
    penMax: 118,
    colorBlue: 0x607f5b,
    colorRed: 0x96534a,
  },
  bt7: {
    name: "BT-7",
    health: 205,
    botHealth: 182,
    speed: 10.2,
    turnSpeed: 2.78,
    botSpeedBonus: 0.8,
    reload: 1.38,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.18,
    armorMultiplier: 0.86,
    penMin: 150,
    penMax: 164,
    colorBlue: 0x5f7f58,
    colorRed: 0x8f5145,
  },
  bt7art: {
    name: "BT-7A",
    health: 195,
    botHealth: 172,
    speed: 9.45,
    turnSpeed: 2.45,
    botSpeedBonus: 0.5,
    reload: 3.15,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.28,
    armorMultiplier: 0.8,
    penMin: 42,
    penMax: 58,
    shellType: "he",
    shellSpeedMultiplier: 0.72,
    splashRadius: 4.2,
    colorBlue: 0x64764e,
    colorRed: 0x8d5944,
  },
  t7car: {
    name: "T7 Car",
    health: 135,
    botHealth: 118,
    speed: 10.7,
    turnSpeed: 3.05,
    botSpeedBonus: 0.9,
    reload: 4.25,
    clipSize: 9,
    intraClip: 0.11,
    shellDamageMultiplier: 0.23,
    armorMultiplier: 0.58,
    penMin: 82,
    penMax: 92,
    colorBlue: 0x617f65,
    colorRed: 0x8d5b4b,
  },
  pzjg1: {
    name: "Pz. Jag. I",
    health: 125,
    botHealth: 110,
    speed: 7.9,
    turnSpeed: 1.95,
    botSpeedBonus: 0,
    reload: 2.05,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.5,
    armorMultiplier: 0.52,
    penMin: 127,
    penMax: 139,
    colorBlue: 0x6a705d,
    colorRed: 0x85604d,
  },
  marder2: {
    name: "Marder II",
    health: 165,
    botHealth: 145,
    speed: 7.35,
    turnSpeed: 1.9,
    botSpeedBonus: 0,
    reload: 4.1,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.6,
    armorMultiplier: 0.62,
    penMin: 198,
    penMax: 216,
    colorBlue: 0x74765f,
    colorRed: 0x8a604d,
  },
  su76i: {
    name: "SU-76I",
    health: 155,
    botHealth: 138,
    speed: 8.25,
    turnSpeed: 2.08,
    botSpeedBonus: 0.2,
    reload: 4.25,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.0,
    armorMultiplier: 0.92,
    penMin: 168,
    penMax: 182,
    colorBlue: 0x65775f,
    colorRed: 0x85574a,
  },
  valentineat: {
    name: "Valentine AT",
    health: 148,
    botHealth: 132,
    speed: 6.55,
    turnSpeed: 1.62,
    botSpeedBonus: 0,
    reload: 2.75,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.65,
    armorMultiplier: 0.54,
    penMin: 216,
    penMax: 234,
    colorBlue: 0x65725c,
    colorRed: 0x82604c,
  },
  t82: {
    name: "T82",
    health: 140,
    botHealth: 124,
    speed: 7.85,
    turnSpeed: 2.05,
    botSpeedBonus: 0.15,
    reload: 3.65,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.25,
    armorMultiplier: 0.48,
    penMin: 54,
    penMax: 72,
    shellType: "he",
    shellSpeedMultiplier: 0.66,
    splashRadius: 4.7,
    colorBlue: 0x69745c,
    colorRed: 0x8b604c,
  },
  m7: {
    name: "M7",
    health: 255,
    botHealth: 225,
    speed: 8.75,
    turnSpeed: 2.52,
    botSpeedBonus: 0.35,
    reload: 3.05,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.0,
    armorMultiplier: 1.34,
    penMin: 190,
    penMax: 210,
    colorBlue: 0x687f67,
    colorRed: 0x8c604f,
  },
  pz4d: {
    name: "Pz IV D",
    health: 260,
    botHealth: 230,
    speed: 8.25,
    turnSpeed: 2.36,
    botSpeedBonus: 0.15,
    reload: 3.05,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.0,
    armorMultiplier: 1.22,
    penMin: 190,
    penMax: 210,
    colorBlue: 0x687663,
    colorRed: 0x87594d,
  },
  hetzer: {
    name: "Hetzer",
    health: 245,
    botHealth: 218,
    speed: 7.8,
    turnSpeed: 2.02,
    botSpeedBonus: 0,
    reload: 3.65,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.25,
    armorMultiplier: 1.34,
    penMin: 216,
    penMax: 234,
    colorBlue: 0x66725d,
    colorRed: 0x805749,
  },
  a20: {
    name: "A-20",
    health: 250,
    botHealth: 222,
    speed: 9.85,
    turnSpeed: 2.82,
    botSpeedBonus: 0.55,
    reload: 3.05,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.0,
    armorMultiplier: 1.53,
    penMin: 177,
    penMax: 191,
    colorBlue: 0x617d5a,
    colorRed: 0x87564a,
  },
  su85b: {
    name: "SU-85B",
    health: 210,
    botHealth: 188,
    speed: 7.65,
    turnSpeed: 1.92,
    botSpeedBonus: 0.05,
    reload: 3.45,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 3.45,
    armorMultiplier: 1.05,
    penMin: 255,
    penMax: 275,
    colorBlue: 0x65765c,
    colorRed: 0x835649,
  },
  luchs: {
    name: "Luchs",
    health: 185,
    botHealth: 165,
    speed: 10.75,
    turnSpeed: 3.05,
    botSpeedBonus: 0.65,
    reload: 3.25,
    clipSize: 4,
    intraClip: 0.16,
    shellDamageMultiplier: 0.9,
    armorMultiplier: 0.78,
    penMin: 155,
    penMax: 169,
    colorBlue: 0x5b7568,
    colorRed: 0x85564b,
  },
  matilda: {
    name: "Matilda",
    health: 330,
    botHealth: 295,
    speed: 4.45,
    turnSpeed: 1.12,
    botSpeedBonus: 0,
    reload: 1.05,
    clipSize: 1,
    intraClip: 0,
    shellDamageMultiplier: 1.5,
    armorMultiplier: 1.65,
    penMin: 174,
    penMax: 188,
    colorBlue: 0x68735c,
    colorRed: 0x7e5848,
  },
  cruiser4: {
    name: "Cruiser IV",
    health: 190,
    botHealth: 168,
    speed: 8.7,
    turnSpeed: 2.55,
    botSpeedBonus: 0.35,
    reload: 2.75,
    clipSize: 2,
    intraClip: 0.5,
    shellDamageMultiplier: 1.04,
    armorMultiplier: 0.82,
    penMin: 122,
    penMax: 134,
    colorBlue: 0x657d66,
    colorRed: 0x8c5c4c,
  },
};

const TANK_ARMOR_PROFILES = {
  pz2: { turret: 50, upperFront: 48, lowerFront: 38, side: 32, rear: 22, roof: 14 },
  pz2j: { turret: 160, upperFront: 150, lowerFront: 122, side: 92, rear: 48, roof: 22 },
  pz35t: { turret: 82, upperFront: 92, lowerFront: 72, side: 56, rear: 30, roof: 20 },
  pz3: { turret: 82, upperFront: 92, lowerFront: 72, side: 56, rear: 30, roof: 20 },
  pz4d: { turret: 84, upperFront: 92, lowerFront: 72, side: 56, rear: 32, roof: 20 },
  m3stuart: { turret: 62, upperFront: 72, lowerFront: 56, side: 44, rear: 28, roof: 18 },
  m5stuart: { turret: 68, upperFront: 76, lowerFront: 58, side: 46, rear: 30, roof: 18 },
  bt2: { turret: 42, upperFront: 46, lowerFront: 36, side: 30, rear: 22, roof: 14 },
  bt7: { turret: 56, upperFront: 62, lowerFront: 48, side: 38, rear: 26, roof: 16 },
  bt7art: { turret: 58, upperFront: 62, lowerFront: 48, side: 38, rear: 26, roof: 16 },
  t7car: { turret: 34, upperFront: 36, lowerFront: 28, side: 24, rear: 18, roof: 12 },
  pzjg1: { turret: 18, upperFront: 24, lowerFront: 20, side: 18, rear: 14, roof: 10 },
  marder2: { turret: 20, upperFront: 30, lowerFront: 24, side: 18, rear: 14, roof: 8 },
  su76i: { turret: 74, upperFront: 88, lowerFront: 68, side: 48, rear: 30, roof: 18 },
  cruiser4: { turret: 62, upperFront: 68, lowerFront: 52, side: 42, rear: 28, roof: 18 },
  valentineat: { turret: 22, upperFront: 34, lowerFront: 28, side: 22, rear: 18, roof: 12 },
  t82: { turret: 18, upperFront: 24, lowerFront: 20, side: 18, rear: 14, roof: 10 },
  m7: { turret: 92, upperFront: 105, lowerFront: 80, side: 62, rear: 34, roof: 20 },
  a20: { turret: 96, upperFront: 116, lowerFront: 90, side: 70, rear: 38, roof: 22 },
  hetzer: { turret: 0, upperFront: 184, lowerFront: 142, side: 52, rear: 34, roof: 18 },
  su85b: { turret: 0, upperFront: 92, lowerFront: 76, side: 54, rear: 32, roof: 16 },
  luchs: { turret: 54, upperFront: 56, lowerFront: 42, side: 34, rear: 24, roof: 16 },
  matilda: { turret: 246, upperFront: 138, lowerFront: 108, side: 112, rear: 58, roof: 24 },
};

const TANK_META = {
  pz35t: { tier: "II", role: "Balanced light" },
  pz2: { tier: "II", role: "Autocannon scout" },
  pz2j: { tier: "III", role: "Assault autoloader" },
  pz3: { tier: "III", role: "Armored brawler" },
  m3stuart: { tier: "II", role: "Mobile flanker" },
  m5stuart: { tier: "III", role: "Fast support" },
  bt2: { tier: "II", role: "Speed scout" },
  bt7: { tier: "III", role: "Fast medium" },
  bt7art: { tier: "III", role: "HE support" },
  t7car: { tier: "II", role: "Burst autoloader" },
  pzjg1: { tier: "II", role: "Tank destroyer" },
  marder2: { tier: "III", role: "Glass-cannon TD" },
  su76i: { tier: "III", role: "Armored TD" },
  cruiser4: { tier: "III", role: "Medium autoloader" },
  valentineat: { tier: "III", role: "Tank destroyer" },
  t82: { tier: "III", role: "HE tank destroyer" },
  m7: { tier: "IV", role: "Fast medium" },
  pz4d: { tier: "IV", role: "Medium support" },
  hetzer: { tier: "IV", role: "Armored TD" },
  a20: { tier: "IV", role: "Fast medium" },
  su85b: { tier: "IV", role: "Tank destroyer" },
  luchs: { tier: "IV", role: "Autoloader scout" },
  matilda: { tier: "IV", role: "Heavy tank" }
};

function getTankMeta(tankType) {
  return TANK_META[tankType] || { tier: "?", role: "Unknown" };
}

function getTankBars(tankType) {
  const t = TANK_TYPES[tankType] || TANK_TYPES.pz35t;
  return {
    survivability: clamp((t.health * HP_MULTIPLIER * t.armorMultiplier) / 560, 0.08, 1),
    firepower: clamp((t.shellDamageMultiplier * ((t.penMin + t.penMax) / 2) * (t.clipSize > 1 ? 1.15 : 1)) / 190, 0.08, 1),
    mobility: clamp((t.speed + t.turnSpeed * 1.6) / 15, 0.08, 1),
    reload: clamp((t.clipSize / Math.max(0.2, t.reload)) / 3, 0.08, 1),
  };
}

function getArmorProfile(tankType) {
  const base = TANK_ARMOR_PROFILES[tankType];
  if (base) return { ...base };

  const t = TANK_TYPES[tankType] || TANK_TYPES.pz35t;
  const m = t.armorMultiplier ?? 1;
  const meta = getTankMeta(tankType);
  const isTD = meta.role.includes("destroyer") || meta.role.includes("TD");
  return {
    turret: isTD ? 18 * m : 82 * m,
    upperFront: isTD ? 24 * m : 92 * m,
    lowerFront: isTD ? 20 * m : 72 * m,
    side: isTD ? 18 * m : 56 * m,
    rear: isTD ? 14 * m : 30 * m,
    roof: isTD ? 10 * m : 20 * m,
  };
}

function getEffectiveArmorProfile(tankType, angleDeg = 0) {
  const profile = getArmorProfile(tankType);
  const angleFactor = 1 / clamp(Math.cos((Math.abs(angleDeg) * Math.PI) / 180), 0.38, 1);
  return {
    ...profile,
    upperFront: profile.upperFront * angleFactor,
    lowerFront: profile.lowerFront * angleFactor,
    side: profile.side * clamp(1.15 - angleFactor * 0.1, 0.85, 1.1),
  };
}

function armorColorClass(value) {
  if (value >= 95) return "bg-red-400/80";
  if (value >= 65) return "bg-yellow-300/80";
  if (value >= 35) return "bg-emerald-300/75";
  return "bg-sky-300/60";
}

const HP_MULTIPLIER = 2;
const ROUND_SCORE_TO_WIN = 30;
const RESPAWN_TIME = 3.5;
const SHELL_PEN_MIN = 102;
const SHELL_PEN_MAX = 112;
const SHELL_SPEED = 45;
const SHELL_GRAVITY = 11.5;
const PEN_LOSS_PER_UNIT = 0.05;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function wrapAngle(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function makeMat(color, roughness = 0.7, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function forwardFromRotation(rotation) {
  return new THREE.Vector3(-Math.sin(rotation), 0, -Math.cos(rotation));
}

function flatDistance(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function createTankLegacy({ color = 0x4f9f58, trim = 0x1d241f, team = "blue", tankType = "pz35t" } = {}) {
  const isPz2 = tankType === "pz2";
  const isPz2J = tankType === "pz2j";
  const isPz3 = tankType === "pz3";
  const isM3 = tankType === "m3stuart";
  const isM5 = tankType === "m5stuart";
  const isBT2 = tankType === "bt2";
  const isBT7 = tankType === "bt7";
  const isBT7Art = tankType === "bt7art";
  const isT7Car = tankType === "t7car";
  const isPzJg1 = tankType === "pzjg1";
  const isMarder2 = tankType === "marder2";
  const isSu76i = tankType === "su76i";
  const isCruiser4 = tankType === "cruiser4";
  const isValentineAT = tankType === "valentineat";
  const isT82 = tankType === "t82";
  if (isPz2J) return createPz2JTank({ color, trim, team });
  if (isM3) return createM3StuartTank({ color, trim, team });
  if (isM5) return createM5StuartTank({ color, trim, team });
  if (isBT2) return createBT2Tank({ color, trim, team });
  if (isBT7) return createBT7Tank({ color, trim, team });
  if (isBT7Art) return createBT7ArtTank({ color, trim, team });
  if (isT7Car) return createT7CarTank({ color, trim, team });
  if (isPzJg1) return createPzJg1Tank({ color, trim, team });
  if (isMarder2) return createMarder2Tank({ color, trim, team });
  if (isSu76i) return createSU76ITank({ color, trim, team });
  if (isCruiser4) return createCruiserIVTank({ color, trim, team });
  if (isValentineAT) return createValentineATTank({ color, trim, team });
  if (isT82) return createT82Tank({ color, trim, team });
  const group = new THREE.Group();

  const trackMat = makeMat(0x0b0d0c, 0.92, 0.18);
  const rubberMat = makeMat(0x050606, 0.9, 0.08);
  const bodyMat = makeMat(color, 0.62, 0.14);
  const darkMat = makeMat(trim, 0.75, 0.14);
  const metalMat = makeMat(0x2b2f2d, 0.54, 0.3);
  const rivetMat = makeMat(0x1a1e1c, 0.52, 0.28);
  const weakPlateMat = makeMat(team === "blue" ? 0x347aa4 : 0x873434, 0.68, 0.12);
  const seamMat = makeMat(0x070807, 0.8, 0.08);

  // WW2 light tank proportions. Pz II is smaller/lighter; Pz 35(t) is sturdier.
  const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(isPz2 ? 2.55 : isPz3 ? 3.08 : isM3 ? 2.9 : 2.85, isPz3 ? 0.54 : 0.48, isPz2 ? 3.9 : isPz3 ? 4.62 : isM3 ? 4.45 : 4.35), trackMat);
  lowerHull.position.y = 0.42;
  lowerHull.castShadow = true;
  group.add(lowerHull);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(isPz2 ? 2.05 : isPz3 ? 2.62 : isM3 ? 2.42 : 2.32, isPz3 ? 0.82 : isM3 ? 0.78 : 0.72, isPz2 ? 3.2 : isPz3 ? 3.92 : isM3 ? 3.72 : 3.65), bodyMat);
  hull.position.y = 0.9;
  hull.castShadow = true;
  group.add(hull);

  const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.62, 0.54), bodyMat);
  frontPlate.position.set(0, isPz3 ? 1.03 : isM3 ? 1.0 : 0.96, isPz2 ? -1.82 : isPz3 ? -2.18 : isM3 ? -2.08 : -2.03);
  frontPlate.rotation.x = -0.18;
  frontPlate.castShadow = true;
  group.add(frontPlate);

  const lowerFrontPlate = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.42, 0.42), weakPlateMat);
  lowerFrontPlate.position.set(0, isPz3 ? 0.6 : isM3 ? 0.57 : 0.55, isPz2 ? -1.92 : isPz3 ? -2.28 : isM3 ? -2.18 : -2.12);
  lowerFrontPlate.rotation.x = 0.08;
  lowerFrontPlate.castShadow = true;
  group.add(lowerFrontPlate);

  const frontSeam = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.055, 0.075), seamMat);
  frontSeam.position.set(0, isPz3 ? 0.86 : 0.78, isPz2 ? -2.12 : isPz3 ? -2.48 : -2.34);
  frontSeam.castShadow = true;
  group.add(frontSeam);

  const driverBox = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.42, 0.75), bodyMat);
  driverBox.position.set(isPz2 ? -0.22 : isM3 ? -0.12 : -0.33, isPz3 ? 1.43 : isM3 ? 1.4 : 1.34, isPz2 ? -0.55 : isPz3 ? -0.82 : isM3 ? -0.62 : -0.72);
  driverBox.castShadow = true;
  group.add(driverBox);

  const driverPort = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.08), darkMat);
  driverPort.position.set(-0.33, 1.42, -1.12);
  driverPort.castShadow = true;
  group.add(driverPort);

  for (const side of [-1, 1]) {
    const upperSidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.42, 2.85), bodyMat);
    upperSidePlate.position.set(side * 1.22, 1.06, 0.08);
    upperSidePlate.castShadow = true;
    group.add(upperSidePlate);

    const lowerSidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.36, 3.18), weakPlateMat);
    lowerSidePlate.position.set(side * 1.24, 0.64, 0.05);
    lowerSidePlate.castShadow = true;
    group.add(lowerSidePlate);

    const sideSeam = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.055, 3.28), seamMat);
    sideSeam.position.set(side * 1.285, 0.86, 0.05);
    sideSeam.castShadow = true;
    group.add(sideSeam);
  }

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.22, 1.22), darkMat);
  rearDeck.position.set(0, isPz3 ? 1.36 : 1.27, isPz2 ? 1.02 : isPz3 ? 1.36 : 1.22);
  rearDeck.castShadow = true;
  group.add(rearDeck);

  const leftTrack = new THREE.Mesh(new THREE.BoxGeometry(isPz3 ? 0.62 : 0.54, isPz3 ? 0.62 : 0.55, isPz2 ? 4.18 : isPz3 ? 5.02 : isM3 ? 4.82 : 4.72), rubberMat);
  leftTrack.position.set(isPz2 ? -1.42 : isPz3 ? -1.72 : isM3 ? -1.62 : -1.56, isPz3 ? 0.42 : 0.39, 0);
  leftTrack.castShadow = true;
  group.add(leftTrack);

  const rightTrack = leftTrack.clone();
  rightTrack.position.x = isPz2 ? 1.42 : isPz3 ? 1.72 : isM3 ? 1.62 : 1.56;
  group.add(rightTrack);

  const skirtMat = weakPlateMat;
  for (const side of [-1, 1]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 4.35), skirtMat);
    skirt.position.set(side * (isPz2 ? 1.16 : isPz3 ? 1.4 : 1.29), isPz3 ? 0.8 : 0.73, 0.03);
    skirt.castShadow = true;
    group.add(skirt);

    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.13, 18), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * (isPz2 ? 1.52 : isPz3 ? 1.84 : 1.66), isPz3 ? 0.37 : 0.34, (isPz2 ? -1.48 : isPz3 ? -1.86 : -1.72) + i * (isPz2 ? 0.74 : isPz3 ? 0.93 : 0.86));
      wheel.castShadow = true;
      group.add(wheel);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.15, 14), bodyMat);
      hub.rotation.z = Math.PI / 2;
      hub.position.copy(wheel.position);
      hub.castShadow = true;
      group.add(hub);
    }

    for (let i = 0; i < 3; i++) {
      const returnRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 12), metalMat);
      returnRoller.rotation.z = Math.PI / 2;
      returnRoller.position.set(side * (isPz2 ? 1.51 : isPz3 ? 1.82 : 1.65), isPz3 ? 0.78 : 0.72, (isPz2 ? -1.1 : isPz3 ? -1.42 : -1.28) + i * (isPz2 ? 1.08 : isPz3 ? 1.38 : 1.28));
      returnRoller.castShadow = true;
      group.add(returnRoller);
    }
  }

  // Small asymmetrical turret like a WW2 light tank.
  const turret = new THREE.Group();
  turret.position.set(isPz2 ? 0.12 : isPz3 ? 0.05 : isM3 ? 0 : 0.18, isPz3 ? 1.68 : isM3 ? 1.62 : 1.55, isPz2 ? -0.2 : isPz3 ? -0.28 : isM3 ? -0.16 : -0.34);
  group.add(turret);

  const turretBox = new THREE.Mesh(new THREE.BoxGeometry(isPz2 ? 1.12 : isPz3 ? 1.58 : isM3 ? 1.42 : 1.38, isPz2 ? 0.66 : isPz3 ? 0.84 : isM3 ? 0.8 : 0.74, isPz2 ? 1.18 : isPz3 ? 1.6 : isM3 ? 1.34 : 1.45), bodyMat);
  turretBox.position.y = 0.12;
  turretBox.castShadow = true;
  turret.add(turretBox);

  const turretFront = new THREE.Mesh(new THREE.BoxGeometry(isPz2 ? 1.04 : isPz3 ? 1.48 : 1.28, isPz2 ? 0.5 : isPz3 ? 0.64 : 0.56, 0.2), darkMat);
  turretFront.position.set(0, 0.1, isPz2 ? -0.68 : isPz3 ? -0.9 : -0.82);
  turretFront.castShadow = true;
  turret.add(turretFront);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(isPz2 ? 0.055 : isPz3 ? 0.09 : isM3 ? 0.078 : 0.075, isPz2 ? 0.075 : isPz3 ? 0.12 : isM3 ? 0.1 : 0.095, isPz2 ? 1.65 : isPz3 ? 2.65 : isM3 ? 2.28 : 2.15, 16), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(-0.12, 0.12, isPz2 ? -1.25 : isPz3 ? -1.95 : isM3 ? -1.72 : -1.62);
  gun.castShadow = true;
  turret.add(gun);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 16), makeMat(0x050505, 0.36, 0.38));
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(-0.12, 0.12, isPz2 ? -2.08 : isPz3 ? -3.32 : isM3 ? -2.88 : -2.72);
  muzzle.castShadow = true;
  turret.add(muzzle);

  const coax = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, isPz2 ? 0.95 : 1.25, 10), metalMat);
  coax.rotation.x = Math.PI / 2;
  coax.position.set(0.32, 0.06, isPz2 ? -1.02 : -1.28);
  coax.castShadow = true;
  turret.add(coax);

  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(isPz2 ? 0.22 : 0.28, isPz2 ? 0.25 : 0.31, 0.2, 18), darkMat);
  cupola.position.set(0.12, 0.58, 0.28);
  cupola.castShadow = true;
  turret.add(cupola);

  const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.36), metalMat);
  hatch.position.set(-0.36, 0.58, 0.12);
  hatch.rotation.y = 0.15;
  hatch.castShadow = true;
  turret.add(hatch);

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.35, 8), makeMat(0x050505, 0.5, 0.1));
  antenna.position.set(0.72, 0.62, 0.55);
  antenna.rotation.x = 0.14;
  turret.add(antenna);

  // Exhausts and stowage.
  for (const x of [-0.62, 0.62]) {
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.62, 12), metalMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(x, 1.24, 1.92);
    exhaust.castShadow = true;
    group.add(exhaust);
  }

  const toolBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 1.3), darkMat);
  toolBox.position.set(1.12, 1.18, 0.42);
  toolBox.castShadow = true;
  group.add(toolBox);

  const jack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.1), metalMat);
  jack.position.set(-0.45, 1.35, 1.04);
  jack.rotation.y = 0.15;
  jack.castShadow = true;
  group.add(jack);

  // Rivets / bolts make the low-poly tank feel more WW2-era.
  const rivetPositions = [
    [-0.95, 1.24, -1.94], [0.95, 1.24, -1.94], [-1.05, 0.78, -1.96], [1.05, 0.78, -1.96],
    [-1.08, 1.18, 1.68], [1.08, 1.18, 1.68], [-0.58, 1.72, -1.04], [0.72, 1.72, -1.04],
  ];
  for (const [x, y, z] of rivetPositions) {
    const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), rivetMat);
    rivet.position.set(x, y, z);
    rivet.castShadow = true;
    group.add(rivet);
  }

  const teamPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.06, 0.38),
    new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a })
  );
  teamPlate.position.set(0, 1.31, 1.62);
  group.add(teamPlate);

  group.userData.turret = turret;
  group.userData.tankType = tankType;
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);

  return group;
}

function createBT2Tank({ color = 0x607f5b, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const weakMat = makeMat(team === "blue" ? 0x4f704f : 0x7d443e, 0.72, 0.1);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const trackMat = makeMat(0x070908, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.54, 0.28);
  const rivetMat = makeMat(0x181d1a, 0.5, 0.24);

  // BT-2-inspired: very long/narrow Christie hull, huge road wheels, tiny cylindrical turret.
  const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.42, 4.95), trackMat);
  lowerHull.position.y = 0.38;
  lowerHull.castShadow = true;
  group.add(lowerHull);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.62, 4.1), bodyMat);
  hull.position.y = 0.9;
  hull.castShadow = true;
  group.add(hull);

  const slopedNose = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.42, 0.92), weakMat);
  slopedNose.position.set(0, 0.76, -2.2);
  slopedNose.rotation.x = -0.28;
  slopedNose.castShadow = true;
  group.add(slopedNose);

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.18, 1.15), darkMat);
  rearDeck.position.set(0, 1.22, 1.45);
  rearDeck.castShadow = true;
  group.add(rearDeck);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 5.15), trackMat);
    track.position.set(side * 1.38, 0.38, 0);
    track.castShadow = true;
    group.add(track);

    const fender = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 5.0), darkMat);
    fender.position.set(side * 1.32, 0.78, 0.02);
    fender.castShadow = true;
    group.add(fender);

    // Christie-style large wheels.
    for (let i = 0; i < 4; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 20), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.46, 0.34, -1.68 + i * 1.08);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const turret = new THREE.Group();
  turret.position.set(0.05, 1.42, -0.35);
  group.add(turret);

  const turretBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 0.22, 22), darkMat);
  turretBase.castShadow = true;
  turret.add(turretBase);

  const turretBody = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 0.62, 22), bodyMat);
  turretBody.position.y = 0.28;
  turretBody.castShadow = true;
  turret.add(turretBody);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.25, 0.2), darkMat);
  mantlet.position.set(0, 0.22, -0.6);
  mantlet.castShadow = true;
  turret.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1.9, 14), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.24, -1.42);
  gun.castShadow = true;
  turret.add(gun);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 12), metalMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.24, -2.36);
  muzzle.castShadow = true;
  turret.add(muzzle);

  const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.12, 16), darkMat);
  hatch.position.set(0.18, 0.66, 0.12);
  hatch.castShadow = true;
  turret.add(hatch);

  for (const [x, y, z] of [[-0.92, 1.0, -1.72], [0.92, 1.0, -1.72], [-0.92, 1.0, 1.5], [0.92, 1.0, 1.5]]) {
    const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), rivetMat);
    rivet.position.set(x, y, z);
    rivet.castShadow = true;
    group.add(rivet);
  }

  const teamPlate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.055, 0.32), new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a }));
  teamPlate.position.set(0, 1.22, 1.76);
  group.add(teamPlate);

  group.userData.turret = turret;
  group.userData.tankType = "bt2";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createBT7Tank({ color = 0x5f7f58, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.6, 0.14);
  const weakMat = makeMat(team === "blue" ? 0x516f50 : 0x7e493f, 0.72, 0.1);
  const darkMat = makeMat(trim, 0.75, 0.14);
  const trackMat = makeMat(0x080a09, 0.92, 0.18);
  const metalMat = makeMat(0x2c322e, 0.52, 0.28);
  const rivetMat = makeMat(0x181d1a, 0.5, 0.24);

  // BT-7-inspired: larger fast Christie tank with sloped nose and conical turret.
  const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.48, 5.25), trackMat);
  lowerHull.position.y = 0.4;
  lowerHull.castShadow = true;
  group.add(lowerHull);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.76, 4.32), bodyMat);
  hull.position.y = 0.96;
  hull.castShadow = true;
  group.add(hull);

  const lowerNose = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.5, 0.92), weakMat);
  lowerNose.position.set(0, 0.7, -2.38);
  lowerNose.rotation.x = -0.34;
  lowerNose.castShadow = true;
  group.add(lowerNose);

  const upperGlacis = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.32, 1.05), bodyMat);
  upperGlacis.position.set(0, 1.14, -1.78);
  upperGlacis.rotation.x = -0.24;
  upperGlacis.castShadow = true;
  group.add(upperGlacis);

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.22, 1.4), darkMat);
  rearDeck.position.set(0, 1.34, 1.48);
  rearDeck.castShadow = true;
  group.add(rearDeck);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.54, 5.45), trackMat);
    track.position.set(side * 1.55, 0.4, 0);
    track.castShadow = true;
    group.add(track);

    const fender = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 5.28), darkMat);
    fender.position.set(side * 1.45, 0.86, 0.02);
    fender.castShadow = true;
    group.add(fender);

    for (let i = 0; i < 4; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.14, 22), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.65, 0.36, -1.82 + i * 1.18);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.62, -0.25);
  group.add(turret);

  const turretBase = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.94, 0.24, 24), darkMat);
  turretBase.castShadow = true;
  turret.add(turretBase);

  const turretBody = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.88, 0.78, 24), bodyMat);
  turretBody.position.y = 0.3;
  turretBody.scale.z = 1.12;
  turretBody.castShadow = true;
  turret.add(turretBody);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.22), darkMat);
  mantlet.position.set(0, 0.26, -0.78);
  mantlet.castShadow = true;
  turret.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 2.58, 16), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.28, -1.92);
  gun.castShadow = true;
  turret.add(gun);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 14), metalMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.28, -3.15);
  muzzle.castShadow = true;
  turret.add(muzzle);

  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.25, 0.16, 18), darkMat);
  cupola.position.set(0.22, 0.76, 0.08);
  cupola.castShadow = true;
  turret.add(cupola);

  for (const x of [-0.52, 0.52]) {
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.62, 12), metalMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(x, 1.22, 2.18);
    exhaust.castShadow = true;
    group.add(exhaust);
  }

  for (const [x, y, z] of [[-1.02, 1.16, -1.88], [1.02, 1.16, -1.88], [-1.04, 1.12, 1.62], [1.04, 1.12, 1.62]]) {
    const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), rivetMat);
    rivet.position.set(x, y, z);
    rivet.castShadow = true;
    group.add(rivet);
  }

  const teamPlate = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.34), new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a }));
  teamPlate.position.set(0, 1.36, 1.86);
  group.add(teamPlate);

  group.userData.turret = turret;
  group.userData.tankType = "bt7";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createBT7ArtTank({ color = 0x64764e, trim = 0x1d241f, team = "blue" } = {}) {
  const group = createBT7Tank({ color, trim, team });
  group.userData.tankType = "bt7art";

  // Add a visible artillery-style casemate/big gun sleeve over the BT-7 base.
  const bodyMat = makeMat(color, 0.62, 0.14);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const metalMat = makeMat(0x2b302d, 0.54, 0.28);

  const turret = group.userData.turret;
  if (turret) {
    const bigMantlet = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48, 0.34), darkMat);
    bigMantlet.position.set(0, 0.28, -0.92);
    bigMantlet.castShadow = true;
    turret.add(bigMantlet);

    const stubby76 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 2.25, 18), metalMat);
    stubby76.rotation.x = Math.PI / 2;
    stubby76.position.set(0, 0.3, -1.88);
    stubby76.castShadow = true;
    turret.add(stubby76);

    const thickMuzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 18), metalMat);
    thickMuzzle.rotation.x = Math.PI / 2;
    thickMuzzle.position.set(0, 0.3, -3.0);
    thickMuzzle.castShadow = true;
    turret.add(thickMuzzle);

    const turretStowage = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.22, 0.38), bodyMat);
    turretStowage.position.set(0, 0.2, 0.86);
    turretStowage.castShadow = true;
    turret.add(turretStowage);
  }

  return group;
}

function createPz2JTank({ color = 0x596f64, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.6, 0.16);
  const armorMat = makeMat(team === "blue" ? 0x4c6158 : 0x6f4740, 0.66, 0.18);
  const darkMat = makeMat(trim, 0.78, 0.16);
  const trackMat = makeMat(0x070908, 0.92, 0.18);
  const metalMat = makeMat(0x2b302d, 0.52, 0.32);

  // Pz II J: tiny but extremely thick armor, slow, stubby autocannon turret.
  const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.58, 4.05), trackMat);
  lowerHull.position.y = 0.42;
  lowerHull.castShadow = true;
  group.add(lowerHull);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.88, 3.25), bodyMat);
  hull.position.y = 0.98;
  hull.castShadow = true;
  group.add(hull);

  const thickFront = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.72, 0.55), armorMat);
  thickFront.position.set(0, 0.98, -1.88);
  thickFront.castShadow = true;
  group.add(thickFront);

  const lowerPlate = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 0.42), armorMat);
  lowerPlate.position.set(0, 0.55, -1.98);
  lowerPlate.castShadow = true;
  group.add(lowerPlate);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.56, 4.28), trackMat);
    track.position.set(side * 1.46, 0.38, 0);
    track.castShadow = true;
    group.add(track);

    const sideArmor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.68, 3.3), armorMat);
    sideArmor.position.set(side * 1.17, 0.93, 0.02);
    sideArmor.castShadow = true;
    group.add(sideArmor);

    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.12, 16), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.56, 0.34, -1.42 + i * 0.72);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.58, -0.28);
  group.add(turret);

  const turretBody = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.78, 0.72, 22), armorMat);
  turretBody.position.y = 0.2;
  turretBody.castShadow = true;
  turret.add(turretBody);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.26), darkMat);
  mantlet.position.set(0, 0.2, -0.68);
  mantlet.castShadow = true;
  turret.add(mantlet);

  const autocannon = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.35, 12), metalMat);
  autocannon.rotation.x = Math.PI / 2;
  autocannon.position.set(0, 0.2, -1.25);
  autocannon.castShadow = true;
  turret.add(autocannon);

  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.23, 0.15, 16), darkMat);
  cupola.position.set(0.22, 0.64, 0.08);
  cupola.castShadow = true;
  turret.add(cupola);

  const teamPlate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.055, 0.32), new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a }));
  teamPlate.position.set(0, 1.35, 1.35);
  group.add(teamPlate);

  group.userData.turret = turret;
  group.userData.tankType = "pz2j";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createT7CarTank({ color = 0x617f65, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const trackMat = makeMat(0x070908, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.54, 0.28);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.58, 3.55), bodyMat);
  hull.position.y = 0.78;
  hull.castShadow = true;
  group.add(hull);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.34, 0.68), bodyMat);
  nose.position.set(0, 0.7, -1.88);
  nose.rotation.x = -0.22;
  nose.castShadow = true;
  group.add(nose);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 3.85), trackMat);
    track.position.set(side * 1.28, 0.36, 0);
    track.castShadow = true;
    group.add(track);
    for (let i = 0; i < 4; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 14), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.36, 0.32, -1.25 + i * 0.82);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.22, -0.25);
  group.add(turret);

  const turretBody = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 0.52, 18), bodyMat);
  turretBody.position.y = 0.18;
  turretBody.castShadow = true;
  turret.add(turretBody);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.16), darkMat);
  mantlet.position.set(0, 0.18, -0.55);
  mantlet.castShadow = true;
  turret.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.18, 10), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.18, -1.1);
  gun.castShadow = true;
  turret.add(gun);

  const teamPlate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.055, 0.3), new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a }));
  teamPlate.position.set(0, 1.12, 1.35);
  group.add(teamPlate);

  group.userData.turret = turret;
  group.userData.tankType = "t7car";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createPzJg1Tank({ color = 0x6a705d, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const trackMat = makeMat(0x080a09, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.5, 0.3);

  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.46, 3.75), trackMat);
  lower.position.y = 0.38;
  lower.castShadow = true;
  group.add(lower);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.62, 3.25), bodyMat);
  hull.position.y = 0.82;
  hull.castShadow = true;
  group.add(hull);

  const openShield = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.0, 0.18), darkMat);
  openShield.position.set(0, 1.38, -0.55);
  openShield.rotation.x = -0.08;
  openShield.castShadow = true;
  group.add(openShield);

  const leftShield = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 1.55), darkMat);
  leftShield.position.set(-1.1, 1.28, 0.12);
  leftShield.rotation.y = -0.18;
  leftShield.castShadow = true;
  group.add(leftShield);

  const rightShield = leftShield.clone();
  rightShield.position.x = 1.1;
  rightShield.rotation.y = 0.18;
  group.add(rightShield);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 3.95), trackMat);
    track.position.set(side * 1.48, 0.34, 0);
    track.castShadow = true;
    group.add(track);
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.38, -0.48);
  group.add(gunGroup);

  const breech = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.36, 0.45), metalMat);
  breech.castShadow = true;
  gunGroup.add(breech);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 2.75, 16), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.02, -1.55);
  gun.castShadow = true;
  gunGroup.add(gun);

  const teamPlate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.055, 0.32), new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a }));
  teamPlate.position.set(0, 1.12, 1.25);
  group.add(teamPlate);

  group.userData.turret = gunGroup;
  group.userData.fixedGun = true;
  group.userData.gunArc = 0.28;
  group.userData.tankType = "pzjg1";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createMarder2Tank({ color = 0x74765f, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const trackMat = makeMat(0x080a09, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.5, 0.3);

  const lower = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.5, 4.25), trackMat);
  lower.position.y = 0.38;
  lower.castShadow = true;
  group.add(lower);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.68, 3.65), bodyMat);
  hull.position.y = 0.82;
  hull.castShadow = true;
  group.add(hull);

  const engineDeck = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.22, 1.25), darkMat);
  engineDeck.position.set(0, 1.22, 1.15);
  engineDeck.castShadow = true;
  group.add(engineDeck);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 4.45), trackMat);
    track.position.set(side * 1.58, 0.34, 0);
    track.castShadow = true;
    group.add(track);
    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 14), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.66, 0.3, -1.55 + i * 0.78);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.42, -0.58);
  group.add(gunGroup);

  // Tall open fighting compartment, visibly bigger than Pz. Jag. I.
  const frontShield = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.22, 0.18), darkMat);
  frontShield.position.set(0, 0.08, -0.15);
  frontShield.rotation.x = -0.1;
  frontShield.castShadow = true;
  gunGroup.add(frontShield);

  const leftShield = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 1.85), darkMat);
  leftShield.position.set(-1.24, -0.02, 0.58);
  leftShield.rotation.y = -0.16;
  leftShield.castShadow = true;
  gunGroup.add(leftShield);

  const rightShield = leftShield.clone();
  rightShield.position.x = 1.24;
  rightShield.rotation.y = 0.16;
  gunGroup.add(rightShield);

  const breech = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.42, 0.55), metalMat);
  breech.position.set(0, 0.06, -0.08);
  breech.castShadow = true;
  gunGroup.add(breech);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 3.15, 18), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.08, -1.86);
  gun.castShadow = true;
  gunGroup.add(gun);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.28, 16), metalMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.08, -3.35);
  muzzle.castShadow = true;
  gunGroup.add(muzzle);

  group.userData.turret = gunGroup;
  group.userData.fixedGun = true;
  group.userData.gunArc = 0.32;
  group.userData.tankType = "marder2";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createSU76ITank({ color = 0x65775f, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.6, 0.14);
  const weakMat = makeMat(team === "blue" ? 0x536b58 : 0x74463e, 0.7, 0.1);
  const darkMat = makeMat(trim, 0.76, 0.14);
  const trackMat = makeMat(0x080a09, 0.92, 0.18);
  const metalMat = makeMat(0x2c322e, 0.52, 0.28);

  // Bigger enclosed casemate TD.
  const lower = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.55, 4.65), trackMat);
  lower.position.y = 0.42;
  lower.castShadow = true;
  group.add(lower);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.82, 3.9), bodyMat);
  hull.position.y = 0.96;
  hull.castShadow = true;
  group.add(hull);

  const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.72, 0.58), weakMat);
  frontPlate.position.set(0, 1.02, -2.08);
  frontPlate.rotation.x = -0.22;
  frontPlate.castShadow = true;
  group.add(frontPlate);

  const casemate = new THREE.Mesh(new THREE.BoxGeometry(2.34, 1.05, 1.62), bodyMat);
  casemate.position.set(0, 1.58, -0.45);
  casemate.castShadow = true;
  group.add(casemate);

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.58, -1.18);
  group.add(gunGroup);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.42, 0.3), darkMat);
  mantlet.castShadow = true;
  gunGroup.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.13, 2.95, 18), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.02, -1.62);
  gun.castShadow = true;
  gunGroup.add(gun);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.55, 4.85), trackMat);
    track.position.set(side * 1.78, 0.39, 0);
    track.castShadow = true;
    group.add(track);
  }

  group.userData.turret = gunGroup;
  group.userData.fixedGun = true;
  group.userData.gunArc = 0.36;
  group.userData.tankType = "su76i";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createCruiserIVTank({ color = 0x657d66, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const darkMat = makeMat(trim, 0.76, 0.14);
  const trackMat = makeMat(0x080a09, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.52, 0.28);

  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.48, 4.5), trackMat);
  lower.position.y = 0.4;
  lower.castShadow = true;
  group.add(lower);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.72, 3.65), bodyMat);
  hull.position.y = 0.92;
  hull.castShadow = true;
  group.add(hull);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.45, 0.82), bodyMat);
  nose.position.set(0, 0.82, -2.0);
  nose.rotation.x = -0.24;
  nose.castShadow = true;
  group.add(nose);

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.2, 1.25), darkMat);
  rearDeck.position.set(0, 1.24, 1.25);
  rearDeck.castShadow = true;
  group.add(rearDeck);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.52, 4.7), trackMat);
    track.position.set(side * 1.52, 0.37, 0);
    track.castShadow = true;
    group.add(track);
    for (let i = 0; i < 4; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 18), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.62, 0.32, -1.45 + i * 0.98);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.5, -0.22);
  group.add(turret);

  const turretBody = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.72, 1.42), bodyMat);
  turretBody.position.y = 0.16;
  turretBody.castShadow = true;
  turret.add(turretBody);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.22), darkMat);
  mantlet.position.set(0, 0.16, -0.82);
  mantlet.castShadow = true;
  turret.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.095, 2.25, 16), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.18, -1.75);
  gun.castShadow = true;
  turret.add(gun);

  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.16, 16), darkMat);
  cupola.position.set(0.24, 0.62, 0.18);
  cupola.castShadow = true;
  turret.add(cupola);

  group.userData.turret = turret;
  group.userData.tankType = "cruiser4";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createValentineATTank({ color = 0x65725c, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const trackMat = makeMat(0x080a09, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.5, 0.3);

  // Valentine AT: low, awkward casemate TD with thin protection and a long high-pen gun.
  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.5, 4.15), trackMat);
  lower.position.y = 0.38;
  lower.castShadow = true;
  group.add(lower);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.72, 3.45), bodyMat);
  hull.position.y = 0.82;
  hull.castShadow = true;
  group.add(hull);

  const casemate = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.82, 1.35), bodyMat);
  casemate.position.set(0, 1.34, -0.55);
  casemate.castShadow = true;
  group.add(casemate);

  const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.58, 0.28), darkMat);
  frontPlate.position.set(0, 1.34, -1.28);
  frontPlate.castShadow = true;
  group.add(frontPlate);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 4.35), trackMat);
    track.position.set(side * 1.48, 0.34, 0);
    track.castShadow = true;
    group.add(track);
    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 14), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.56, 0.3, -1.45 + i * 0.72);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.34, -1.16);
  group.add(gunGroup);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.24), darkMat);
  mantlet.castShadow = true;
  gunGroup.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.105, 3.1, 16), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.02, -1.72);
  gun.castShadow = true;
  gunGroup.add(gun);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.22, 14), metalMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.02, -3.2);
  muzzle.castShadow = true;
  gunGroup.add(muzzle);

  group.userData.turret = gunGroup;
  group.userData.fixedGun = true;
  group.userData.gunArc = 0.28;
  group.userData.tankType = "valentineat";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createT82Tank({ color = 0x69745c, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();
  const bodyMat = makeMat(color, 0.62, 0.12);
  const darkMat = makeMat(trim, 0.78, 0.12);
  const trackMat = makeMat(0x080a09, 0.92, 0.16);
  const metalMat = makeMat(0x2b302d, 0.5, 0.3);

  // T82: small open-top US derp TD with a big short 75mm HE gun.
  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.45, 3.65), trackMat);
  lower.position.y = 0.36;
  lower.castShadow = true;
  group.add(lower);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.58, 3.05), bodyMat);
  hull.position.y = 0.76;
  hull.castShadow = true;
  group.add(hull);

  const fightingBox = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.72, 1.25), darkMat);
  fightingBox.position.set(0, 1.18, -0.4);
  fightingBox.castShadow = true;
  group.add(fightingBox);

  for (const side of [-1, 1]) {
    const track = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 3.85), trackMat);
    track.position.set(side * 1.32, 0.32, 0);
    track.castShadow = true;
    group.add(track);
    for (let i = 0; i < 4; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 14), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.4, 0.28, -1.18 + i * 0.78);
      wheel.castShadow = true;
      group.add(wheel);
    }
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.2, -0.92);
  group.add(gunGroup);

  const breech = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.42, 0.5), metalMat);
  breech.castShadow = true;
  gunGroup.add(breech);

  const stubby75 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 1.95, 18), metalMat);
  stubby75.rotation.x = Math.PI / 2;
  stubby75.position.set(0, 0.02, -1.2);
  stubby75.castShadow = true;
  gunGroup.add(stubby75);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 18), metalMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.02, -2.15);
  muzzle.castShadow = true;
  gunGroup.add(muzzle);

  group.userData.turret = gunGroup;
  group.userData.fixedGun = true;
  group.userData.gunArc = 0.36;
  group.userData.tankType = "t82";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);
  return group;
}

function createM3StuartTank({ color = 0x5e8b68, trim = 0x1d241f, team = "blue" } = {}) {
  const group = new THREE.Group();

  const bodyMat = makeMat(color, 0.6, 0.14);
  const weakMat = makeMat(team === "blue" ? 0x4f7659 : 0x805044, 0.68, 0.12);
  const darkMat = makeMat(trim, 0.76, 0.14);
  const trackMat = makeMat(0x0b0d0c, 0.92, 0.18);
  const rubberMat = makeMat(0x060707, 0.9, 0.08);
  const metalMat = makeMat(0x2c312f, 0.52, 0.28);
  const rivetMat = makeMat(0x1b1e1d, 0.45, 0.22);
  const seamMat = makeMat(0x070807, 0.82, 0.08);

  // M3 Stuart-inspired silhouette: taller hull, rounded turret, prominent front housing.
  const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.52, 4.55), trackMat);
  lowerHull.position.y = 0.42;
  lowerHull.castShadow = true;
  group.add(lowerHull);

  const upperHull = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.86, 3.65), bodyMat);
  upperHull.position.y = 1.0;
  upperHull.castShadow = true;
  group.add(upperHull);

  const transmissionNose = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.62, 0.88), weakMat);
  transmissionNose.position.set(0, 0.78, -2.04);
  transmissionNose.rotation.x = -0.18;
  transmissionNose.castShadow = true;
  group.add(transmissionNose);

  const upperFront = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.38, 0.34), bodyMat);
  upperFront.position.set(0, 1.18, -1.72);
  upperFront.castShadow = true;
  group.add(upperFront);

  const frontSeam = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.055, 0.08), seamMat);
  frontSeam.position.set(0, 0.98, -1.95);
  frontSeam.castShadow = true;
  group.add(frontSeam);

  const driverHatch = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.18, 0.08), darkMat);
  driverHatch.position.set(-0.48, 1.28, -1.91);
  driverHatch.castShadow = true;
  group.add(driverHatch);

  const hullMgBall = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), darkMat);
  hullMgBall.position.set(0.52, 1.1, -1.91);
  hullMgBall.scale.z = 0.45;
  hullMgBall.castShadow = true;
  group.add(hullMgBall);

  const hullMG = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.72, 10), metalMat);
  hullMG.rotation.x = Math.PI / 2;
  hullMG.position.set(0.52, 1.1, -2.28);
  hullMG.castShadow = true;
  group.add(hullMG);

  for (const side of [-1, 1]) {
    const sponson = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 4.18), bodyMat);
    sponson.position.set(side * 1.38, 0.96, 0.04);
    sponson.castShadow = true;
    group.add(sponson);

    const fender = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 4.9), darkMat);
    fender.position.set(side * 1.58, 0.86, 0);
    fender.castShadow = true;
    group.add(fender);
  }

  const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.18, 1.25), darkMat);
  rearDeck.position.set(0, 1.28, 1.42);
  rearDeck.castShadow = true;
  group.add(rearDeck);

  const leftTrack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.58, 4.95), rubberMat);
  leftTrack.position.set(-1.66, 0.4, 0);
  leftTrack.castShadow = true;
  group.add(leftTrack);

  const rightTrack = leftTrack.clone();
  rightTrack.position.x = 1.66;
  group.add(rightTrack);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 18), metalMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.78, 0.32, -1.72 + i * 0.86);
      wheel.castShadow = true;
      group.add(wheel);

      const bogie = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.55), darkMat);
      bogie.position.set(side * 1.73, 0.52, -1.72 + i * 0.86);
      bogie.castShadow = true;
      group.add(bogie);
    }

    for (let i = 0; i < 2; i++) {
      const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 12), metalMat);
      roller.rotation.z = Math.PI / 2;
      roller.position.set(side * 1.75, 0.82, -0.78 + i * 1.5);
      roller.castShadow = true;
      group.add(roller);
    }
  }

  const turret = new THREE.Group();
  turret.position.set(0.08, 1.66, -0.2);
  group.add(turret);

  const turretBase = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 1.0, 0.24, 24), darkMat);
  turretBase.castShadow = true;
  turret.add(turretBase);

  const turretBody = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.92, 0.82, 24), bodyMat);
  turretBody.position.y = 0.33;
  turretBody.scale.z = 1.08;
  turretBody.castShadow = true;
  turret.add(turretBody);

  const turretRear = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.42), bodyMat);
  turretRear.position.set(0, 0.31, 0.62);
  turretRear.castShadow = true;
  turret.add(turretRear);

  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.22), darkMat);
  mantlet.position.set(0, 0.28, -0.82);
  mantlet.castShadow = true;
  turret.add(mantlet);

  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.45, 16), metalMat);
  gun.rotation.x = Math.PI / 2;
  gun.position.set(0, 0.3, -1.9);
  gun.castShadow = true;
  turret.add(gun);

  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 14), metalMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.3, -3.05);
  muzzle.castShadow = true;
  turret.add(muzzle);

  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.18, 18), darkMat);
  cupola.position.set(0.2, 0.86, 0.08);
  cupola.castShadow = true;
  turret.add(cupola);

  const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.34), metalMat);
  hatch.position.set(-0.24, 0.83, 0.18);
  hatch.rotation.y = -0.25;
  hatch.castShadow = true;
  turret.add(hatch);

  for (const x of [-0.48, 0.48]) {
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.55, 12), metalMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(x, 1.18, 2.03);
    exhaust.castShadow = true;
    group.add(exhaust);
  }

  const rivetPositions = [
    [-0.98, 1.14, -1.84], [0.98, 1.14, -1.84], [-1.22, 0.92, -0.6], [1.22, 0.92, -0.6],
    [-1.22, 0.92, 0.82], [1.22, 0.92, 0.82], [-0.42, 1.86, -0.24], [0.42, 1.86, -0.24],
    [-0.98, 1.2, 1.65], [0.98, 1.2, 1.65],
  ];

  for (const [x, y, z] of rivetPositions) {
    const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), rivetMat);
    rivet.position.set(x, y, z);
    rivet.castShadow = true;
    group.add(rivet);
  }

  const teamPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.06, 0.34),
    new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a })
  );
  teamPlate.position.set(0, 1.35, 1.75);
  group.add(teamPlate);

  group.userData.turret = turret;
  group.userData.tankType = "m3stuart";
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);

  return group;
}

function createM5StuartTank({ color = 0x668765, trim = 0x1d241f, team = "blue" } = {}) {
  const group = createM3StuartTank({ color, trim, team });
  group.userData.tankType = "m5stuart";

  const bodyMat = makeMat(color, 0.58, 0.16);
  const darkMat = makeMat(trim, 0.76, 0.14);
  const metalMat = makeMat(0x2c312f, 0.5, 0.3);

  // M5 Stuart cues: cleaner welded glacis, slightly larger turret/bustle, longer 37 mm gun.
  const upperGlacis = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.34, 0.72), bodyMat);
  upperGlacis.position.set(0, 1.23, -1.68);
  upperGlacis.rotation.x = -0.32;
  upperGlacis.castShadow = true;
  group.add(upperGlacis);

  const transmissionCover = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.34, 0.55), darkMat);
  transmissionCover.position.set(0, 0.68, -2.24);
  transmissionCover.rotation.x = -0.12;
  transmissionCover.castShadow = true;
  group.add(transmissionCover);

  for (const side of [-1, 1]) {
    const longFender = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 5.25), darkMat);
    longFender.position.set(side * 1.64, 0.93, 0.05);
    longFender.castShadow = true;
    group.add(longFender);
  }

  const turret = group.userData.turret;
  if (turret) {
    const bustle = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.38, 0.58), bodyMat);
    bustle.position.set(0, 0.28, 0.78);
    bustle.castShadow = true;
    turret.add(bustle);

    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.38, 0.24), darkMat);
    shield.position.set(0, 0.3, -0.88);
    shield.castShadow = true;
    turret.add(shield);

    const longGun = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 2.72, 16), metalMat);
    longGun.rotation.x = Math.PI / 2;
    longGun.position.set(0, 0.3, -2.05);
    longGun.castShadow = true;
    turret.add(longGun);

    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.22, 14), metalMat);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, 0.3, -3.35);
    muzzle.castShadow = true;
    turret.add(muzzle);
  }

  return group;
}

function createHealthBar(team) {
  const root = new THREE.Group();
  root.position.y = 2.55;

  const back = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.15, 0.08), new THREE.MeshBasicMaterial({ color: 0x211d1d }));
  root.add(back);

  const fill = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.09), new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x65d7ff : 0xff6a5f }));
  fill.position.z = 0.01;
  root.add(fill);

  return { root, fill, team };
}

function updateHealthBar(bar, health, maxHealth, camera) {
  if (!bar) return;
  const pct = clamp(health / maxHealth, 0, 1);
  bar.fill.scale.x = pct;
  bar.fill.position.x = -1.1 + 1.1 * pct;
  bar.fill.material.color.setHex(pct > 0.45 ? (bar.team === "blue" ? 0x65d7ff : 0xff6a5f) : 0xffd166);
  bar.root.visible = health > 0;
  bar.root.lookAt(camera.position);
}

function createAimMarker() {
  const group = new THREE.Group();

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.55, 0.78, 40),
    new THREE.MeshBasicMaterial({ color: 0xe9ffe9, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  group.add(ring);

  const landingDisk = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 30),
    new THREE.MeshBasicMaterial({ color: 0xffff9d, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
  );
  landingDisk.rotation.x = -Math.PI / 2;
  landingDisk.position.y = 0.07;
  group.add(landingDisk);

  const lineMat = new THREE.MeshBasicMaterial({ color: 0xe9ffe9, transparent: true, opacity: 0.52 });
  const h = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.035, 0.035), lineMat);
  h.position.y = 0.085;
  group.add(h);

  const v = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 1.65), lineMat);
  v.position.y = 0.086;
  group.add(v);

  return group;
}

function createAudioEngine() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  const ctx = new AudioContextClass();
  const master = ctx.createGain();
  master.gain.value = 0.24;
  master.connect(ctx.destination);

  function tone(freq, duration, type = "sine", gainValue = 0.18, when = 0, destination = master) {
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(gainValue, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(destination);
    osc.start(t);
    osc.stop(t + duration + 0.03);
  }

  function noise(duration, gainValue = 0.18, lowpass = 1200, when = 0) {
    const t = ctx.currentTime + when;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(lowpass, t);
    gain.gain.setValueAtTime(gainValue, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    source.buffer = buffer;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    source.start(t);
    source.stop(t + duration);
  }

  function play(kind, tankType = "pz35t") {
    if (ctx.state === "suspended") ctx.resume();
    if (kind === "fire") {
      const stats = TANK_TYPES[tankType] || TANK_TYPES.pz35t;
      const role = getTankMeta(tankType).role.toLowerCase();
      const isAuto = stats.clipSize > 1 && stats.intraClip < 0.25;
      const isHE = stats.shellType === "he";
      const isTD = role.includes("td") || role.includes("destroyer");
      const power = clamp(stats.shellDamageMultiplier || 1, 0.25, 3.8);

      if (isAuto) {
        // small autocannon: sharper snap, lighter bass
        noise(0.07, 0.2, 2600, 0.008);
        noise(0.035, 0.12, 4600, 0.006);
        tone(145, 0.12, "square", 0.08);
        tone(72, 0.16, "sine", 0.08);
      } else if (isHE) {
        // derp / howitzer: deep bloom and slower blast
        noise(0.34, 0.56, 420);
        noise(0.11, 0.24, 1200, 0.02);
        tone(34, 0.58, "sine", 0.32);
        tone(66, 0.22, "sawtooth", 0.14, 0.04);
      } else if (isTD || power > 2.6) {
        // high-velocity TD gun: hard crack plus strong low pressure
        noise(0.18, 0.42, 650);
        noise(0.065, 0.18, 3800, 0.01);
        tone(46, 0.38, "sawtooth", 0.22);
        tone(30, 0.5, "sine", 0.3);
      } else {
        // normal tank gun
        noise(0.18, 0.42, 620);
        noise(0.05, 0.18, 2300, 0.012);
        tone(58, 0.3, "sawtooth", 0.16);
        tone(36, 0.42, "sine", 0.22);
      }
    } else if (kind === "impact") {
      noise(0.11, 0.18, 1800);
      noise(0.045, 0.1, 4200);
      tone(105, 0.12, "triangle", 0.06);
    } else if (kind === "explode") {
      noise(0.46, 0.5, 430);
      noise(0.12, 0.22, 1300, 0.02);
      tone(42, 0.52, "sine", 0.28);
      tone(78, 0.2, "sawtooth", 0.12, 0.04);
    } else if (kind === "ricochet") {
      tone(1250, 0.08, "square", 0.08);
      tone(1850, 0.14, "triangle", 0.05, 0.035);
      noise(0.04, 0.07, 5000, 0.02);
    } else if (kind === "blocked") {
      tone(145, 0.18, "square", 0.08);
      noise(0.1, 0.14, 800);
      noise(0.035, 0.06, 2400, 0.02);
    } else if (kind === "respawn") {
      tone(330, 0.12, "triangle", 0.07);
      tone(520, 0.14, "triangle", 0.06, 0.09);
    }
  }

  return { ctx, play };
}

function playSound(state, kind, tankType = "pz35t") {
  try {
    if (!state.audio) state.audio = createAudioEngine();
    state.audio?.play(kind, tankType);
  } catch {
    // Sound is optional; keep gameplay running even if the browser blocks audio.
  }
}

function createScorePopup(scene, position, text, color = "#fff59d") {
  const canvas = document.createElement("canvas");
  canvas.width = 560;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "bold 42px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 8;
  ctx.strokeStyle = "rgba(0,0,0,0.75)";
  ctx.strokeText(text, 280, 80);
  ctx.fillStyle = color;
  ctx.fillText(text, 280, 80);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 1 });
  const sprite = new THREE.Sprite(material);
  sprite.position.copy(position);
  sprite.position.y = 3.3;
  sprite.scale.set(6.4, 2.2, 1);
  scene.add(sprite);
  return { sprite, texture, material, age: 0 };
}

function buildBattlefield(scene) {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE),
    new THREE.MeshStandardMaterial({ color: 0x3f6740, roughness: 0.98, metalness: 0.01 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const cover = [];

  // Open field map: fewer objects, no hard cover in the exact center, and no city blocks.
  const patchMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x426b3e, roughness: 0.98 }),
    new THREE.MeshStandardMaterial({ color: 0x2f5133, roughness: 0.98 }),
    new THREE.MeshStandardMaterial({ color: 0x4d633d, roughness: 0.98 }),
  ];
  const patches = [
    [-52, -44, 42, 28, 0.14, 0], [54, -46, 44, 28, -0.18, 1],
    [-58, 34, 42, 32, -0.12, 2], [52, 42, 46, 30, 0.18, 0],
    [0, 58, 58, 24, -0.12, 2], [0, -58, 58, 24, 0.12, 1],
  ];
  for (const [x, z, w, d, rot, matIndex] of patches) {
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(w, d), patchMaterials[matIndex]);
    patch.rotation.x = -Math.PI / 2;
    patch.rotation.z = rot;
    patch.position.set(x, 0.013 + matIndex * 0.002, z);
    patch.receiveShadow = true;
    scene.add(patch);
  }

  const wallMat = makeMat(0x1f3127, 0.85, 0.04);
  for (const [x, z, w, d] of [
    [0, -HALF_WORLD, WORLD_SIZE, 0.9],
    [0, HALF_WORLD, WORLD_SIZE, 0.9],
    [-HALF_WORLD, 0, 0.9, WORLD_SIZE],
    [HALF_WORLD, 0, 0.9, WORLD_SIZE],
  ]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 0.85, d), wallMat);
    wall.position.set(x, 0.42, z);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);
  }

  // Low ridges placed on flanks only. They are sparse and visibly match their collision.
  const ridgeMat = makeMat(0x536b49, 0.98, 0.02);
  const ridges = [
    [-58, -46, 26, 0.9, 0.2], [-55, 34, 28, 0.9, -0.22],
    [58, -32, 26, 0.9, 0.28], [56, 44, 30, 0.9, -0.24],
  ];
  for (const [x, z, w, h, rot] of ridges) {
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1.8), ridgeMat);
    ridge.position.set(x, h / 2, z);
    ridge.rotation.y = rot;
    ridge.castShadow = true;
    ridge.receiveShadow = true;
    scene.add(ridge);
    cover.push({ mesh: ridge, radius: Math.max(3, w * 0.3), type: "ridge" });
  }

  // Scattered rock clusters, deliberately away from the exact middle lane.
  const rockMat = makeMat(0x70695d, 0.96, 0.02);
  const rockClusters = [
    [-70, -18], [-66, 56], [-32, -62], [-28, 30],
    [30, -56], [32, 34], [68, -50], [70, 12], [58, 58],
  ];
  for (const [cx, cz] of rockClusters) {
    const count = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), rockMat);
      rock.position.set(cx + rand(-3, 3), 0.65, cz + rand(-3, 3));
      rock.scale.set(rand(0.95, 1.65), rand(0.65, 1.2), rand(0.95, 1.8));
      rock.rotation.set(rand(0, 1), rand(0, Math.PI), rand(0, 1));
      rock.castShadow = true;
      rock.receiveShadow = true;
      scene.add(rock);
      cover.push({ mesh: rock, radius: 1.2, type: "rock" });
    }
  }

  // A few obvious wrecks as cover, not in the central crossing.
  const wreckMat = makeMat(0x2c302c, 0.85, 0.2);
  const wrecks = [[-46, -8, 0.5], [46, 18, -0.4], [-22, 56, 0.9], [24, -56, -0.8]];
  for (const [x, z, rot] of wrecks) {
    const wreck = new THREE.Group();
    wreck.position.set(x, 0, z);
    wreck.rotation.y = rot;

    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.7, 3.8), wreckMat);
    hull.position.y = 0.5;
    hull.castShadow = true;
    wreck.add(hull);

    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.86, 0.5, 16), wreckMat);
    turret.position.set(0.35, 1.05, -0.25);
    turret.rotation.y = 1.2;
    turret.castShadow = true;
    wreck.add(turret);

    scene.add(wreck);
    cover.push({ mesh: hull, radius: 1.8, type: "wreck" });
  }

  // Small battlefield details are visual only and never added to collision.
  const grassMat = makeMat(0x274c28, 0.98, 0.01);
  for (let i = 0; i < 46; i++) {
    const grass = new THREE.Mesh(new THREE.ConeGeometry(rand(0.18, 0.34), rand(0.45, 0.9), 5), grassMat);
    grass.position.set(rand(-84, 84), 0.22, rand(-84, 84));
    grass.rotation.y = rand(0, Math.PI * 2);
    grass.scale.x = rand(0.6, 1.4);
    grass.scale.z = rand(0.6, 1.4);
    grass.castShadow = false;
    grass.receiveShadow = true;
    scene.add(grass);
  }

  const trackMarkMat = new THREE.MeshBasicMaterial({ color: 0x263420, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
  for (const [x, z, rot, len] of [[-28, 20, 0.18, 30], [34, -24, -0.24, 34], [0, 4, 0.04, 46], [-44, -42, -0.5, 20], [50, 42, 0.45, 22]]) {
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(1.1, len), trackMarkMat);
    mark.position.set(x, 0.018, z);
    mark.rotation.x = -Math.PI / 2;
    mark.rotation.z = rot;
    scene.add(mark);
  }

  // Trees are visual only and never added to cover collision.
  const trunkMat = makeMat(0x3a261b, 0.9, 0.02);
  const leafMat = makeMat(0x274b2b, 0.95, 0.02);
  for (let i = 0; i < 28; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * rand(70, 82);
    const z = rand(-74, 74);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 1.25, 8), trunkMat);
    trunk.position.set(x, 0.62, z);
    trunk.castShadow = true;
    scene.add(trunk);

    const leaves = new THREE.Mesh(new THREE.ConeGeometry(rand(0.65, 1.0), rand(1.4, 2.1), 10), leafMat);
    leaves.position.set(x, 1.7, z);
    leaves.castShadow = true;
    scene.add(leaves);
  }

  addBaseMarker(scene, "blue", new THREE.Vector3(0, 0.03, 74));
  addBaseMarker(scene, "red", new THREE.Vector3(0, 0.03, -74));

  return cover;
}

function addBaseMarker(scene, team, position) {
  const group = new THREE.Group();
  group.position.copy(position);

  const color = team === "blue" ? 0x3ebcff : 0xff554d;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(6.3, 7.1, 60),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  group.add(ring);

  const disk = new THREE.Mesh(
    new THREE.CircleGeometry(5.5, 48),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.08, side: THREE.DoubleSide })
  );
  disk.rotation.x = -Math.PI / 2;
  disk.position.y = 0.005;
  group.add(disk);

  scene.add(group);
}

function pointNearCoverBounds(position, mesh, padding = 1.45) {
  if (!mesh.geometry) return false;
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();

  const box = mesh.geometry.boundingBox.clone();
  box.min.x -= padding;
  box.max.x += padding;
  box.min.z -= padding;
  box.max.z += padding;
  // Ignore height for driving collision, but keep the local box footprint accurate.

  mesh.updateMatrixWorld(true);
  const inverse = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
  const local = position.clone().applyMatrix4(inverse);
  return local.x >= box.min.x && local.x <= box.max.x && local.z >= box.min.z && local.z <= box.max.z;
}

function isBlocked(position, cover, radius = 1.0) {
  if (Math.abs(position.x) > HALF_WORLD - 2 || Math.abs(position.z) > HALF_WORLD - 2) return true;
  for (const item of cover) {
    // Tanks can drive over/around low ridges. Only obvious hard objects block movement.
    if (item.type === "ridge") continue;

    // Keep collision close to the visible model so there are no invisible wall bubbles.
    let padding = 0.28;
    if (item.type === "rock") padding = 0.35;
    if (item.type === "wreck") padding = 0.45;
    if (item.type === "ruin") padding = 0.35;

    if (pointNearCoverBounds(position, item.mesh, padding)) return true;
  }
  return false;
}

function avoidanceVector(position, cover, strength = 1) {
  const avoid = new THREE.Vector3();
  for (const item of cover) {
    const dx = position.x - item.mesh.position.x;
    const dz = position.z - item.mesh.position.z;
    const dist = Math.max(0.001, Math.hypot(dx, dz));
    const radius = item.radius + 5.2;
    if (dist < radius) {
      const force = ((radius - dist) / radius) * strength;
      avoid.x += (dx / dist) * force;
      avoid.z += (dz / dist) * force;
    }
  }

  const margin = 8;
  if (position.x < -HALF_WORLD + margin) avoid.x += strength * 1.2;
  if (position.x > HALF_WORLD - margin) avoid.x -= strength * 1.2;
  if (position.z < -HALF_WORLD + margin) avoid.z += strength * 1.2;
  if (position.z > HALF_WORLD - margin) avoid.z -= strength * 1.2;

  return avoid;
}

function lineBlockedByCover(a, b, cover, padding = 0.35) {
  const segment = new THREE.Line3(a, b);
  const closest = new THREE.Vector3();
  for (const item of cover) {
    segment.closestPointToPoint(item.mesh.position, true, closest);
    if (closest.distanceTo(item.mesh.position) < item.radius + padding) return true;
  }
  return false;
}

function segmentIntersectsLocalBox(startWorld, endWorld, mesh, padding = 0.08) {
  if (!mesh.geometry) return false;
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();

  const box = mesh.geometry.boundingBox.clone();
  box.min.addScalar(-padding);
  box.max.addScalar(padding);

  mesh.updateMatrixWorld(true);
  const inverse = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
  const start = startWorld.clone().applyMatrix4(inverse);
  const end = endWorld.clone().applyMatrix4(inverse);
  const dir = end.clone().sub(start);

  let tMin = 0;
  let tMax = 1;
  for (const axis of ["x", "y", "z"]) {
    const d = dir[axis];
    const s = start[axis];
    if (Math.abs(d) < 0.000001) {
      if (s < box.min[axis] || s > box.max[axis]) return false;
      continue;
    }

    let t1 = (box.min[axis] - s) / d;
    let t2 = (box.max[axis] - s) / d;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }

    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return false;
  }

  return tMax >= 0 && tMin <= 1;
}

function shellHitsCover(prev, next, cover) {
  for (const item of cover) {
    // Use actual mesh bounds for shells. The larger radius values are only for AI/pathing.
    if (segmentIntersectsLocalBox(prev, next, item.mesh, item.type === "rock" ? 0.02 : 0.04)) return true;
  }
  return false;
}

function createBullet(scene, position, rotation, team, targetPoint = null, ownerId = null, isPlayerShot = false, tankType = "pz35t", ownerName = "Unknown tank") {
  const tankStats = TANK_TYPES[tankType] || TANK_TYPES.pz35t;
  const isRed = team === "red";
  const mat = new THREE.MeshStandardMaterial({
    color: isRed ? 0xff8b42 : 0xffef8a,
    emissive: isRed ? 0xff4200 : 0xddbd31,
    emissiveIntensity: 1.25,
    roughness: 0.25,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(tankStats.shellType === "he" ? 0.18 : 0.11, 12, 12), mat);
  const horizontalDirection = forwardFromRotation(rotation).normalize();
  mesh.position.copy(position).add(horizontalDirection.clone().multiplyScalar(3.15));
  mesh.position.y = 1.68;
  mesh.castShadow = true;
  scene.add(mesh);

  const roleMeta = getTankMeta(tankType).role;
  const tdVelocityBonus = (roleMeta.includes("TD") || roleMeta.includes("destroyer")) ? 1.5 : 1;
  let velocity = horizontalDirection.multiplyScalar(SHELL_SPEED * (tankStats.shellSpeedMultiplier ?? 1) * tdVelocityBonus);
  if (targetPoint) {
    const shellSpeed = SHELL_SPEED * (tankStats.shellSpeedMultiplier ?? 1) * tdVelocityBonus;
    const flatDistanceToTarget = Math.max(8, flatDistance(mesh.position, targetPoint));
    const travelTime = flatDistanceToTarget / shellSpeed;
    const targetY = clamp(targetPoint.y ?? 0.08, 0.05, 2.0);
    const verticalVelocity = (targetY - mesh.position.y + 0.5 * SHELL_GRAVITY * travelTime * travelTime) / travelTime;
    velocity.y = clamp(verticalVelocity, -4.5, 18.5);
  } else {
    velocity.y = 1.0;
  }

  return {
    mesh,
    previousPosition: mesh.position.clone(),
    velocity,
    team,
    age: 0,
    penetration: rand(tankStats.penMin, tankStats.penMax),
    distanceTraveled: 0,
    damageMultiplier: tankStats.shellDamageMultiplier,
    shellType: tankStats.shellType || "ap",
    splashRadius: tankStats.splashRadius || 0,
    ricocheted: false,
    ignoreId: null,
    ignoreTime: 0,
    ownerId,
    isPlayerShot,
    ownerName,
  };
}

function intersectSegmentTank(prevWorld, nextWorld, unit) {
  unit.mesh.updateMatrixWorld(true);
  const inverse = new THREE.Matrix4().copy(unit.mesh.matrixWorld).invert();
  const start = prevWorld.clone().applyMatrix4(inverse);
  const end = nextWorld.clone().applyMatrix4(inverse);
  const dir = end.clone().sub(start);

  const min = new THREE.Vector3(-2.18, 0.08, -2.55);
  const max = new THREE.Vector3(2.18, 2.2, 2.35);
  let tMin = 0;
  let tMax = 1;
  let hitNormal = new THREE.Vector3(0, 0, 1);

  const axes = ["x", "y", "z"];
  for (const axis of axes) {
    const d = dir[axis];
    const s = start[axis];
    if (Math.abs(d) < 0.000001) {
      if (s < min[axis] || s > max[axis]) return null;
      continue;
    }

    let t1 = (min[axis] - s) / d;
    let t2 = (max[axis] - s) / d;
    const normal1 = new THREE.Vector3();
    const normal2 = new THREE.Vector3();
    normal1[axis] = -1;
    normal2[axis] = 1;

    let nearNormal = normal1;
    if (t1 > t2) {
      const tempT = t1;
      t1 = t2;
      t2 = tempT;
      nearNormal = normal2;
    }

    if (t1 > tMin) {
      tMin = t1;
      hitNormal = nearNormal.clone();
    }
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  if (tMin < 0 || tMin > 1) return null;
  const localPoint = start.clone().add(dir.multiplyScalar(tMin));
  const worldPoint = localPoint.clone().applyMatrix4(unit.mesh.matrixWorld);
  const worldNormal = hitNormal.clone().transformDirection(unit.mesh.matrixWorld).normalize();

  return { t: tMin, localPoint, worldPoint, normalLocal: hitNormal, normalWorld: worldNormal };
}

function resolveArmorHit(bullet, unit, hit) {
  const inverse = new THREE.Matrix4().copy(unit.mesh.matrixWorld).invert();
  const localDir = bullet.velocity.clone().normalize().transformDirection(inverse).normalize();
  const n = hit.normalLocal.clone().normalize();
  const normalFactor = clamp(localDir.dot(n.clone().multiplyScalar(-1)), 0.08, 1);
  const currentPen = Math.max(0, bullet.penetration - bullet.distanceTraveled * PEN_LOSS_PER_UNIT);

  const turretHit = hit.localPoint.y > 1.22 && Math.abs(hit.localPoint.x) < 1.18 && hit.localPoint.z > -1.28 && hit.localPoint.z < 0.95;
  const lowerHit = hit.localPoint.y < 0.9;
  const upperHit = hit.localPoint.y >= 0.9 && hit.localPoint.y < 1.25;

  let surface = "side";
  let armor = 56;

  if (turretHit) {
    if (n.z < -0.5) {
      surface = "turret front";
      armor = 82;
    } else if (n.z > 0.5) {
      surface = "turret rear";
      armor = 38;
    } else if (Math.abs(n.x) > 0.5) {
      surface = "turret side";
      armor = 58;
    } else {
      surface = "turret roof";
      armor = 20;
    }
  } else if (n.z < -0.5) {
    if (lowerHit) {
      surface = "lower front";
      armor = 72;
    } else {
      surface = "upper front";
      armor = 92;
    }
  } else if (n.z > 0.5) {
    surface = lowerHit ? "lower rear" : "rear";
    armor = lowerHit ? 28 : 30;
  } else if (Math.abs(n.x) > 0.5) {
    if (lowerHit) {
      surface = "lower side";
      armor = 42;
    } else if (upperHit) {
      surface = "upper side";
      armor = 56;
    } else {
      surface = "side superstructure";
      armor = 52;
    }
  } else if (n.y > 0.5) {
    surface = "roof";
    armor = 20;
  }

  // Hetzer is a low sloped casemate. Because the gameplay hitbox is box-based,
  // frontal shots can otherwise register as roof hits too often. Reclassify the
  // front half of the upper box as sloped frontal armor instead of roof.
  if (unit.tankType === "hetzer") {
    const frontHalf = hit.localPoint.z < -0.25;
    const casemateHeight = hit.localPoint.y > 0.55 && hit.localPoint.y < 1.95;
    if (frontHalf && casemateHeight) {
      if (hit.localPoint.y < 0.9) {
        surface = "hetzer lower front";
        armor = 106;
      } else {
        surface = "hetzer sloped front";
        armor = 160;
      }
    } else if (frontHalf && surface === "roof") {
      surface = "hetzer sloped front";
      armor = 160;
    } else if (surface.includes("side")) {
      armor = 44;
    } else if (surface.includes("rear")) {
      armor = 28;
    }
  }

  armor *= TANK_TYPES[unit.tankType]?.armorMultiplier ?? 1;
  const effectiveArmor = armor / clamp(normalFactor, 0.2, 1);
  const isWeakPlate = surface.includes("lower") || surface.includes("rear") || surface.includes("roof");
  const ricochetChance = bullet.shellType !== "he" && !bullet.ricocheted && !isWeakPlate
    ? normalFactor < 0.32 ? 0.82 : normalFactor < 0.46 ? 0.34 : 0
    : 0;

  if (Math.random() < ricochetChance) {
    return { type: "ricochet", surface, normalFactor, effectiveArmor, currentPen };
  }

  if (bullet.shellType === "he") {
    if (currentPen >= effectiveArmor) {
      const overmatch = currentPen - effectiveArmor;
      const heScale = bullet.damageMultiplier ?? 1;
      const damage = Math.round(clamp((72 + overmatch * 0.95) * heScale, 45 * heScale, 165 * heScale));
      return { type: "penetrated", surface: `HE pen ${surface}`, damage, normalFactor, effectiveArmor, currentPen };
    }

    const splashPower = (bullet.splashRadius || 3.5) * 15 * (bullet.damageMultiplier ?? 1);
    const splashDamage = Math.round(clamp(splashPower - effectiveArmor * 0.52, 0, 58));
    return { type: "blocked", surface: `HE ${surface}`, splashDamage, normalFactor, effectiveArmor, currentPen };
  }

  if (currentPen < effectiveArmor) {
    return { type: "blocked", surface, normalFactor, effectiveArmor, currentPen };
  }

  const overmatch = currentPen - effectiveArmor;
  let damage = (22 + overmatch * 0.5) * (bullet.damageMultiplier ?? 1);
  if (surface.includes("rear")) damage += 22;
  if (surface.includes("lower side")) damage += 13;
  else if (surface.includes("upper side")) damage += 7;
  if (surface.includes("lower front")) damage += 8;
  if (surface.includes("roof")) damage += 26;
  if (surface.includes("turret")) damage *= 0.9;
  if (bullet.ricocheted) damage *= 0.5;
  const damageScale = bullet.damageMultiplier ?? 1;
  damage = Math.round(clamp(damage, Math.max(4, 16 * damageScale), 76 * damageScale));

  // Rare overpenetration: very high-pen AP can pass through thin armor,
  // deal normal damage, lose energy, and keep flying.
  const overpenRatio = currentPen / Math.max(1, effectiveArmor);
  const thinTarget = effectiveArmor < 78;
  const enoughExitPen = currentPen > effectiveArmor * 2.15 + 12;
  // If a non-HE shell clearly has enough penetration to enter and exit thin armor,
  // it overpens. No random fail after the physics check.
  const overpen = bullet.shellType !== "he" && !bullet.ricocheted && thinTarget && enoughExitPen && overpenRatio > 2.15;

  return { type: "penetrated", surface, damage, normalFactor, effectiveArmor, currentPen, overpen };
}

function createMuzzleFlash(scene, position, direction, size = 1) {
  const group = new THREE.Group();
  const flashMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.95, depthWrite: false });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.18 * size, 10, 10), flashMat);
  group.add(core);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24 * size, 0.9 * size, 8), flashMat.clone());
  cone.rotation.x = Math.PI / 2;
  cone.position.z = -0.35 * size;
  group.add(cone);
  group.position.copy(position);
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), direction.clone().normalize());
  group.userData.life = 0.07;
  group.userData.maxLife = 0.07;
  scene.add(group);
  return group;
}

function createSmokePuff(scene, position, size = 1, dark = false) {
  const smoke = new THREE.Mesh(
    new THREE.SphereGeometry(0.28 * size, 8, 8),
    new THREE.MeshStandardMaterial({ color: dark ? 0x242424 : 0x676767, transparent: true, opacity: dark ? 0.62 : 0.46, roughness: 1, metalness: 0, depthWrite: false })
  );
  smoke.position.copy(position);
  smoke.userData.life = dark ? 1.5 : 0.55;
  smoke.userData.maxLife = smoke.userData.life;
  smoke.userData.vel = new THREE.Vector3(rand(-0.28, 0.28), rand(0.65, 1.2), rand(-0.28, 0.28));
  scene.add(smoke);
  return smoke;
}

function createImpactSpark(scene, position, big = false, color = 0xffdd88) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, depthWrite: false });
  const core = new THREE.Mesh(new THREE.SphereGeometry(big ? 0.2 : 0.12, 8, 8), mat);
  group.add(core);
  const rays = big ? 7 : 4;
  for (let i = 0; i < rays; i++) {
    const ray = new THREE.Mesh(new THREE.BoxGeometry(big ? 0.045 : 0.028, big ? 0.045 : 0.028, big ? 0.9 : 0.5), mat.clone());
    ray.rotation.set(rand(-0.9, 0.9), rand(0, Math.PI * 2), rand(-0.9, 0.9));
    group.add(ray);
  }
  group.position.copy(position);
  group.userData.life = big ? 0.16 : 0.1;
  group.userData.maxLife = group.userData.life;
  scene.add(group);
  return group;
}

function createDirtPuff(scene, position, size = 1) {
  const puff = new THREE.Mesh(
    new THREE.SphereGeometry(0.22 * size, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x5b4b35, transparent: true, opacity: 0.52, roughness: 1, depthWrite: false })
  );
  puff.position.copy(position);
  puff.userData.life = 0.45;
  puff.userData.maxLife = 0.45;
  puff.userData.vel = new THREE.Vector3(rand(-0.25, 0.25), rand(0.45, 0.9), rand(-0.25, 0.25));
  scene.add(puff);
  return puff;
}

function disposeVisualObject(object, scene) {
  object.traverse?.((child) => {
    if (child.geometry) child.geometry.dispose?.();
    if (child.material) {
      if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose?.());
      else child.material.dispose?.();
    }
  });
  if (object.geometry) object.geometry.dispose?.();
  if (object.material) object.material.dispose?.();
  scene.remove(object);
}

function createExplosion(scene, position, big = false) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 20),
    new THREE.MeshBasicMaterial({ color: big ? 0xffa13d : 0xffe066, transparent: true, opacity: 0.9 })
  );
  mesh.position.copy(position);
  mesh.position.y = 0.95;
  mesh.scale.setScalar(big ? 0.5 : 0.25);
  scene.add(mesh);

  const light = new THREE.PointLight(0xff9d3d, big ? 4.5 : 2.1, big ? 10 : 5);
  light.position.copy(mesh.position);
  scene.add(light);

  return { mesh, light, age: 0, big };
}

function spawnPosition(team, index) {
  const xOffsets = [-36, -24, -12, 0, 12, 24, 36];
  const z = team === "blue" ? 68 : -68;
  const facing = team === "blue" ? 0 : Math.PI;
  return { position: new THREE.Vector3(xOffsets[index], 0, z), facing };
}

function findClearSpawn(team, index, cover, units) {
  const base = spawnPosition(team, index);
  const xOffsets = [-42, -30, -18, -6, 6, 18, 30, 42, -36, -24, -12, 0, 12, 24, 36];
  const zBase = team === "blue" ? 68 : -68;
  const zOffsets = [0, -6, 6, -12, 12, -18, 18];

  for (let zi = 0; zi < zOffsets.length; zi++) {
    for (let xi = 0; xi < xOffsets.length; xi++) {
      const x = xOffsets[(index + xi) % xOffsets.length];
      const z = zBase + zOffsets[zi] * (team === "blue" ? -1 : 1);
      const candidate = new THREE.Vector3(x, 0, z);
      const blockedByUnit = units.some((u) => u.alive && flatDistance(u.mesh.position, candidate) < 5.2);
      if (!isBlocked(candidate, cover, 0.8) && !blockedByUnit) {
        return { position: candidate, facing: base.facing };
      }
    }
  }

  for (let attempt = 0; attempt < 80; attempt++) {
    const candidate = new THREE.Vector3(rand(-44, 44), 0, zBase + rand(-18, 12) * (team === "blue" ? -1 : 1));
    const blockedByUnit = units.some((u) => u.alive && flatDistance(u.mesh.position, candidate) < 5.2);
    if (!isBlocked(candidate, cover, 0.8) && !blockedByUnit) {
      return { position: candidate, facing: base.facing };
    }
  }

  return base;
}

function chooseBalancedBotTank(team, index, playerTankType = "pz35t") {
  const pools = {
    light: ["bt7", "luchs", "m5stuart", "a20", "t7car"],
    medium: ["pz3", "m7", "pz4d", "cruiser4", "a20"],
    heavy: ["matilda", "pz2j"],
    td: ["marder2", "su76i", "hetzer", "su85b", "valentineat", "pzjg1"],
    autoloader: ["luchs", "cruiser4", "t7car", "pz2j", "pz2"],
    he: ["bt7art", "t82"],
  };

  // 7v7 balanced template: prevents full teams of TDs/heavies/autoloaders.
  const template = ["medium", "light", "td", "medium", "heavy", "autoloader", "td"];
  const desired = template[index % template.length];
  const options = pools[desired] || pools.medium;
  let pick = options[Math.floor(Math.random() * options.length)];

  // Avoid duplicating the player's exact tank too often on the blue team.
  if (team === "blue" && pick === playerTankType && options.length > 1) {
    pick = options[(options.indexOf(pick) + 1) % options.length];
  }
  return pick;
}

function createCombatant(scene, team, index, isPlayer = false, cover = [], units = [], playerTankType = "pz35t") {
  const tankType = isPlayer ? playerTankType : chooseBalancedBotTank(team, index, playerTankType);
  const stats = TANK_TYPES[tankType] || TANK_TYPES.pz35t;
  const color = team === "blue" ? stats.colorBlue : stats.colorRed;
  const trim = team === "blue" ? 0x1e3541 : 0x3a2424;
  const mesh = createTank({ color, trim, team, tankType });
  const spawn = findClearSpawn(team, index, cover, units);
  mesh.position.copy(spawn.position);
  mesh.rotation.y = spawn.facing;
  scene.add(mesh);

  return {
    id: `${team}-${index}`,
    team,
    index,
    isPlayer,
    mesh,
    tankType,
    tankName: stats.name,
    health: (isPlayer ? stats.health : stats.botHealth) * HP_MULTIPLIER,
    maxHealth: (isPlayer ? stats.health : stats.botHealth) * HP_MULTIPLIER,
    cooldown: isPlayer ? 0 : rand(0.4, 1.4),
    speed: isPlayer ? stats.speed : rand(4.3, 5.5) + stats.botSpeedBonus,
    turnSpeed: stats.turnSpeed,
    reloadTime: stats.reload,
    clipSize: stats.clipSize,
    ammoInClip: stats.clipSize,
    intraClip: stats.intraClip,
    turretRotation: spawn.facing,
    target: null,
    alive: true,
    respawnTimer: 0,
    stuckTime: 0,
    lastPosition: mesh.position.clone(),
    flank: rand(-1, 1),
    decisionTimer: rand(0.2, 1.0),
    modules: { trackTimer: 0, engineTimer: 0, gunTimer: 0, driverTimer: 0, commanderTimer: 0, loaderTimer: 0, ammoRackTimer: 0 },
  };
}

function nearestEnemy(unit, units) {
  let best = null;
  let bestDist = Infinity;
  for (const other of units) {
    if (!other.alive || other.team === unit.team) continue;
    const d = flatDistance(unit.mesh.position, other.mesh.position);
    if (d < bestDist) {
      best = other;
      bestDist = d;
    }
  }
  return best;
}

function effectiveUnitSpeed(unit) {
  let multiplier = 1;
  if (unit.modules?.trackTimer > 0) return 0;
  if (unit.modules?.engineTimer > 0) multiplier *= 0.62;
      if (unit.modules?.driverTimer > 0) multiplier *= 0.82;
  return unit.speed * multiplier;
}

function moveUnit(unit, desiredDirection, dt, cover, allUnits) {
  if (desiredDirection.lengthSq() < 0.0001) return;
  desiredDirection.y = 0;
  desiredDirection.normalize();

  const avoid = avoidanceVector(unit.mesh.position, cover, 2.2);
  const separation = new THREE.Vector3();
  for (const other of allUnits) {
    if (!other.alive || other === unit) continue;
    const dist = flatDistance(unit.mesh.position, other.mesh.position);
    if (dist > 0.001 && dist < 4.2) {
      separation.x += (unit.mesh.position.x - other.mesh.position.x) / dist * (4.2 - dist) * 0.25;
      separation.z += (unit.mesh.position.z - other.mesh.position.z) / dist * (4.2 - dist) * 0.25;
    }
  }

  const finalDir = desiredDirection.clone().add(avoid).add(separation);
  if (unit.stuckTime > 0.45) {
    finalDir.add(new THREE.Vector3(-desiredDirection.z * unit.flank, 0, desiredDirection.x * unit.flank).multiplyScalar(1.7));
  }
  if (finalDir.lengthSq() < 0.0001) return;
  finalDir.normalize();

  const desiredRot = Math.atan2(-finalDir.x, -finalDir.z);
  unit.mesh.rotation.y += wrapAngle(desiredRot - unit.mesh.rotation.y) * Math.min(1, dt * (unit.turnSpeed ?? 2.35) * (unit.modules?.driverTimer > 0 ? 0.55 : 1) * 1.45);

  const stepForward = forwardFromRotation(unit.mesh.rotation.y).multiplyScalar(effectiveUnitSpeed(unit) * dt);
  const candidate = unit.mesh.position.clone().add(stepForward);
  candidate.x = clamp(candidate.x, -HALF_WORLD + 2.5, HALF_WORLD - 2.5);
  candidate.z = clamp(candidate.z, -HALF_WORLD + 2.5, HALF_WORLD - 2.5);

  if (!isBlocked(candidate, cover, 0.75)) {
    unit.mesh.position.copy(candidate);
  } else {
    const sideStep = new THREE.Vector3(-stepForward.z, 0, stepForward.x).multiplyScalar(unit.flank * 1.1);
    const sideCandidate = unit.mesh.position.clone().add(sideStep);
    sideCandidate.x = clamp(sideCandidate.x, -HALF_WORLD + 2.5, HALF_WORLD - 2.5);
    sideCandidate.z = clamp(sideCandidate.z, -HALF_WORLD + 2.5, HALF_WORLD - 2.5);
    if (!isBlocked(sideCandidate, cover, 0.75)) unit.mesh.position.copy(sideCandidate);
  }

  const moved = flatDistance(unit.mesh.position, unit.lastPosition);
  unit.stuckTime = moved < 0.035 ? unit.stuckTime + dt : Math.max(0, unit.stuckTime - dt * 2);
  unit.lastPosition.copy(unit.mesh.position);
}

// Visual remodel pass: tank-specific silhouettes instead of generic stat-box tanks.
function finishVisualTank(group, team, tankType, turretOrGunGroup = null, options = {}) {
  group.userData.turret = turretOrGunGroup;
  group.userData.tankType = tankType;
  if (options.fixedGun) {
    group.userData.fixedGun = true;
    group.userData.gunArc = options.gunArc ?? 0.3;
  }
  group.userData.healthBar = createHealthBar(team);
  group.add(group.userData.healthBar.root);

  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.055, 0.32),
    new THREE.MeshBasicMaterial({ color: team === "blue" ? 0x4ac8ff : 0xff625a })
  );
  plate.position.set(0, 1.25, 1.45);
  group.add(plate);
  return group;
}

function addBox(group, size, pos, mat, rot = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addCyl(group, radiusTop, radiusBottom, height, pos, mat, rot = [0, 0, 0], segments = 18) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addWheels(group, sideX, count, startZ, spacing, radius, y, mat) {
  for (let i = 0; i < count; i++) {
    addCyl(group, radius, radius, 0.12, [sideX, y, startZ + i * spacing], mat, [0, 0, Math.PI / 2], 18);
  }
}

function createVisualGermanLight({ color, trim, team, tankType }) {
  const group = new THREE.Group();
  const stats = TANK_TYPES[tankType] || TANK_TYPES.pz2;
  const isJ = tankType === "pz2j";
  const is35 = tankType === "pz35t";
  const body = makeMat(color, 0.62, 0.14);
  const armor = makeMat(isJ ? 0x4e6258 : color, 0.58, isJ ? 0.22 : 0.12);
  const dark = makeMat(trim, 0.78, 0.13);
  const track = makeMat(0x070807, 0.92, 0.15);
  const metal = makeMat(0x2b302d, 0.54, 0.28);
  const rivet = makeMat(0x171b18, 0.5, 0.22);

  const w = isJ ? 2.72 : is35 ? 2.55 : 2.36;
  const l = isJ ? 4.05 : is35 ? 4.22 : 3.72;
  addBox(group, [w, isJ ? 0.58 : 0.48, l], [0, 0.38, 0], track);
  addBox(group, [w - 0.42, isJ ? 0.86 : 0.68, l - 0.72], [0, 0.88, -0.02], body);
  addBox(group, [w - 0.52, isJ ? 0.74 : 0.5, 0.48], [0, 0.9, -l / 2 + 0.24], armor, [is35 ? -0.12 : 0, 0, 0]);
  addBox(group, [w - 0.72, 0.22, 1.05], [0, 1.24, l / 2 - 0.85], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.46, 0.5, l + 0.25], [side * (w / 2 + 0.2), 0.34, 0], track);
    addBox(group, [0.12, 0.26, l - 0.35], [side * (w / 2 - 0.05), 0.73, 0], isJ ? armor : dark);
    addWheels(group, side * (w / 2 + 0.34), 5, -l / 2 + 0.62, (l - 1.2) / 4, isJ ? 0.25 : 0.22, 0.32, metal);
  }

  const turret = new THREE.Group();
  turret.position.set(is35 ? 0.14 : 0, isJ ? 1.48 : 1.36, is35 ? -0.22 : -0.28);
  group.add(turret);
  if (is35) {
    addBox(turret, [1.2, 0.65, 1.18], [0, 0.12, 0], body);
    addBox(turret, [1.05, 0.42, 0.2], [0, 0.08, -0.68], dark);
  } else {
    addCyl(turret, isJ ? 0.68 : 0.52, isJ ? 0.82 : 0.62, isJ ? 0.72 : 0.55, [0, 0.16, 0], isJ ? armor : body, [0, 0, 0], 22);
    addBox(turret, [isJ ? 0.62 : 0.46, isJ ? 0.34 : 0.24, 0.22], [0, 0.16, -0.62], dark);
  }
  addCyl(turret, isJ ? 0.045 : 0.04, isJ ? 0.06 : 0.052, isJ ? 1.32 : 1.12, [0, 0.18, is35 ? -1.18 : -1.12], metal, [Math.PI / 2, 0, 0], 12);
  addCyl(turret, 0.18, 0.22, 0.14, [0.22, isJ ? 0.58 : 0.48, 0.1], dark, [0, 0, 0], 16);

  if (is35) {
    for (const x of [-0.95, 0.95]) for (const z of [-1.75, 1.45]) addCyl(group, 0.045, 0.045, 0.035, [x, 1.18, z], rivet, [Math.PI / 2, 0, 0], 8);
  }
  return finishVisualTank(group, team, tankType, turret);
}

function createVisualPz3({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.6, 0.15);
  const dark = makeMat(trim, 0.78, 0.14);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2c312e, 0.52, 0.3);

  addBox(group, [3.12, 0.54, 4.9], [0, 0.4, 0], track);
  addBox(group, [2.62, 0.82, 4.06], [0, 0.98, 0], body);
  addBox(group, [2.42, 0.58, 0.62], [0, 1.0, -2.28], body, [-0.18, 0, 0]);
  addBox(group, [2.22, 0.2, 1.32], [0, 1.36, 1.35], dark);
  for (const side of [-1, 1]) {
    addBox(group, [0.58, 0.56, 5.18], [side * 1.72, 0.38, 0], track);
    addWheels(group, side * 1.84, 6, -1.9, 0.76, 0.23, 0.32, metal);
    addBox(group, [0.14, 0.28, 4.58], [side * 1.42, 0.78, 0], dark);
  }
  const turret = new THREE.Group();
  turret.position.set(0, 1.62, -0.28);
  group.add(turret);
  addBox(turret, [1.58, 0.82, 1.52], [0, 0.14, 0], body);
  addBox(turret, [1.42, 0.5, 0.28], [0, 0.12, -0.9], dark);
  addCyl(turret, 0.082, 0.112, 2.62, [0, 0.14, -2.05], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(turret, 0.24, 0.28, 0.2, [0.35, 0.68, 0.22], dark, [0, 0, 0], 18);
  return finishVisualTank(group, team, "pz3", turret);
}

function createVisualStuart({ color, trim, team, tankType }) {
  const group = new THREE.Group();
  const isM5 = tankType === "m5stuart";
  const body = makeMat(color, 0.6, 0.15);
  const dark = makeMat(trim, 0.76, 0.13);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2c312f, 0.52, 0.28);

  addBox(group, [3.0, 0.52, 4.7], [0, 0.4, 0], track);
  addBox(group, [2.48, isM5 ? 0.76 : 0.88, 3.72], [0, 0.98, 0], body);
  addBox(group, [2.35, 0.54, 0.78], [0, 0.82, -2.1], body, [isM5 ? -0.32 : -0.14, 0, 0]);
  addBox(group, [2.08, 0.2, 1.25], [0, 1.28, 1.45], dark);
  for (const side of [-1, 1]) {
    addBox(group, [0.5, 0.56, 5.0], [side * 1.68, 0.38, 0], track);
    addBox(group, [0.26, 0.12, 4.9], [side * 1.55, 0.9, 0], dark);
    addWheels(group, side * 1.78, 5, -1.72, 0.86, 0.27, 0.31, metal);
  }
  const turret = new THREE.Group();
  turret.position.set(0.06, 1.62, -0.18);
  group.add(turret);
  if (isM5) {
    addCyl(turret, 0.74, 0.9, 0.78, [0, 0.28, 0], body, [0, 0, 0], 24);
    addBox(turret, [0.9, 0.36, 0.54], [0, 0.26, 0.72], body);
  } else {
    addCyl(turret, 0.78, 0.92, 0.82, [0, 0.3, 0], body, [0, 0, 0], 24);
    addBox(turret, [0.86, 0.44, 0.42], [0, 0.28, 0.62], body);
  }
  addBox(turret, [0.74, 0.32, 0.24], [0, 0.3, -0.84], dark);
  addCyl(turret, 0.07, 0.09, isM5 ? 2.7 : 2.42, [0, 0.31, isM5 ? -2.04 : -1.9], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(turret, 0.22, 0.26, 0.16, [0.22, 0.82, 0.08], dark, [0, 0, 0], 18);
  return finishVisualTank(group, team, tankType, turret);
}

function createVisualChristie({ color, trim, team, tankType }) {
  const group = new THREE.Group();
  const isBT2 = tankType === "bt2";
  const isArt = tankType === "bt7art";
  const body = makeMat(color, 0.62, 0.13);
  const dark = makeMat(trim, 0.78, 0.12);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2b302d, 0.52, 0.28);

  addBox(group, [isBT2 ? 2.55 : 2.85, 0.46, isBT2 ? 5.0 : 5.32], [0, 0.38, 0], track);
  addBox(group, [isBT2 ? 2.05 : 2.32, isBT2 ? 0.62 : 0.76, isBT2 ? 4.08 : 4.38], [0, 0.92, 0], body);
  addBox(group, [isBT2 ? 1.95 : 2.18, 0.45, 0.95], [0, 0.78, isBT2 ? -2.2 : -2.4], body, [-0.32, 0, 0]);
  addBox(group, [isBT2 ? 1.8 : 2.05, 0.2, 1.28], [0, 1.24, 1.55], dark);
  for (const side of [-1, 1]) {
    addBox(group, [0.38, 0.5, isBT2 ? 5.18 : 5.48], [side * (isBT2 ? 1.36 : 1.55), 0.36, 0], track);
    addBox(group, [0.3, 0.1, isBT2 ? 5.0 : 5.35], [side * (isBT2 ? 1.3 : 1.46), 0.84, 0], dark);
    addWheels(group, side * (isBT2 ? 1.48 : 1.66), 4, isBT2 ? -1.68 : -1.85, isBT2 ? 1.08 : 1.18, isBT2 ? 0.34 : 0.39, 0.34, metal);
  }
  const turret = new THREE.Group();
  turret.position.set(0, isBT2 ? 1.42 : 1.58, isBT2 ? -0.35 : -0.24);
  group.add(turret);
  addCyl(turret, isBT2 ? 0.56 : isArt ? 0.86 : 0.68, isBT2 ? 0.68 : isArt ? 1.0 : 0.88, isBT2 ? 0.62 : isArt ? 0.82 : 0.78, [0, 0.26, 0], body, [0, 0, 0], 24);
  addBox(turret, [isArt ? 0.94 : 0.62, isArt ? 0.46 : 0.3, 0.24], [0, 0.25, -0.78], dark);
  addCyl(turret, isArt ? 0.13 : 0.07, isArt ? 0.18 : 0.1, isArt ? 2.15 : isBT2 ? 1.85 : 2.5, [0, 0.28, isArt ? -1.75 : isBT2 ? -1.4 : -1.9], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(turret, 0.2, 0.23, 0.14, [0.2, 0.72, 0.08], dark, [0, 0, 0], 18);
  return finishVisualTank(group, team, tankType, turret);
}

function createVisualOpenTD({ color, trim, team, tankType }) {
  if (tankType === "t82") return createT82Tank({ color, trim, team });
  if (tankType === "valentineat") return createValentineATTank({ color, trim, team });

  const isMarder = tankType === "marder2";
  const group = new THREE.Group();
  const body = makeMat(color, 0.62, 0.12);
  const dark = makeMat(trim, 0.78, 0.12);
  const track = makeMat(0x080a09, 0.92, 0.16);
  const metal = makeMat(0x2b302d, 0.5, 0.3);

  if (!isMarder) {
    // Pz. Jag. I: tiny Panzer I chassis, awkward narrow shield, oversized gun.
    addBox(group, [2.34, 0.42, 3.25], [0, 0.36, 0], track);
    addBox(group, [1.92, 0.52, 2.72], [0, 0.74, 0.12], body);
    addBox(group, [1.72, 0.2, 0.82], [0, 1.08, 1.0], dark);

    for (const side of [-1, 1]) {
      addBox(group, [0.38, 0.42, 3.55], [side * 1.25, 0.32, 0], track);
      addWheels(group, side * 1.32, 4, -1.1, 0.72, 0.18, 0.28, metal);
    }

    const gunGroup = new THREE.Group();
    gunGroup.position.set(0, 1.26, -0.42);
    group.add(gunGroup);

    // Tall, thin front gun shield. Much narrower than Marder II.
    addBox(gunGroup, [1.58, 0.98, 0.14], [0, 0.04, -0.08], dark, [-0.08, 0, 0]);
    addBox(gunGroup, [0.12, 0.72, 1.0], [-0.76, -0.06, 0.38], dark, [0, -0.12, 0]);
    addBox(gunGroup, [0.12, 0.72, 1.0], [0.76, -0.06, 0.38], dark, [0, 0.12, 0]);

    addBox(gunGroup, [0.56, 0.3, 0.42], [0, 0.02, -0.06], metal);
    addCyl(gunGroup, 0.072, 0.1, 2.55, [0, 0.04, -1.44], metal, [Math.PI / 2, 0, 0], 16);
    addCyl(gunGroup, 0.13, 0.13, 0.2, [0, 0.04, -2.66], metal, [Math.PI / 2, 0, 0], 14);

    return finishVisualTank(group, team, tankType, gunGroup, { fixedGun: true, gunArc: 0.25 });
  }

  // Marder II: larger Panzer II chassis, tall open fighting compartment, very long gun.
  addBox(group, [3.08, 0.5, 4.42], [0, 0.38, 0], track);
  addBox(group, [2.48, 0.66, 3.62], [0, 0.82, 0.02], body);
  addBox(group, [2.22, 0.22, 1.18], [0, 1.18, 1.15], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.5, 0.48, 4.65], [side * 1.62, 0.34, 0], track);
    addBox(group, [0.24, 0.12, 4.4], [side * 1.45, 0.72, 0], dark);
    addWheels(group, side * 1.7, 5, -1.58, 0.8, 0.22, 0.3, metal);
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.48, -0.62);
  group.add(gunGroup);

  // Big, tall, open compartment. Much wider and taller than Pz. Jag. I.
  addBox(gunGroup, [2.76, 1.28, 0.16], [0, 0.08, -0.12], dark, [-0.12, 0, 0]);
  addBox(gunGroup, [0.16, 1.06, 1.95], [-1.34, -0.02, 0.62], dark, [0, -0.18, 0]);
  addBox(gunGroup, [0.16, 1.06, 1.95], [1.34, -0.02, 0.62], dark, [0, 0.18, 0]);
  addBox(gunGroup, [2.15, 0.12, 0.92], [0, 0.72, 0.74], dark);

  addBox(gunGroup, [0.9, 0.44, 0.58], [0, 0.04, -0.06], metal);
  addCyl(gunGroup, 0.105, 0.145, 3.48, [0, 0.08, -2.0], metal, [Math.PI / 2, 0, 0], 18);
  addCyl(gunGroup, 0.17, 0.17, 0.28, [0, 0.08, -3.65], metal, [Math.PI / 2, 0, 0], 16);

  return finishVisualTank(group, team, tankType, gunGroup, { fixedGun: true, gunArc: 0.34 });
}

function createVisualClosedTD({ color, trim, team }) {
  return createSU76ITank({ color, trim, team });
}

function createVisualCruiserIV({ color, trim, team }) {
  return createCruiserIVTank({ color, trim, team });
}

function createVisualM7({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.6, 0.15);
  const dark = makeMat(trim, 0.76, 0.14);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2c312f, 0.52, 0.28);

  // M7: American medium-light, low fast hull with a Stuart-like family feel but bigger.
  addBox(group, [3.1, 0.52, 4.9], [0, 0.4, 0], track);
  addBox(group, [2.62, 0.78, 3.95], [0, 0.96, 0], body);
  addBox(group, [2.38, 0.48, 0.82], [0, 0.86, -2.18], body, [-0.28, 0, 0]);
  addBox(group, [2.2, 0.2, 1.25], [0, 1.28, 1.36], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.52, 0.55, 5.12], [side * 1.72, 0.38, 0], track);
    addBox(group, [0.26, 0.12, 4.95], [side * 1.56, 0.88, 0], dark);
    addWheels(group, side * 1.82, 5, -1.72, 0.86, 0.27, 0.31, metal);
  }

  const turret = new THREE.Group();
  turret.position.set(0.04, 1.58, -0.16);
  group.add(turret);
  addCyl(turret, 0.82, 0.98, 0.82, [0, 0.28, 0], body, [0, 0, 0], 24);
  addBox(turret, [0.96, 0.36, 0.56], [0, 0.28, 0.72], body);
  addBox(turret, [0.82, 0.36, 0.26], [0, 0.3, -0.88], dark);
  addCyl(turret, 0.09, 0.12, 2.75, [0, 0.31, -2.08], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(turret, 0.22, 0.26, 0.16, [0.25, 0.82, 0.08], dark, [0, 0, 0], 18);
  return finishVisualTank(group, team, "m7", turret);
}

function createVisualPz4D({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.6, 0.15);
  const dark = makeMat(trim, 0.78, 0.14);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2c312e, 0.52, 0.3);

  // Pz IV D: boxier and a bit larger than Pz III, with short-support-tank German shape.
  addBox(group, [3.3, 0.55, 5.15], [0, 0.4, 0], track);
  addBox(group, [2.82, 0.86, 4.25], [0, 1.0, 0], body);
  addBox(group, [2.58, 0.58, 0.65], [0, 1.0, -2.38], body, [-0.12, 0, 0]);
  addBox(group, [2.45, 0.22, 1.42], [0, 1.38, 1.4], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.62, 0.56, 5.38], [side * 1.82, 0.38, 0], track);
    addBox(group, [0.16, 0.28, 4.85], [side * 1.5, 0.8, 0], dark);
    addWheels(group, side * 1.94, 8, -2.05, 0.58, 0.19, 0.31, metal);
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.68, -0.18);
  group.add(turret);
  addBox(turret, [1.72, 0.86, 1.62], [0, 0.15, 0], body);
  addBox(turret, [1.5, 0.52, 0.32], [0, 0.14, -0.94], dark);
  addCyl(turret, 0.11, 0.15, 2.55, [0, 0.15, -1.96], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(turret, 0.25, 0.3, 0.2, [0.36, 0.7, 0.22], dark, [0, 0, 0], 18);
  return finishVisualTank(group, team, "pz4d", turret);
}

function createVisualHetzer({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.58, 0.16);
  const dark = makeMat(trim, 0.78, 0.14);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2c312e, 0.52, 0.3);

  // Hetzer: very low wedge TD with sharply sloped front and fixed offset gun.
  addBox(group, [3.15, 0.52, 4.5], [0, 0.38, 0], track);
  addBox(group, [2.66, 0.72, 3.55], [0, 0.86, 0.12], body);
  addBox(group, [2.46, 0.92, 1.35], [0, 1.23, -1.02], body, [-0.32, 0, 0]);
  addBox(group, [2.35, 0.42, 1.1], [0, 1.34, 0.4], body, [0.16, 0, 0]);
  addBox(group, [2.05, 0.16, 1.15], [0, 1.2, 1.45], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.5, 0.5, 4.75], [side * 1.62, 0.34, 0], track);
    addBox(group, [0.18, 0.18, 4.28], [side * 1.36, 0.74, 0.05], dark);
    addWheels(group, side * 1.7, 4, -1.45, 0.98, 0.25, 0.3, metal);
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(-0.28, 1.22, -1.55);
  group.add(gunGroup);
  addBox(gunGroup, [0.74, 0.38, 0.28], [0, 0, 0], dark);
  addCyl(gunGroup, 0.09, 0.12, 2.85, [0, 0.02, -1.58], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(gunGroup, 0.14, 0.14, 0.24, [0, 0.02, -2.94], metal, [Math.PI / 2, 0, 0], 14);
  return finishVisualTank(group, team, "hetzer", gunGroup, { fixedGun: true, gunArc: 0.22 });
}

function createVisualA20({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.62, 0.13);
  const dark = makeMat(trim, 0.78, 0.12);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2b302d, 0.52, 0.28);

  // A-20: Soviet fast medium prototype, bigger BT-like hull with stronger armor.
  addBox(group, [3.05, 0.5, 5.25], [0, 0.38, 0], track);
  addBox(group, [2.5, 0.82, 4.35], [0, 0.96, 0], body);
  addBox(group, [2.35, 0.55, 1.05], [0, 0.86, -2.36], body, [-0.34, 0, 0]);
  addBox(group, [2.18, 0.22, 1.38], [0, 1.34, 1.48], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.48, 0.52, 5.48], [side * 1.64, 0.36, 0], track);
    addBox(group, [0.32, 0.12, 5.25], [side * 1.48, 0.86, 0], dark);
    addWheels(group, side * 1.76, 4, -1.86, 1.2, 0.41, 0.34, metal);
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.64, -0.25);
  group.add(turret);
  addCyl(turret, 0.76, 0.96, 0.82, [0, 0.28, 0], body, [0, 0, 0], 24);
  addBox(turret, [0.85, 0.36, 0.28], [0, 0.28, -0.88], dark);
  addCyl(turret, 0.09, 0.12, 2.68, [0, 0.3, -2.02], metal, [Math.PI / 2, 0, 0], 16);
  addCyl(turret, 0.22, 0.25, 0.15, [0.22, 0.76, 0.1], dark, [0, 0, 0], 18);
  return finishVisualTank(group, team, "a20", turret);
}

function createVisualSU85B({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.6, 0.14);
  const dark = makeMat(trim, 0.78, 0.12);
  const track = makeMat(0x080a09, 0.92, 0.16);
  const metal = makeMat(0x2b302d, 0.5, 0.3);

  // SU-85B: low Soviet casemate TD with a serious long gun.
  addBox(group, [3.0, 0.5, 4.55], [0, 0.38, 0], track);
  addBox(group, [2.48, 0.72, 3.75], [0, 0.9, 0.06], body);
  addBox(group, [2.16, 0.92, 1.5], [0, 1.42, -0.72], body, [-0.12, 0, 0]);
  addBox(group, [2.05, 0.24, 1.18], [0, 1.2, 1.32], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.5, 0.5, 4.82], [side * 1.58, 0.34, 0], track);
    addWheels(group, side * 1.68, 5, -1.55, 0.78, 0.23, 0.3, metal);
  }

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.42, -1.48);
  group.add(gunGroup);
  addBox(gunGroup, [0.86, 0.42, 0.32], [0, 0, 0], dark);
  addCyl(gunGroup, 0.095, 0.135, 3.35, [0, 0.02, -1.82], metal, [Math.PI / 2, 0, 0], 18);
  addCyl(gunGroup, 0.15, 0.15, 0.24, [0, 0.02, -3.42], metal, [Math.PI / 2, 0, 0], 16);

  return finishVisualTank(group, team, "su85b", gunGroup, { fixedGun: true, gunArc: 0.32 });
}

function createVisualLuchs({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.62, 0.14);
  const dark = makeMat(trim, 0.78, 0.12);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2b302d, 0.52, 0.28);

  // Luchs: compact late German scout, fast, clean, small turret.
  addBox(group, [2.72, 0.48, 4.18], [0, 0.38, 0], track);
  addBox(group, [2.28, 0.68, 3.45], [0, 0.9, 0], body);
  addBox(group, [2.08, 0.42, 0.7], [0, 0.82, -1.95], body, [-0.2, 0, 0]);
  addBox(group, [2.0, 0.18, 1.1], [0, 1.22, 1.18], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.48, 0.48, 4.45], [side * 1.48, 0.34, 0], track);
    addWheels(group, side * 1.58, 5, -1.45, 0.72, 0.22, 0.3, metal);
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.38, -0.24);
  group.add(turret);
  addBox(turret, [1.18, 0.62, 1.1], [0, 0.15, 0], body);
  addBox(turret, [0.62, 0.3, 0.22], [0, 0.14, -0.66], dark);
  addCyl(turret, 0.045, 0.06, 1.45, [0, 0.16, -1.25], metal, [Math.PI / 2, 0, 0], 12);
  addCyl(turret, 0.18, 0.22, 0.14, [0.22, 0.52, 0.1], dark, [0, 0, 0], 16);
  return finishVisualTank(group, team, "luchs", turret);
}

function createVisualMatilda({ color, trim, team }) {
  const group = new THREE.Group();
  const body = makeMat(color, 0.58, 0.18);
  const armor = makeMat(0x596454, 0.56, 0.24);
  const dark = makeMat(trim, 0.78, 0.14);
  const track = makeMat(0x070807, 0.92, 0.16);
  const metal = makeMat(0x2b302d, 0.52, 0.28);

  // Matilda: slow, thick, side-armored British infantry/heavy tank.
  addBox(group, [3.25, 0.62, 4.95], [0, 0.42, 0], track);
  addBox(group, [2.72, 0.95, 4.05], [0, 1.02, 0], body);
  addBox(group, [2.55, 0.72, 0.72], [0, 1.02, -2.28], armor, [-0.08, 0, 0]);
  addBox(group, [2.28, 0.24, 1.35], [0, 1.46, 1.2], dark);

  for (const side of [-1, 1]) {
    addBox(group, [0.72, 0.68, 5.25], [side * 1.76, 0.42, 0], track);
    addBox(group, [0.26, 0.82, 4.25], [side * 1.38, 0.96, 0], armor);
    addWheels(group, side * 1.9, 6, -1.78, 0.7, 0.2, 0.32, metal);
  }

  const turret = new THREE.Group();
  turret.position.set(0, 1.75, -0.2);
  group.add(turret);
  addCyl(turret, 0.72, 0.9, 0.84, [0, 0.22, 0], armor, [0, 0, 0], 22);
  addBox(turret, [0.72, 0.36, 0.28], [0, 0.22, -0.82], dark);
  addCyl(turret, 0.062, 0.085, 2.15, [0, 0.24, -1.68], metal, [Math.PI / 2, 0, 0], 14);
  addCyl(turret, 0.22, 0.25, 0.15, [0.18, 0.66, 0.12], dark, [0, 0, 0], 16);

  return finishVisualTank(group, team, "matilda", turret);
}

function createTank({ color = 0x4f9f58, trim = 0x1d241f, team = "blue", tankType = "pz35t" } = {}) {
  if (tankType === "pz2" || tankType === "pz2j" || tankType === "pz35t") return createVisualGermanLight({ color, trim, team, tankType });
  if (tankType === "pz3") return createVisualPz3({ color, trim, team });
  if (tankType === "m3stuart" || tankType === "m5stuart") return createVisualStuart({ color, trim, team, tankType });
  if (tankType === "bt2" || tankType === "bt7" || tankType === "bt7art") return createVisualChristie({ color, trim, team, tankType });
  if (tankType === "pzjg1" || tankType === "marder2" || tankType === "valentineat" || tankType === "t82") return createVisualOpenTD({ color, trim, team, tankType });
  if (tankType === "su76i") return createVisualClosedTD({ color, trim, team });
  if (tankType === "cruiser4") return createVisualCruiserIV({ color, trim, team });
  if (tankType === "t7car") return createT7CarTank({ color, trim, team });
  if (tankType === "m7") return createVisualM7({ color, trim, team });
  if (tankType === "pz4d") return createVisualPz4D({ color, trim, team });
  if (tankType === "hetzer") return createVisualHetzer({ color, trim, team });
  if (tankType === "a20") return createVisualA20({ color, trim, team });
  if (tankType === "su85b") return createVisualSU85B({ color, trim, team });
  if (tankType === "luchs") return createVisualLuchs({ color, trim, team });
  if (tankType === "matilda") return createVisualMatilda({ color, trim, team });
  return createVisualGermanLight({ color, trim, team, tankType: "pz35t" });
}

function GaragePreview({ tankType }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x171b21);
    scene.fog = new THREE.Fog(0x171b21, 12, 24);

    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 80);
    camera.position.set(0, 4.9, 9.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    if (THREE.ACESFilmicToneMapping) renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    mount.appendChild(renderer.domElement);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(6.2, 56),
      new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.94, metalness: 0.04 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(2.9, 3.35, 0.35, 48),
      new THREE.MeshStandardMaterial({ color: 0x3c4652, roughness: 0.8, metalness: 0.08 })
    );
    platform.position.y = 0.18;
    platform.castShadow = true;
    platform.receiveShadow = true;
    scene.add(platform);

    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 10),
      new THREE.MeshStandardMaterial({ color: 0x20252c, roughness: 1 })
    );
    backWall.position.set(0, 5, -7.2);
    scene.add(backWall);

    const beamMat = new THREE.MeshStandardMaterial({ color: 0x2e3540, roughness: 0.85 });
    for (const x of [-5.8, -2.9, 0, 2.9, 5.8]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.8, 0.18), beamMat);
      beam.position.set(x, 3.0, -7.05);
      scene.add(beam);
    }

    const amb = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(amb);

    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(7, 11, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -8;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xaad8ff, 0.55);
    rim.position.set(-7, 6, -7);
    scene.add(rim);

    const tank = createTank({
      tankType,
      team: "blue",
      color: TANK_TYPES[tankType]?.colorBlue ?? 0x557d68,
      trim: 0x1e3541,
    });
    tank.position.y = 0.38;
    tank.rotation.y = -0.55;
    scene.add(tank);
    if (tank.userData?.healthBar?.root) tank.userData.healthBar.root.visible = false;

    let animationId = 0;
    function animate() {
      animationId = requestAnimationFrame(animate);
      tank.rotation.y += 0.0045;
      if (tank.userData?.turret) tank.userData.turret.rotation.y = Math.sin(performance.now() * 0.0008) * 0.18;
      camera.lookAt(0, 1.25, 0);
      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((m) => m.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [tankType]);

  return <div ref={mountRef} className="h-[300px] w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl lg:h-[340px]" />;
}

function TankGaragePreview({ id, selected }) {
  const specs = {
    pz35t: { body: "w-24 h-12", turret: "w-11 h-8", barrel: "w-16", track: "w-28", label: "balanced" },
    pz2: { body: "w-20 h-10", turret: "w-9 h-7", barrel: "w-11", track: "w-24", label: "magazine scout" },
    pz2j: { body: "w-22 h-11", turret: "w-10 h-8", barrel: "w-10", track: "w-26", label: "armored burst" },
    pz3: { body: "w-28 h-14", turret: "w-13 h-9", barrel: "w-20", track: "w-32", label: "heavy gun" },
    m3stuart: { body: "w-24 h-12", turret: "w-12 h-8", barrel: "w-17", track: "w-28", label: "mobile flanker" },
    m5stuart: { body: "w-26 h-12", turret: "w-13 h-8", barrel: "w-20", track: "w-30", label: "fast veteran" },
    bt2: { body: "w-24 h-10", turret: "w-8 h-7", barrel: "w-14", track: "w-32", label: "fast raider" },
    bt7: { body: "w-28 h-12", turret: "w-12 h-8", barrel: "w-19", track: "w-34", label: "fast medium" },
    bt7art: { body: "w-28 h-12", turret: "w-13 h-8", barrel: "w-14", track: "w-34", label: "76mm HE gun" },
    t7car: { body: "w-20 h-9", turret: "w-8 h-6", barrel: "w-10", track: "w-24", label: "9-shot burst" },
    pzjg1: { body: "w-25 h-10", turret: "w-16 h-9", barrel: "w-21", track: "w-29", label: "tank destroyer" },
    marder2: { body: "w-28 h-11", turret: "w-20 h-10", barrel: "w-24", track: "w-32", label: "glass cannon" },
    su76i: { body: "w-31 h-13", turret: "w-17 h-10", barrel: "w-22", track: "w-36", label: "armored TD" },
    cruiser4: { body: "w-27 h-11", turret: "w-12 h-8", barrel: "w-18", track: "w-31", label: "2-shot medium" },
    valentineat: { body: "w-27 h-10", turret: "w-16 h-8", barrel: "w-24", track: "w-31", label: "high-pen TD" },
    t82: { body: "w-23 h-9", turret: "w-15 h-8", barrel: "w-14", track: "w-27", label: "75mm HE TD" },
    m7: { body: "w-30 h-12", turret: "w-14 h-8", barrel: "w-20", track: "w-34", label: "tier IV medium" },
    pz4d: { body: "w-32 h-13", turret: "w-15 h-9", barrel: "w-19", track: "w-36", label: "support medium" },
    hetzer: { body: "w-30 h-10", turret: "w-18 h-7", barrel: "w-22", track: "w-34", label: "sloped TD" },
    a20: { body: "w-31 h-12", turret: "w-13 h-8", barrel: "w-20", track: "w-36", label: "fast tier IV" },
    su85b: { body: "w-30 h-11", turret: "w-18 h-9", barrel: "w-26", track: "w-34", label: "high-pen TD" },
    luchs: { body: "w-25 h-10", turret: "w-10 h-7", barrel: "w-12", track: "w-29", label: "4-shot scout" },
    matilda: { body: "w-32 h-14", turret: "w-13 h-9", barrel: "w-15", track: "w-36", label: "heavy armor" }
  };
  const s = specs[id] || specs.pz35t;
  const accent = id === "pz2" ? "bg-sky-300/70" : id === "pz3" ? "bg-stone-300/70" : id === "m3stuart" ? "bg-emerald-300/70" : "bg-lime-300/70";

  return (
    <div className={`relative mb-3 h-28 overflow-hidden rounded-2xl border ${selected ? "border-sky-300/60 bg-slate-800" : "border-white/10 bg-slate-900/80"}`}>
      <div className="absolute inset-x-3 bottom-3 h-6 rounded-full bg-black/35 blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-16 w-36 -translate-x-1/2 -translate-y-1/2">
        <div className={`absolute left-1/2 top-10 h-4 ${s.track} -translate-x-1/2 rounded-full bg-zinc-950 shadow-inner`} />
        <div className={`absolute left-1/2 top-7 ${s.body} -translate-x-1/2 rounded-md border border-black/50 bg-[#506556] shadow-lg`} />
        <div className="absolute left-1/2 top-7 h-0.5 w-24 -translate-x-1/2 bg-black/45" />
        <div className={`absolute left-1/2 top-3 ${s.turret} -translate-x-1/2 rounded-md border border-black/50 bg-[#5c725f] shadow-md`} />
        <div className={`absolute left-[50%] top-[22px] h-1.5 ${s.barrel} rounded-full bg-zinc-800`} />
        <div className={`absolute left-[46%] top-4 h-2 w-2 rounded-full ${accent}`} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.18em] text-slate-400">{s.label}</div>
      </div>
    </div>
  );
}

function TankGame() {
  const mountRef = useRef(null);
  const gameRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [roundOver, setRoundOver] = useState(null);
  const [selectedTankType, setSelectedTankType] = useState("pz35t");
  const [garageTierFilter, setGarageTierFilter] = useState("All");
  const [garageRoleFilter, setGarageRoleFilter] = useState("All");
  const [armorView, setArmorView] = useState("front");
  const [armorAngle, setArmorAngle] = useState(0);
  const [hud, setHud] = useState({ health: TANK_TYPES.pz35t.health * HP_MULTIPLIER, maxHealth: TANK_TYPES.pz35t.health * HP_MULTIPLIER, reload: 100, ammo: 1, clipSize: 1, tankName: "Pz 35(t)", blueAlive: TEAM_SIZE, redAlive: TEAM_SIZE, blueScore: 0, redScore: 0, status: "Ready", minimap: [], killFeed: [], penColor: "border-white/70", penText: "NO TARGET", hitCamera: null, modules: { trackTimer: 0, engineTimer: 0, gunTimer: 0, driverTimer: 0, commanderTimer: 0, loaderTimer: 0, ammoRackTimer: 0 } });
  const [restartToken, setRestartToken] = useState(0);

  function startGame() {
    setStarted(true);
    setRoundOver(null);
    const selectedStats = TANK_TYPES[selectedTankType] || TANK_TYPES.pz35t;
    setHud({ health: selectedStats.health * HP_MULTIPLIER, maxHealth: selectedStats.health * HP_MULTIPLIER, reload: 100, ammo: selectedStats.clipSize, clipSize: selectedStats.clipSize, tankName: selectedStats.name, blueAlive: TEAM_SIZE, redAlive: TEAM_SIZE, blueScore: 0, redScore: 0, status: "First to 30 kills", minimap: [], killFeed: [], penColor: "border-white/70", penText: "NO TARGET", hitCamera: null, modules: { trackTimer: 0, engineTimer: 0, gunTimer: 0, driverTimer: 0, commanderTimer: 0, loaderTimer: 0, ammoRackTimer: 0 } });
    setRestartToken((x) => x + 1);
  }

  function returnToGarage() {
    setStarted(false);
    setRoundOver(null);
  }

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x9fb79f);
    scene.fog = new THREE.Fog(0x9fb79f, 78, 185);

    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 220);
    camera.position.set(0, 28, 40);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    if (THREE.ACESFilmicToneMapping) renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.38);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xcfeeff, 0x405a34, 0.58);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff0d2, 1.85);
    sun.position.set(35, 50, 28);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1536, 1536);
    sun.shadow.camera.left = -96;
    sun.shadow.camera.right = 96;
    sun.shadow.camera.top = 96;
    sun.shadow.camera.bottom = -96;
    scene.add(sun);

    const cover = buildBattlefield(scene);
    const aimMarker = createAimMarker();
    scene.add(aimMarker);

    const state = {
      scene,
      camera,
      renderer,
      cover,
      units: [],
      bullets: [],
      explosions: [],
      popups: [],
      keys: {},
      mouse: new THREE.Vector2(0, 0),
      mouseDown: false,
      shootHeld: false,
      blueScore: 0,
      redScore: 0,
      running: started && !roundOver,
      damageFlash: 0,
      playerDestroyed: false,
      playerStats: { shots: 0, hits: 0, penetrations: 0, damage: 0, kills: 0, modules: 0, blocked: 0, ricochets: 0, overpens: 0, damageBlocked: 0, damageReceived: 0 },
      lastHitCamera: null,
      killFeed: [],
      hudTimer: 0,
    };

    for (let i = 0; i < TEAM_SIZE; i++) state.units.push(createCombatant(scene, "blue", i, i === 0, cover, state.units, selectedTankType));
    for (let i = 0; i < TEAM_SIZE; i++) state.units.push(createCombatant(scene, "red", i, false, cover, state.units));

    const player = state.units.find((unit) => unit.isPlayer);
    gameRef.current = state;

    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const aimPoint = new THREE.Vector3();
    const cameraTarget = new THREE.Vector3();
    let animationId = 0;
    let lastTime = performance.now();

    function onResize() {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    function onKeyDown(event) {
      state.keys[event.code] = true;
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) event.preventDefault();
    }

    function onKeyUp(event) {
      state.keys[event.code] = false;
    }

    function onPointerMove(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      state.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      state.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerDown() {
      state.mouseDown = true;
    }

    function onPointerUp() {
      state.mouseDown = false;
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);

    function setHudFromState(status = "5v5 Battle") {
      const blueAlive = state.units.filter((u) => u.alive && u.team === "blue").length;
      const redAlive = state.units.filter((u) => u.alive && u.team === "red").length;
      let penColor = "border-white/70";
      let penText = "NO TARGET";
      if (player.alive && aimPoint && Number.isFinite(aimPoint.x)) {
        let closest = null;
        let closestDist = Infinity;
        for (const enemy of state.units) {
          if (!enemy.alive || enemy.team === player.team) continue;
          const d = flatDistance(enemy.mesh.position, aimPoint);
          if (d < closestDist) {
            closestDist = d;
            closest = enemy;
          }
        }
        if (closest && closestDist < 4.8) {
          const avgPen = ((TANK_TYPES[player.tankType]?.penMin ?? 100) + (TANK_TYPES[player.tankType]?.penMax ?? 110)) / 2;
          const targetArmor = 72 * (TANK_TYPES[closest.tankType]?.armorMultiplier ?? 1);
          if (avgPen > targetArmor * 1.18) {
            penColor = "border-emerald-300";
            penText = "LIKELY PEN";
          } else if (avgPen > targetArmor * 0.9) {
            penColor = "border-yellow-300";
            penText = "MAY PEN";
          } else {
            penColor = "border-red-400";
            penText = "LOW PEN";
          }
        }
      }
      setHud({
        health: Math.round(Math.max(0, player.health)),
        maxHealth: player.maxHealth,
        reload: player.alive ? Math.round(clamp(1 - player.cooldown / player.reloadTime, 0, 1) * 100) : 0,
        ammo: player.ammoInClip,
        clipSize: player.clipSize,
        tankName: player.tankName,
        blueAlive,
        redAlive,
        blueScore: state.blueScore,
        redScore: state.redScore,
        status: player.alive ? status : `Respawning in ${Math.ceil(player.respawnTimer)}s`,
        minimap: state.units.map((unit) => ({
          id: unit.id,
          team: unit.team,
          alive: unit.alive,
          player: unit.isPlayer,
          x: clamp(((unit.mesh.position.x + HALF_WORLD) / WORLD_SIZE) * 100, 0, 100),
          y: clamp(((unit.mesh.position.z + HALF_WORLD) / WORLD_SIZE) * 100, 0, 100),
        })),
        killFeed: state.killFeed,
        penColor,
        penText,
        hitCamera: state.lastHitCamera,
        modules: { ...(player.modules || {}) },
      });
    }

    function fire(unit, rotation, targetPoint = null) {
      playSound(state, "fire", unit.tankType);
      state.bullets.push(createBullet(scene, unit.mesh.position, rotation, unit.team, targetPoint, unit.id, unit.isPlayer, unit.tankType, unit.tankName));

      if (!state.visualEffects) state.visualEffects = [];
      const shotStats = TANK_TYPES[unit.tankType] || TANK_TYPES.pz35t;
      const muzzleDir = forwardFromRotation(unit.turretRotation ?? rotation).normalize();
      const muzzlePos = unit.mesh.position.clone().add(muzzleDir.clone().multiplyScalar(2.8));
      muzzlePos.y += unit.mesh.userData.fixedGun ? 1.35 : 1.55;
      const isAutoShot = shotStats.clipSize > 1 && shotStats.intraClip < 0.3;
      const isHEShot = shotStats.shellType === "he";
      const bigGun = (shotStats.shellDamageMultiplier || 1) > 2.7;
      const flashSize = isAutoShot ? 0.55 : isHEShot ? 1.55 : bigGun ? 1.25 : 0.9;
      const smokeSize = isAutoShot ? 0.55 : isHEShot ? 1.6 : bigGun ? 1.25 : 0.95;
      state.visualEffects.push(createMuzzleFlash(scene, muzzlePos, muzzleDir, flashSize));
      state.visualEffects.push(createSmokePuff(scene, muzzlePos, smokeSize, false));
      if (!isAutoShot) state.visualEffects.push(createSmokePuff(scene, muzzlePos, smokeSize * 0.75, false));
      const flashPos = unit.mesh.position.clone().add(forwardFromRotation(rotation).multiplyScalar(2.75));
      state.explosions.push(createExplosion(scene, flashPos, false));
    }

    function addKillFeed(message) {
      state.killFeed = [{ id: `${performance.now()}-${Math.random()}`, text: message, age: 0 }, ...state.killFeed].slice(0, 6);
    }

    function updateModules(unit, dt) {
      if (!unit.modules) unit.modules = { trackTimer: 0, engineTimer: 0, gunTimer: 0, driverTimer: 0, commanderTimer: 0, loaderTimer: 0, ammoRackTimer: 0 };
      unit.modules.trackTimer = Math.max(0, unit.modules.trackTimer - dt);
      unit.modules.engineTimer = Math.max(0, unit.modules.engineTimer - dt);
      unit.modules.gunTimer = Math.max(0, unit.modules.gunTimer - dt);
      unit.modules.driverTimer = Math.max(0, unit.modules.driverTimer - dt);
      unit.modules.commanderTimer = Math.max(0, unit.modules.commanderTimer - dt);
      unit.modules.loaderTimer = Math.max(0, unit.modules.loaderTimer - dt);
      unit.modules.ammoRackTimer = Math.max(0, unit.modules.ammoRackTimer - dt);
    }

    function effectiveUnitSpeed(unit) {
      let multiplier = 1;
      if (unit.modules?.trackTimer > 0) return 0;
      if (unit.modules?.engineTimer > 0) multiplier *= 0.62;
      if (unit.modules?.driverTimer > 0) multiplier *= 0.82;
      if (unit.modules?.commanderTimer > 0) multiplier *= 0.94;
      return unit.speed * multiplier;
    }

    function applyModuleDamage(unit, armorResult, bullet) {
      if (!unit.modules) unit.modules = { trackTimer: 0, engineTimer: 0, gunTimer: 0, driverTimer: 0, commanderTimer: 0, loaderTimer: 0, ammoRackTimer: 0 };
      let moduleText = "";
      const surface = armorResult.surface || "";

      if ((surface.includes("lower side") || surface.includes("lower front")) && Math.random() < 0.48) {
        unit.modules.trackTimer = Math.max(unit.modules.trackTimer, bullet.shellType === "he" ? 4.2 : 3.0);
        moduleText = "track damaged";
      }
      if ((surface.includes("rear") || surface.includes("engine")) && Math.random() < 0.5) {
        unit.modules.engineTimer = Math.max(unit.modules.engineTimer, 4.5);
        moduleText = moduleText || "engine damaged";
      }
      if (surface.includes("turret") && Math.random() < 0.38) {
        unit.modules.gunTimer = Math.max(unit.modules.gunTimer, 4.0);
        moduleText = moduleText || "gun damaged";
      }
      if ((surface.includes("turret") || surface.includes("upper front") || surface.includes("sloped front")) && Math.random() < 0.22) {
        unit.modules.commanderTimer = Math.max(unit.modules.commanderTimer, 4.0);
        moduleText = moduleText || "commander stunned";
      }
      if ((surface.includes("side") || surface.includes("rear")) && Math.random() < 0.24) {
        unit.modules.loaderTimer = Math.max(unit.modules.loaderTimer, 4.2);
        moduleText = moduleText || "loader stunned";
      }
      if ((surface.includes("front") || surface.includes("lower")) && Math.random() < 0.2) {
        unit.modules.driverTimer = Math.max(unit.modules.driverTimer, 4.2);
        moduleText = moduleText || "driver stunned";
      }
      if ((surface.includes("side") || surface.includes("rear")) && Math.random() < 0.08) {
        unit.modules.ammoRackTimer = Math.max(unit.modules.ammoRackTimer, 5.5);
        const rackDamage = Math.round((armorResult.damage || 0) * 0.35);
        unit.health -= rackDamage;
        moduleText = "ammo rack damaged";
      }
      if (bullet.shellType === "he" && Math.random() < 0.28) {
        unit.modules.trackTimer = Math.max(unit.modules.trackTimer, 3.2);
        moduleText = moduleText || "track damaged";
      }

      return moduleText;
    }

    function updateWeaponCooldown(unit, dt) {
      unit.cooldown = Math.max(0, unit.cooldown - dt);
      if (unit.cooldown <= 0 && unit.ammoInClip <= 0) unit.ammoInClip = unit.clipSize;
    }

    function tryFireUnit(unit, rotation, targetPoint = null) {
      if (!unit.alive || unit.cooldown > 0 || unit.ammoInClip <= 0) return false;
      fire(unit, rotation, targetPoint);
      if (unit.isPlayer) state.playerStats.shots += 1;
      unit.ammoInClip -= 1;
      const baseCooldown = unit.ammoInClip > 0 ? unit.intraClip : unit.reloadTime;
      unit.cooldown = baseCooldown * (unit.modules?.gunTimer > 0 ? 1.45 : 1) * (unit.modules?.loaderTimer > 0 ? 1.38 : 1) * (unit.modules?.commanderTimer > 0 ? 1.14 : 1);
      return true;
    }

    function destroyUnit(unit, killerTeam, showPopup = false, killerName = "Unknown tank", killerIsPlayer = false) {
      unit.alive = false;
      unit.health = 0;
      unit.mesh.visible = false;
      unit.respawnTimer = RESPAWN_TIME;
      state.explosions.push(createExplosion(scene, unit.mesh.position, true));
      playSound(state, "explode");
      if (showPopup) state.popups.push(createScorePopup(scene, unit.mesh.position, `${killerIsPlayer ? "KILLED" : killerTeam === "blue" ? "BLUE +1" : "RED +1"} ${unit.tankName}`, killerTeam === "blue" ? "#7bdcff" : "#ff847c"));
      if (killerTeam === "blue") state.blueScore += 1;
      if (killerTeam === "red") state.redScore += 1;
      if (showPopup && killerTeam === "blue" && unit.team === "red") state.playerStats.kills += 1;
      addKillFeed(`${killerTeam === "blue" ? "Blue" : "Red"} ${killerName} destroyed ${unit.team === "blue" ? "Blue" : "Red"} ${unit.tankName}`);
      if (killerIsPlayer) {
        state.lastHitCamera = { age: 0, text: `Destroyed ${unit.tankName}`, color: "text-sky-200" };
      }
      if (unit.isPlayer) {
        state.playerDestroyed = true;
        state.damageFlash = 0.35;
        state.lastHitCamera = { age: 0, text: `Destroyed by ${killerName}`, color: "text-red-200" };
      }
    }

    function checkRoundEnd() {
      if (state.redScore >= ROUND_SCORE_TO_WIN) {
        setRoundOver({ winner: "Red Team", blueScore: state.blueScore, redScore: state.redScore, stats: state.playerStats });
      } else if (state.blueScore >= ROUND_SCORE_TO_WIN) {
        setRoundOver({ winner: "Blue Team", blueScore: state.blueScore, redScore: state.redScore, stats: state.playerStats });
      }
    }

    function updateBot(unit, dt) {
      if (!unit.alive) return;
      unit.decisionTimer -= dt;
      if (!unit.target || !unit.target.alive || unit.decisionTimer <= 0) {
        unit.target = nearestEnemy(unit, state.units);
        unit.decisionTimer = rand(0.25, 0.85);
        if (Math.random() < 0.2) unit.flank *= -1;
      }
      if (!unit.target) return;

      const targetPos = unit.target.mesh.position;
      const pos = unit.mesh.position;
      const toTarget = targetPos.clone().sub(pos);
      const dist = toTarget.length();
      const lineBlocked = lineBlockedByCover(pos, targetPos, cover);
      const desiredTurret = Math.atan2(-toTarget.x, -toTarget.z);
      if (unit.mesh.userData.fixedGun) {
        const localAim = clamp(wrapAngle(desiredTurret - unit.mesh.rotation.y), -(unit.mesh.userData.gunArc || 0.28), unit.mesh.userData.gunArc || 0.28);
        unit.turretRotation = unit.mesh.rotation.y + localAim;
        unit.mesh.userData.turret.rotation.y = localAim;
      } else {
        unit.turretRotation += wrapAngle(desiredTurret - unit.turretRotation) * Math.min(1, dt * 5.5);
        unit.mesh.userData.turret.rotation.y = unit.turretRotation - unit.mesh.rotation.y;
      }

      const role = getTankMeta(unit.tankType).role;
      const isTD = role.includes("destroyer") || role.includes("TD");
      const isScout = role.includes("scout") || role.includes("flanker") || role.includes("Speed") || role.includes("Autoloader");
      const isHeavy = role.includes("Heavy") || unit.tankType === "matilda" || unit.tankType === "pz2j";
      const isAutoloader = unit.clipSize > 1;
      const idealRange = isTD ? 40 : isScout ? 30 : isHeavy ? 20 : 24;
      const healthPct = unit.health / unit.maxHealth;
      const frontToEnemy = forwardFromRotation(unit.mesh.rotation.y).dot(toTarget.clone().normalize());
      let moveDir = new THREE.Vector3();
      if (isAutoloader && unit.ammoInClip <= 0 && dist < 35) {
        moveDir.copy(toTarget).normalize().multiplyScalar(-1.25);
      } else if (isTD && dist < 25 && !lineBlocked) {
        moveDir.copy(toTarget).normalize().multiplyScalar(-1.05);
      } else if (isHeavy && dist < idealRange + 7 && !lineBlocked) {
        moveDir.copy(toTarget).normalize().multiplyScalar(0.3);
      } else if (healthPct < 0.35 && dist < 32) {
        moveDir.copy(toTarget).normalize().multiplyScalar(-1.15);
      } else if (dist > idealRange || lineBlocked) {
        moveDir.copy(toTarget).normalize();
      } else if (dist < 13) {
        moveDir.copy(toTarget).normalize().multiplyScalar(-1);
      } else if (frontToEnemy < 0.35) {
        moveDir.copy(toTarget).normalize().multiplyScalar(0.35);
      } else {
        moveDir.set(-toTarget.z, 0, toTarget.x).normalize().multiplyScalar(unit.flank * 0.72);
      }

      moveUnit(unit, moveDir, dt, cover, state.units);

      updateWeaponCooldown(unit, dt);
      const aimError = Math.abs(wrapAngle(unit.turretRotation - desiredTurret));
      if (dist < (isTD ? 54 : isScout ? 38 : 42) && !lineBlocked && aimError < (unit.modules?.commanderTimer > 0 ? 0.11 : 0.16) && unit.cooldown <= 0) {
        tryFireUnit(unit, unit.turretRotation, targetPos.clone().setY(unit.target.health < 45 ? 0.95 : 1.35));
        if (unit.clipSize === 1 && unit.cooldown > 0) unit.cooldown += rand(0, 0.35);
      }
    }

    function animate(now) {
      animationId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      state.running = started && !roundOver;
      if (state.running) {
        for (const unit of state.units) {
          updateModules(unit, dt);
          if (!unit.alive) {
            unit.respawnTimer = Math.max(0, unit.respawnTimer - dt);
            if (unit.respawnTimer <= 0) {
              const spawn = findClearSpawn(unit.team, unit.index, cover, state.units.filter((u) => u !== unit));
              unit.mesh.position.copy(spawn.position);
              unit.mesh.rotation.y = spawn.facing;
              unit.turretRotation = spawn.facing;
              unit.mesh.userData.turret.rotation.y = 0;
              unit.health = unit.maxHealth;
              unit.alive = true;
              unit.mesh.visible = true;
              unit.cooldown = unit.isPlayer ? 0 : rand(0.35, 1.0);
              unit.ammoInClip = unit.clipSize;
              unit.stuckTime = 0;
              unit.lastPosition.copy(unit.mesh.position);
              if (unit.isPlayer) state.popups.push(createScorePopup(scene, unit.mesh.position, "RESPAWN", unit.team === "blue" ? "#7bdcff" : "#ff847c"));
              if (unit.isPlayer) playSound(state, "respawn");
            }
          }
          updateHealthBar(unit.mesh.userData.healthBar, unit.health, unit.maxHealth, camera);
        }

        raycaster.setFromCamera(state.mouse, camera);
        raycaster.ray.intersectPlane(groundPlane, aimPoint);
        aimMarker.position.set(aimPoint.x, 0, aimPoint.z);
        aimMarker.visible = player.alive && Number.isFinite(aimPoint.x) && Number.isFinite(aimPoint.z);

        if (player.alive) {
          const playerPos = player.mesh.position;
          const aimDx = aimPoint.x - playerPos.x;
          const aimDz = aimPoint.z - playerPos.z;
          const desiredTurret = Math.atan2(-aimDx, -aimDz);
          if (player.mesh.userData.fixedGun) {
            const localAim = clamp(wrapAngle(desiredTurret - player.mesh.rotation.y), -(player.mesh.userData.gunArc || 0.28), player.mesh.userData.gunArc || 0.28);
            player.turretRotation = player.mesh.rotation.y + localAim;
            player.mesh.userData.turret.rotation.y = localAim;
          } else {
            player.turretRotation += wrapAngle(desiredTurret - player.turretRotation) * Math.min(1, dt * 12);
            player.mesh.userData.turret.rotation.y = player.turretRotation - player.mesh.rotation.y;
          }

          let throttle = 0;
          if (state.keys.KeyW || state.keys.ArrowUp) throttle += 1;
          if (state.keys.KeyS || state.keys.ArrowDown) throttle -= 1;

          let steer = 0;
          if (state.keys.KeyA || state.keys.ArrowLeft) steer += 1;
          if (state.keys.KeyD || state.keys.ArrowRight) steer -= 1;

          player.mesh.rotation.y += steer * dt * (player.turnSpeed ?? 2.35) * (player.modules?.driverTimer > 0 ? 0.55 : 1) * (throttle < 0 ? -1 : 1);
          const move = forwardFromRotation(player.mesh.rotation.y).multiplyScalar(throttle * dt * effectiveUnitSpeed(player));
          const candidate = playerPos.clone().add(move);
          candidate.x = clamp(candidate.x, -HALF_WORLD + 2.5, HALF_WORLD - 2.5);
          candidate.z = clamp(candidate.z, -HALF_WORLD + 2.5, HALF_WORLD - 2.5);
          if (!isBlocked(candidate, cover, 0.75)) playerPos.copy(candidate);

          updateWeaponCooldown(player, dt);
          const wantsFire = state.keys.Space || state.mouseDown;
          if (wantsFire && !state.shootHeld && player.cooldown <= 0) {
            tryFireUnit(player, player.turretRotation, aimPoint.clone().setY(0.08));
          }
          state.shootHeld = Boolean(wantsFire);
        } else {
          state.shootHeld = false;
        }

        for (const unit of state.units) {
          if (!unit.isPlayer) updateBot(unit, dt);
        }

        const nextBullets = [];
        for (const bullet of state.bullets) {
          bullet.age += dt;
          bullet.ignoreTime = Math.max(0, bullet.ignoreTime - dt);
          const prev = bullet.mesh.position.clone();
          bullet.previousPosition.copy(prev);
          bullet.velocity.y -= SHELL_GRAVITY * dt;
          bullet.mesh.position.add(bullet.velocity.clone().multiplyScalar(dt));
          bullet.distanceTraveled += prev.distanceTo(bullet.mesh.position);
          const p = bullet.mesh.position;
          const outside = Math.abs(p.x) > HALF_WORLD || Math.abs(p.z) > HALF_WORLD || p.y < 0.05 || bullet.age > 3.6 || bullet.velocity.length() < 6;

          if (outside || shellHitsCover(prev, p, cover)) {
            state.explosions.push(createExplosion(scene, p, false));
            playSound(state, "impact");
            if (!state.visualEffects) state.visualEffects = [];
            state.visualEffects.push(createImpactSpark(scene, bullet.mesh.position.clone(), true, armorResult.overpen ? 0xa7f3d0 : 0xffdd88));
            scene.remove(bullet.mesh);
            bullet.mesh.geometry.dispose();
            bullet.mesh.material.dispose();
            continue;
          }

          let bestHit = null;
          let bestUnit = null;
          for (const unit of state.units) {
            if (!unit.alive || unit.team === bullet.team) continue;
            if (bullet.ignoreId === unit.id && bullet.ignoreTime > 0) continue;
            const hitInfo = intersectSegmentTank(prev, p, unit);
            if (hitInfo && (!bestHit || hitInfo.t < bestHit.t)) {
              bestHit = hitInfo;
              bestUnit = unit;
            }
          }

          if (bestHit && bestUnit) {
            if (bullet.isPlayerShot) state.playerStats.hits += 1;
            bullet.mesh.position.copy(bestHit.worldPoint);
            const armorResult = resolveArmorHit(bullet, bestUnit, bestHit);

            if (armorResult.type === "ricochet") {
              if (bullet.isPlayerShot) state.playerStats.ricochets += 1;
              if (bestUnit.isPlayer) state.playerStats.damageBlocked += Math.round(armorResult.currentPen || 0);
              const speed = bullet.velocity.length() * 0.68;
              const reflected = bullet.velocity.clone().reflect(bestHit.normalWorld).normalize().multiplyScalar(speed);
              bullet.velocity.copy(reflected);
              bullet.penetration *= 0.48;
              bullet.ricocheted = true;
              bullet.ignoreId = bestUnit.id;
              bullet.ignoreTime = 0.16;
              bullet.mesh.position.add(bestHit.normalWorld.clone().multiplyScalar(0.55));
              state.explosions.push(createExplosion(scene, bestHit.worldPoint, false));
              playSound(state, "ricochet");
              if (!state.visualEffects) state.visualEffects = [];
              state.visualEffects.push(createImpactSpark(scene, bullet.mesh.position.clone(), true, 0xfff1a3));
              if (bestUnit.isPlayer || bullet.isPlayerShot) state.popups.push(createScorePopup(scene, bestHit.worldPoint, "RICOCHET", "#c9f2ff"));
              nextBullets.push(bullet);
              continue;
            }

            if (armorResult.type === "blocked") {
              if (bestUnit.isPlayer) state.playerStats.damageBlocked += Math.round(armorResult.currentPen || 0);
              state.explosions.push(createExplosion(scene, bestHit.worldPoint, false));
              playSound(state, bullet.shellType === "he" ? "explode" : "blocked");
              if (!state.visualEffects) state.visualEffects = [];
              state.visualEffects.push(bullet.shellType === "he" ? createSmokePuff(scene, bullet.mesh.position.clone(), 1.45, true) : createImpactSpark(scene, bullet.mesh.position.clone(), false, 0xcfd6df));
              if (bullet.shellType === "he") {
                const splash = armorResult.splashDamage || 0;
                if (splash > 0) {
                  if (bullet.isPlayerShot) {
                    state.playerStats.damage += splash;
                    state.lastHitCamera = { age: 0, text: `HE splash: ${splash} damage`, color: "text-yellow-200" };
                  }
                  bestUnit.health -= splash;
                  if (bestUnit.isPlayer) state.playerStats.damageReceived += splash;
                  if (!bestUnit.modules) bestUnit.modules = { trackTimer: 0, engineTimer: 0, gunTimer: 0, driverTimer: 0, commanderTimer: 0, loaderTimer: 0, ammoRackTimer: 0 };
                  bestUnit.modules.trackTimer = Math.max(bestUnit.modules.trackTimer || 0, 2.4);
                  if (bestUnit.isPlayer || bullet.isPlayerShot) state.popups.push(createScorePopup(scene, bestHit.worldPoint, `HE SPLASH -${splash}`, "#ffd36a"));
                  if (bestUnit.health <= 0) destroyUnit(bestUnit, bullet.team, bestUnit.isPlayer || bullet.isPlayerShot, bullet.ownerName, bullet.isPlayerShot);
                } else if (bestUnit.isPlayer || bullet.isPlayerShot) {
                  if (bullet.isPlayerShot) {
                    state.playerStats.blocked += 1;
                    state.lastHitCamera = { age: 0, text: "HE: no damage", color: "text-slate-200" };
                  }
                  state.popups.push(createScorePopup(scene, bestHit.worldPoint, "HE NO DAMAGE", "#d7dce2"));
                }
              } else if (bestUnit.isPlayer || bullet.isPlayerShot) {
                if (bullet.isPlayerShot) {
                  state.playerStats.blocked += 1;
                  state.lastHitCamera = { age: 0, text: `Blocked by ${armorResult.surface}`, color: "text-slate-200" };
                }
                state.popups.push(createScorePopup(scene, bestHit.worldPoint, `BLOCKED ${armorResult.surface.toUpperCase()}`, "#d7dce2"));
              }
              scene.remove(bullet.mesh);
              bullet.mesh.geometry.dispose();
              bullet.mesh.material.dispose();
              continue;
            }

            const moduleText = applyModuleDamage(bestUnit, armorResult, bullet);
            if (bullet.isPlayerShot) {
              state.playerStats.penetrations += 1;
              state.playerStats.damage += Math.max(0, armorResult.damage);
              if (armorResult.overpen) state.playerStats.overpens += 1;
              if (moduleText) state.playerStats.modules += 1;
              state.lastHitCamera = { age: 0, text: `${armorResult.damage} damage · ${armorResult.surface}${moduleText ? ` · ${moduleText}` : ""}`, color: "text-yellow-200" };
            }
            bestUnit.health -= armorResult.damage;
            if (bestUnit.isPlayer) state.playerStats.damageReceived += Math.max(0, armorResult.damage);
            state.explosions.push(createExplosion(scene, bestHit.worldPoint, bestUnit.health <= 0));
            playSound(state, bestUnit.health <= 0 ? "explode" : "impact");
            if (bestUnit.isPlayer || bullet.isPlayerShot) {
              const extraText = moduleText ? ` · ${moduleText}` : "";
              state.popups.push(createScorePopup(scene, bestHit.worldPoint, `${armorResult.overpen ? "OVERPEN " : ""}-${armorResult.damage} ${armorResult.surface}${extraText}`, armorResult.overpen ? "#a7f3d0" : "#fff59d"));
              if (moduleText) addKillFeed(`${bestUnit.isPlayer ? "You" : bestUnit.team === "blue" ? "Blue" : "Red"} ${moduleText}`);
            }

            if (bestUnit.isPlayer) {
              state.damageFlash = 0.22;            }
            if (bestUnit.health <= 0) destroyUnit(bestUnit, bullet.team, bestUnit.isPlayer || bullet.isPlayerShot, bullet.ownerName, bullet.isPlayerShot);

            if (armorResult.overpen) {
              bullet.penetration = Math.max(0, armorResult.currentPen - armorResult.effectiveArmor * 1.55);
              bullet.velocity.multiplyScalar(0.82);
              bullet.ignoreId = bestUnit.id;
              bullet.ignoreTime = 0.22;
              bullet.mesh.position.copy(bestHit.worldPoint).add(bullet.velocity.clone().normalize().multiplyScalar(0.75));
              if (bestUnit.isPlayer || bullet.isPlayerShot) {
                const overpenText = bestUnit.alive ? `OVERPEN -${armorResult.damage}` : `OVERPEN KILL ${bestUnit.tankName}`;
                state.popups.push(createScorePopup(scene, bestHit.worldPoint, overpenText, "#a7f3d0"));
                if (bullet.isPlayerShot) {
                  state.lastHitCamera = {
                    age: 0,
                    text: bestUnit.alive ? `${armorResult.damage} damage · overpenetration` : `Destroyed ${bestUnit.tankName} · overpenetration`,
                    color: bestUnit.alive ? "text-emerald-200" : "text-sky-200",
                  };
                }
              }
              nextBullets.push(bullet);
              continue;
            }

            scene.remove(bullet.mesh);
            bullet.mesh.geometry.dispose();
            bullet.mesh.material.dispose();
          } else {
            nextBullets.push(bullet);
          }
        }
        state.bullets = nextBullets;

        state.killFeed = state.killFeed.map((item) => ({ ...item, age: item.age + dt })).filter((item) => item.age < 7).slice(0, 6);

        if (state.visualEffects?.length) {
          const remainingEffects = [];
          for (const effect of state.visualEffects) {
            effect.userData.life -= dt;
            const lifeRatio = clamp(effect.userData.life / Math.max(0.001, effect.userData.maxLife || 1), 0, 1);

            if (effect.userData.vel) effect.position.addScaledVector(effect.userData.vel, dt);
            effect.scale.multiplyScalar(1 + dt * (effect.userData.maxLife > 1 ? 0.9 : 2.6));
            effect.traverse?.((child) => {
              if (child.material && "opacity" in child.material) child.material.opacity = Math.min(child.material.opacity, lifeRatio * 0.95);
            });
            if (effect.material && "opacity" in effect.material) effect.material.opacity = lifeRatio * 0.55;

            if (effect.userData.life > 0) remainingEffects.push(effect);
            else disposeVisualObject(effect, scene);
          }
          state.visualEffects = remainingEffects;
        }
        if (state.lastHitCamera) {
          state.lastHitCamera.age += dt;
          if (state.lastHitCamera.age > 2.8) state.lastHitCamera = null;
        }

        const nextPopups = [];
        for (const popup of state.popups) {
          popup.age += dt;
          popup.sprite.position.y += dt * 0.9;
          popup.sprite.material.opacity = Math.max(0, 1 - popup.age * 0.48);
          popup.sprite.lookAt(camera.position);
          if (popup.age < 2.0) {
            nextPopups.push(popup);
          } else {
            scene.remove(popup.sprite);
            popup.texture.dispose();
            popup.material.dispose();
          }
        }
        state.popups = nextPopups;

        const nextExplosions = [];
        for (const boom of state.explosions) {
          boom.age += dt;
          const opacity = Math.max(0, 0.9 - boom.age * (boom.big ? 1.12 : 2.1));
          boom.mesh.material.opacity = opacity;
          boom.mesh.scale.addScalar(dt * (boom.big ? 5.4 : 3.1));
          boom.light.intensity = opacity * (boom.big ? 5 : 2.5);
          if (opacity > 0.03) {
            nextExplosions.push(boom);
          } else {
            scene.remove(boom.mesh);
            scene.remove(boom.light);
            boom.mesh.geometry.dispose();
            boom.mesh.material.dispose();
          }
        }
        state.explosions = nextExplosions;        state.damageFlash = Math.max(0, state.damageFlash - dt);

        checkRoundEnd();
        state.hudTimer -= dt;
        if (state.hudTimer <= 0) {
          state.hudTimer = 0.12;
          setHudFromState(`First to ${ROUND_SCORE_TO_WIN} kills`);
        }
      }

      let cameraSubject = player.alive ? player : state.units.find((u) => u.alive && u.team === "blue") || player;
      const camForward = cameraSubject ? cameraSubject.mesh.rotation.y : Math.PI;
      const camOffset = new THREE.Vector3(0, 27, 40).applyAxisAngle(new THREE.Vector3(0, 1, 0), camForward);
      cameraTarget.copy(cameraSubject.mesh.position).add(camOffset);
      camera.position.lerp(cameraTarget, 1 - Math.pow(0.001, dt));      camera.lookAt(cameraSubject.mesh.position.x, 1.2, cameraSubject.mesh.position.z);

      renderer.render(scene, camera);
    }

    animate(performance.now());
    onResize();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((m) => m.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [restartToken, started, roundOver, selectedTankType]);

  useEffect(() => {
    function onRestartKey(event) {
      if (event.code === "KeyR" && roundOver) startGame();
    }
    window.addEventListener("keydown", onRestartKey);
    return () => window.removeEventListener("keydown", onRestartKey);
  }, [roundOver]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950 text-white">
      <div ref={mountRef} className="absolute inset-0" />

      {!started && !roundOver && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-950/90 p-5 shadow-2xl">
            <div className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-sky-300">▣ Tank Forces</div>
            <h1 className="text-4xl font-black tracking-tight">7v7 open-field tank battle.</h1>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Choose your vehicle in the garage, then command the lead blue tank across a WoT-inspired open field with ridges, rocks, wrecks, and long firing lanes.
            </p>
            <div className="mt-5 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 sm:grid-cols-2">
              <div><b>Mode:</b> 7v7 team deathmatch</div>
              <div><b>Goal:</b> first to 30 kills</div>
              <div><b>Field map:</b> ridges and open lanes</div>
              <div><b>Battlefield:</b> rocks, ridges, wrecks, open shots</div>
              <div><b>Move:</b> WASD or arrows</div>
              <div><b>Aim:</b> ground marker sets shell range</div>
              <div><b>Fire:</b> click or space</div>
              <div><b>Armor:</b> lower plates are weakspots</div>
            </div>
            <div className="mt-4 rounded-2xl border border-sky-300/20 bg-sky-300/10 p-4 text-xs leading-5 text-sky-100">
              Tip: use ridges and wrecks for cover, then aim for lower plates or side armor from distance.
            </div>

            <div className="mt-4 grid min-h-0 flex-1 gap-5 overflow-y-auto pr-2 lg:grid-cols-[1.2fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">Garage</div>
                  <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">Live 3D preview</div>
                </div>
                <GaragePreview tankType={selectedTankType} />
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Selected vehicle</div>
                <div className="mt-1 text-3xl font-black text-white">{TANK_TYPES[selectedTankType].name}</div>
                <div className="mt-1 flex gap-2 text-xs text-slate-300">
                  <span className="rounded-full bg-sky-300/15 px-2 py-1 text-sky-200">Tier {getTankMeta(selectedTankType).tier}</span>
                  <span className="rounded-full bg-white/10 px-2 py-1">{getTankMeta(selectedTankType).role}</span>
                </div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Armor viewer</div>
                    <div className="flex gap-1">
                      {["front", "side", "rear"].map((view) => (
                        <button key={view} onClick={() => setArmorView(view)} className={`rounded px-2 py-1 text-[10px] uppercase ${armorView === view ? "bg-sky-300 text-slate-950" : "bg-white/10 text-slate-300"}`}>{view}</button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-2 flex items-center gap-2 text-[11px] text-slate-400">
                    <span>Angle</span>
                    <input type="range" min="0" max="65" value={armorAngle} onChange={(e) => setArmorAngle(Number(e.target.value))} className="w-full" />
                    <span className="w-8 text-right">{armorAngle}°</span>
                  </div>
                  {(() => {
                    const armor = getEffectiveArmorProfile(selectedTankType, armorView === "front" ? armorAngle : 0);
                    const strongest = Math.max(...Object.values(armor));
                    const weakest = Math.min(...Object.values(armor));
                    return (
                      <div className="grid grid-cols-[1fr_1.45fr] gap-3 text-xs text-slate-300">
                        <div className="relative h-28 rounded-xl bg-slate-950/70">
                          <div className={`absolute left-1/2 top-2 h-5 w-10 -translate-x-1/2 rounded ${armorColorClass(armor.turret)}`} title="Turret / gun shield" />
                          <div className={`absolute left-1/2 top-8 h-7 w-16 -translate-x-1/2 rounded ${armorColorClass(armor.upperFront)}`} title="Upper front" />
                          <div className={`absolute left-1/2 top-16 h-5 w-20 -translate-x-1/2 rounded ${armorColorClass(armor.lowerFront)}`} title="Lower front" />
                          <div className={`absolute left-2 top-10 h-12 w-3 rounded ${armorColorClass(armor.side)}`} title="Left side" />
                          <div className={`absolute right-2 top-10 h-12 w-3 rounded ${armorColorClass(armor.side)}`} title="Right side" />
                          <div className={`absolute left-1/2 bottom-2 h-3 w-14 -translate-x-1/2 rounded ${armorColorClass(armor.rear)}`} title="Rear" />
                        </div>
                        <div className="space-y-1">
                          <div>Turret/gun shield: <b className="text-white">{Math.round(armor.turret)}</b></div>
                          <div>{armorView === "rear" ? "Rear" : armorView === "side" ? "Side upper" : "Upper front"}: <b className="text-white">{Math.round(armorView === "rear" ? armor.rear : armorView === "side" ? armor.side : armor.upperFront)}</b></div>
                          <div>{armorView === "rear" ? "Rear lower" : armorView === "side" ? "Side lower" : "Lower front"}: <b className="text-white">{Math.round(armorView === "rear" ? armor.rear * 0.85 : armorView === "side" ? armor.side * 0.85 : armor.lowerFront)}</b></div>
                          <div>Side: <b className="text-white">{Math.round(armor.side)}</b></div>
                          <div>Roof: <b className="text-white">{Math.round(armor.roof)}</b></div>
                          <div className="pt-1 text-slate-500">Strongest {Math.round(strongest)} · weakest {Math.round(weakest)}</div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Combat profile</div>
                  {Object.entries(getTankBars(selectedTankType)).map(([label, value]) => (
                    <div key={label} className="mb-2 last:mb-0">
                      <div className="mb-1 flex justify-between text-[11px] uppercase text-slate-400"><span>{label}</span><span>{Math.round(value * 100)}</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-sky-300" style={{ width: `${value * 100}%` }} /></div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
                  <div className="rounded-xl bg-white/5 p-3">HP<br /><b className="text-white">{TANK_TYPES[selectedTankType].health * HP_MULTIPLIER}</b></div>
                  <div className="rounded-xl bg-white/5 p-3">Speed<br /><b className="text-white">{TANK_TYPES[selectedTankType].speed}</b></div>
                  <div className="rounded-xl bg-white/5 p-3">Turn<br /><b className="text-white">{TANK_TYPES[selectedTankType].turnSpeed}</b></div>
                  <div className="rounded-xl bg-white/5 p-3">Reload<br /><b className="text-white">{TANK_TYPES[selectedTankType].reload}s</b></div>
                  <div className="rounded-xl bg-white/5 p-3">Penetration<br /><b className="text-white">{TANK_TYPES[selectedTankType].penMin}-{TANK_TYPES[selectedTankType].penMax}</b></div>
                  <div className="rounded-xl bg-white/5 p-3">Gun<br /><b className="text-white">{TANK_TYPES[selectedTankType].clipSize > 1 ? `${TANK_TYPES[selectedTankType].clipSize}-round` : "single-shot"}</b></div>
                </div>

                <button
                  onClick={startGame}
                  className="mt-5 w-full rounded-2xl bg-sky-400 px-5 py-4 font-black text-slate-950 shadow-lg transition hover:bg-sky-300"
                >
                  Enter Battle
                </button>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Garage filters</div>
                  <div className="grid grid-cols-2 gap-2">
                    <select value={garageTierFilter} onChange={(e) => setGarageTierFilter(e.target.value)} className="rounded-xl bg-slate-950/80 px-3 py-2 text-xs text-white outline-none">
                      {['All', 'II', 'III', 'IV'].map((tier) => <option key={tier}>{tier}</option>)}
                    </select>
                    <select value={garageRoleFilter} onChange={(e) => setGarageRoleFilter(e.target.value)} className="rounded-xl bg-slate-950/80 px-3 py-2 text-xs text-white outline-none">
                      {['All', 'Light', 'Medium', 'Heavy', 'TD', 'Autoloader', 'HE'].map((role) => <option key={role}>{role}</option>)}
                    </select>
                  </div>
                </div>

                <div className="mt-4 max-h-56 overflow-y-auto pr-1 grid gap-2 lg:max-h-64">
                  {Object.entries(TANK_TYPES)
                    .filter(([id]) => garageTierFilter === "All" || getTankMeta(id).tier === garageTierFilter)
                    .filter(([id, tank]) => {
                      if (garageRoleFilter === "All") return true;
                      const role = getTankMeta(id).role.toLowerCase();
                      if (garageRoleFilter === "TD") return role.includes("td") || role.includes("destroyer");
                      if (garageRoleFilter === "Autoloader") return tank.clipSize > 1;
                      if (garageRoleFilter === "HE") return tank.shellType === "he";
                      return role.includes(garageRoleFilter.toLowerCase());
                    })
                    .sort(([a], [b]) => `${getTankMeta(a).tier}-${a}`.localeCompare(`${getTankMeta(b).tier}-${b}`))
                    .map(([id, tank]) => (
                    <button
                      key={id}
                      onClick={() => setSelectedTankType(id)}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${selectedTankType === id ? "border-sky-300 bg-sky-300/20" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                    >
                      <div className="font-bold text-white">{tank.name}</div>
                      <div className="text-xs text-slate-400">
                        Tier {getTankMeta(id).tier} · {getTankMeta(id).role} · HP {tank.health * HP_MULTIPLIER}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      )}

      {started && (
        <div className="pointer-events-none absolute inset-0 z-10 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <button
              onClick={returnToGarage}
              className="pointer-events-auto rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-xs font-black uppercase tracking-[0.18em] text-sky-200 shadow-xl backdrop-blur transition hover:bg-slate-800"
            >
              Garage
            </button>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 shadow-xl backdrop-blur">
              <div className="mb-2 text-sm font-semibold text-sky-200">▣ {hud.tankName} hull</div>
              <div className="h-3 w-60 overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full transition-all ${hud.health > 40 ? "bg-sky-300" : "bg-yellow-300"}`} style={{ width: `${clamp((hud.health / hud.maxHealth) * 100, 0, 100)}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>{hud.clipSize > 1 ? `Magazine ${hud.ammo}/${hud.clipSize}` : "Cannon reload"}</span><span>{hud.reload >= 100 ? "READY" : `${hud.reload}%`}</span>
              </div>
              <div className="mt-1 h-2 w-60 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-yellow-300 transition-all" style={{ width: `${hud.reload}%` }} />
              </div>
              <div className="mt-3 text-xs text-slate-300">{hud.status}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-center shadow-xl backdrop-blur">
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-300">Team battle</div>
              <div className="grid grid-cols-3 items-center gap-4">
                <div>
                  <div className="text-2xl font-black text-sky-300">{hud.blueAlive}</div>
                  <div className="text-xs text-slate-300">Blue alive</div>
                </div>
                <div>
                  <div className="text-xl font-black">{hud.blueScore} - {hud.redScore}</div>
                  <div className="text-xs text-slate-300">First to 30</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-red-300">{hud.redAlive}</div>
                  <div className="text-xs text-slate-300">Red alive</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3 shadow-xl backdrop-blur">
              <div className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Minimap</div>
              <div className="relative h-36 w-36 overflow-hidden rounded-xl border border-white/10 bg-emerald-950/70">
                <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
                <div className="absolute left-0 top-1/2 h-px w-full bg-white/10" />
                <div className="absolute left-[15%] top-[18%] h-[28%] w-[26%] rounded-full border border-lime-300/20" />
                <div className="absolute right-[14%] bottom-[18%] h-[28%] w-[26%] rounded-full border border-lime-300/20" />
                {hud.minimap?.map((dot) => (
                  <div
                    key={dot.id}
                    className={`absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${dot.player ? "ring-2 ring-white" : ""} ${dot.team === "blue" ? "bg-sky-300" : "bg-red-400"} ${dot.alive ? "opacity-100" : "opacity-25"}`}
                    style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="w-56 rounded-2xl border border-white/10 bg-slate-950/70 p-3 shadow-xl backdrop-blur">
              <div className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Kill feed</div>
              <div className="space-y-1 text-xs text-slate-200">
                {hud.killFeed?.length ? hud.killFeed.map((item) => (
                  <div key={item.id} className="rounded-lg bg-white/5 px-2 py-1 text-left">{item.text}</div>
                )) : <div className="text-center text-slate-500">No kills yet</div>}
              </div>
            </div>
          </div>

          <div className={`absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 ${hud.penColor} bg-slate-950/20 text-xl text-white/85`}>
            ＋
            <div className="absolute top-full mt-1 whitespace-nowrap rounded bg-slate-950/70 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white/80">{hud.penText}</div>
          </div>
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/10 bg-slate-950/65 px-4 py-3 text-xs text-slate-300 shadow-xl backdrop-blur">
            7v7 · first to 30 kills · open field map · mouse sets shell landing marker
          </div>
          {hud.hitCamera && (
            <div className={`absolute left-1/2 top-[58%] -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/75 px-5 py-3 text-sm font-black shadow-xl backdrop-blur ${hud.hitCamera.color || "text-yellow-200"}`}>
              {hud.hitCamera.text}
            </div>
          )}
          {(hud.modules?.trackTimer > 0 || hud.modules?.engineTimer > 0 || hud.modules?.gunTimer > 0 || hud.modules?.driverTimer > 0 || hud.modules?.commanderTimer > 0 || hud.modules?.loaderTimer > 0 || hud.modules?.ammoRackTimer > 0) && (
            <div className="absolute bottom-20 left-4 rounded-2xl border border-yellow-300/20 bg-slate-950/75 px-4 py-3 text-xs text-yellow-100 shadow-xl backdrop-blur">
              {hud.modules?.trackTimer > 0 && <div>TRACK BROKEN · repairing {Math.ceil(hud.modules.trackTimer)}s</div>}
              {hud.modules?.engineTimer > 0 && <div>ENGINE DAMAGED · {Math.ceil(hud.modules.engineTimer)}s</div>}
              {hud.modules?.gunTimer > 0 && <div>GUN DAMAGED · {Math.ceil(hud.modules.gunTimer)}s</div>}
              {hud.modules?.driverTimer > 0 && <div>DRIVER STUNNED · steering reduced {Math.ceil(hud.modules.driverTimer)}s</div>}
              {hud.modules?.commanderTimer > 0 && <div>COMMANDER STUNNED · crew efficiency reduced {Math.ceil(hud.modules.commanderTimer)}s</div>}
              {hud.modules?.loaderTimer > 0 && <div>LOADER STUNNED · reload slowed {Math.ceil(hud.modules.loaderTimer)}s</div>}
              {hud.modules?.ammoRackTimer > 0 && <div>AMMO RACK DAMAGED · unstable {Math.ceil(hud.modules.ammoRackTimer)}s</div>}
            </div>
          )}
          {gameRef.current?.damageFlash > 0 && <div className="absolute inset-0 bg-red-500/20" />}
        </div>
      )}

      {roundOver && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-slate-950/95 p-7 text-center shadow-2xl">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-sky-500/20 text-3xl text-sky-200">★</div>
            <h2 className="text-3xl font-black">{roundOver.winner} wins</h2>
            <p className="mt-2 text-slate-300">Final score: Blue {roundOver.blueScore} - Red {roundOver.redScore}</p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
              <div className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Battle results</div>
              <div className="grid grid-cols-2 gap-2 text-sm text-slate-200">
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Shots fired</div><b>{roundOver.stats?.shots ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Hits</div><b>{roundOver.stats?.hits ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Penetrations</div><b>{roundOver.stats?.penetrations ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Kills</div><b>{roundOver.stats?.kills ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Damage dealt</div><b>{Math.round(roundOver.stats?.damage ?? 0)}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Blocked / no damage</div><b>{roundOver.stats?.blocked ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Modules damaged</div><b>{roundOver.stats?.modules ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Accuracy</div><b>{roundOver.stats?.shots ? Math.round(((roundOver.stats?.hits ?? 0) / roundOver.stats.shots) * 100) : 0}%</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Overpens</div><b>{roundOver.stats?.overpens ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Ricochets caused</div><b>{roundOver.stats?.ricochets ?? 0}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Damage blocked</div><b>{Math.round(roundOver.stats?.damageBlocked ?? 0)}</b></div>
                <div className="rounded-xl bg-slate-950/60 p-3"><div className="text-xs text-slate-400">Damage received</div><b>{Math.round(roundOver.stats?.damageReceived ?? 0)}</b></div>
              </div>
              <div className="mt-4 rounded-2xl border border-sky-300/15 bg-sky-300/10 p-3 text-center">
                <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-sky-200">Medals</div>
                <div className="mb-2 text-[11px] text-slate-400">Hover medals to see how they are earned.</div>
                <div className="flex flex-wrap justify-center gap-2 text-xs">
                  {(roundOver.stats?.kills ?? 0) >= 5 && <span title="Top Gun: destroy 5 or more enemy tanks in one battle." className="rounded-full bg-yellow-300/20 px-3 py-1 text-yellow-100 cursor-help">Top Gun</span>}
                  {(roundOver.stats?.damage ?? 0) >= 900 && <span title="High Caliber: deal at least 900 damage in one battle." className="rounded-full bg-orange-300/20 px-3 py-1 text-orange-100 cursor-help">High Caliber</span>}
                  {(roundOver.stats?.damageBlocked ?? 0) >= 500 && <span title="Steel Wall: block at least 500 damage with your armor." className="rounded-full bg-slate-300/20 px-3 py-1 text-slate-100 cursor-help">Steel Wall</span>}
                  {(roundOver.stats?.shots ?? 0) >= 5 && ((roundOver.stats?.hits ?? 0) / Math.max(1, roundOver.stats?.shots ?? 1)) >= 0.75 && <span title="Sniper: fire at least 5 shots and hit with 75% or better accuracy." className="rounded-full bg-emerald-300/20 px-3 py-1 text-emerald-100 cursor-help">Sniper</span>}
                  {(roundOver.stats?.modules ?? 0) >= 3 && <span title="Mechanic's Nightmare: damage 3 or more enemy modules or crew members." className="rounded-full bg-purple-300/20 px-3 py-1 text-purple-100 cursor-help">Mechanic's Nightmare</span>}
                  {(roundOver.stats?.overpens ?? 0) >= 2 && <span title="Needle Shot: score 2 or more overpenetrations in one battle." className="rounded-full bg-cyan-300/20 px-3 py-1 text-cyan-100 cursor-help">Needle Shot</span>}
                  {!(roundOver.stats?.kills >= 5 || roundOver.stats?.damage >= 900 || roundOver.stats?.damageBlocked >= 500 || ((roundOver.stats?.shots ?? 0) >= 5 && ((roundOver.stats?.hits ?? 0) / Math.max(1, roundOver.stats?.shots ?? 1)) >= 0.75) || roundOver.stats?.modules >= 3 || roundOver.stats?.overpens >= 2) && <span className="rounded-full bg-white/10 px-3 py-1 text-slate-300">No medals earned</span>}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-400">Press R or use the button below to restart.</p>
            <button
              onClick={startGame}
              className="mt-5 w-full rounded-2xl bg-sky-400 px-5 py-4 font-black text-slate-950 shadow-lg transition hover:bg-sky-300"
            >
              ↻ Restart Match
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TankGame;
