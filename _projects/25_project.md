---
layout: page
title: Virtual Fence Livestock Collar
description: "Solar-powered two-pod collar with LoRaWAN, GNSS and a high-voltage stimulus module: hardware and firmware."
img: assets/img/vf-collar/thumb.jpg
importance: 2
category: featured
related_publications: false
---

## Project Overview

As part of NMSU's **Precision Ranching** team, I am developing the hardware and the firmware for a **directional virtual fence livestock collar**. The collar tracks each animal's position and gives a cue when it approaches a boundary drawn on a map, so ranchers can manage grazing without building or moving physical fences.

What makes the collar **directional** is that it does not just detect "too close to the fence": with a sounder beside each ear, the firmware computes the angle between the animal's compass heading and the direction of the boundary, plays the cue in the ear facing the fence, and stops it the moment the animal turns away — so the animal learns which way to go, not just that it crossed a line. I developed this angle computation, and everything else in the collar — both pods' hardware and all of the firmware — myself. In field testing the collar performs with **99% accuracy**.

The main engineering challenge is connectivity: Southwestern rangelands often have no cellular coverage, so the collar combines a long-range LoRaWAN link with a cellular/satellite fallback.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/v021/left-top.jpg" title="Left pod v0.2.1: electronics" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/v02/right-top.jpg" title="Right pod v0.2: stimulus" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The working pair: left pod v0.2.1 (electronics, with GNSS, MCU and LoRa radio) and right pod v0.2 (stimulus, with the high-voltage pulse generator). Click any image to enlarge it.
</div>

## System Architecture

The collar is split into two pods, left and right, that mount on the collar strap and connect through two cables.

- **Left pod (electronics):** MCU and LoRaWAN radio, GNSS, motion sensing, data storage, and solar charging.
- **Right pod (stimulus):** a high-voltage pulse generator for the electrical cue, plus a buzzer and a vibration motor for the audio and haptic cues.
- **Pod-to-pod link:** a control cable carries the stimulus signals (boost enable, charge, trigger, voltage monitor) and the right-side buzzer and motor drives; a power cable carries battery and solar power.

### Left Pod: Electronics

|                 |                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------- |
| **MCU + LoRa**  | Pre-certified wireless module with an ARM Cortex-M MCU and a LoRa transceiver: BLE and LoRaWAN |
| **Positioning** | GNSS module with an integrated patch antenna                                                   |
| **Sensors**     | 9-axis IMU and a low-power accelerometer; a digital temperature sensor up to v0.2              |
| **Power**       | Solar input, Li-ion charger IC, 3.3 V buck-boost converter, low-noise LDO                      |
| **Storage**     | 2 Gb SPI NAND up to v0.2; 4 Gb SLC SD NAND with a built-in controller from v0.2.1              |
| **I/O**         | I²C I/O expander, status LEDs, reed switch                                                     |
| **Interfaces**  | USB-C with ESD protection and a common-mode filter, SWD debug footprint, NFC port              |

### Right Pod: Stimulus

|                     |                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Pulse generator** | A flyback capacitor-charger IC and a flyback transformer charge a storage capacitor through a high-voltage diode |
| **Output stage**    | A high-voltage transistor releases the stored charge across two electrodes on the trigger signal                 |
| **Supply**          | A boost converter generates the 5 V rail for the pulse generator                                                 |
| **Cues**            | Buzzer and vibration-motor drivers on logic-level MOSFETs                                                        |
| **Inputs**          | Solar-panel and battery connectors with TVS protection                                                           |
| **Layout**          | Copper pulled back from the high-voltage section, with routed slots around the electrodes for creepage           |

## Hardware Revisions

All revisions so far use a **pre-certified LoRa + BLE module** to get a complete collar working quickly. Each pod is a 60 x 90 mm, 4-layer board designed in Altium Designer. Left pod v0.2.1 with right pod v0.2 is the working pair.

|                           | v0.1                            | v0.2                                            | v0.2.1                        |
| ------------------------- | ------------------------------- | ----------------------------------------------- | ----------------------------- |
| **Left pod**              | 130 parts (12 bottom), 101 nets | 125 parts (8 bottom), 85 nets                   | 132 parts (4 bottom), 88 nets |
| **Right pod**             | 45 parts (22 bottom), 25 nets   | 47 parts (4 bottom), 24 nets                    | Uses right pod v0.2           |
| **Data storage**          | 2 Gb SPI NAND                   | 2 Gb SPI NAND                                   | 4 Gb SLC SD NAND              |
| **Pod-to-pod connectors** | 5-pin and 4-pin wire-to-board   | 2 x 5 and 2 x 2 wire-to-board, easier to source | Same as v0.2                  |
| **Assembly**              | No fiducials                    | Stencil fiducials on each pod                   | Stencil fiducials             |
| **Pin headers**           | 2-, 4- and 6-pin headers        | Removed                                         | Removed                       |

