---
title: "OTDR — Optical Time-Domain Reflectometer | GUANGYAN"
slug: "otdr"
url: "https://www.iguangyan.com/products/otdr"
description: "OTDR from GUANGYAN measures fiber length, locates faults and identifies events along fiber links. One factory-direct model, low-MOQ OEM from 10 units."
cluster: "fiber-testing"
---

# OTDR — Optical Time-Domain Reflectometer

> **Answer block:** An OTDR (optical time-domain reflectometer) sends test pulses into a fiber and measures the light that returns, producing a trace of distance, loss and reflections. GUANGYAN's OTDR OT reports fiber length, faults and event location; check the model specification page for its wavelengths and functions.

An OTDR is the measurement instrument behind link acceptance, splice evaluation and distance-to-fault troubleshooting. Unlike a visual fault locator, which shows where light escapes, an OTDR looks inside the fiber itself, so it can find faults in closures, ducts and armored cable and report exactly how far away they are.

## What an OTDR measures

An OTDR launches short pulses of test light into one end of a fiber and measures the small portion of light that returns. Backscattered light comes back continuously from the glass; reflections come back in bursts from connectors and other air gaps. The instrument converts the round-trip time into distance and plots returned power in dB against distance.

From that trace, an OTDR reports:

- **Fiber length and event distance** — where each connector, splice and the end of the fiber sits
- **Event loss** — the loss at each splice or connector, in dB
- **Cumulative loss** — the running total of loss along the link
- **Reflectance** — how strongly a connector or air gap reflects light
- **Fiber attenuation** — the baseline slope in dB per km

Reading the trace correctly matters as much as making the measurement. A trace shows the baseline slope, non-reflective events such as fusion splices, reflective events such as connectors, and the end of the fiber. Ghosts, gainers and dead zones can mislead a reader who does not know what to look for.

## How the GUANGYAN OTDR is positioned

GUANGYAN builds one OTDR model, the **OTDR OT**, for fiber length, faults and event location. Its full specifications are listed on the [OTDR OT specification page](https://www.iguangyan.com/products/otdr/otdr-ot). Because there is a single model in the range, confirm those details there before you specify an OTDR for a job.

The OTDR OT is part of the GUANGYAN fiber-testing range alongside [visual fault locators](https://www.iguangyan.com/products/vfl), [stabilized light sources](https://www.iguangyan.com/products/light-source) and [optical power meters](https://www.iguangyan.com/products/opm). All are supplied factory-direct from Shenzhen, with low-MOQ OEM from 10 units across the range.

## OTDR vs VFL vs light source and OPM: which tool for which job

Different fiber tests answer different questions. Use this table to pick the right instrument before you open a case.

| Test requirement | Recommended instrument | What it gives you |
|---|---|---|
| Distance to a break, splice or connector | OTDR | Event distance, event loss and reflectance |
| Link acceptance record | OTDR | A trace and event table for the handover file |
| Quick visual check of a bend or broken patch cord | VFL | A visible glow at the fault point |
| End-to-end insertion loss | Stabilized light source + optical power meter | Loss in dB across the link |
| Live GPON, EPON or XGS-PON power check | [PON optical power meter](https://www.iguangyan.com/products/pon-opm) | Downstream and upstream power without disconnecting subscribers |
| Splice or connector loss verification at turn-up | OTDR | Per-event loss compared with the specification |

Many field crews carry both an OTDR and a VFL. The VFL finds visible faults in seconds; the OTDR produces the measurement and the record.

## Quick procedure for an OTDR test

1. **Confirm the link is isolated.** OTDR testing is normally done on dark fiber; follow the operator's test plan and never disconnect live traffic without authorization.
2. **Clean the connectors.** Wipe the launch cable, the receive cable and the link connectors before connecting.
3. **Connect a launch cable.** A launch cable places the first connector of the link outside the instrument's dead zone so it can be measured.
4. **Set the test parameters.** Check the wavelength, pulse width, distance range and fiber index on the instrument against the fiber and the test plan.
5. **Run the test and read the event table.** Walk the events from left to right: distance, type, event loss, reflectance and cumulative loss.
6. **Compare with the specification.** Accept or flag each event against the project's loss limits, then save and label the trace.

## Frequently asked questions

**Q1: What does an OTDR measure?**
A: An OTDR measures fiber length and the location of events along the fiber. It reports the distance to each connector, splice and the fiber end, the loss at each event, cumulative loss, reflectance and fiber attenuation. The result is a trace and an event table used for link acceptance and troubleshooting.

**Q2: Can an OTDR test a live PON?**
A: No. An OTDR is normally used on isolated, dark fiber; connecting it to a live PON port interferes with traffic and is not a valid test. For live GPON, EPON or XGS-PON checks, use a pass-through PON optical power meter that measures without disconnecting subscribers.

**Q3: What is the difference between an OTDR and a VFL?**
A: A VFL sends visible light so you can see a break or bend glow at the fault, but it does not measure distance or loss. An OTDR measures backscattered light and reports distance, event loss and reflectance, so it can find faults inside closures and armored cable and produce a link record.

## Related categories

- [OTDR OT](https://www.iguangyan.com/products/otdr/otdr-ot) — the GUANGYAN OTDR model specification page
- [Visual Fault Locators (VFL)](https://www.iguangyan.com/products/vfl) — 8 models for break and bend detection
- [Stabilized Light Sources](https://www.iguangyan.com/products/light-source) — 1310/1550 nm sources for insertion-loss testing
- [Optical Power Meters](https://www.iguangyan.com/products/opm) — 850–1625 nm, ±5% accuracy

---

Need a quotation or OEM customization? [Contact GUANGYAN](https://www.iguangyan.com/contact) — factory-direct fiber optic equipment from Shenzhen since 2013, low-MOQ OEM from 10 units.
