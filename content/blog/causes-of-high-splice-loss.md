---
title: "Causes of High Splice Loss in Fiber Fusion Splicing"
slug: "causes-of-high-splice-loss"
description: "High splice loss usually comes from poor cleaves, dirty fiber, misalignment, worn electrodes or arc settings. Learn how to diagnose and fix each cause."
date: "2026-12-02"
updated: "2026-12-02"
author: "GUANGYAN Technical Team"
cluster: "fusion-splicing"
primary_keyword: "causes of high splice loss"
secondary_keywords: ["high splice loss", "fusion splice loss", "splice loss troubleshooting", "fiber splice loss causes"]
schema: ["BlogPosting", "BreadcrumbList", "FAQPage"]
status: "published"
canonical: "https://www.iguangyan.com/blog/causes-of-high-splice-loss"
---

# Causes of High Splice Loss in Fiber Fusion Splicing

> **High splice loss is usually caused by a poor cleave, contaminated end faces, core misalignment or fiber mismatch, worn electrodes or wrong arc settings, and post-splice handling that microbends the fiber.** Each leaves a different trace in the splicer's end-face image, loss estimate and test results, so a technician can narrow it down in a few checks without re-splicing.

High splice loss costs more than the decibels on a report. A rejected splice means stripping and cleaning again, a new protection sleeve, another heater cycle and, on a live job, a delayed turn-up. For FTTH contractors, ISP maintenance crews and backbone installers, the useful question is not only "how do I get a lower number" but "which stage of the process produced this number". This guide explains how loss is created, lists the causes that account for most field failures, and gives a diagnostic order that works with the tools already on the van.

## 1. What actually creates splice loss

A fusion splice is a glass-to-glass joint made by an electric arc. Loss comes from two groups of effects.

- **Intrinsic loss** comes from the fibers themselves: differences in mode field diameter (MFD), core eccentricity, core ellipticity and, when two different fiber types are joined, different refractive-index profiles. You cannot remove intrinsic loss at the splicer; you can only predict it, choose compatible fibers and allow for it in the link design.
- **Extrinsic loss** comes from the joint: lateral core offset, angular misalignment, a gap or bubble at the arc point, end-face contamination, a poor cleave angle and mechanical stress applied after the arc.

| Loss mechanism | What it looks like at the splice | Typical control |
|---|---|---|
| Lateral core offset | Core images not aligned; one core visibly shifted | Core-alignment splicer, clean V-grooves, correct fiber seating |
| Angular misalignment | Fiber ends meet at an angle; cleave angle too high | Sharp blade, correct cleave procedure, fiber not bent in the clamps |
| Gap or bubble | Dark bubble or "blob" at the arc point | Arc power and electrode condition, fiber feed, cleave flatness |
| End-face contamination | Bright specks, haze or a smear in the camera view | Cleaning and inspection before cleaving and splicing |
| MFD mismatch | Clean, well-aligned splice that still reads high | Match fiber types and select the correct fiber program |
| Microbending after splicing | Loss rises after the sleeve is fitted or the fiber is routed | Correct sleeve, oven cycle, no tension or tight bends |

Most field "high loss" events are extrinsic. That is good news, because extrinsic causes can be corrected with preparation, consumables and maintenance.

## 2. Cleave quality: the most common cause

The cleave sets the geometry of everything that follows. A good cleave is flat, square and free of chips, lips and mist.

- **Cleave angle too high** — the two end faces cannot meet across the full core. A cleave angle of a few degrees is enough to push loss up noticeably. GUANGYAN's [fiber optic cleavers](https://www.iguangyan.com/products/cleaver) are rated at a cutting angle of ≤0.5°, and that is the quality level a low-loss splice needs.
- **Chips, hackle and lips** — these come from a worn or dirty blade, a loose fiber clamp, a fiber that is not seated flat, or too much tension during the break. The splicer camera shows them as a ragged or bright edge.
- **Coating residue** — incomplete stripping leaves a ring of coating that prevents the clamps from holding the fiber straight and contaminates the end face. Use the strip length specified for the splicer and clean after stripping.
- **Fiber curl** — fiber taken from a tight spool or a sharp bend keeps a curve. If the clamps cannot straighten it, the ends meet at an angle. Let the fiber relax before clamping, and do not force it.

