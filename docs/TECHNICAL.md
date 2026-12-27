# Technical notes

## Architecture

- Single HTML/CSS/JavaScript source file, `index.html`.
- WebGL 1 rendering with custom GLSL shaders and orthographic projection.
- MediaPipe Hands (pinned CDN version `@mediapipe/hands@0.4.1675469240`) with up to two hands. The external tracker loads at camera initialization; the STL viewer and demo do not require it.
- Inline Blob Web Worker handles local STL files. Binary records are read in batches; ASCII text is decoded in chunks. The worker sends typed render buffers back with transferable objects.
- No backend, build system, telemetry or application server is implemented.

## Orientation and gestures

Physical handedness is mapped from the MediaPipe results for an unmirrored camera input; the displayed video can be mirrored. A 3D basis is calculated from the wrist and palm landmarks, then converted to a quaternion. Time-dependent spherical interpolation (SLERP) reduces jumps between tracking samples. Model-space orientation controls are applied independently of the hand rotation. The last orientation is retained when the left hand is no longer detected.

The right-hand gesture uses the distance between thumb/index fingertips divided by a palm-size estimate. A continuous hysteresis band suppresses small changes. Relative movement adjusts a target magnification; frame-time-based exponential easing moves the rendered magnification toward it. At 0% geometry is not rendered, and a low-scale fade smooths the transition. A full closing pinch requests zero without a jump solely from hand acquisition. Manual scale presets apply directly.

## Geometry and memory

STL vertices are normalized using the original bounding box: the center is the view pivot and the longest bounding-box dimension becomes one normalized unit. The renderer calculates flat face normals. File size and source triangle count are independent of the chosen display budget.

When the original exceeds the selected threshold, spatial vertex clustering maps each vertex into a regular 3D grid and represents each populated cell by a centroid. Triangles with fewer than three distinct cluster IDs are collapsed; identical faces are deduplicated. If the budget is exceeded, the algorithm retries at a coarser grid resolution. Remaining triangles are emitted with their original winding and normals are recalculated. The method is optimized for visual previews, not a topology-preserving mesh repair or error-bounded decimation.

The source file is never modified. Preview geometry can lose very small features, sharp boundaries, thin sheets, separate components or topology; the simplified surface must not be used for quantitative measurement. Original center and extent are preserved as the normalization reference. GPU and browser memory still limit preview sizes, and very unusual geometry may fail to simplify successfully at a low budget. Rebuild at higher detail or use a specialist mesh tool when needed.

## Lighting

Camera-fixed directional key and fill light, ambient illumination, adjustable contrast and Blinn-style specular highlights are evaluated in the fragment shader. Highlights are compressed to reduce clipping. Raking illumination emphasizes variation in the existing geometry; it cannot recover details absent from the STL. This is simulated lighting, not measured reflectance, global illumination or cast-shadow ray tracing.

## Privacy and security

The app reads selected files through the browser File API. Camera frames are handled by the browser and MediaPipe inference runtime. The implementation does not initiate uploads of STL geometry or camera images. External code and model assets are requested from the pinned CDN dependency when camera tracking starts. Browser permissions, downloaded dependencies, institutional restrictions and hosting policy should be independently assessed before using the app with sensitive models.

## Verification

The development tests exercise the parser on binary and ASCII inputs, including synthetic surface meshes above one million triangles and above the old 100 MB limit. Numerical tests cover key geometry budgets and normals. These are software checks, not a formal validation of webcam tracking accuracy, real-world performance or clinical suitability.

## Limitations

- No absolute physical scale or depth calibration; hand tracking is estimated from one camera.
- No hand/virtual-object occlusion or collision physics.
- Tracking can degrade with poor illumination, occlusion, hand overlap, movement outside the frame or device limitations.
- Browser/GPU memory and camera-dependent inference throughput vary.
- No clinical or metrological validation; intended for exploratory visual examination only.
- No operating-system installation or offline packaging of MediaPipe assets.