### v0.2.1: Working Collar

Left pod v0.2.1 runs with the v0.2 right pod as a working collar. It is a focused update of the v0.2 left pod:

- **Data storage:** the 2 Gb SPI NAND replaced with a 4 Gb SLC SD NAND, a managed flash with its own controller for error correction and wear levelling.
- **USB-C:** 5.1 kΩ pull-downs on both CC pins, so USB-C chargers detect the pod as a power sink.
- **USB filtering:** the USB common-mode choke changed.
- **Simplification:** the separate temperature sensor removed, and the last passives moved off the bottom side, which now carries only the four connectors.
- **Bring-up notes for the next spin:** one resistor with the wrong part number in the assembly BOM, and a reversed battery connector.

<div class="row">
    <div class="col-sm-7 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v021-pair-photo.jpg" title="Left pod v0.2.1 and right pod v0.2 connected" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-5 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v021-left-photo-powered.jpg" title="Left pod v0.2.1 running on battery" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    On the bench. Left: left pod v0.2.1 and right pod v0.2 joined by the pod-to-pod harness. Right: left pod v0.2.1 running from a Li-ion battery, with its BLE antenna fitted and the status LED on.
</div>

<div class="row">
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-top.jpg" title="Left pod v0.2.1, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-iso.jpg" title="Left pod v0.2.1, 3D view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-bottom.jpg" title="Left pod v0.2.1, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>

<div class="caption">
    Left pod v0.2.1: top, 3D view and bottom. The SD NAND sits below the radio module, next to the LORA label.
</div>

#### In the Enclosure

<div class="row">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/enclosure-black-pair.jpg" title="Two collars in the black enclosure" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/enclosure-black-hand1.jpg" title="Collar held in hand" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="row">
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/enclosure-black-desk.jpg" title="Collar bottom covers and solar side" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/enclosure-black-hand2.jpg" title="Collar held in hand, angled view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Collars with the v0.2-generation boards in the black 3D-printed enclosure. Each pod sits under its own solar panel, and the two pods are joined by a flexible neck that carries the pod-to-pod cables and the strap. Bottom left: the screwed-on bottom covers of one collar next to the solar side of another.
</div>

#### On the Animal

<div class="row justify-content-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/field-on-animal.jpg" title="Collar worn by a cow during field testing" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include video.liquid path="assets/img/vf-collar/photos/cow-pulse-field-test.mp4" class="img-fluid rounded z-depth-1" controls=true %}
    </div>
</div>
<div class="caption">
    Left: a collar on a cow during field testing. One pod sits behind each ear, held by the strap and the green counterweight under the neck. Right: field test video of a cow receiving the pulse as it reaches the virtual boundary. This is the field deployment where the collar reached its 99% accuracy.
</div>

### v0.2: Second Revision

v0.2 works through the review list I kept on the v0.1 schematics. Each item on that list is marked done or deferred in the v0.2 schematics.

#### Left Pod v0.2

- **Fixes from v0.1:** the two swapped MCU pins, the I/O-expander pin map and library, and the IMU crystal load capacitors (now 22 pF).
- **Cleaner layout:** small parts moved away from the IMU, the buzzer and its driver moved to the top side, and the 2-, 4- and 6-pin headers removed.
- **Charger:** a 10 kΩ resistor added in parallel with the battery temperature sensor on the charger's temperature-sense line.
- **Manufacturing:** stencil fiducials, easier-to-source pod-to-pod connectors, and silkscreen labels for the connectors, antennas and reset button.
- **Deferred to a later revision:** an on-board PCB LoRa antenna, a rectangular outline for a larger GNSS ground plane, and pogo-pin pads.

<div class="row">
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-top.jpg" title="Left pod v0.2, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-iso.jpg" title="Left pod v0.2, 3D view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-bottom.jpg" title="Left pod v0.2, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Left pod v0.2: top, 3D view and bottom. Only the two pod-to-pod connectors and the battery and temperature-sensor connectors remain on the bottom.
</div>

#### Right Pod v0.2

