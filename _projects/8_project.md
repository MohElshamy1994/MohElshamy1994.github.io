---
layout: page
title: Industrial IoT Controller
description: Low-power ESP8266 + ATmega2560 I/O controller with a custom SMPS.
img: assets/img/02-Low Power IOT system/IOT Device.png
importance: 3
category: work
related_publications: false
---

## Overview

A controller board for industrial IoT installations: an ATmega2560 handles the analog and digital I/O in real time, an ESP8266 handles Wi-Fi and the cloud link, and an on-board buck converter replaces the external power brick. The board was manufactured and assembled in China.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/02-Low Power IOT system/IOT Device.png" title="Assembled production board" class="img-fluid rounded z-depth-1" zoomable=true %}
    </div>
</div>
<div class="caption">
    The assembled board: ESP8266 module, ATmega2560, the SMPS section, and screw terminals for field wiring.
</div>

## At a Glance

|                 |                                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| **Control MCU** | ATmega2560: analog inputs, digital I/O, control logic                                                 |
| **Wi-Fi**       | AI-Thinker ESP8266MOD: MQTT and cloud connectivity, over-the-air updates                              |
| **Link**        | UART between the two MCUs, so wireless traffic never stalls the I/O loop                              |
| **Power**       | On-board buck converter (330 µH inductor, 680 µF bulk capacitance, SS34 Schottky) plus LDOs for logic |
| **I/O**         | Screw-terminal analog inputs, digital I/O headers, expansion headers, test points                     |
| **Design**      | Single-board layout in Altium Designer, labelled silkscreen for field maintenance                     |
