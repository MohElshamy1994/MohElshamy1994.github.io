---
layout: page
title: Virtual Fence Livestock Collar
description: "Solar-powered GPS collar for cattle, built with NMSU's Precision Ranching team."
img: assets/img/vf-collar/thumb.jpg
importance: 2
category: featured
related_publications: false
---

## Project Overview

As part of NMSU's **Precision Ranching** team, I design and build the electronics for a **virtual fence livestock collar**. The collar tracks each animal's position and gives it a cue when it approaches a boundary drawn on a map, so ranchers can manage grazing without building or moving physical fences.

The collar is solar powered, runs for months between charges, and reports over a long-range radio link with a cellular path for rangeland beyond the gateways. It has gone through three board revisions so far, each one assembled in-house, brought up on the bench and then tried in the field.

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/enclosure-hand1.jpg" title="The collar in its 3D-printed enclosure" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/enclosure-hand2.jpg" title="Solar panel on the main pod" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/enclosure-pair.jpg" title="Two assembled collars" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The current collar in its 3D-printed enclosure: a pod on each side of the neck strap, each with its own solar panel.
</div>

## System Architecture

The collar is split into two pods that sit on either side of the neck strap and share power and signals through the strap.

| Block                    | What it does                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Processing and radio** | A low-power wireless microcontroller module runs the firmware and the long-range radio link; a short-range link is used for commissioning.                   |
| **Positioning**          | A GNSS receiver with an integrated antenna fixes the animal's position on a schedule set by the firmware.                                                    |
| **Motion sensing**       | An inertial sensor tracks activity and orientation, so the collar can tell grazing from walking and wake up only when it needs to.                           |
| **Power**                | A solar panel charges a lithium battery through a charger and protection circuit; regulated rails are sequenced so radios and sensors are off between reads. |
| **Cue module**           | A separate, isolated stage produces the audio and electrical cues used to turn the animal; its output is limited and monitored by the firmware.              |
| **Service**              | A USB port and a debug header for programming and test, and a magnetic switch for field reset.                                                               |

## Hardware Revisions

|            | v0.1                                                            | v0.2                                                                                    | v0.2.1                                               |
| ---------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| **Goal**   | First complete two-pod prototype                                | Fix bring-up findings and simplify assembly                                             | Field-ready left pod, paired with the v0.2 right pod |
| **Result** | Both pods working on the bench; first enclosure and field trial | All parts on one side of each board for single-sided assembly; cleaner sensor placement | The working pair used in field tests                 |

Each revision went through the same loop: schematic and layout review, in-house SMT assembly, bench bring-up (power rails, sleep current, radio links, antenna matching with a VNA), then field tests, with the findings fed into the next spin.

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/enclosure-desk.jpg" title="Collar on the bench" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    A finished collar on the bench before a field test.
</div>

## My Role

- Schematic capture and multi-layer PCB layout in Altium Designer for both pods, including antenna matching and power management.
- Firmware for the collar on the wireless microcontroller: sensor drivers, low-power scheduling and the radio links.
- Setting up the in-house SMT assembly line (stencil printing, pick-and-place, reflow profiling) and the 3D-printed enclosures.
- Bench and field testing, and the design reviews between revisions.

## Prototyping & Manufacturing

Boards are assembled in-house on a small SMT line with custom reflow profiles, reworked under a microscope where needed, and fitted into 3D-printed enclosures in flexible materials that hold up on an animal. Fabrication of the bare boards is outsourced.

_Component choices, schematics and layouts are not published here because the design belongs to an active university research project. I am happy to discuss the engineering in an interview._
