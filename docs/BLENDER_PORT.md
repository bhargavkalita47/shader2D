# Blender source port

Pinned source: https://github.com/bhargavkalita47/blender/tree/67e5a5f874cf37e2a114cebd24f219d8c44a16ad

The originals under upstream/blender are retained with copyright notices and GPL-2.0-or-later licensing. The GLSL ES adaptation is in web/blender-kernels.js. Both distributions run the same GPU backend, with no Blender executable or Python dependency. Corresponding source, including build scripts and license, is in this repository. Preserve the notices and GPL obligations on distribution.

Ported functions: Jenkins/PCG hash, signed Perlin noise (1–4D), five fractal types, distortion and color seed offsets, White Noise, Wave, Gradient, Checker, Magic, Brick, Brightness/Contrast, Gamma, Invert, 11 Mix Color modes. Porting does not establish pixel-identical output: GLSL ES driver precision, color management, coordinate conventions and socket conversion still need reference validation. Voronoi, Mapping, math, HSV, color ramps, image filtering and remaining nodes are legacy approximations. BSDFs require a rendering pipeline and are not yet implemented. No displacement or normal-map nodes planned. Complete Node Wrangler parity is pending.

Build and test: npm install; npm test; npm run desktop; npm run dist:win. GPU compilation must be tested in Chromium/Electron; source generation tests alone do not validate GLSL.
