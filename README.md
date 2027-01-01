# Toolkit99 — Online Utility Toolkit

A React and Vite utility site. The directory contains 24 PDF tools, 31 image tools, 33 text and code tools, 23 calculators and 16 converters. The eye mascot follows the pointer, blinks, and responds to taps. Press / to search, or open a tool by its direct URL. Legacy hash links are forwarded to the equivalent page.

## Local use

Use Node 22.12+ or 24 and run these commands from the extracted folder.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Local transfers live in memory until retrieval, expiration cleanup or server restart. The sender and recipient must reach the same server. The dev server binds to loopback by default.

## Deploy to Vercel

Import this repository at the root with the Vite preset. Leave build and output settings at their project defaults. The included vercel.json builds and checks the static pages in dist/client. The api/transfer.js function runs separately. See [the launch guide](LAUNCH.md) for storage and domain configuration.

## Worker hosting

```sh
npm run build
```

The browser application is in dist/client. The server entry is dist/server/index.js. Serve the client assets at the domain root. Route /api/send and /api/receive to the Worker with a private R2 binding named BUCKET. The HTML-only build needs this API for transfers. Keep access private. A public deployment would need appropriate rate limits, abuse controls and a scheduled storage cleanup policy.

The built-in file transfer accepts up to 10 MiB. A code can be used once within 10 minutes. Access to the site and possession of the code grant access to the file. A successful retrieval removes the stored file before it returns the response. Expired objects are removed opportunistically on later API calls. Do not use it for sensitive material.

All other tools process inputs on the device. Recent tool identifiers and theme preference are kept in browser storage. Image operations use the browser's supported formats. PDF compression may rasterize pages, and the target size is approximate. PDF signing adds visible ink. Reorder PDF accepts a list such as 3 1 2. The PDF editor requires files without password protection. Calculator results are estimates based on the listed inputs. The speech tool creates an English WAV locally.

## Verification

To repeat the Chrome checks, run the build, then start the preview.

```sh
npx vite preview --port 4179 --strictPort
```

In another terminal, run `node check.mjs` with Chrome installed. It exercises the 99+ tool screens with generated samples, checks the merged page count, extracted text and audio duration, and tries redeeming a transfer twice. A 404 on the second redemption is expected. `node look.mjs` captures local responsive screenshots. The test scripts write their reports and images one directory above this folder.

## Components

- Adapted from the supplied [Bencho](https://bencho.dev/licence) components. Watcher and Compare power the mascot and image preview. The speech waveform, transfer meter, signature pad and notifications adapt Voice Note, Context Meter, Signature and Toast Stack.
- Button, Tabs and Accordion use [shadcn/ui](https://ui.shadcn.com/) source with project styles.
- React, Framer Motion, Lucide, DM Sans, pdf-lib, PDF.js, JSZip, marked, diff, qrcode, number-to-words and meSpeak are installed through npm. meSpeak includes eSpeak under the GNU GPL. Keep the applicable package notices and review their terms before redistribution.

- The dotted background uses CSS masks and pointer events, with a static pattern for reduced motion.

## UI development

Shared React components live in components/ui. The shadcn configuration in components.json maps @/components/ui to that folder and @/lib/utils to the class-name helper. The Vite and TypeScript aliases point to the project root. Tailwind 4 compiles utilities from components/ui through the Vite plugin. Global styling starts in style.css. Tool-specific rules live in tools.css and the compact layout is in minimal.css. Run npx tsc --noEmit to verify TypeScript. To add another shadcn component, run npx shadcn@latest add followed by its registry name. Review changes before overwriting local customizations.

The breadcrumb uses the supplied SVGs with category and current-tool props. The upload treatment is inspired by [File Upload on 21st.dev](https://21st.dev/@manuarora700/components/file-upload). The existing input, drag-and-drop processing, and file handling remain local to this project.

See [LAUNCH.md](LAUNCH.md) for domain configuration, SEO checks, AdSense preparation and launch steps.


## AdSense setup (toolkit99)

Ad serving is off until a real publisher ID is set. Do not invent one.

1. AdSense account (rohanspatil801@gmail.com) publisher ID: `ca-pub-3368820640148501`. toolkit99.online is added there and awaiting review.
2. Set build environment variable `ADSENSE_PUBLISHER_ID=ca-pub-3368820640148501` where the site is built (Vercel project settings or Worker build env), then redeploy. The build validates the format, adds the `google-adsense-account` meta tag and generates `/ads.txt` automatically — no code edit needed.
3. Ad placeholders already exist as hidden `#guide-ad` slots on guide pages; they render nothing until approved ad code is added after consent management is configured. Keep ads away from upload, processing and download controls.

## Live Demo

[Open the live Toolkit99 utility hub](https://toolkit99.online)

## Popular tools

- [Compress PDF to 200KB](https://www.toolkit99.online/compress-pdf-to-200kb/)
