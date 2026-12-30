/**
 * VixWall Open LED Video Wall Engineering Formulas
 * Interactive web calculators: https://vixwall.com/calculator
 * License: MIT
 */

const SQFT_PER_SQM = 10.7639104;
const LBS_PER_KG = 2.20462262;
const SQRT_3 = Math.sqrt(3);

export const NOVASTAR_PROCESSORS = [
  { model: "VX400", ports: 4, maxPixels: 2_600_000, tier: "Compact 1080p all-in-one" },
  { model: "VX600", ports: 6, maxPixels: 3_900_000, tier: "Mid-size 2K / church sanctuary all-in-one (HDMI 1.3 max 1920x1200@60Hz per input)" },
  { model: "VX1000", ports: 10, maxPixels: 6_500_000, tier: "Large venue / touring 3.8K all-in-one (HDMI 1.4 max 4K@30Hz per input)" },
  { model: "VX16s", ports: 16, maxPixels: 10_400_000, tier: "True 4K UHD dual-PSU touring controller" },
  { model: "VX2000 Pro", ports: 20, maxPixels: 13_000_000, tier: "Single-unit 4K@60Hz HDMI 2.0 / DP 1.2 all-in-one processor" },
  { model: "MX40 Pro", ports: 20, maxPixels: 8_800_000, tier: "COEX VMP 10-bit / 12-bit XR & broadcast flagship" },
];

/**
 * Calculate 1-phase or balanced 3-phase electrical load, NEC 125% continuous breaker sizing,
 * 20A branch circuit count, BTU/hr heat dissipation, and 5-year electricity cost.
 */
export function calculateLedPowerAmps({
  areaSqm,
  maxWattsPerSqm = 560,
  avgWattsPerSqm = 190,
  voltage = 208,
  phase = 3,
  powerFactor = 0.92,
  branchBreakerAmps = 20,
  dailyHours = 10,
  electricityRateUsd = 0.14,
}) {
  if (!(areaSqm > 0)) throw new RangeError("areaSqm must be > 0");
  if (!(voltage > 0)) throw new RangeError("voltage must be > 0");
  if (phase !== 1 && phase !== 3) throw new RangeError("phase must be 1 or 3");
  if (!(powerFactor > 0 && powerFactor <= 1)) throw new RangeError("powerFactor must be in (0, 1]");

  const maxWatts = areaSqm * maxWattsPerSqm;
  const avgWatts = areaSqm * avgWattsPerSqm;
  const denom = phase === 3 ? voltage * SQRT_3 * powerFactor : voltage * powerFactor;

  const maxAmps = maxWatts / denom;
  const avgAmps = avgWatts / denom;
  const necContinuousAmps = maxAmps * 1.25; // NEC 210.20(A) 125% continuous load factor

  // Usable continuous watts per single-phase branch circuit (80% of breaker rating)
  const continuousCircuitAmps = branchBreakerAmps * 0.8;
  const lineToNeutralVolts = phase === 3 && voltage === 208 ? 120 : phase === 3 && voltage === 400 ? 230 : voltage;
  const usableWattsPerCircuit = lineToNeutralVolts * continuousCircuitAmps * powerFactor;
  const recommendedCircuits = Math.max(1, Math.ceil(maxWatts / usableWattsPerCircuit));

  const avgBtuPerHour = avgWatts * 3.41214163;
  const fiveYearKwh = (avgWatts / 1000) * dailyHours * 365 * 5;
  const fiveYearElectricityUsd = fiveYearKwh * electricityRateUsd;

  return {
    areaSqm: Number(areaSqm.toFixed(2)),
    areaSqft: Number((areaSqm * SQFT_PER_SQM).toFixed(1)),
    maxWatts: Math.round(maxWatts),
    avgWatts: Math.round(avgWatts),
    maxAmps: Number(maxAmps.toFixed(1)),
    avgAmps: Number(avgAmps.toFixed(1)),
    necContinuousAmps: Number(necContinuousAmps.toFixed(1)),
    recommendedCircuits,
    avgBtuPerHour: Math.round(avgBtuPerHour),
    fiveYearKwh: Math.round(fiveYearKwh),
    fiveYearElectricityUsd: Math.round(fiveYearElectricityUsd),
  };
}

/**
 * Calculate Gigabit Ethernet (RJ45) port requirements and matched NovaStar controller
 * based on pixel budget, bit depth (8-bit vs 10-bit), frame rate (60Hz vs 120Hz), and hot-backup redundancy.
 */