If several splices in a row show a cleave angle warning, stop splicing and check the cleaver first. Rotating or replacing a worn blade is faster than re-splicing every joint, and the blade position should be part of the daily start-up check.

## 3. Contamination and cleaning

Dirt is small, but at the splice point it is decisive. A single dust particle or a film of skin oil can hold the ends apart, create a bubble or scatter light at the joint.

- Clean stripped fiber with a lint-free wipe and optical-grade isopropyl alcohol or fiber cleaning fluid, in one direction, then let it dry completely.
- Clean the cleaver, the V-grooves and the clamps. Debris in a V-groove tilts the fiber and produces a lateral offset that no amount of arc power will fix.
- Inspect the end face with the splicer camera or a fiber microscope before you close the lid. If you cannot see a clean, flat edge, do not splice.
- Keep the splicer's objective lenses clean. Dust on the lenses can mislead the alignment system or make a good splice look bad.

## 4. Alignment, fiber mismatch and splicer setup

Modern field splicers align the fiber cores directly. GUANGYAN's [fusion splicer range](https://www.iguangyan.com/products/fusion-splicer) uses six-motor core alignment with automatic or manual splicing, in five models. Even with core alignment, the setup can cause high loss:

1. **Wrong fiber program.** Splicing single-mode to multimode, or standard G.652 fiber to a bend-insensitive G.657 fiber, needs the matching program and arc settings. Check the fiber datasheets and select the program for the actual fiber types.
2. **Fiber not seated.** The fiber must sit flat in the V-groove and against the clamps. A fiber that rides up, or a closed lid on a stray fiber fragment, produces offset and bubbles.
3. **Dirty or damaged V-grooves and clamps.** Clean them at the start of each shift and after any failed splice.
4. **MFD mismatch.** When G.652 and G.657 fibers are joined, the smaller mode field of some bend-insensitive fibers creates intrinsic loss. Use the correct program, keep the splice clean, and accept that the best achievable value may be higher than for like-to-like fiber. Verify the result with an [optical power meter](https://www.iguangyan.com/products/opm) and a light source rather than trusting the splicer estimate alone.

## 5. Arc and electrode problems

The arc melts the glass. If the arc is weak, strong, off-center or unstable, the result is a bubble, a thin or deformed joint, or a splice that looks aligned but measures poorly.

- **Worn electrodes** are the usual culprit. As the tips oxidize and erode, arc power drifts and the discharge becomes uneven. Replace electrodes according to the model's arc count or when you see bubbles and black deposits.
- **Arc calibration** should be run after electrode replacement and when the environment changes significantly. Altitude, temperature and humidity all affect the discharge.
- **Arc position** must be centered on the joint. A mispositioned arc heats one side more than the other.
- **Low battery** can reduce arc energy on battery-powered units. Check the charge before a long splicing run.

Electrode cleaning, arc calibration and replacement are covered step by step in the fusion splicer electrode maintenance procedure for your model. If the same bubble or "blob" appears on several splices in a row, service the electrodes before changing anything else.

## 6. Protection sleeve and post-splice handling

A splice can measure well in the splicer and fail after it is sleeved. The protection sleeve is part of the optical path.

- Use a sleeve sized for the fiber and the splice tray. A sleeve that is too short leaves bare glass exposed; one that is too long can push the fiber into a bend.
- Center the splice in the sleeve and keep the strength member straight.
- Follow the heater program for the sleeve type. Under-heating leaves the sleeve loose; over-heating can soften the coating and create stress.
- Do not pull, kink or coil the fiber tightly while the sleeve is still warm. Let it cool before routing.
- Check the loss after sleeving, not only before. A rise after the sleeve points to microbending or a poor shrink cycle.

## 7. Diagnose in the right order

When a splice reads high, work from the cheapest check to the most expensive one. Re-splicing first hides the cause and often repeats it.

| Symptom | Most likely cause | First check |
|---|---|---|
| High loss plus cleave angle warning | Blade wear, fiber curl, loose clamp | Rotate or replace blade; re-cleave |
| Visible speck or haze before the arc | Contamination | Clean fiber, cleaver and V-grooves |
| Bubble or "blob" at the joint | Electrodes, arc power, fiber gap | Inspect electrodes; run arc calibration |
| Clean, aligned splice still high | Fiber mismatch or MFD difference | Confirm fiber types and splice program |
| Loss rises after sleeving | Microbend, sleeve, oven, tension | Re-seat sleeve; check oven program; route without bends |
| Random high loss across many splices | Environment, dust, low battery, worn electrodes | Clean the unit; check battery; replace electrodes |

The splicer's own loss figure is an estimate derived from image analysis. For acceptance and for anything close to the limit, confirm the result with an [OTDR](https://www.iguangyan.com/products/otdr) or with an insertion-loss test using a stabilized light source and an [optical power meter](https://www.iguangyan.com/products/opm). A [visual fault locator](https://www.iguangyan.com/products/vfl) is useful for finding gross breaks and sharp bends near the splice, but it does not measure splice loss.

## 8. Prevention checklist

- Clean the splicer, cleaver and fiber at the start of every shift.
- Inspect every end face before splicing.
- Keep the blade clean and rotate it on a schedule, not only after failures.
- Replace electrodes on the model's schedule and after any arc calibration failure.
- Use the correct fiber program for every fiber type.
- Let the sleeve cool before routing, and test the finished link.

For broader context on matching tools to the job, see the [fusion splicer category page](https://www.iguangyan.com/products/fusion-splicer). For background on fiber-optic standards and terminology, the [Fiber Optic Association](https://www.thefoa.org/) and [ITU-T](https://www.itu.int/en/ITU-T/Pages/default.aspx) publish reference material for installers and network designers.

## Frequently asked questions

**Q1: What is a normal fusion splice loss for single-mode fiber?**
A: Common project specifications accept about 0.1 dB or better per single-mode fusion splice, but the acceptance value is set by the network owner's design. Treat the splicer's figure as an estimate and confirm with an insertion-loss test or an OTDR before signing off a link.

**Q2: Why does the splicer report high loss after a clean, straight cleave?**
A: If the cleave and cleaning are good, the likely causes are fiber mismatch, a wrong splice program, worn electrodes, an off-center arc or a dirty V-groove. Check the fiber types, run arc calibration and inspect the electrodes before changing the fiber preparation.

**Q3: Can a dirty cleaver blade cause high splice loss?**
A: Yes. A worn or dirty blade produces chips, lips and high cleave angles that the arc cannot compensate for. Rotate or replace the blade, clean the cleaver, and re-cleave. GUANGYAN cleavers are rated at a cutting angle of ≤0.5°.

**Q4: Is the splice loss shown on the splicer accurate?**
A: It is an estimate based on camera images of the fiber cores, not a calibrated optical measurement. It is useful for spotting trends and rejecting obviously bad splices, but acceptance testing should use an optical power meter with a light source or an OTDR.

**Q5: How do I stop high loss from returning after a re-splice?**
A: Find the cause before re-splicing: check the end-face image, cleave angle, electrodes, fiber program and V-grooves. If the same symptom repeats across several splices, service the cleaver and electrodes and clean the unit rather than repeating the same preparation routine.

## Related products & guides

- [Fiber Optic Fusion Splicers](https://www.iguangyan.com/products/fusion-splicer) — five six-motor core-alignment models
- [Fiber Optic Cleavers](https://www.iguangyan.com/products/cleaver) — tungsten-steel, ≤0.5° cutting angle
- [Optical Power Meters](https://www.iguangyan.com/products/opm) — 850–1625 nm, ±5% accuracy
- [OTDR](https://www.iguangyan.com/products/otdr) — fiber length and event location
- [Visual Fault Locators](https://www.iguangyan.com/products/vfl) — red/green laser fault location

---

Need specs or a quote? [Contact GUANGYAN](https://www.iguangyan.com/contact) — factory-direct fiber optic equipment from Shenzhen since 2013.
