---
layout: page
title: Virtual Fence Livestock Collar
description: Solar-powered two-pod collar that keeps cattle inside virtual boundaries, with LoRaWAN, GNSS and an on-collar stimulus module
img: assets/img/vf-collar/v021/left-top.jpg
importance: 2
category: featured
related_publications: false
---

## Project Overview

As part of NMSU's **Precision Ranching** team, I am developing the hardware for a **virtual fence livestock collar**. The collar tracks each animal's position and gives a cue when it approaches a boundary drawn on a map, so ranchers can manage grazing without building or moving physical fences.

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

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/power-tree.jpg" title="Power tree" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Power tree from the schematic: solar input and Li-ion charger, a 3.3 V buck-boost rail for the logic, and a peak and idle current budget for every load.
</div>

### Left Pod: Electronics

|                 |                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------- |
| **MCU + LoRa**  | RAKwireless RAK4630 (nRF52840 + SX1262): BLE and LoRaWAN                                                |
| **Positioning** | u-blox SAM-M10Q GNSS module with integrated patch antenna                                               |
| **Sensors**     | BNO086 9-axis IMU, LIS2DH12 accelerometer; TMP112 temperature sensor up to v0.2                         |
| **Power**       | Solar input, BQ25628E Li-ion charger, 3.3 V buck-boost converter, LP5907 low-noise LDO                  |
| **Storage**     | 2 Gb SPI NAND (W25N02KV) up to v0.2; 4 Gb SLC SD NAND with a built-in controller (MKDV4GCL) from v0.2.1 |
| **I/O**         | MCP23017 I/O expander, status LEDs, reed switch                                                         |
| **Interfaces**  | USB-C with ESD protection and a common-mode filter, Tag-Connect TC2030 SWD, NFC port                    |

### Right Pod: Stimulus

|                     |                                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Pulse generator** | LT3485 flyback capacitor charger and a Würth flyback transformer charge a 10 µF storage capacitor through a 250 V diode |
| **Output stage**    | A high-voltage transistor (STD13003) releases the stored charge across two electrodes on the trigger signal             |
| **Supply**          | TPS61023 boost converter generates the 5 V rail for the pulse generator                                                 |
| **Cues**            | Buzzer and vibration-motor drivers on logic-level MOSFETs                                                               |
| **Inputs**          | Solar-panel and battery connectors with TVS protection                                                                  |
| **Layout**          | Copper pulled back from the high-voltage section, with routed slots around the electrodes for creepage                  |

<div class="row justify-content-sm-center">
    <div class="col-sm-12 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-hv-schematic.jpg" title="High-voltage stage schematic" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The high-voltage stage: LT3485 charger and flyback transformer, the storage capacitor with a 100 MΩ bleed resistor, and the transistor that fires the pulse.
</div>

## Hardware Revisions

All revisions so far use the RAKwireless **RAK4630**, a pre-certified module, to get a complete collar working quickly. Each pod is a 60 x 90 mm, 4-layer board designed in Altium Designer. Left pod v0.2.1 with right pod v0.2 is the working pair.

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
- **USB filtering:** the common-mode choke changed to a Murata DLW31SN900SQ2L, as planned in the review notes.
- **Simplification:** the separate TMP112 temperature sensor removed, and the last passives moved off the bottom side, which now carries only the four connectors.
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
    Left pod v0.2.1: top, 3D view and bottom. The SD NAND sits below the RAK4630, next to the LORA label.
</div>

<details>
<summary><b>Show all four copper layers</b></summary>
<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-L1.jpg" title="Left pod v0.2.1 L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> Components and most of the routing." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-L2.jpg" title="Left pod v0.2.1 L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Solid reference plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-L3.jpg" title="Left pod v0.2.1 L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Power.</b> Supply plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v021/left-L4.jpg" title="Left pod v0.2.1 L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Power and signal routing." %}
    </div>
</div>
</details>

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

### v0.2: Second Revision

v0.2 works through the review list I kept on the v0.1 schematics. Each item on that list is marked done or deferred in the v0.2 schematics.

#### Left Pod v0.2

