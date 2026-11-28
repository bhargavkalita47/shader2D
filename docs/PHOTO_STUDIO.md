# Shader 2D — Photo Studio (v0.5 development)

A local-first, nondestructive node-based photo editor. The new default photo workflow is separate from the experimental legacy shader mode; older .shader2d graphs can still be opened through File > Open project. Original Blender-derived code and GPL notices remain intact.

## Workflow
1. Import a photo. The original is a clean image layer, not an automatic overlay.
2. Choose an effect from the right-hand panel or add nodes in the graph. Effects are linked to the selected layer automatically when using Add effect.
3. Add image, solid fill or adjustment layers. Each layer has an independent graph; reorder, hide, rename, duplicate, change opacity, blend and attach an image/luminance/radial mask. Adjustment layers process the composite below them.
4. Compare the selected layer's original with the composite. Save an editable .shader2d project; export PNG. Source image bytes remain embedded and unchanged.

## Processing
The raster engine is original JavaScript, not a copy of Dither Boy. Six real sequential error-diffusion kernels (Floyd–Steinberg, Atkinson, JJN, Stucki, Sierra, Burkes), three Bayer matrices and seeded random dithering; glyph bitmap ASCII, threshold, halftone, CMYK-style screen, crosshatch, stipple; tonal, grain, scanline, chromatic offset, glitch, edge, sharpen, crop, transform, mask and blend nodes. Worker-based processing with main-thread fallback. Preview longest edge 768 px; export up to 4096 px. Effect sizes use reference-canvas pixels scaled for preview. Exact error diffusion and preview/export patterns can differ at different resolutions. 8-bit RGBA intermediate raster, no full ICC/CMYK color-managed prepress pipeline. Static scalar/color effect parameters are edited in nodes; not all are linkable. The ASCII node renders raster 5x7 glyphs; no text/SVG export. CMYK screening is a simulated RGB result, not print-separated ink files.

## Current limits
Photo mode and legacy shader mode are distinct; no mixed CPU/GPU graph execution. No PSD support, paint brushes, text tool, vector paths, selection editing, smart-object nesting, history panel, 16/32-bit precision, GPU-accelerated photo effects, or video. Legacy GPU diagnostics remain experimental and are reported separately; Windows builds are gated on photo tests. Full image processing may be slow on large graphs. Project save embeds source images and browser autosave may exceed storage quota. Do not claim Photoshop or Dither Boy feature parity.

## Run
Cloudflare static Worker: npx wrangler deploy. Local: npx wrangler dev. Desktop: npm install; npm run desktop. Installer: npm run dist:win. Tests: npm test; npx electron tests/photo-smoke.cjs.
