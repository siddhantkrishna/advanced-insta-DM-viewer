# Advanced Instagram DM Viewer

A local-first desktop archive for Instagram Direct Message exports. Built with React, TypeScript, Vite, Tauri 2, Rust and SQLite.

The application is designed to keep personal conversations on the user's device. It has no hosted backend, account system, analytics service or cloud sync.

## Current status

**Foundation scaffold — Phase 0**

This repository contains the desktop application shell, frontend toolchain, Tauri configuration, local SQLite plugin, initial database migration and a first-pass application workspace.

The import pipeline, Instagram export parsers, persistent conversation repository, indexed search and virtualized message reader will be implemented in subsequent milestones. The current UI is a foundation, not a finished archive reader.

## Technology

- React 19 + TypeScript
- Vite 8
- Tauri 2 + Rust
- SQLite via the Tauri SQL plugin
- Tailwind CSS 4
- Zustand for lightweight application state
- TanStack Virtual for large inbox and message lists
- Lucide React icons

## Requirements

- Node.js 24 (see the .nvmrc file)
- npm
- Rust stable 1.94 or later
- Tauri platform prerequisites

For macOS, install Xcode Command Line Tools:

~~~sh
xcode-select --install
~~~

Tauri's platform-specific requirements are documented at https://v2.tauri.app/start/prerequisites/.

## Setup

~~~sh
git clone https://github.com/siddhantkrishna/advanced-insta-DM-viewer.git
cd advanced-insta-DM-viewer
nvm use
npm install
~~~

Run the desktop application:

~~~sh
npm run tauri:dev
~~~

Run the frontend in a browser for UI development:

~~~sh
npm run dev
~~~

Browser preview does not provide native SQLite access. The SQLite database is available when running inside the Tauri desktop shell.

## Useful commands

| Command | Purpose |
| --- | --- |
| npm run dev | Start the Vite browser development server |
| npm run build | Type-check and build the frontend |
| npm run typecheck | Run TypeScript project checks |
| npm run tauri:dev | Run the Tauri desktop application |
| npm run tauri:build | Build a desktop bundle |

## Project layout

~~~text
advanced-insta-DM-viewer/
├── src/
│   ├── components/       # Reusable UI components
│   ├── features/         # Inbox, reader, search, imports and insights
│   ├── lib/              # Database and platform adapters
│   ├── store/            # Zustand application state
│   ├── styles/           # Global design tokens and Tailwind entry
│   ├── types/            # Shared domain types
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/
│   ├── capabilities/     # Tauri permission capabilities
│   ├── migrations/       # Versioned SQLite migrations
│   └── src/              # Rust application entry points
├── index.html
├── package.json
└── vite.config.ts
~~~

## Architecture principles

1. **Local-first:** messages and media stay on the device.
2. **Persistent storage:** SQLite is the source of truth after import.
3. **Incremental imports:** repeated imports must not duplicate conversations or messages.
4. **Virtualized rendering:** large message histories must never be rendered into the DOM all at once.
5. **Indexed search:** global search should use a dedicated search index, not repeated full-table scans.
6. **Loss-aware parsing:** unknown export records must be reported and retained for review rather than silently discarded.
7. **Testable boundaries:** parsers, repositories and UI components should be independently testable.

## Privacy

The desktop application does not require an online account or remote API. Imports are intended to be processed locally. Do not commit personal Instagram exports, database files, media folders, credentials or private test fixtures to this repository.

## License

No license has been selected yet. Until a license is added, standard copyright restrictions apply.
