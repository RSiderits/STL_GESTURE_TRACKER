# STL Gesture Tracker

A touch-free, webcam-controlled 3D STL viewer for exploring surface morphology. The model stays centered in the image while the left hand rotates it and the right hand controls its magnification.

The project is deliberately distributed as **one self-contained HTML application**. No Python, package manager, build process, WebGL library, or local server is required for ordinary desktop use.

## Quick start

1. Download [`index.html`](./index.html) from this repository (use GitHub's download/raw button), or clone the repository.
2. Open the file in a recent desktop Chrome or Edge browser.
3. Choose or drag an ASCII or binary STL into the Model panel. An animated torus is available for testing without a file or camera.
4. Select **Start camera** and grant camera permission. Internet access is required to download the pinned MediaPipe Hands tracking engine and associated assets.
5. Rotate your left hand; spread or pinch the right thumb and index finger to change magnification.

If the browser denies camera access to a local file, serve the directory from localhost (for example, `python -m http.server 8000` and visit `http://localhost:8000`) or use an HTTPS deployment. This project contains no application server.

## Gesture reference

| Control | Action |
|---|---|
| Left hand | Rotate and tilt the permanently centered model in 3D |
| Right hand, thumb and index finger spread | Zoom in |
| Right hand, thumb and index finger pinch | Zoom out |
| Full closing pinch | Reduce zoom to 0%; the model fades out |
| Spread after hiding | Smoothly reveal the model |
| Remove your left hand | Retain the last displayed orientation |
| Remove your right hand | Finish the last requested zoom, then hold it |

Manual controls remain available. Use the hand selector to enable either hand separately, **Freeze pose** to pause both gestures, and **Reverse 180°** when necessary to correct orientation.

## Features

- Fixed central pivot with independent left-hand rotation and right-hand zoom.
- 0–600% magnification with direct 0, 100, 300 and 600% presets.
- Independent motion smoothing and zoom smoothing, plus gesture sensitivity.
- Automatic 180° facing correction on STL import, with an opt-out.
- Camera-fixed raking light, studio and soft-fill presets; adjustable light direction, angle, fill, ambient, contrast, highlights and neutral clay material.
- Color, opacity, wireframe and X/Y/Z orientation adjustment.
- PNG snapshot of the visible camera and rendered model.
- Background STL parsing and spatial simplification for large meshes, with progress and cancellation.

## Large STL files

The original STL is **never overwritten**. The viewer builds a separate preview in memory.

| Preview detail | Behavior |
|---|---|
| Auto (default) | Keep ordinary meshes up to 1,000,000 triangles; simplify larger meshes to at most 750,000 |
| High detail | Simplify only above 1,000,000; budget 1,000,000 |
| Balanced | At most 500,000 |
| Fast | At most 250,000 |

Choose a different setting and click **Rebuild preview** to reprocess the current file. Actual triangle counts may be lower than the budget. The previous 100 MB file-size cap was removed; practical capacity depends on browser, memory, GPU and geometry.

## Documentation

- [User guide](docs/USER_GUIDE.md): setup, controls and troubleshooting.
- [Technical notes](docs/TECHNICAL.md): rendering, tracking, simplification, privacy and limitations.
- [Changelog](CHANGELOG.md): initial public repository version and development highlights.

## Testing

No dependency installation is required for the included numerical and synthetic-mesh tests. With Node.js 20+ installed, run:

```sh
node tests/mesh-preview.test.mjs
node tests/mesh-preview.test.mjs --large
```

The larger test generates a 2,163,200-triangle binary STL (approximately 108 MB) in memory. These tests exercise the parser and simplifier, not webcam hardware or browser performance.

## Privacy and appropriate use

STL geometry and camera images are processed in the browser by the application; no server-side analysis or automatic upload is implemented. MediaPipe assets are fetched from a third-party CDN when tracking is initialized. Camera access can be stopped at any time. Do not select or share confidential patient-derived models unless your applicable data-governance policies permit it.

This is an exploratory visualization tool, not a calibrated measuring instrument, surgical navigation system, or clinically validated diagnostic application. Simplification can remove or distort fine features. For quantitative work, retain and analyze the original mesh in an appropriately validated workflow.

## License

No reuse license has been selected for this repository. Public availability does not itself grant permission to redistribute or create derivative works. Third-party components remain subject to their own licenses.