- **Parts on one side:** everything except four connectors moved to the top side (43 of 47 parts).
- **Safety:** a "HIGH VOLTAGE" silkscreen warning on the isolated zone, a polarity mark on the storage capacitor, and TVS protection added on the battery input.
- **Fixes from v0.1:** the buzzer footprint, and an input capacitor swapped for one in stock.
- **Manufacturing:** stencil fiducials, and easier-to-source connectors that match the left pod.

<div class="row justify-content-sm-center">
    <div class="col-sm-5 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v02-right-photo.jpg" title="Assembled right pod v0.2" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The assembled right pod v0.2 with its pod-to-pod harness: the flyback transformer, storage capacitor and output transistor sit inside the HIGH VOLTAGE zone.
</div>

<div class="row">
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-top.jpg" title="Right pod v0.2, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-iso.jpg" title="Right pod v0.2, 3D view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-bottom.jpg" title="Right pod v0.2, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Right pod v0.2: top, 3D view and bottom. The bottom now carries only the connectors.
</div>

### v0.1: First Prototype

<div class="row">
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v01-left-photo-top.jpg" title="Assembled left pod v0.1, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v01-left-photo-bottom.jpg" title="Assembled left pod v0.1, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-4 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v01-left-photo-gnss.jpg" title="Left pod v0.1 close-up" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The assembled left pod v0.1: top, bottom with the buzzer, and a close-up of the radio module and the GNSS module.
</div>

<div class="row">
    <div class="col-sm-4 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v01-enclosure-field.jpg" title="v0.1 collar outdoors" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-8 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/photos/v01-enclosure-bench.jpg" title="v0.1 collar on the bench" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    v0.1 in the first gray 3D-printed enclosure. Left: opened on the grass outdoors, with an external flexible LoRa antenna. Right: on the bench, connected to a development kit for programming.
</div>

<div class="row">
    <div class="col-6 col-md-3 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-top.jpg" title="Left pod v0.1, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-6 col-md-3 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-bottom.jpg" title="Left pod v0.1, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-6 col-md-3 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-top.jpg" title="Right pod v0.1, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-6 col-md-3 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-bottom.jpg" title="Right pod v0.1, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The v0.1 design in 3D. From left: left pod top and bottom, right pod top and bottom. On the right pod, half of the parts sat on the bottom side.
</div>

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-iso.jpg" title="Right pod v0.1, 3D view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Right pod v0.1: the isolated high-voltage zone with the two electrodes, the storage capacitor and the transformer.
</div>

## Firmware

I designed and wrote the production firmware for the collar: an Arm Cortex-M system running a real-time operating system, taken from first board bring-up to a field-tested product. The collar receives fence boundaries over a long-range, low-power radio link, keeps the animal inside with directional audio cues and a mild electric stimulus, enforces animal-welfare limits that survive power loss, and reports positions and events to a cloud platform through a compact binary protocol.

It comes to about **15,000 lines of C across 75 source files**, backed by **21 PC-side test programs** and **19 bench projects** for the individual peripherals. Every feature was verified on real hardware in the field before moving on.

### What the Firmware Does

- **Fences over the air.** Fence polygons arrive in fragments over a low-bandwidth radio link, are checksum- and hash-verified, cached in flash and activated by command. The collar and the server compute the same canonical encoding and fingerprint for every fence, checked byte for byte against the server team's test fixtures.
- **A real-time welfare state machine.** Silent buffer band → escalating directional sound (the ear is chosen from the compass heading and the fence geometry) → a single stimulus → cooldown → lockout. The cue stops the moment the animal turns back, crosses back inside, or GPS quality drops. The escalation length adapts to the animal's speed, and a corner-proof "facing" test uses the gradient of the signed distance field rather than a single edge normal.
- **Hard safety limits.** A minimum gap between stimuli, a per-escape cap, and daily caps on both stimuli and escapes, held in a flash-backed ledger with a rolling 24-hour window. Each stimulus is written to flash before it is delivered, so a power loss can only over-count, never under-count. A new fence stays silent until the animal has first been seen inside it, and everything freezes on unreliable GPS.
- **No lost messages.** A persistent store-and-forward outbox keeps every event until the network confirms it. It survives reboots, re-prioritises on every send turn (critical first, then newest), refreshes each event's age at every transmit, and notices when nobody is listening so it stops wasting battery out of coverage.
- **Platform integration.** Boot identity, armed and recovered events, full breach-episode telemetry (begin, per-cue audit events, report, lockout), position reports whose cadence follows the animal's state, command results backed by a journal that makes retried commands idempotent, and four remote controls: clear, pause, resume and emergency stop. The emergency stop silences the collar within one control tick, before any bookkeeping.
- **Self-healing.** A radio watchdog catches a silent transceiver hang that no error path reports and reboots into fully persisted state. A multi-day unattended soak test ran clean afterwards.

