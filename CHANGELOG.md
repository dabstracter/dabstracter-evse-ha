# Changelog

## 0.7.1

- Charger card: nicer car icon, clearer texts.

## 0.7.0

- Charger card, compact view: Power, Car, Charging steps; STOP is also there when the car is not charging.

## 0.6.0

- Charger card: a box tells why the car gets the current it gets now.

## 0.5.3

- Charger: inverter protection status on the card and as a sensor (firmware 2.8.139+).

## 0.5.2

- Charger: the "Wake car (CP)" button is only there if the CP relay is set up.

## 0.5.1

- Energy flow diagram: the sun and the moon smile now and then.

## 0.5.0

- Cards: new energy flow diagram with the car's presence.
- "Car connected" keeps its last known state while the charge controller has no power (it was off before).

## 0.4.9

- Charger: commands carry who or what asked for them (can be turned off in the options).

## 0.4.8

- Cards: new colors, discount band and energy flow views. Charger: pause sensor. Fixes.

## 0.4.7

- P1 meter card: energy flow diagram.

## 0.4.6

- Charger card: new energy flow diagram.

## 0.4.5

- P1 meter: export today / this month no longer drops to 0 when the meter restarts.

## 0.4.4

- Fixed two Home Assistant deprecation warnings.

## 0.4.3

- P1 meter: house consumption fixed (was 0 W with an inverter).
- P1 meter: export today / this month from the meter when its firmware provides it.

## 0.4.2

- Charger card: new icons in the energy flow.

## 0.4.1

- P1 meter: import, export and cost for today and this month; electricity price.
- P1 card redesigned for phones: choose which parts to show, fold under Details or hide.

## 0.4.0

- DABSTRACTER P1 meter support, with or without a charger: sensors and a P1 card.

## 0.3.4

- A single missed poll no longer makes the entities unavailable.

## 0.3.3

- Own HTTP session per device; card source and build setup in the repository.

## 0.3.2

- Current slider follows the installation's maximum current.

## 0.3.1

- Compact card view.

## 0.3.0

- Charging limit and target time as entities, poll intervals in the options, MQTT duplicate warning.

## 0.2.4

- Card version shown in the browser console.

## 0.2.3

- Repository renamed to dabstracter-evse-ha.

## 0.2.2

- Validation fixes.

## 0.2.1

- First HACS release.

## 0.2.0

- Card: charging limit, target time, energy flow diagram, statistics.

## 0.1.0

- First release.
