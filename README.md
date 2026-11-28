# Shader 2D

Development build 0.3 — browser and Windows procedural material editor. This is an initial cross-platform foundation, not full Blender parity.

## Web
Cloudflare Workers static assets: connect this repository in Workers & Pages, choose main, deploy command `npx wrangler@4 deploy`, no build required. For Pages instead, select no framework and output directory `web`. The editor runs entirely in the browser with WebGL2. Imported images remain on the device; no accounts or backend are required. Direct development: `npx wrangler@4 dev`. GitHub Actions deployment is opt-in: set repository variable CLOUDFLARE_DEPLOY=true and secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID, using a narrowly scoped Workers deployment token.

## Windows
GitHub Actions builds an x64 NSIS installer on pushes to main and uploads an artifact. Download from the Actions tab after a successful run, extract the artifact ZIP and run Shader2D-Setup*.exe. Tag a tested commit with v0.3.0 to publish the installer to Releases. The build is unsigned; no signing certificate is configured. Local builds: Node 22, `npm install`, `npm test`, `npm run desktop`, `npm run dist:win`.

The installed app runs the web renderer offline. Optional Blender Native mode requires a separately installed Blender (target 4.5 LTS); use Locate Blender and select blender.exe. The app introspects registered shader nodes and invokes Blender for preview/export with a fixed flat-plane scene. Normal/displacement/bump/bevel/script nodes excluded. Native renderer requires verification against the target Blender installation; preview launches Blender per request, so not real-time. The editor supports generic properties and sockets, not every Blender widget or dynamic socket layout. Browser and native project graphs are not interchangeable yet.

## Workflow
Shift+A / F3 add search; drag sockets to connect; right-click sockets to unlink; middle/right drag pans; scroll zooms; Ctrl+Shift+left click cycles output preview; Ctrl+T adds UV and Mapping; Ctrl+X deletes/reconnects; Shift+D duplicates; A / Alt+A selects/deselects; B box selects; G moves; M mutes; H collapses; Home frames all; Numpad decimal frames selection; Ctrl+Z / Ctrl+Shift+Z undo/redo. Save editable .shader2d JSON, with embedded images; export PNG up to 4096 square. Autosave is best effort local storage. No destructive edits to source images.

## Rendering limitations
WebGL2 catalog has procedural textures, color ramps, mapping, vector/math, color adjustments, image textures and several 2D effects. It uses original approximations, not Blender's numerical algorithms. Native catalog is discovered from installed Blender, with generic controls. Unsupported native details include node groups, custom datablocks, curves, dynamic socket UI refresh, complete Node Wrangler operators and faithful color management. Physically based/geometry nodes depend on the flat-plane lighting scene. No CPU fallback in this version; WebGL2 required for browser mode. Native engine is optional and not hosted on Cloudflare.

## Source
web/ static editor and WebGL2 engine; desktop/ Electron shell with isolated IPC; native/ Blender worker; tests/ graph and compiler unit tests. Cloudflare and Windows workflows are separate. A working release requires successful browser, CI, Blender and installer validation. 
