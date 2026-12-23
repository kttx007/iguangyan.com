---
title: "How to Read an OTDR Trace: Events, Loss & Reflections"
slug: "how-to-read-otdr-trace"
description: "Learn how to read an OTDR trace: event maps, reflective vs non-reflective events, loss, reflectance, dead zones, ghosts and gainers explained."
date: "2026-12-11"
updated: "2026-12-11"
author: "GUANGYAN Technical Team"
cluster: "fiber-testing"
primary_keyword: "how to read an otdr trace"
secondary_keywords: ["OTDR trace", "OTDR event map", "reflective event", "OTDR dead zone", "OTDR ghost"]
schema: ["BlogPosting", "BreadcrumbList", "FAQPage"]
status: "published"
canonical: "https://www.iguangyan.com/blog/how-to-read-otdr-trace"
---

# How to Read an OTDR Trace: Events, Loss & Reflections

> **Answer:** To read an OTDR trace, start at the launch level and follow the baseline left to right: the downward slope shows fiber attenuation, each step down marks an event such as a splice or connector, and each spike marks a reflection. Use the event table for distance, event loss and cumulative loss.

An OTDR trace looks like a simple line, but almost every field decision — is this splice acceptable, where is the break, is this connector dirty — comes from reading that line correctly. This guide explains the axes, the event types and the event table, then walks through a step-by-step method for reading a trace from the first connector to the end of the fiber.

## What an OTDR trace shows: distance on one axis, power on the other

An optical time-domain reflectometer fires short pulses of test light into the fiber and measures the small amount of light that comes back. Backscattered light returns continuously from the glass; reflected light returns in bursts from the air gaps and polished surfaces at connectors. The instrument converts the round-trip time into distance and plots returned power against distance.

- **Horizontal axis — distance.** Calculated from time of flight using the fiber's group index of refraction. The index depends on the fiber type, so a correct index setting matters for accurate distance.
- **Vertical axis — relative power in dB.** The trace slopes downward from left to right because light is lost steadily as it travels along the fiber.
- **Launch level.** The flat section at the start is the light sent into the fiber. A launch (or pulse suppressor) cable is normally used so that the first connector under test is not hidden in the instrument's dead zone.
- **Slope.** The gradient of the baseline, expressed in dB per km, is the fiber's attenuation at the test wavelength. Most single-mode testing uses 1310 nm and 1550 nm; check the [model specification page](https://www.iguangyan.com/products/otdr/otdr-ot) for the wavelengths available on your unit.

