---
layout: page
title: Vehicle Impound Monitor
description: Ultra-low-power tracker with 12-month battery life and tamper detection.
img: assets/img/Impounding Device/Device.jpg
importance: 2
category: work
related_publications: false
---

## Overview

A battery-powered monitoring unit I designed at Tatweer Middle East & Africa for vehicles held in police impound lots in Abu Dhabi. It sleeps until an accelerometer detects movement, then wakes, gets a GNSS fix and reports over LTE. It also reports tampering: enclosure opened, power cut, or antenna disconnected. The power design targets 12 months of operation from the backup battery.

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/Impounding Device/Device.jpg" title="Assembled unit in its enclosure" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The assembled unit: ceramic GNSS patch antenna, LTE module, power harness and external antenna connector.
</div>

## At a Glance

|                   |                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| **Connectivity**  | LTE Cat-1/Cat-4 or LTE-M/NB-IoT module, TLS to the server                                      |
| **Positioning**   | Multi-constellation GNSS (GPS, GLONASS, Galileo, BeiDou) with A-GNSS                           |
| **Wake-up**       | Low-power IMU with motion interrupts; the GNSS and radio stay off until something moves        |
| **Security**      | Secure element for device certificates; server commands are signed                             |
| **Tamper inputs** | Enclosure switch, main-power loss, antenna disconnect, with a backup battery to keep reporting |
| **Power**         | 9 to 36 V automotive input with load-dump protection; sleep rail under 50 µA; backup battery   |
| **PCB**           | Multi-layer board in Altium Designer; GNSS and cellular kept apart for coexistence             |

## How It Works

The firmware is a state machine: deep sleep, wake and confirm, stationary monitor, moving track, alarm and report. Movement has to persist and exceed a displacement threshold before the unit changes state, which filters out false alarms and saves power. Position fixes are duty-cycled, the radio is powered only during reporting windows, and reports are buffered locally when there is no coverage.

<div class="row justify-content-sm-center">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/Impounding Device/4.png" title="Production board, top" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/Impounding Device/5.png" title="Production board, components" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/Impounding Device/6.png" title="Layout, power" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/Impounding Device/7.png" title="Layout, signals" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="lazy" path="assets/img/Impounding Device/8.png" title="Component placement" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The production board and its layout.
</div>

## Design Notes

- **Heat:** parts derated for 50 °C+ ambient, with temperature monitoring on the backup battery.
- **GNSS in the city:** several fixes are required before a state change, to ride out multipath between buildings.
- **Safety:** any immobilisation command is only acted on when the vehicle is confirmed stationary, and every command is logged with its origin.

## My Role

Hardware lead: architecture, schematic capture, PCB layout, low-power design, bring-up and testing.