- **Fixes from v0.1:** the two swapped MCU pins, the I/O-expander pin map and library, and the BNO086 crystal load capacitors (now 22 pF).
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

<details>
<summary><b>Show all four copper layers</b></summary>
<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-L1.jpg" title="Left pod v0.2 L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> Components and most of the routing." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-L2.jpg" title="Left pod v0.2 L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Solid reference plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-L3.jpg" title="Left pod v0.2 L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Power.</b> Supply plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/left-L4.jpg" title="Left pod v0.2 L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Power and signal routing." %}
    </div>
</div>
</details>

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

<details>
<summary><b>Show all four copper layers</b></summary>
<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-L1.jpg" title="Right pod v0.2 L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> High-voltage copper inside the isolated zone." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-L2.jpg" title="Right pod v0.2 L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Pulled back from the high-voltage zone." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-L3.jpg" title="Right pod v0.2 L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Ground and power.</b>" %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v02/right-L4.jpg" title="Right pod v0.2 L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Control and power lines routed around the zone." %}
    </div>
</div>
</details>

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
    The assembled left pod v0.1: top, bottom with the buzzer, and a close-up of the RAK4630 and the SAM-M10Q GNSS module.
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
    v0.1 in the first gray 3D-printed enclosure. Left: opened on the grass outdoors, with an external Laird FlexPIFA LoRa antenna. Right: on the bench, connected to an nRF development kit for programming.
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

<details>
<summary><b>Show all four copper layers: left pod</b></summary>
<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L1.jpg" title="Left pod v0.1 L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> Components and most of the routing." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L2.jpg" title="Left pod v0.1 L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Solid reference plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L3.jpg" title="Left pod v0.1 L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Power.</b> Supply plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L4.jpg" title="Left pod v0.1 L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Power and signal routing." %}
    </div>
</div>
</details>

<details>
<summary><b>Show all four copper layers: right pod</b></summary>
<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L1.jpg" title="Right pod v0.1 L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> High-voltage copper inside the isolated zone." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L2.jpg" title="Right pod v0.1 L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Pulled back from the high-voltage zone." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L3.jpg" title="Right pod v0.1 L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Ground and power.</b>" %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L4.jpg" title="Right pod v0.1 L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Control and power lines routed around the zone." %}
    </div>
</div>
</details>

#### Review Notes Carried into v0.2

I kept a running list of changes on the v0.1 schematics during review:

- **GNSS performance:** the patch antenna needs about 50 x 50 mm of ground plane, and the traces around the GNSS module should move to an inner layer.
- **LoRa antenna:** add an on-board PCB antenna with a matching network.
- **Fixes:** two MCU pins swapped during layout, the I/O-expander pin map, connector hole sizes, battery-connector orientation, the buzzer footprint, and a polarity mark on the high-voltage capacitor.
- **Manufacturing:** stencil fiducials, easier-to-source connectors, pogo-pin pads for the solar panel, and all right-pod parts on one side for single-sided assembly.
- **Sensing:** keep small parts away from the IMU.

## Where the Design Is Heading

Later revisions move from the RAK4630 to a design that can also reach satellites:

- **MCU and cellular/satellite:** Nordic **nRF9151** (LTE-M / NB-IoT with non-terrestrial-network satellite support)
- **LoRaWAN:** Semtech **SX1262**-based radio module driven over SPI, with a PCB antenna
- **Network back end:** LoRaWAN gateways with a **ChirpStack** network server
- **Power:** battery-powered design with on-board charge management, built for long field deployments

## Prototyping & Manufacturing

- In-house **SMT assembly** with custom reflow profiles (SAC305)
- **3D-printed enclosures**: a gray enclosure for v0.1 and a black enclosure for the v0.2 generation, with a solar panel on each pod; flexible resin for prototypes, with TPU as the production target for a rugged, animal-safe fit

## My Role

I lead the collar's electronics: system architecture, schematic capture and PCB layout for both pods, the high-voltage stimulus design, radio and antenna integration, power design, bench testing, and the path toward a manufacturable, certifiable product.
