# User guide

## Requirements

- Recent desktop Chrome or Edge with WebGL and camera access.
- A webcam for live hand control; demo mode works without one.
- Internet access to download MediaPipe Hands and its runtime assets on camera initialization.
- A binary or ASCII STL file. Large models are supported through viewing-only simplification; actual capacity depends on available resources.

## Workflow

1. Open `index.html` locally or from an HTTPS site. Click **Use demo model** to test the interface if desired.
2. Choose the STL file. For large files, wait for the scan, simplification and geometry-upload phases. Your previous model remains displayed during processing.
3. Choose preview detail. **Auto** is the recommended default. Use **High detail** if surface detail is important; use **Balanced** or **Fast** if rotations are sluggish.
4. Click **Start camera**, allow camera access, and hold your left hand in view with the palm and fingers visible.
5. Rotate or tilt the left hand. The model stays at the video center; the hand controls orientation only.
6. Hold your right hand in view and gradually separate the thumb and index fingertips. Bring them together to reduce magnification. A deliberate full closing pinch hides the model; spreading reveals it again.
7. Adjust motion and zoom smoothing for the desired response. The defaults are 65% motion smoothing and 82% zoom smoothing. At very high settings, movement responds more slowly.
8. Use **Freeze pose** to stop gesture changes while you adjust lighting or the manual sliders; click **Resume tracking** to continue.
9. Click **Save image** for a composite PNG. The file is saved through your browser's download mechanism.

## Controls

### Model

- **Choose or drop STL file:** import a local mesh.
- **Preview detail:** Auto, High detail, Balanced, Fast.
- **Rebuild preview:** regenerate the current STL preview with the selected detail budget.
- **Cancel load:** cancel processing without finishing the pending preview.
- **Correct facing on STL import:** default 180° correction; turn off for files that already face correctly. STL has no inherent "front."
- **Color**, **Neutral clay material**: choose surface appearance.

### Tracking

- **Both hands:** left rotates, right zooms.
- **Left: rotation only:** disable the right-hand gesture.
- **Right: zoom only:** hold the last left-hand orientation.
- **Mirror webcam**: mirror display; this is separate from physical handedness.
- **Hand landmarks:** show or hide the tracking overlay.
- **Left-hand rotation**: enable or disable tracking-driven model orientation.
- **Motion smoothing:** 0–99.5%; higher values are slower and more stable.

### Magnification

- **Scale:** 0–600%; 100% corresponds to 32% of the shorter video dimension along the normalized mesh's longest axis. At 600%, the model may intentionally extend beyond the frame.
- **0 / 100 / 300 / 600%:** set an exact manual magnification directly.
- **Gesture sensitivity:** adjusts the zoom gained per unit of finger separation.
- **Zoom smoothing:** controls the easing rate of right-hand zoom. Suggested starting point: 82%, then increase for fine examination or reduce for quicker response.

### Lighting and orientation

The lighting panel below the video contains presets and individual sliders. **Detail / raking light**, a low light angle and **Neutral clay material** are good starting points for surface examination. Rotate the light direction to inspect different relief features. Strong smoothing, a low angle and little fill can hide other sides of a model, so adjust to suit the geometry.

Use X/Y/Z rotation sliders for fine alignment, **Reverse 180°** to turn the model around, **Opacity** to change transparency, and **Wireframe** to see the rendered mesh edges.

## Troubleshooting

| Symptom | Try |
|---|---|
| Camera cannot be accessed | Permit camera access in browser settings; check another application is not occupying it; use localhost or HTTPS. |
| Tracking engine does not start | Confirm internet access and that jsDelivr CDN requests are allowed. |
| Model does not respond to rotation | Show the physical left hand in good lighting; choose Both hands or Left; enable Left-hand rotation; resume tracking. |
| Zoom is jumpy | Reduce gesture sensitivity and increase Zoom smoothing. Keep thumb/index and palm fully in view. |
| Model disappears | Increase scale using a preset, or spread the right thumb/index. Zero intentionally hides the model. |
| Large STL is slow or GPU allocation fails | Select Balanced or Fast and rebuild the preview. Close other GPU-heavy applications if needed. |
| Fine features are missing | Try High detail. Simplification is approximate; inspect the original mesh in a suitable 3D tool for quantitative assessment. |
| Model faces backwards | Use Reverse 180°; disable the automatic import correction if appropriate. |
| Hand skeleton visible but no model | Check scale is above 0%, the model loaded correctly, and WebGL hardware acceleration is available. |

## Data handling

Never assume camera images or patient-derived models are appropriate for external sharing. The app has no backend upload functionality, but external tracker assets must be fetched at startup, and your browser and platform may have their own policies.
