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
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/top-3d.jpg" title="Top side: SoC in the centre, DDR3L on the left, power along the bottom edge" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Top side. The SoC sits in the centre with DDR3L to its left, storage above, and the four buck converters along the bottom edge.
</div>

## At a Glance

|                |                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------- |
| **SoC**        | Xilinx Zynq-7000 XC7Z010 (dual Cortex-A9 + FPGA fabric), 400-ball BGA, 0.8 mm pitch             |
| **Memory**     | 1 GB DDR3L (2 x Micron MT41K256M16), 4 GB eMMC, 128 Mb QSPI flash                               |
| **Interfaces** | Gigabit Ethernet (RTL8211F, RGMII), USB 2.0 High-Speed (USB3320, ULPI), USB-JTAG/UART (FT2232H) |
| **Power**      | 5 V input, four synchronous buck rails (1.0 V, 1.35 V, 1.8 V, 3.3 V), DDR termination regulator |
| **Stack-up**   | 10 layers: 5 signal, 4 ground, 1 power; every signal layer has an adjacent ground plane         |
| **Size**       | 90 x 60 mm, 425 components on both sides, 324 nets                                              |
| **Tools**      | Altium Designer                                                                                 |

## High-Speed Design

- **DDR3L:** the two memory devices are routed in byte-lane groups with length matching inside each group and against the clock. Address and control lines are terminated to VTT, with the reference voltage generated on board.
- **BGA fan-out:** the 0.8 mm-pitch, 400-ball SoC is escaped through the inner signal layers, with decoupling placed on the bottom side directly under the balls.
- **Controlled impedance:** single-ended and differential traces (USB, Ethernet, DDR clock and strobes) are routed against solid ground reference planes.
- **Power integrity:** each rail has its own converter and plane region, placed along one board edge to keep switching noise away from the memory and the PHYs.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/ddr-routing.jpg" title="Top-layer routing around the SoC and DDR3L" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/routing-top.jpg" title="Top copper layer, whole board" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Left: length-matched DDR3L routing between the memory (left) and the SoC (centre). Right: the whole top copper layer, coloured by net.
</div>

## Mechanical and Assembly

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/iso-3d.jpg" title="3D view" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/zynq-som/bottom-3d.jpg" title="Bottom side" class="img-fluid rounded z-depth-1" %}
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
