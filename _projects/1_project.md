---
layout: page
title: Automotive Telematics Unit
description: Tracking, driver-behavior monitoring and OBD-II diagnostics for UAE police vehicles.
img: assets/img/telematics/3.png
importance: 1
category: work
related_publications: false
---

## Overview

A vehicle telematics unit I designed at Tatweer Middle East & Africa for police cars in the UAE. It tracks the vehicle, logs driver behaviour (harsh braking, cornering and acceleration, speeding), reads OBD-II diagnostics over CAN, and reports to the police servers over cellular. The unit went through four revisions to a production board.

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/telematics/3.png" title="Production board, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/telematics/4.png" title="Production board, second view" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The production board.
</div>

## At a Glance

|                 |                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| **Processor**   | ESP32 (dual-core, Wi-Fi and Bluetooth) running FreeRTOS firmware in C                                  |
| **Cellular**    | Quectel EC200U LTE module, scripted in MicroPython                                                     |
| **Positioning** | GPS receiver with external antenna                                                                     |
| **Vehicle bus** | CAN transceiver for OBD-II, plus UART, I2C, SPI and GPIO for accessories                               |
| **Power**       | 9 to 36 V automotive input; reverse-polarity, load-dump, surge and ESD protection; buck plus LDO rails |
| **Behaviour**   | Runs when the ignition is on, sleeps when it is off; <50 mA average draw                               |
| **PCB**         | 6-layer board in Altium Designer, controlled-impedance routing, PDN analysis                           |

## Design Notes

- **Heat:** cabin temperatures in the UAE pass 70 °C, so every part is rated to 125 °C, heat-generating parts are spread out over copper pours with thermal vias, and the board was tested at 55 °C ambient.
- **RF coexistence:** grounding and placement keep the GSM transmitter from desensitising the GPS receiver.
- **Protection:** Schottky and MOSFET reverse-polarity protection, TVS clamps on the supply, and ESD protection on every external interface.

## Revisions

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/v1/2.png" title="V1" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/v2/1.png" title="V2" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/v3/1.png" title="V3" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    V1 proof of concept, V2 with better placement and thermal design, V3 with cleaner power distribution.
</div>

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/v4/1000001156.JPG" title="V4 (TxLTE-V4.1), top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/v4/1000001158.JPG" title="V4 (TxLTE-V4.1), bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    V4 (TxLTE-V4.1): SMA connectors for the GPS and cellular antennas, USB-C, an on-board SIM slot and the Quectel EC200UEU module.
</div>

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include video.liquid path="assets/img/telematics/v4/Video2.MP4" class="img-fluid rounded z-depth-1" controls=true %}
    </div>
</div>
<div class="caption">
    V4 running on the bench.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/1.png" title="Final version, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/2.png" title="Final version, bottom" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/telematics/5.png" title="Final version, routing" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The production layout: top, bottom and routing.
</div>

## My Role

Hardware lead: architecture, schematic capture, PCB layout, thermal and protection design, bring-up and in-vehicle testing, through to the production release.
