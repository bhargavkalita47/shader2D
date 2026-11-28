# Shader 2D

Standalone procedural 2D shader editor for browser and Windows. Version 0.4 development build. No Blender installation required. Uses GPL-licensed, source-derived Blender shader algorithms; see [port coverage and limitations](docs/BLENDER_PORT.md). Source and build scripts distributed under GPL-2.0-or-later; see LICENSE.

## Web
Deploy on Cloudflare Workers using `npx wrangler@4 deploy` (no build command) or Pages with output directory `web`. WebGL2 required. Images stay local. No rendering server.

## Windows
GitHub Actions builds an unsigned NSIS x64 installer. Download the artifact after a successful workflow. Tag a tested commit to publish it on Releases. Locally: Node 22, `npm install`, `npm test`, `npm run desktop`, `npm run dist:win`. No Blender/Python required by installed app. Legacy native project files are unsupported.

## Workflow
Shift+A/F3 search; drag sockets; right-click unlink; middle drag pan; scroll zoom; Ctrl+Shift+click preview; Ctrl+T mapping setup; Ctrl+X reconnect; Shift+D duplicate; A/Alt+A select; B box select; G move; M mute; H collapse; Home frame all; Ctrl+Z undo. Save .shader2d editable files including images; PNG up to 4096 square. Web and Windows use the same graph format.

Not a complete Blender parity release. See the coverage document before distributing.
