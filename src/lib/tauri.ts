import { isTauri } from "@tauri-apps/api/core";
export function isDesktopApp(): boolean { return isTauri(); }
export function getRuntimeLabel(): "desktop" | "browser" { return isDesktopApp() ? "desktop" : "browser"; }