### Hardware Integration

I brought up each peripheral in its own bench project first, then folded it into the production firmware behind the same driver: the radio module, a GNSS receiver driven through its binary protocol with runtime baud negotiation, a 9-axis inertial and compass sensor for heading and motion gating, a battery charger with built-in telemetry, an environmental sensor and I/O expander, on-board flash storage with a USB mass-storage mode, audio transducers and a vibration motor on PWM and GPIO, and two generations of the high-voltage stimulus circuit.

### How I Work

- **Pure-C core, tested on the PC.** The welfare engine, fence geometry, outbox, pulse ledger, command journal, message codecs and link framing are plain C modules with no RTOS dependency, covered by 21 host test programs (about 2,500 lines). Wire formats are checked against the server team's fixture files, so both sides agree before anything is flashed.
- **One change at a time, hardware-verified.** Every step has a written plan, a copy-paste test runbook and a logbook entry recording what was proved and what went wrong. The logbook is written for non-specialists so the project can be handed over.
- **Realistic about the spec.** The protocol was specified for a different microcontroller family. I mapped each vendor-specific concept onto our platform, raised impossible or contradictory requirements with the protocol owner together with a workable alternative, and kept the wire bytes identical.
- **Root-cause debugging in the field.** A whole-system freeze traced to blocking debug logging. Dead downlinks traced to a single radio receive-timing setting. A charger that would not charge traced to a wrong resistor value by measuring a bias voltage. A "dead" sensor traced to a build configuration that had lost its board definition. Each fix came with a test that would catch the problem again.
- **Going below the application when needed.** I patched the operating system's LoRaWAN layer to expose the network-acknowledgement flag the stack received but discarded, so per-message confirmation could be implemented correctly.

### Current Work: A Two-Controller Collar

In the next hardware generation the right pod gets its own microcontroller, linked to the left pod by a short serial cable. I designed the link between them: a framed, CRC-protected serial protocol in which the left pod remains the only decision-maker and the right pod carries out sound, motor and stimulus commands under its own independent safety rules (outputs low at reset, a hardware-timed maximum on-time, idempotent stimulus commands, a dead-man timeout and a watchdog). The link is bench-proven between the two controllers; the command set is specified and being implemented.

### Firmware Skills

Embedded C · real-time operating systems · Arm Cortex-M · LoRaWAN Class A · binary protocol design and byte-exact codecs · GNSS integration · IMU data as a control input · SPI, I²C and UART drivers · devicetree-based board configuration · flash persistence · BLE for a live field dashboard · host-side unit testing of embedded logic · hardware bring-up and bench measurement · safety-critical state machines · technical writing for mixed audiences · Git

## Where the Design Is Heading

Later revisions move from the pre-certified module to a design that can also reach satellites:

- **MCU and cellular/satellite:** a cellular system-in-package with LTE-M / NB-IoT and non-terrestrial-network satellite support
- **LoRaWAN:** a separate LoRa transceiver driven over SPI, with a PCB antenna
- **Network back end:** LoRaWAN gateways with a **ChirpStack** network server
- **Power:** battery-powered design with on-board charge management, built for long field deployments

## Prototyping & Manufacturing

- In-house **SMT assembly** with custom reflow profiles (SAC305)
- **3D-printed enclosures**: a gray enclosure for v0.1 and a black enclosure for the v0.2 generation, with a solar panel on each pod; flexible resin for prototypes, with TPU as the production target for a rugged, animal-safe fit

## My Role

I develop the collar's hardware and firmware:

- **Hardware:** system architecture, schematic capture and PCB layout for both pods, the high-voltage stimulus design, radio and antenna integration, power design, and the path toward a manufacturable, certifiable product.
- **Firmware:** the embedded firmware on the collar's microcontroller with Zephyr RTOS: the directional cue engine (compass heading and fence-angle computation), sensor and GNSS drivers, low-power sleep and wake scheduling, the stimulus control, and the LoRaWAN and cellular/satellite links, plus the LoRaWAN gateways and network server.
- **Test:** board bring-up, bench testing and field trials for every revision.