export function calculateNovastarPorts({
  widthPx,
  heightPx,
  bitDepth = 8,
  frameRateHz = 60,
  hotBackup = false,
}) {
  if (!(widthPx > 0 && heightPx > 0)) throw new RangeError("widthPx and heightPx must be > 0");
  if (bitDepth !== 8 && bitDepth !== 10) throw new RangeError("bitDepth must be 8 or 10");

  const basePixelsPerPort60Hz = bitDepth === 10 ? 320_000 : 650_000;
  const pixelsPerPort = Math.floor(basePixelsPerPort60Hz * (60 / frameRateHz));
  const totalPixels = Math.round(widthPx * heightPx);

  const primaryPorts = Math.max(1, Math.ceil(totalPixels / pixelsPerPort));
  const totalPorts = hotBackup ? primaryPorts * 2 : primaryPorts;

  const matchedProcessor =
    NOVASTAR_PROCESSORS.find((p) => p.ports >= totalPorts && p.maxPixels >= totalPixels) || null;

  const vx1000UnitsNeeded = Math.max(
    Math.ceil(totalPorts / 10),
    Math.ceil(totalPixels / 6_500_000)
  );

  return {
    widthPx,
    heightPx,
    totalPixels,
    pixelsPerPort,
    primaryPorts,
    totalPorts,
    hotBackup,
    recommendedModel: matchedProcessor ? matchedProcessor.model : `${vx1000UnitsNeeded}x VX1000 (or VX2000 Pro / MX40 Pro cluster)`,
    matchedProcessor,
  };
}

/**
 * Snap target wall dimensions (mm) to an exact physical LED cabinet grid,
 * returning exact dimensions, native pixel matrix, total weight, and spare module allowance.
 */
export function snapCabinetMatrix({
  targetWidthMm,
  targetHeightMm,
  cabinetWidthMm = 600,
  cabinetHeightMm = 337.5,
  pixelPitchMm = 2.5,
  cabinetWeightKg = 4.8,
  spareRatio = 0.03,
}) {
  if (!(targetWidthMm > 0 && targetHeightMm > 0)) {
    throw new RangeError("targetWidthMm and targetHeightMm must be > 0");
  }
  const cols = Math.max(1, Math.round(targetWidthMm / cabinetWidthMm));
  const rows = Math.max(1, Math.round(targetHeightMm / cabinetHeightMm));
  const cabinetCount = cols * rows;

  const exactWidthMm = cols * cabinetWidthMm;
  const exactHeightMm = rows * cabinetHeightMm;
  const areaSqm = (exactWidthMm * exactHeightMm) / 1_000_000;

  const cabinetWidthPx = Math.round(cabinetWidthMm / pixelPitchMm);
  const cabinetHeightPx = Math.round(cabinetHeightMm / pixelPitchMm);
  const widthPx = cols * cabinetWidthPx;
  const heightPx = rows * cabinetHeightPx;

  const totalWeightKg = cabinetCount * cabinetWeightKg;
  const recommendedSpareCabinets = Math.max(1, Math.ceil(cabinetCount * spareRatio));

  return {
    cols,
    rows,
    cabinetCount,
    exactWidthMm,
    exactHeightMm,
    exactWidthFt: Number((exactWidthMm / 304.8).toFixed(2)),
    exactHeightFt: Number((exactHeightMm / 304.8).toFixed(2)),
    areaSqm: Number(areaSqm.toFixed(2)),
    areaSqft: Number((areaSqm * SQFT_PER_SQM).toFixed(1)),
    widthPx,
    heightPx,
    totalPixels: widthPx * heightPx,
    totalWeightKg: Number(totalWeightKg.toFixed(1)),
    totalWeightLbs: Number((totalWeightKg * LBS_PER_KG).toFixed(0)),
    recommendedSpareCabinets,
  };
}

/**
 * Calculate minimum (1x), comfortable/recommended (2.5x), and retina/pixel-invisibility (3.4x)
 * viewing distances from pixel pitch (mm).
 */
export function calculateViewingDistance({ pixelPitchMm }) {
  if (!(pixelPitchMm > 0)) throw new RangeError("pixelPitchMm must be > 0");
  const minMeters = pixelPitchMm * 1.0;
  const comfortableMeters = pixelPitchMm * 2.5;
  const seamlessMeters = pixelPitchMm * 3.4;
  return {
    pixelPitchMm,
    minMeters: Number(minMeters.toFixed(2)),
    minFeet: Number((minMeters * 3.28084).toFixed(1)),
    comfortableMeters: Number(comfortableMeters.toFixed(2)),
    comfortableFeet: Number((comfortableMeters * 3.28084).toFixed(1)),
    seamlessMeters: Number(seamlessMeters.toFixed(2)),
    seamlessFeet: Number((seamlessMeters * 3.28084).toFixed(1)),
  };
}

