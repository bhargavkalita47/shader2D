# Effect library selection

Integrated: CPU adaptations of triangle blur, unsharp mask and sine dot screen from glfx.js, MIT, pinned revision 86ae72acfffcd50774507eb7b69887ba2493dc35. The original sources and license are retained under upstream/glfx, and notices are shipped with the web app. These are not the original WebGL implementation.

Candidates, not integrated: image-q (MIT) for perceptual palette quantization; blue-noise-typescript (MIT) for genuine void-and-cluster masks; ImageTracerJS (Unlicense) for SVG tracing; G'MIC for filter research (review each component license and runtime requirements); Ditherwave for Rust/WASM architecture. No external CDN dependency has been added.

UI convention: drag/scrub or slider first for numeric parameters, click to type precision values, Shift for fine adjustment, drag to reorder layers. Avoid native number spinners. Keep keyboard alternatives for accessibility.
