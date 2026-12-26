<p align="center">
  <a href="https://github.com/Digital-Network-7"><img src="assets/dn7.svg" alt="DN7" width="72" height="72"></a>
</p>
<h1 align="center">DN7 Website</h1>
<p align="center">
  <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a>
</p>

The public information site for Digital Network Seven. Start with the Agent monitoring preview for public and private servers. SSH-only hosts support terminal and file operations. Visitors can explore the browser workspace, compare proposed personal plans, run the local build and follow development through links to individual commits. This repository serves static pages. It collects no account details, handles no payments and makes no connections to DN7 Server.

## Run locally

Use Node.js 24.17 or later in the 24.x series and npm.

```sh
npm ci --ignore-scripts
npm run dev
```

Open [the English site](http://127.0.0.1:4174/en/) or [the Chinese site](http://127.0.0.1:4174/). The local preview binds to loopback only. Run `npm run build` again after editing files. The preview reads new versions on refresh.

| Content                                         | English        | Simplified Chinese |
| ----------------------------------------------- | -------------- | ------------------ |
| Workspace previews and plans                    | `/en/`         | `/`                |
| Local setup, workspace FAQ and component guides | `/en/guide/`   | `/guide/`          |
| Development log                                 | `/en/updates/` | `/updates/`        |

[Shared content](src/content.mjs) supplies prices, traffic priority and copy for both languages. [Rendering](src/render.mjs) produces full HTML, with CSS controls for the workspace previews and billing periods. Small browser enhancements add image enlargement, language-aware fragments and command copying. The guide and comparisons work with JavaScript disabled.

## Personal plans

The site shows only the bandwidth and scheduling labels. The values in parentheses below give the [configured bandwidth and scheduling order](src/content.mjs) when the network is busy.

| Plan  | Bandwidth             | Scheduling        |
| ----- | --------------------- | ----------------- |
| Free  | High speed (10 Mbps)  | Standard (third)  |
| Pro   | Ultra speed (30 Mbps) | Priority (second) |
| Ultra | Ultra speed (30 Mbps) | Priority (first)  |

## Verify

```sh
npm run check
npm test
npm run build
npx playwright install chromium firefox
npm run e2e
DN7_BROWSER=firefox npm run e2e
```

Static checks cover file boundaries, both locales, local links, fragments, prices, icons and preview dimensions. Browser checks exercise keyboard navigation, screen sizes from 320 to 1440 pixels, zoom dialogs, copy actions, static fallbacks and automated accessibility rules. Set `DN7_BROWSER=chrome` to use an installed Chrome in an isolated context. No browser test depends on a live account or network service outside the local preview.

## Refresh product previews

The [brand sources](https://github.com/Digital-Network-7/DN7-Design/tree/a08b6b35335f706abfa816cbaae995790c5f0d684acc158c2e7e0434ffdfbe59) provide the SVG master and Apple touch icon. The bundled screenshots were rendered from [DN7 WebApp](https://github.com/Digital-Network-7/DN7-WebApp/tree/885b986f0ac64efaad8b4dbbb3b19894899fa48a17ed41ee6fac6b413197626c) with synthetic devices, folder entries, metrics and a scripted terminal transcript. Do not substitute personal workstation screenshots.

Install the sibling WebApp dependencies first. Keep port 5173 free, then run the following from this repository.

```sh
npm run capture -- ../DN7-WebApp --check
npm run capture -- ../DN7-WebApp
npm test
npm run build
```

The `--check` command renders both languages and screen sizes in memory, preserving the reviewed files. Omit the flag to write images after all sixteen previews pass. Demo fingerprints come from fictional device IDs. The desktop preview shows a reviewed host and the narrow preview shows its device group.

[The capture tool](scripts/capture.mjs) builds a disposable preview and supplies all API and WebSocket messages inside the test browser. It never signs into a host. Review the sixteen desktop and narrow PNGs before committing. Workflow checks use the reviewed images directly.

## Build output

`npm run build` writes six pages and the corresponding static assets to `dist/`. A host must serve the site at its origin root with directory indexes. For distribution, use a fresh output directory and serve only the [build manifest](scripts/build.mjs). The preview process is a local development tool. CI performs verification only.

[DN7 WebApp](https://github.com/Digital-Network-7/DN7-WebApp) · [DN7 Design](https://github.com/Digital-Network-7/DN7-Design) · [All projects](https://github.com/Digital-Network-7) · [Feedback](https://github.com/Digital-Network-7/DN7-Website/issues)
