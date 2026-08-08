# Segment Digits

Segment Digits is a customizable three-sensor display for Corsair iCUE LCD pump screens. It combines a seven-segment visual style with selectable hardware sensors, editable labels, responsive value sizing, sensor-aware units, and configurable colors—all designed around the circular 480 × 480 display area.

<h1 align="center">
    <img src="assets/demo1.png" width="240">
</h1>

## Features

- Three independently selectable sensors
- A custom title for each sensor
- Adaptive digit spacing for four-, five-, and longer-value displays
- Sensor-aware units
- Configurable text, accent, and background colors

## Requirements

- Corsair iCUE 5.47 or later on Windows
- iCUE Widget Framework 1.4.0 or later
- Corsair Sensors Data Provider plugin (`widgetbuilder.sensorsdataprovider:Sensors:1.0`)
- A 480 × 480 circular Pump LCD device (`pump_lcd`)

## Installation

1. Download the latest `.icuewidget` file from the repository's Releases page.
2. Open the downloaded file to import it into iCUE.
3. Add **Segment Digits** to a compatible LCD screen and select the desired sensors in its settings.

<h1 align="center">
    <img src="assets/demo2.png">
</h1>

## Development

Run the permanent lifecycle and request-budget regression tests with Node.js:

```powershell
node --test tests/behavior.test.js
```

Validate and package the project with the official CLI:

```powershell
pnpm dlx icuewidget-cli@0.4.47 validate .
pnpm dlx icuewidget-cli@0.4.47 package .
```

The widget is self-contained and does not load scripts from the iCUE installation directory. Its sensor integration uses the wrapper files under `common/plugins/`.

## Known Issues

- When importing multiple versions of this widget into iCUE, it will display as two tabs under the same widget. Deleting this widget may result in crash of the iCUE software. To avoid this issue, delete the existing widget from iCUE before importing a new version. 
- In current version of iCUE (5.47), only the currently selected widget of a profile has persistent storage for its customizable values, which means all non-selected widgets (including pre-installed native widgets) will restore to defaults when switching away from the profile or closing iCUE. Keep the widget selected before leaving iCUE or switching profile to prevent loss of settings. 

## Documentation

- [iCUE Widgets](https://docs.elgato.com/icue/widgets/)
- [Sensors Data Provider](https://docs.elgato.com/icue/widgets/references/plugins/sensors-data-provider/)
- [iCUE Widget Builder Skill](https://github.com/Corsair-Labs/icue-widget-builder/)

## License

This widget is licensed under the Apache License 2.0. You may use, modify, and redistribute this project, including for commercial purposes, subject to the terms of the license.
