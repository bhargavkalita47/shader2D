# Shader 2D compatibility audit — phase 1

Pinned Blender source: [67e5a5f874cf37e2a114cebd24f219d8c44a16ad](https://github.com/bhargavkalita47/blender/tree/67e5a5f874cf37e2a114cebd24f219d8c44a16ad). Retained upstream source and notices are in upstream/blender. [Inventory](node-inventory.json) lists 100 upstream shader node source files, not 100 distinct registered node types. No node is marked reference-verified.

| Component | Status |
|---|---|
| Noise, White Noise, Wave, Gradient, Checker, Brick, Magic | Source-derived GPU implementation; not reference-verified |
| Mapping | Source-derived Euler XYZ equations for Point, Texture, Vector; not reference-verified |
| Gamma, Invert, Brightness/Contrast, subset of Mix Color | Source-derived kernels; not reference-verified |
| Node declaration metadata | Extracted literal values/ranges from ten original node definition files; dynamic expressions not parsed automatically |
| Noise/White Noise/Wave/Mapping visibility | Initial source-based conditional UI rules; retained hidden links in stored graph |
| Voronoi, Math, Vector Math, HSV, Color Ramp, RGB to BW, image sampling | Incomplete/legacy approximations |
| Gabor, remaining inputs, converters, BSDFs, volume, node groups | Not implemented |
| Node Wrangler, color picker, sliders | Partial custom recreation, not upstream UI port |
| Color management | Incomplete; linear vs display-referred transforms require implementation |
| Normal/displacement/bump | Intentionally excluded |

## Verification

Previous GPU CI: 70 passed, six failed. Four 4D Noise modes failed compilation; image import and live GPU tests also failed. Context loss may explain cascading failures but has not been proven. Phase 1 specializes noise by fractal and output, checks for lost context and isolates high-cost test cases. No claim that these errors are fixed before CI succeeds.

The reference test harness is separate from smoke tests. Run with a Blender build corresponding to the pinned revision (a different version must be disclosed):

    blender -b --factory-startup --python tools/reference_blender.py -- reference.json
    npx electron tests/reference-gpu.cjs reference.json

The first command renders actual Blender material nodes into linear EXR samples, recording build hash and version. The second evaluates the same constant graphs in Shader 2D and compares RGB to a tolerance of 0.008 (8-bit framebuffer). This only tests constant-coordinate samples, not complete images or color management. The harness has not yet been executed against Blender. It does not establish parity. Additional image-based comparisons, widget/operator tests, and source-derived ports remain required.

## Development rule
New nodes must be traceable to a pinned declaration and algorithm, with explicit unsupported behavior, separate source-generation, GPU and reference comparisons. Do not publish a production release while required tests fail. No Blender installation needed for normal web or desktop usage.