GUANGYAN builds one OTDR model, the OTDR OT, for fiber length measurement, fault location and event location. You can find it on the [OTDR category page](https://www.iguangyan.com/products/otdr). Standard fiber test methods and terminology are published by standards bodies such as [ITU-T](https://www.itu.int/en/ITU-T/Pages/default.aspx).

## The four features on every trace

Almost every event on a trace falls into one of these categories. Learn to recognize them at a glance, then confirm the numbers in the event table.

| Feature on the trace | How it looks | Typical cause | What to check |
|---|---|---|---|
| Baseline slope | Steady downward line | Normal fiber attenuation | Slope in dB/km against the fiber's specification and the test wavelength |
| Non-reflective event | Step down in level, no spike | Fusion splice, macrobend or a poor cleave | Event loss; a sudden extra step may mean a bend |
| Reflective event | Sharp spike up, then a level below the pre-event baseline | Connector, mechanical splice, bulkhead adapter or air gap | Event loss and reflectance; a high reflection often means a dirty or loose connector |
| End of fiber | Final reflection or drop into the noise floor | Fiber end, break or unterminated end | Distance against the expected link length; whether the last event is the real end |

## Reflective vs non-reflective events: connectors and splices

The shape of an event tells you what you are looking at, but the event type should always be confirmed against the splice record or link diagram.

A **reflective event** produces a spike because light hits a change in refractive index — typically glass to air at a connector ferrule or a mechanical splice. The spike is followed by a step down to the new backscatter level. In the event table this appears as a reflective event with a reflection (reflectance) value in dB. A reflectance value close to zero means a strong reflection; a more negative value means a weaker one. High reflection at a connector that was previously acceptable is a common sign of contamination, a loose adapter or a damaged end face.

A **non-reflective event** produces a step down with no spike. A fusion splice is the classic example: the two glass ends are joined, so there is little or no air interface to reflect light. A tight macrobend can also appear as a non-reflective loss step. An OTDR cannot tell a splice from a bend by shape alone, so compare the event loss with the splice record and check the physical route if the loss is unexpectedly high.

## Reading the event table: distance, loss, reflectance and attenuation

Most OTDRs summarize the trace in a table with one row per detected event. Read the columns in this order:

1. **Event number and distance.** Confirms where the event sits along the fiber. Check that the event distances match your splice and connector schedule.
2. **Event type.** Reflective or non-reflective. Some instruments label events as "connector" or "splice" when the detection threshold is met.
3. **Event loss (dB).** The difference between the backscatter level before the event and the level after it. This is the number you compare with your splice-loss or connector-loss acceptance criteria.
4. **Cumulative loss (dB).** Running total of loss from the launch to that event. Use it to check the overall link loss against the budget, but remember that it includes launch and receive cable effects if those are not separated.
5. **Reflectance (dB).** Only for reflective events. Track it to spot dirty or degraded connectors.
6. **Attenuation (dB/km).** The slice attenuation between events, used to confirm the baseline slope.

Acceptance thresholds vary by network operator, cable type and link design, so use the values in your project specification. The OTDR reports the measurement; the specification decides pass or fail.

## Dead zones, launch cables and receive cables

A reflective event briefly overwhelms the receiver. While the detector recovers, the trace is unreliable. Two dead zones matter:

- **Event dead zone** — the shortest distance after a reflective event in which another event can still be detected.
- **Attenuation dead zone** — the distance after a reflective event before loss can be measured accurately again.

A launch cable moves the first connector away from the instrument's own connector, so the link's first connector appears after the launch event and outside the dead zone. A receive cable does the same at the far end and lets you see the last connector. Pulse width also affects dead zones: a short pulse gives a finer dead zone but shorter range, while a long pulse reaches farther but hides closely spaced events. Set the pulse width to fit the link length, then look for events you might have merged together.

## Ghosts and gainers: when the trace misleads you

Two artifacts cause most misreadings.

- **Ghosts.** A strong reflection can bounce back and forth between two reflective points and appear as a spike at a distance that is a multiple of the spacing between them, often beyond the real end of the fiber. A ghost usually has no real loss step and no matching event in the splice record. Do not record it as an event; reduce the reflection (clean the connector) or change the pulse width and re-test.
- **Gainers.** When two fibers with different backscatter characteristics are joined, the trace can appear to step up after the splice because the second fiber scatters more light back. The splice looks like a negative-loss event. The true loss is found by testing from both directions and averaging the two results; this is why bidirectional measurement is standard practice for link acceptance, where the test plan allows it.

## Step-by-step: how to read an OTDR trace

1. **Confirm the setup.** Check the wavelength, pulse width, distance range and index of refraction against the fiber and the test plan. Make sure the launch and receive cables are connected and clean.
2. **Identify the launch.** The first flat section is the launch cable. Its end, followed by a reflective spike, is the first connector of the link under test.
3. **Check the baseline.** Read the attenuation slope and compare it with the fiber specification for that wavelength. A slope that is too steep over a long section points to a bend, crush or cable problem, not a single event.
4. **Walk the events left to right.** Read each event from the event table: distance, type, loss and reflectance.
5. **Classify each event.** Reflective events are normally connectors or mechanical splices; non-reflective events are normally fusion splices. Compare against the link diagram.
6. **Compare each loss with the specification.** Flag splices or connectors whose loss exceeds the project limit. A single high-loss splice that looks non-reflective may be a bend.
7. **Check connector reflectance.** A reflector that becomes stronger than the other connectors on the link is a candidate for cleaning or replacement.
8. **Check the end event.** The last event should sit at the expected link length. An earlier end or a sudden drop into the noise floor can indicate a break; a spike beyond the expected length may be a ghost.
9. **Look for ghosts and gainers.** Spikes with no loss step at multiples of a strong reflector are likely ghosts; upward steps at splices may be gainers that need a second-direction measurement.
10. **Save and label the trace.** Record the link ID, wavelength, direction, date and the operator's acceptance result so the trace can be compared on the next maintenance visit.

## Common mistakes to avoid

- **Testing without a launch cable.** The first connector disappears into the instrument's dead zone.
- **Using the wrong index of refraction.** Distance readings shift, sometimes by more than the length of a splice tray.
- **Calling a ghost a fault.** A spike with no loss step and no matching splice record is usually a reflection artifact.
- **Treating a gainer as a good splice.** An upward step at a splice is a backscatter difference, not a gain; confirm with bidirectional testing.
- **Comparing traces at different wavelengths.** Attenuation and event losses differ between 1310 nm and 1550 nm; compare like with like.
- **Ignoring the end event.** A trace that ends before the expected distance may be a break, not a short link.
- **Not cleaning before testing.** A dirty connector produces a strong reflection and a misleading loss reading.

## When you need a different instrument

An OTDR locates and measures events, but it does not replace every other tool:

- **Visual checks and bend location** — a [visual fault locator](https://www.iguangyan.com/products/vfl) shows a break or tight bend by eye in seconds.
- **Insertion loss and link acceptance by meter** — a [stabilized light source](https://www.iguangyan.com/products/light-source) with an [optical power meter](https://www.iguangyan.com/products/opm) gives the end-to-end loss that the customer's link budget is written against.
- **Combined field checks** — an all-in-one fiber multimeter adds power measurement and VFL functions to a single handheld.

## Frequently asked questions

**Q1: What does a spike on an OTDR trace mean?**
A: A spike is a reflective event, caused by a sudden change in refractive index such as a connector, mechanical splice, bulkhead adapter or air gap. The event table reports its loss and reflectance. A spike that is stronger than the other connectors on the link often points to a dirty, loose or damaged connector.

**Q2: What is the difference between a reflective and a non-reflective event?**
A: A reflective event shows a spike because light reflects at an air/glass interface, typical of connectors and mechanical splices. A non-reflective event shows a step down with no spike, typical of a fusion splice or a tight bend. The event table lists the loss for both; the shape tells you what to investigate.

**Q3: Why does my OTDR trace show a ghost?**
A: A ghost is a reflection artifact, usually a spike at a multiple of the distance between two strongly reflective points. It comes from light bouncing back and forth between them. A ghost normally has no real loss step and no matching event in the splice record. Clean the connectors or change the pulse width and test again.

**Q4: What is an OTDR dead zone and why use a launch cable?**
A: A dead zone is the distance after a strong reflection where the receiver is still recovering and cannot detect or measure the next event. A launch cable places the first connector of the link beyond the instrument's own dead zone, and a receive cable does the same at the far end, so both end connectors can be measured.

**Q5: What is a gainer on an OTDR trace?**
A: A gainer is an apparent loss reduction, or upward step, at a splice between fibers with different backscatter characteristics. It is an artifact of the measurement, not a real gain. Test the link from both directions and average the two results to get the true splice loss.

## Related products & guides

- [OTDR](https://www.iguangyan.com/products/otdr) — fiber length, faults and event location
- [OTDR OT](https://www.iguangyan.com/products/otdr/otdr-ot) — the GUANGYAN OTDR model, with specifications
- [Visual Fault Locators (VFL)](https://www.iguangyan.com/products/vfl) — 8 models for break and bend detection
- [Stabilized Light Sources](https://www.iguangyan.com/products/light-source) — 1310/1550 nm sources for insertion-loss testing
- [Optical Power Meters](https://www.iguangyan.com/products/opm) — 850–1625 nm, ±5% accuracy

---

Need an OTDR or a test kit for your team? [Contact GUANGYAN](https://www.iguangyan.com/contact) — factory-direct fiber optic equipment from Shenzhen since 2013, low-MOQ OEM from 10 units.
