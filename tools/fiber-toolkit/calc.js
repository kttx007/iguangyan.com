/* GUANGYAN Fiber Toolkit - engineering calculation core.
 * Pure functions, zero dependencies. Loads in the browser (window.GYCalc) and in
 * Node (module.exports), so the shipped code is the same code the tests cover.
 *
 * PLANNING DEFAULTS AND THEIR ORIGIN - every default below is an engineering
 * planning value, never a GUANGYAN product specification:
 *   fiber attenuation : ITU-T G.652 / G.657.A1 typical values, OM1-OM5 at 850 nm
 *   connector / splice: typical mated-interface and fusion-splice planning losses
 *   PLC splitter loss : typical insertion loss, connectorised, 1260-1650 nm
 *   GPON loss classes : commonly published ODN class ranges; the OLT/ONU spec governs
 * Always confirm against the datasheet of the parts actually being installed.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.GYCalc = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var C = 299792458;

  var FIBER_TYPES = {
    g652:   { label: 'Singlemode G.652.D - outdoor standard', atten: { 1310: 0.35, 1550: 0.22, 1625: 0.24 } },
    g657a1: { label: 'Singlemode G.657.A1 - bend insensitive, drop / indoor', atten: { 1310: 0.35, 1550: 0.22, 1625: 0.24 } },
    om3:    { label: 'Multimode OM3 50/125', atten: { 850: 3.5 } },
    om4:    { label: 'Multimode OM4 50/125', atten: { 850: 3.5 } },
    om5:    { label: 'Multimode OM5 50/125', atten: { 850: 3.5 } }
  };

  var SPLITTER_LOSS = { 2: 3.5, 4: 7.0, 8: 10.0, 16: 13.5, 32: 16.5, 64: 19.5, 128: 22.5 };

  var PON_CLASSES = {
    gpon: [
      { id: 'bplus',     label: 'GPON Class B+',  min: 13, max: 28 },
      { id: 'cplus',     label: 'GPON Class C+',  min: 17, max: 32 },
      { id: 'cplusplus', label: 'GPON Class C++', min: 17, max: 33 }
    ],
    xgspon: []
  };

  function num(v, fallback) {
    var n = typeof v === 'number' ? v : parseFloat(v);
    if (!isFinite(n)) { return fallback === undefined ? 0 : fallback; }
    return n;
  }

  function has(v) {
    return !(v === '' || v === null || v === undefined || (typeof v === 'number' && !isFinite(v)));
  }

  function round(v, p) {
    var m = Math.pow(10, p === undefined ? 2 : p);
    return Math.round(v * m) / m;
  }

  function fiberLabel(fiberType) {
    return FIBER_TYPES[fiberType] ? FIBER_TYPES[fiberType].label : '';
  }

  function attenuationFor(fiberType, customAtten, wavelength) {
    var ft = FIBER_TYPES[fiberType];
    if (ft && ft.atten[wavelength] !== undefined) { return ft.atten[wavelength]; }
    return num(customAtten, 0);
  }

  function splitterLoss(ratio, customLossDb) {
    if (has(customLossDb)) { return num(customLossDb, 0); }
    return SPLITTER_LOSS[ratio] !== undefined ? SPLITTER_LOSS[ratio] : 0;
  }

  function theoreticalSplitLoss(ratio) {
    if (num(ratio, 0) <= 1) { return 0; }
    return 10 * Math.log(num(ratio, 1)) / Math.LN10;
  }

  function baseLossItems(input) {
    var i = input || {};
    var atten = attenuationFor(i.fiberType, i.customAtten, num(i.wavelength, 1310));
    var lengthKm = num(i.lengthKm, 0);
    var items = [];

    items.push({
      key: 'fiber', db: lengthKm * atten,
      note: lengthKm + ' km x ' + round(atten) + ' dB/km @ ' + num(i.wavelength, 1310) + ' nm'
    });

    var connCount = num(i.connectors, 0);
    var connLoss = connCount * num(i.connectorLossDb, 0.5);
    items.push({ key: 'connector', db: connLoss, note: connCount + ' x ' + round(num(i.connectorLossDb, 0.5)) + ' dB' });

    var spliceCount = num(i.splices, 0);
    var spliceLoss = spliceCount * num(i.spliceLossDb, 0.1);
    items.push({ key: 'splice', db: spliceLoss, note: spliceCount + ' x ' + round(num(i.spliceLossDb, 0.1)) + ' dB' });

    var patchCount = num(i.patches, 0);
    var patchLoss = patchCount * num(i.patchLossDb, 0.3);
    items.push({ key: 'patch', db: patchLoss, note: patchCount + ' x ' + round(num(i.patchLossDb, 0.3)) + ' dB' });

    var misc = i.misc || [];
    for (var m = 0; m < misc.length; m++) {
      items.push({ key: 'misc', label: misc[m].label || '', db: num(misc[m].db, 0), note: '' });
    }

    return { items: items, attenuation: atten, fiberLoss: lengthKm * atten };
  }

  function sumItems(items) {
    var t = 0;
    for (var k = 0; k < items.length; k++) { t += items[k].db; }
    return t;
  }

  function computeLinkLoss(input) {
    var i = input || {};
    var base = baseLossItems(i);
    var items = base.items.slice();
    var splitterDb = 0;

    if (num(i.splitterRatio, 0) > 1) {
      splitterDb = splitterLoss(i.splitterRatio, i.splitterLossDb);
      items.push({
        key: 'splitter', db: splitterDb,
        note: '1x' + i.splitterRatio + ' typical insertion loss ' + round(splitterDb) + ' dB (theoretical ' + round(theoreticalSplitLoss(i.splitterRatio)) + ' dB)'
      });
    }

    var subtotal = sumItems(items);
    var margin = num(i.marginDb, 0);
    var total = subtotal + margin;
    var budget = has(i.budgetDb) ? num(i.budgetDb, 0) : null;
    var remaining = budget === null ? null : round(budget - total);
    var verdict = 'unknown';
    if (remaining !== null) { verdict = remaining >= 0 ? 'pass' : 'fail'; }

    var measured = has(i.measuredDb) ? num(i.measuredDb, 0) : null;
    var maxDistance = null;
    if (budget !== null && base.attenuation > 0) {
      var fixed = total - base.fiberLoss;
      maxDistance = (budget - fixed) / base.attenuation;
      if (maxDistance < 0) { maxDistance = 0; }
    }

    return {
      items: items, attenuation: base.attenuation, subtotal: subtotal,
      margin: margin, total: total, budget: budget, remaining: remaining,
      verdict: verdict, measured: measured,
      measuredDelta: measured === null ? null : round(measured - total),
      maxDistanceKm: maxDistance
    };
  }

  function computePonBudget(input) {
    var i = input || {};
    var base = baseLossItems(i);
    var items = base.items.slice();

    var ratio = num(i.splitRatio, 8);
    var cascade = i.cascade === true;
    var ratioA = num(i.cascadeRatioA, 0);
    var ratioB = num(i.cascadeRatioB, 0);
    var effectiveRatio = ratio;

    var splitterDb = 0;
    if (cascade && ratioA > 1 && ratioB > 1) {
      effectiveRatio = ratioA * ratioB;
      splitterDb = splitterLoss(ratioA, null) + splitterLoss(ratioB, null);
      items.push({
        key: 'splitter', db: splitterDb,
        note: 'cascaded 1x' + ratioA + ' + 1x' + ratioB + ' = 1x' + effectiveRatio + ' typical insertion loss ' + round(splitterDb) + ' dB'
      });
    } else if (ratio > 1) {
      splitterDb = splitterLoss(ratio, i.splitterLossDb);
      items.push({
        key: 'splitter', db: splitterDb,
        note: '1x' + ratio + ' typical insertion loss ' + round(splitterDb) + ' dB (theoretical ' + round(theoreticalSplitLoss(ratio)) + ' dB)'
      });
    }

    var subtotal = sumItems(items);
    var margin = num(i.marginDb, 0);
    var total = subtotal + margin;

    var cls = null;
    var list = PON_CLASSES[i.ponType] || [];
    for (var c = 0; c < list.length; c++) { if (list[c].id === i.ponClass) { cls = list[c]; } }
    var budgetMax = cls ? cls.max : (has(i.budgetMaxDb) ? num(i.budgetMaxDb, 0) : null);
    var budgetMin = cls ? cls.min : null;

    var remaining = budgetMax === null ? null : round(budgetMax - total);
    var verdict = 'unknown';
    if (remaining !== null) { verdict = remaining >= 0 ? 'pass' : 'fail'; }

    var theoretical = theoreticalSplitLoss(effectiveRatio);
    var maxDistance = null;
    if (budgetMax !== null && base.attenuation > 0) {
      var fixed = total - base.fiberLoss;
      maxDistance = (budgetMax - fixed) / base.attenuation;
      if (maxDistance < 0) { maxDistance = 0; }
    }

    var fit = null;
    if (budgetMax !== null) {
      var ratios = [2, 4, 8, 16, 32, 64, 128];
      var best = 0;
      for (var r = 0; r < ratios.length; r++) {
        var testSplitter = cascade ? splitterLoss(ratioA, null) + splitterLoss(ratios[r], null) : splitterLoss(ratios[r], i.splitterLossDb);
        var testTotal = subtotal - splitterDb + testSplitter + margin;
        if (testTotal <= budgetMax) { best = ratios[r]; }
      }
      fit = best;
    }

    return {
      items: items, subtotal: subtotal, margin: margin, total: total,
      budgetMax: budgetMax, budgetMin: budgetMin, remaining: remaining,
      verdict: verdict, effectiveRatio: effectiveRatio, theoreticalSplitLoss: theoretical,
      splitterInsertionLoss: splitterDb, maxDistanceKm: maxDistance,
      maxFittingRatio: fit, cascade: cascade
    };
  }

  function computeOtdrDeadZone(input) {
    var i = input || {};
    var pulse = num(i.pulseWidthNs, 100);
    var index = num(i.indexOfRefraction, 1.4677);
    var speed = C / index;
    var deadZone = pulse * speed / 2 / 1e9;
    var resolution = deadZone / 2;
    var launch = deadZone + 2;

    return {
      deadZoneM: round(deadZone, 2),
      resolutionM: round(resolution, 3),
      launchFiberM: round(launch, 1),
      speedOfLightInFiber: Math.round(speed),
      pulseWidthNs: pulse,
      indexOfRefraction: index
    };
  }

  function maxPulseForDeadZone(input) {
    var i = input || {};
    var index = num(i.indexOfRefraction, 1.4677);
    var maxDz = num(i.maxDeadZoneM, 5);
    var pulse = (maxDz * 2 * 1e9 * index) / C;
    return round(pulse, 0);
  }

  return {
    FIBER_TYPES: FIBER_TYPES,
    SPLITTER_LOSS: SPLITTER_LOSS,
    PON_CLASSES: PON_CLASSES,
    num: num,
    has: has,
    round: round,
    fiberLabel: fiberLabel,
    attenuationFor: attenuationFor,
    splitterLoss: splitterLoss,
    theoreticalSplitLoss: theoreticalSplitLoss,
    computeLinkLoss: computeLinkLoss,
    computePonBudget: computePonBudget,
    computeOtdrDeadZone: computeOtdrDeadZone,
    maxPulseForDeadZone: maxPulseForDeadZone
  };
});
