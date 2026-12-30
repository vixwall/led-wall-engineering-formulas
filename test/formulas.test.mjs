import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateLedPowerAmps,
  calculateNovastarPorts,
  snapCabinetMatrix,
  calculateViewingDistance,
  calculateProjectorScreenNits,
  calculateWallStructuralLoad,
} from "../src/formulas.mjs";

test("16x9 ft (13.38 sqm) indoor P2.5 wall electrical amps: 120V 1-ph vs 208V 3-ph", () => {
  const singlePhase = calculateLedPowerAmps({
    areaSqm: 13.38,
    maxWattsPerSqm: 560,
    avgWattsPerSqm: 190,
    voltage: 120,
    phase: 1,
    powerFactor: 0.92,
  });
  assert.equal(singlePhase.maxWatts, 7493);
  assert.equal(singlePhase.avgWatts, 2542);
  assert.ok(singlePhase.maxAmps > 67 && singlePhase.maxAmps < 69);
  assert.ok(singlePhase.necContinuousAmps > 84 && singlePhase.necContinuousAmps < 86);

  const threePhase = calculateLedPowerAmps({
    areaSqm: 13.38,
    maxWattsPerSqm: 560,
    avgWattsPerSqm: 190,
    voltage: 208,
    phase: 3,
    powerFactor: 0.92,
  });
  assert.ok(threePhase.maxAmps > 22 && threePhase.maxAmps < 23.5);
  assert.ok(threePhase.avgAmps > 7 && threePhase.avgAmps < 8.5);
});

test("NovaStar Ethernet ports and controller matching for 1080p, 1440p, and 4K UHD", () => {
  const fhd = calculateNovastarPorts({ widthPx: 1920, heightPx: 1080, bitDepth: 8, frameRateHz: 60 });
  assert.equal(fhd.primaryPorts, 4);
  assert.equal(fhd.recommendedModel, "VX400");

  const qhd = calculateNovastarPorts({ widthPx: 2560, heightPx: 1440, bitDepth: 8, frameRateHz: 60 });
  assert.equal(qhd.primaryPorts, 6);
  assert.equal(qhd.recommendedModel, "VX600");

  const qhdBackup = calculateNovastarPorts({
    widthPx: 2560,
    heightPx: 1440,
    bitDepth: 8,
    frameRateHz: 60,
    hotBackup: true,
  });
  assert.equal(qhdBackup.totalPorts, 12);
  assert.equal(qhdBackup.recommendedModel, "VX16s");

  const uhd = calculateNovastarPorts({ widthPx: 3840, heightPx: 2160, bitDepth: 8, frameRateHz: 60 });
  assert.equal(uhd.primaryPorts, 13);
  assert.equal(uhd.recommendedModel, "VX16s");
});

test("Cabinet matrix snapping for 16x9 ft wall using 600x337.5mm 16:9 panels at P2.5", () => {
  const snapped = snapCabinetMatrix({
    targetWidthMm: 4876.8,
    targetHeightMm: 2743.2,
    cabinetWidthMm: 600,
    cabinetHeightMm: 337.5,
    pixelPitchMm: 2.5,
  });
  assert.equal(snapped.cols, 8);
  assert.equal(snapped.rows, 8);
  assert.equal(snapped.cabinetCount, 64);
  assert.equal(snapped.exactWidthMm, 4800);
  assert.equal(snapped.exactHeightMm, 2700);
  assert.equal(snapped.widthPx, 1920);
  assert.equal(snapped.heightPx, 1080);
});

test("Viewing distance multipliers for P2.5 indoor wall", () => {
  const vd = calculateViewingDistance({ pixelPitchMm: 2.5 });
  assert.equal(vd.minMeters, 2.5);
  assert.equal(vd.comfortableMeters, 6.25);
  assert.equal(vd.seamlessMeters, 8.5);
});

test("Projector calibrated lumens to screen nits at 138-inch and 165-inch 16:9", () => {
  const s138 = calculateProjectorScreenNits({ calibratedLumens: 2200, diagonalInches: 138, screenGain: 1.0 });
  assert.ok(s138.areaSqm > 5.2 && s138.areaSqm < 5.3);
  assert.ok(s138.screenNits > 130 && s138.screenNits < 136);

  const s165 = calculateProjectorScreenNits({ calibratedLumens: 2000, diagonalInches: 165, screenGain: 1.0 });
  assert.ok(s165.areaSqm > 7.45 && s165.areaSqm < 7.55);
  assert.ok(s165.screenNits > 82 && s165.screenNits < 88);
});

test("US wood-stud structural backing load calculation for 138-inch fine-pitch wall", () => {
  const load138 = calculateWallStructuralLoad({ totalCabinetWeightKg: 145, areaSqm: 5.07, mountBracketKgPerSqm: 4.5 });
  assert.ok(load138.loadPsf > 6.5 && load138.loadPsf < 7.0);
  assert.ok(load138.usBackingRecommendation.includes("never MDF or particleboard"));
});
