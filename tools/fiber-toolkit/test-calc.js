/* Self-test for calc.js - run with: node tools/fiber-toolkit/test-calc.js
 * These assertions lock the engineering defaults so a future edit cannot silently
 * change a number a customer would rely on.
 */
'use strict';

var G = require('./calc.js');
var failures = 0;
var checks = 0;

function near(actual, expected, label, tol) {
  checks++;
  var t = tol === undefined ? 0.011 : tol;
  if (Math.abs(actual - expected) > t) {
    failures++;
    console.log('FAIL  ' + label + ': expected ' + expected + ', got ' + actual);
  } else {
    console.log('ok    ' + label + ' = ' + actual);
  }
}

function is(actual, expected, label) {
  checks++;
  if (actual !== expected) {
    failures++;
    console.log('FAIL  ' + label + ': expected ' + expected + ', got ' + actual);
  } else {
    console.log('ok    ' + label + ' = ' + actual);
  }
}

/* 1. Point-to-point link budget.
 * 5 km G.652 @1310 nm = 1.75 dB, 4 connectors x 0.5 = 2.00, 8 fusion splices x 0.1 = 0.80,
 * 2 patches x 0.3 = 0.60, margin 3.00. Total 8.15 dB against a 10 dB budget.
 */
var ll = G.computeLinkLoss({
  fiberType: 'g652', wavelength: 1310, lengthKm: 5,
  connectors: 4, connectorLossDb: 0.5,
  splices: 8, spliceLossDb: 0.1,
  patches: 2, patchLossDb: 0.3,
  splitterRatio: 0,
  marginDb: 3, budgetDb: 10, measuredDb: 7.8
});
near(ll.attenuation, 0.35, 'linkloss attenuation G.652 @1310');
near(ll.subtotal, 5.15, 'linkloss subtotal');
near(ll.total, 8.15, 'linkloss total with margin');
near(ll.remaining, 1.85, 'linkloss remaining margin');
is(ll.verdict, 'pass', 'linkloss verdict');
near(ll.maxDistanceKm, 10.2857, 'linkloss max distance at 10 dB budget', 0.01);
near(ll.measuredDelta, -0.35, 'linkloss measured vs budget');

/* 2. Budget exactly equal to the total must pass, one tenth over must fail. */
var edge = G.computeLinkLoss({
  fiberType: 'g652', wavelength: 1310, lengthKm: 5,
  connectors: 4, connectorLossDb: 0.5, splices: 8, spliceLossDb: 0.1,
  patches: 2, patchLossDb: 0.3, marginDb: 3, budgetDb: 8.15
});
is(edge.verdict, 'pass', 'linkloss zero-margin budget passes');
var edge2 = G.computeLinkLoss({
  fiberType: 'g652', wavelength: 1310, lengthKm: 5,
  connectors: 4, connectorLossDb: 0.5, splices: 8, spliceLossDb: 0.1,
  patches: 2, patchLossDb: 0.3, marginDb: 3, budgetDb: 8.05
});
is(edge2.verdict, 'fail', 'linkloss 0.1 dB over budget fails');

/* 3. Custom attenuation path and 1550 nm. */
var smf = G.computeLinkLoss({ fiberType: 'custom', customAtten: '0.25', wavelength: 1550, lengthKm: 10 });
near(smf.attenuation, 0.25, 'custom attenuation used');
near(smf.total, 2.5, 'custom attenuation loss over 10 km');

/* 4. Splitter loss table and theoretical split loss. */
near(G.splitterLoss(8), 10, 'typical 1x8 insertion loss');
near(G.splitterLoss(32), 16.5, 'typical 1x32 insertion loss');
near(G.splitterLoss(64), 19.5, 'typical 1x64 insertion loss');
near(G.theoreticalSplitLoss(8), 9.03, 'theoretical 1x8 split loss', 0.02);
near(G.theoreticalSplitLoss(32), 15.05, 'theoretical 1x32 split loss', 0.02);
var customSplit = G.computeLinkLoss({ fiberType: 'g652', wavelength: 1310, lengthKm: 1, splitterRatio: 16, splitterLossDb: 14.2 });
near(customSplit.total, 14.55, 'custom splitter loss overrides the table');

/* 5. GPON class budget, split ratio and largest fitting ratio.
 * GPON C+ = 32 dB, 1x8 splitter, 3 km G.652 @1310 = 1.05, 8 connectors x 0.5 = 4.00,
 * 12 splices x 0.1 = 1.20, margin 3.00. Total 19.25 dB, margin left 12.75 dB.
 */
var pon = G.computePonBudget({
  ponType: 'gpon', ponClass: 'cplus',
  splitRatio: 8, fiberType: 'g652', wavelength: 1310, lengthKm: 3,
  connectors: 8, connectorLossDb: 0.5, splices: 12, spliceLossDb: 0.1,
  marginDb: 3
});
near(pon.total, 19.25, 'pon total at 1x8');
near(pon.budgetMax, 32, 'pon class C+ max budget');
near(pon.remaining, 12.75, 'pon margin left');
is(pon.verdict, 'pass', 'pon verdict');
near(pon.theoreticalSplitLoss, 9.03, 'pon theoretical split loss', 0.02);
is(pon.maxFittingRatio, 128, 'pon largest fitting split ratio');

/* 6. Cascaded topology: 1x4 + 1x8 = 1x32 effective, insertion losses add. */
var casc = G.computePonBudget({
  ponType: 'gpon', ponClass: 'cplus', cascade: true, cascadeRatioA: 4, cascadeRatioB: 8,
  fiberType: 'g652', wavelength: 1310, lengthKm: 3,
  connectors: 8, connectorLossDb: 0.5, splices: 12, spliceLossDb: 0.1, marginDb: 3
});
is(casc.effectiveRatio, 32, 'pon cascaded effective ratio');
near(casc.splitterInsertionLoss, 17, 'pon cascaded insertion loss 7.0 + 10.0');

/* 7. OTDR dead zone from pulse width and group index.
 * dead zone = pulse width x (c / n) / 2 ; 10 ns at n = 1.4677 gives about 1.02 m.
 */
var dz10 = G.computeOtdrDeadZone({ pulseWidthNs: 10, indexOfRefraction: 1.4677 });
near(dz10.deadZoneM, 1.02, 'otdr dead zone at 10 ns', 0.02);
near(dz10.resolutionM, 0.511, 'otdr resolution at 10 ns', 0.005);
near(dz10.launchFiberM, 3.0, 'otdr launch fiber at 10 ns', 0.05);
var dz1000 = G.computeOtdrDeadZone({ pulseWidthNs: 1000, indexOfRefraction: 1.4677 });
near(dz1000.deadZoneM, 102.1, 'otdr dead zone at 1000 ns', 0.2);
is(G.maxPulseForDeadZone({ indexOfRefraction: 1.4677, maxDeadZoneM: 5 }), 49, 'otdr max pulse for 5 m dead zone');

/* 8. Input robustness: blank and malformed values must not produce NaN. */
var messy = G.computeLinkLoss({ fiberType: 'g652', wavelength: 1310, lengthKm: '', connectors: 'abc', budgetDb: '' });
is(isFinite(messy.total), true, 'blank inputs still produce a finite total');
is(messy.verdict, 'unknown', 'blank budget gives no verdict');

console.log('');
console.log(failures === 0
  ? 'PASS  ' + checks + ' checks, 0 failures'
  : 'FAIL  ' + failures + ' of ' + checks + ' checks failed');
process.exit(failures === 0 ? 0 : 1);
