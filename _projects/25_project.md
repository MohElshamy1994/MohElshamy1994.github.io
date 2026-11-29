---
layout: page
title: Virtual Fence Livestock Collar
description: Solar-powered two-pod collar that keeps cattle inside virtual boundaries, with LoRaWAN, GNSS and an on-collar stimulus module
img: assets/img/vf-collar/v01/left-top.jpg
importance: 2
category: featured
related_publications: false
---

## Project Overview

As part of NMSU's **Precision Ranching** team, I am developing the hardware for a **virtual fence livestock collar**. The collar tracks each animal's position and gives a cue when it approaches a boundary drawn on a map, so ranchers can manage grazing without building or moving physical fences.

The main engineering challenge is connectivity: Southwestern rangelands often have no cellular coverage, so the collar combines a long-range LoRaWAN link with a cellular/satellite fallback.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/v01/left-top.jpg" title="Left pod v0.1: electronics" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/vf-collar/v01/right-top.jpg" title="Right pod v0.1: stimulus" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The first revision (v0.1). Left: the electronics pod with GNSS, MCU and LoRa radio. Right: the stimulus pod with the high-voltage pulse generator. Click any image to enlarge it.
</div>

## System Architecture

The collar is split into two pods, left and right, that mount on the collar strap and connect through two locking cables.

- **Left pod (electronics):** MCU and LoRaWAN radio, GNSS, motion sensing, data storage, and solar charging.
- **Right pod (stimulus):** a high-voltage pulse generator for the electrical cue, plus a buzzer and a vibration motor for the audio and haptic cues.
- **Pod-to-pod link:** a 5-pin cable carries the stimulus control lines (boost enable, charge, trigger, voltage monitor) and the right-side buzzer and motor drives; a 4-pin cable carries battery and solar power.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/power-tree.jpg" title="v0.1 power tree" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Power tree from the v0.1 schematic: solar input and Li-ion charger, a 3.3 V buck-boost rail for the logic, and a peak and idle current budget for every load.
</div>

## Hardware Revisions

### v0.1: First Prototype

The first revision is built around the RAKwireless **RAK4630**, a pre-certified module that combines an nRF52840 MCU with an SX1262 LoRa radio, to get a complete collar working quickly. Both pods are 60 x 90 mm, 4-layer boards designed in Altium Designer.

#### Left Pod: Electronics

|                     |                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------- |
| **Board**           | 60 x 90 mm, 4 layers, 130 components (118 top, 12 bottom), 101 nets                    |
| **MCU + LoRa**      | RAKwireless RAK4630 (nRF52840 + SX1262): BLE and LoRaWAN                               |
| **Positioning**     | u-blox SAM-M10Q GNSS module with integrated patch antenna                              |
| **Sensors**         | BNO086 9-axis IMU, LIS2DH12 accelerometer, TMP112 temperature sensor                   |
| **Power**           | Solar input, BQ25628E Li-ion charger, 3.3 V buck-boost converter, LP5907 low-noise LDO |
| **Storage and I/O** | 2 Gb SPI NAND flash (W25N02KV), MCP23017 I/O expander, status LEDs, reed switch        |
| **Interfaces**      | USB-C with ESD protection and a common-mode filter, Tag-Connect TC2030 SWD, NFC port   |

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-bottom.jpg" title="Left pod v0.1, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Left pod v0.1, bottom side: the two pod-to-pod connectors, the buzzer, and the battery and temperature-sensor connectors. The top side is shown at the start of the page, with the GNSS patch antenna at the top edge, the RAK4630 in the centre, and power and charging along the bottom.
</div>

<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L1.jpg" title="Left pod L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> Components and most of the routing." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L2.jpg" title="Left pod L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Solid reference plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L3.jpg" title="Left pod L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Power.</b> Supply plane." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/left-L4.jpg" title="Left pod L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Power and signal routing." %}
    </div>
</div>

#### Right Pod: Stimulus

|                     |                                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Board**           | 60 x 90 mm, 4 layers, 45 components (23 top, 22 bottom), 25 nets                                                        |
| **Pulse generator** | LT3485 flyback capacitor charger and a Würth flyback transformer charge a 10 µF storage capacitor through a 250 V diode |
| **Output stage**    | A high-voltage transistor (STD13003) releases the stored charge across two electrodes on the trigger signal             |
| **Supply**          | TPS61023 boost converter generates the 5 V rail for the pulse generator                                                 |
| **Cues**            | Buzzer and vibration-motor drivers on logic-level MOSFETs                                                               |
| **Inputs**          | Solar-panel and battery connectors, with TVS protection on the solar input                                              |
| **Layout**          | Copper pulled back from the high-voltage section, with routed slots around the electrodes for creepage                  |

<div class="row">
    <div class="col-sm-7 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-iso.jpg" title="Right pod v0.1, 3D view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-5 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-bottom.jpg" title="Right pod v0.1, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Right pod v0.1. Left: 3D view of the isolated high-voltage zone with the two electrodes, the storage capacitor and the transformer. Right: bottom side with the pod-to-pod connectors, the buzzer and the 5 V boost converter.
</div>

<div class="row justify-content-sm-center">
    <div class="col-sm-12 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-hv-schematic.jpg" title="High-voltage stage, v0.1 schematic" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The high-voltage stage from the v0.1 schematic: LT3485 charger and flyback transformer, the storage capacitor with a 100 MΩ bleed resistor, and the transistor that fires the pulse.
</div>

<div class="row">
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L1.jpg" title="Right pod L1" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> High-voltage copper inside the isolated zone." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L2.jpg" title="Right pod L2" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Pulled back from the high-voltage zone." %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L3.jpg" title="Right pod L3" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Ground and power.</b>" %}
    </div>
    <div class="col-6 col-md-3 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/vf-collar/v01/right-L4.jpg" title="Right pod L4" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal (bottom).</b> Control and power lines routed around the zone." %}
    </div>
</div>

#### Lessons Carried into the Next Revision

I kept a running list of changes on the v0.1 schematics during review and bring-up:

- **GNSS performance:** the patch antenna needs about 50 x 50 mm of ground plane, so the notes call for a rectangular board and for moving the traces around the GNSS module to an inner layer.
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
- **3D-printed enclosures**: flexible resin for prototypes, TPU as the production target for a rugged, animal-safe fit

## My Role

I lead the collar's electronics: system architecture, schematic capture and PCB layout for both pods, the high-voltage stimulus design, radio and antenna integration, power design, bench testing, and the path toward a manufacturable, certifiable product.