/**
 * Convert calibrated projector lumens + screen diagonal & gain into reflected screen luminance (nits & foot-lamberts)
 * to compare against self-emissive fine-pitch dvLED walls (600-800 nits).
 * Formula: Screen Nits (cd/m2) = (Calibrated Lumens * Screen Gain) / (Math.PI * Screen Area in m2)
 */
export function calculateProjectorScreenNits({
  calibratedLumens,
  diagonalInches,
  aspectWidth = 16,
  aspectHeight = 9,
  screenGain = 1.0,
}) {
  if (!(calibratedLumens > 0)) throw new RangeError("calibratedLumens must be > 0");
  if (!(diagonalInches > 0)) throw new RangeError("diagonalInches must be > 0");
  if (!(screenGain > 0)) throw new RangeError("screenGain must be > 0");

  const diagRatio = Math.hypot(aspectWidth, aspectHeight);
  const widthMeters = (diagonalInches * (aspectWidth / diagRatio)) * 0.0254;
  const heightMeters = (diagonalInches * (aspectHeight / diagRatio)) * 0.0254;
  const areaSqm = widthMeters * heightMeters;
  const areaSqft = areaSqm * SQFT_PER_SQM;

  const screenNits = (calibratedLumens * screenGain) / (Math.PI * areaSqm);
  const footLamberts = screenNits / 3.4262591;

  let roomSuitability = "Pitch-black dedicated cave only (<80 nits)";
  if (screenNits >= 200) {
    roomSuitability = "Ambient-light media / sports lounge capable (200+ nits)";
  } else if (screenNits >= 100) {
    roomSuitability = "Dim light-controlled media room (100-199 nits)";
  } else if (screenNits >= 80) {
    roomSuitability = "Dark cinema room (80-99 nits)";
  }

  return {
    diagonalInches,
    areaSqm: Number(areaSqm.toFixed(2)),
    areaSqft: Number(areaSqft.toFixed(1)),
    screenNits: Number(screenNits.toFixed(1)),
    footLamberts: Number(footLamberts.toFixed(1)),
    roomSuitability,
  };
}

/**
 * Calculate distributed wall dead load (kg/m2 & lbs/sq ft) including mounting bracket allowance,
 * and return the recommended US wood-stud / steel framing backing tier.
 */
export function calculateWallStructuralLoad({
  totalCabinetWeightKg,
  areaSqm,
  mountBracketKgPerSqm = 4.5,
}) {
  if (!(totalCabinetWeightKg > 0 && areaSqm > 0)) {
    throw new RangeError("totalCabinetWeightKg and areaSqm must be > 0");
  }
  const cabinetKgPerSqm = totalCabinetWeightKg / areaSqm;
  const totalKgPerSqm = cabinetKgPerSqm + mountBracketKgPerSqm;
  const totalWeightKg = totalKgPerSqm * areaSqm;
  const totalWeightLbs = totalWeightKg * LBS_PER_KG;
  const loadPsf = totalWeightLbs / (areaSqm * SQFT_PER_SQM);

  let usBackingRecommendation =
    "Engineered steel tube sub-frame, Unistrut grid, or direct CMU/concrete anchors (follow local PE-stamped framing specs)";
  if (loadPsf <= 7.0 && totalWeightLbs <= 450) {
    usBackingRecommendation =
      "Combine 2x6 horizontal wood blocking at mounting-rail heights + continuous 3/4-inch APA/CDX structural plywood across 16-inch o.c. studs (double studs at wall ends; never MDF or particleboard)";
  } else if (loadPsf <= 8.5 && totalWeightLbs <= 1000) {
    usBackingRecommendation =
      "Double 2x6 solid wood blocking (16-inch o.c.) at rail elevations + continuous 3/4-inch structural plywood shear face, or Unistrut channels lag-bolted to framing";
  }

  return {
    areaSqm: Number(areaSqm.toFixed(2)),
    areaSqft: Number((areaSqm * SQFT_PER_SQM).toFixed(1)),
    totalWeightKg: Number(totalWeightKg.toFixed(1)),
    totalWeightLbs: Math.round(totalWeightLbs),
    totalKgPerSqm: Number(totalKgPerSqm.toFixed(1)),
    loadPsf: Number(loadPsf.toFixed(2)),
    usBackingRecommendation,
  };
}
