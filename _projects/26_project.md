---
layout: page
title: Zynq-7000 System-on-Module
description: 10-layer high-speed SoM with a Zynq-7000 SoC, DDR3L, eMMC, QSPI, Gigabit Ethernet and USB 2.0 HS on a 90 x 60 mm board
img: assets/img/zynq-som/top-3d.jpg
importance: 1
category: featured
related_publications: false
---

## Project Overview

A complete **Xilinx Zynq-7000 system-on-module**, designed from the block diagram to a 10-layer layout in Altium Designer. The board carries the SoC, its memory, four switching rails, and three high-speed interfaces on 90 x 60 mm, with two board-to-board connectors on the bottom that bring the remaining I/O to a carrier.

I did the full design myself: 13 schematic sheets, footprint library, stack-up, placement, and routing. It is a design project and has not been fabricated.

<div class="row justify-content-sm-center">
    <div class="col-sm-12 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/top-3d.jpg" title="Top side: SoC in the centre, DDR3L on the left, power along the bottom edge" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Top side. The SoC sits in the centre with DDR3L to its left, storage above, and the four buck converters along the bottom edge.
</div>

## At a Glance

|                |                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------ |
| **SoC**        | Xilinx Zynq-7000 XC7Z010 (dual Cortex-A9 + FPGA fabric), 400-ball BGA, 0.8 mm pitch              |
| **Memory**     | 1 GB DDR3L (2 x Micron MT41K256M16), 4 GB eMMC, 128 Mb QSPI flash                                |
| **Interfaces** | Gigabit Ethernet (RTL8211F, RGMII), USB 2.0 High-Speed (USB3320, ULPI), USB-JTAG/UART (FT2232H)  |
| **Power**      | 5 V input, four synchronous buck rails (1.0 V, 1.35 V, 1.8 V, 3.3 V), DDR termination regulator  |
| **Stack-up**   | 10 layers, 1.66 mm: 5 signal, 4 ground, 1 power; every signal layer has an adjacent ground plane |
| **Impedance**  | 50 Ω single-ended, 90 Ω and 100 Ω differential, all within 4 % of target on every routing layer  |
| **Size**       | 90 x 60 mm, 425 components on both sides, 324 nets, 993 vias                                     |
| **Tools**      | Altium Designer                                                                                  |

## High-Speed Design

- **DDR3L:** the two memory devices are routed in byte-lane groups with length matching inside each group and against the clock. Address and control lines are terminated to VTT, with the reference voltage generated on board.
- **BGA fan-out:** the 0.8 mm-pitch, 400-ball SoC is escaped through the inner signal layers, with decoupling placed on the bottom side directly under the balls.
- **Controlled impedance:** single-ended and differential traces (USB, Ethernet, DDR clock and strobes) are routed against solid ground reference planes.
- **Power integrity:** each rail has its own converter and plane region, placed along one board edge to keep switching noise away from the memory and the PHYs.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/ddr-l1.jpg" title="Top layer: DDR3L byte lanes and the SoC fan-out" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/ddr-l8.jpg" title="Inner layer L8: length-tuned DDR3L routing" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Left: DDR3L byte lanes on the top layer, running from the memory (left) into the SoC fan-out (right), coloured by net group. Right: length-tuned DDR3L routing on inner layer L8. Click any image to enlarge it.
</div>

## Stack-up and Impedance

The board uses a 10-layer, 1.66 mm stack-up with ENIG finish. Every signal layer sits next to a solid ground plane, and the single power layer (L3) is split into one region per rail.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/stackup.jpg" title="10-layer stack-up from the Altium Layer Stack Manager" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Stack-up from the Altium Layer Stack Manager: copper layers, cores and prepregs, with thickness, Dk and Df for each dielectric.
</div>

| Profile                | Used for                          | Routing layers (reference planes)                        | Calculated  |
| ---------------------- | --------------------------------- | -------------------------------------------------------- | ----------- |
| **50 Ω single-ended**  | Single-ended high-speed nets      | L1 (L2), L6 (L5, L7), L8 (L7, L9), L10 (L9)              | 48.2–50.0 Ω |
| **90 Ω differential**  | USB 2.0 High-Speed                | L1 (L2), L8 (L7, L9), L10 (L9)                           | 86.7–88.8 Ω |
| **100 Ω differential** | Ethernet, DDR3L clock and strobes | L1 (L2), L4 (L3, L5), L6 (L5, L7), L8 (L7, L9), L10 (L9) | 96.1–99.0 Ω |

## Layer by Layer

All ten copper layers, viewed from the top. Click any layer to enlarge it.

<div class="row">
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L01.jpg" title="L1: top signal" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L1 · Signal (top).</b> Component pads, BGA fan-out and DDR3L byte lanes." %}
    </div>
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L02.jpg" title="L2: ground" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L2 · Ground.</b> Solid reference plane for the top layer." %}
    </div>
</div>
<div class="row">
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L03.jpg" title="L3: power" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L3 · Power.</b> Split power plane with one region per rail." %}
    </div>
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L04.jpg" title="L4: inner signal" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L4 · Signal.</b> Fabric I/O routed from the SoC to a board-to-board connector." %}
    </div>
</div>
<div class="row">
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L05.jpg" title="L5: ground" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L5 · Ground.</b> Reference plane shared by L4 and L6." %}
    </div>
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L06.jpg" title="L6: inner signal" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L6 · Signal.</b> DDR3L byte lanes (left) and length-tuned parallel buses (right)." %}
    </div>
</div>
<div class="row">
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L07.jpg" title="L7: ground" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L7 · Ground.</b> Reference plane shared by L6 and L8." %}
    </div>
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L08.jpg" title="L8: inner signal" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L8 · Signal.</b> Length-tuned DDR3L routing (left) and buses toward the Ethernet PHY (upper right)." %}
    </div>
</div>
<div class="row">
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L09.jpg" title="L9: ground" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L9 · Ground.</b> Reference plane for the bottom layer." %}
    </div>
    <div class="col-sm-6 mt-3">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/layers/L10.jpg" title="L10: bottom signal" class="img-fluid rounded z-depth-1" zoomable=true caption="<b>L10 · Signal (bottom).</b> Board-to-board connectors, decoupling under the BGA, and the power stages." %}
    </div>
</div>

## Mechanical and Assembly

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/iso-3d.jpg" title="3D view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/zynq-som/bottom-3d.jpg" title="Bottom side" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    Left: 3D view of the assembled module. Right: bottom side with the two board-to-board connectors and the decoupling under the SoC.
</div>

- Two board-to-board connectors on the bottom carry the FPGA and processor I/O to a carrier board.
- Four chassis-ground mounting holes with stitching-via rings and exposed copper.
- Silkscreen labels identify each functional block and power rail for bring-up.
- Boot-mode switches, reset and user buttons, and status LEDs are on board, so the module can be brought up without a carrier.

## My Role

Sole designer: architecture, schematic capture, component selection, footprints, stack-up definition, placement, and routing.
