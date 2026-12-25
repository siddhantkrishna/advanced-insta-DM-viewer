import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Archive, ArrowRight, Bookmark, CheckCircle2, ChevronDown, Command, Database, FileArchive, FolderOpen, Heart, Home, Inbox, Search, Settings, ShieldCheck, Sparkles, Upload, Users, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { inspectDatabase } from "./lib/database";
import { useAppStore } from "./store/app-store";
import type { AppView, DatabaseStatus } from "./types/domain";

interface NavigationItem { id: AppView; label: string; icon: LucideIcon; }
const primaryNavigation: NavigationItem[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "search", label: "Search archive", icon: Search },
  { id: "media", label: "Media library", icon: FileArchive },
];
const libraryNavigation: NavigationItem[] = [
  { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
  { id: "insights", label: "Insights", icon: Zap },
];
const viewTitles: Record<AppView, string> = {
  overview: "Your archive", inbox: "Inbox", search: "Search archive", media: "Media library",
  bookmarks: "Bookmarks", insights: "Insights", settings: "Settings",
};
const initialDatabaseStatus: DatabaseStatus = { mode: "checking", message: "Checking local database…" };

function NavigationButton({ item, active, onSelect }: { item: NavigationItem; active: boolean; onSelect: (view: AppView) => void }) {
  const Icon = item.icon;
  return <button className={"nav-item" + (active ? " nav-item-active" : "")} type="button" onClick={() => onSelect(item.id)} aria-current={active ? "page" : undefined}><Icon size={18} strokeWidth={1.8} /><span>{item.label}</span></button>;
}

function App() {
  const activeView = useAppStore((state) => state.activeView);
  const setActiveView = useAppStore((state) => state.setActiveView);
  const globalSearch = useAppStore((state) => state.globalSearch);
  const setGlobalSearch = useAppStore((state) => state.setGlobalSearch);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [databaseStatus, setDatabaseStatus] = useState<DatabaseStatus>(initialDatabaseStatus);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    void inspectDatabase().then((status) => { if (mounted) setDatabaseStatus(status); });
    return () => { mounted = false; };
  }, []);

  const handleFilesSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    setSelectedFiles(files.map((file) => file.name));
    event.currentTarget.value = "";
  };
  const openImporter = () => fileInputRef.current?.click();
  const connected = databaseStatus.mode === "connected";

  return (
    <div className="app-shell">
      <aside className="side-rail">
        <div className="brand-mark" aria-label="Instagram DM Archive"><span className="brand-mark-inner">◎</span></div>
        <div className="rail-divider" />
        <div className="rail-nav">
          <button className="rail-button rail-button-active" type="button" title="Archive" aria-label="Archive" onClick={() => setActiveView("overview")}><Archive size={20} /></button>
          <button className="rail-button" type="button" title="Inbox" aria-label="Inbox" onClick={() => setActiveView("inbox")}><Inbox size={20} /></button>
          <button className="rail-button" type="button" title="Search" aria-label="Search" onClick={() => setActiveView("search")}><Search size={20} /></button>
        </div>
        <div className="rail-spacer" />
        <button className="rail-button" type="button" title="Settings" aria-label="Settings" onClick={() => setActiveView("settings")}><Settings size={20} /></button>
        <div className="rail-avatar">S</div>
      </aside>

      <aside className="workspace-sidebar">
        <div className="workspace-heading"><div><p className="eyebrow">PERSONAL ARCHIVE</p><h1>Messages</h1></div><button className="icon-button" type="button" title="Workspace options"><ChevronDown size={17} /></button></div>
        <div className="workspace-switcher"><div className="workspace-avatar"><Heart size={15} fill="currentColor" /></div><div className="workspace-switcher-copy"><strong>My Instagram archive</strong><span>Stored on this device</span></div><ShieldCheck className="trust-icon" size={17} /></div>
        <div className="sidebar-search"><Search size={16} /><input aria-label="Search this archive" placeholder="Search conversations" value={globalSearch} onChange={(event) => setGlobalSearch(event.currentTarget.value)} /><kbd>⌘ K</kbd></div>
        <div className="nav-section"><p className="nav-section-label">WORKSPACE</p>{primaryNavigation.map((item) => <NavigationButton key={item.id} item={item} active={activeView === item.id} onSelect={setActiveView} />)}</div>
        <div className="nav-section nav-section-library"><p className="nav-section-label">YOUR LIBRARY</p>{libraryNavigation.map((item) => <NavigationButton key={item.id} item={item} active={activeView === item.id} onSelect={setActiveView} />)}</div>
        <div className="sidebar-bottom">
          <div className="storage-card"><div className="storage-card-top"><Database size={15} /><span>LOCAL STORAGE</span><span className="storage-indicator" /></div><strong>{connected ? "Database connected" : databaseStatus.mode === "checking" ? "Connecting…" : databaseStatus.mode === "browser" ? "Desktop mode required" : "Database unavailable"}</strong><p>{databaseStatus.message}</p></div>
          <NavigationButton item={{ id: "settings", label: "Settings", icon: Settings }} active={activeView === "settings"} onSelect={setActiveView} />
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar"><div className="breadcrumb"><span>Archive</span><span className="breadcrumb-separator">/</span><strong>{viewTitles[activeView]}</strong></div><div className="topbar-actions"><div className="privacy-pill"><ShieldCheck size={14} /><span>Private by design</span></div><button className="primary-button" type="button" onClick={openImporter}><Upload size={16} /><span>Import archive</span></button><input ref={fileInputRef} className="visually-hidden" type="file" accept=".zip,.json,.txt,.html,application/zip,application/json,text/plain,text/html" multiple onChange={handleFilesSelected} /></div></header>
        <div className="content-scroll">
          <section className="welcome-block">
            <div className="welcome-copy"><div className="status-kicker"><span className="status-dot" />LOCAL-FIRST ARCHIVE</div><h2>Your conversations.<br /><span>All in one place.</span></h2><p>A private home for your Instagram message history. Import your export once, then explore your conversations without sending personal data to a server.</p><div className="welcome-actions"><button className="primary-button primary-button-large" type="button" onClick={openImporter}><FolderOpen size={17} />Import your first archive<ArrowRight size={16} /></button><span className="shortcut-hint"><Command size={12} /> Everything stays on this device</span></div></div>
            <div className="visual-card" aria-hidden="true"><div className="visual-card-glow" /><div className="visual-card-top"><span className="visual-window-dot" /><span className="visual-window-dot" /><span className="visual-window-dot" /><span className="visual-card-label">MESSAGE ARCHIVE</span></div><div className="visual-orbit visual-orbit-one" /><div className="visual-orbit visual-orbit-two" /><div className="visual-center"><div className="visual-center-icon">◎</div><span>YOUR DATA</span><strong>Stays yours.</strong></div><div className="visual-chip visual-chip-top"><Heart size={13} fill="currentColor" />Conversations</div><div className="visual-chip visual-chip-bottom"><Database size={13} />Local database</div></div>
          </section>
          {selectedFiles.length > 0 && <section className="selection-notice"><CheckCircle2 size={17} /><div><strong>{selectedFiles.length} file(s) selected</strong><span>File selection works. Archive parsing and import are the next implementation milestone.</span></div><button className="icon-button" type="button" onClick={() => setSelectedFiles([])} aria-label="Dismiss selected files">×</button></section>}
          <section className="section-heading"><div><p className="eyebrow">GETTING STARTED</p><h3>Build your archive</h3></div><span className="section-caption">A simple, private workflow</span></section>
          <section className="setup-grid">
            <article className="setup-card"><div className="setup-icon setup-icon-purple"><FileArchive size={19} /></div><span className="setup-step">01 — IMPORT</span><h4>Bring your export</h4><p>Select an Instagram export ZIP or its extracted JSON, HTML and text files.</p><button className="text-button" type="button" onClick={openImporter}>Choose files <ArrowRight size={14} /></button></article>
            <article className="setup-card"><div className="setup-icon setup-icon-blue"><Database size={19} /></div><span className="setup-step">02 — ORGANIZE</span><h4>Stored locally</h4><p>Conversations, participants and message records will live in your private SQLite archive.</p><span className="card-footnote"><ShieldCheck size={13} />No cloud account</span></article>
            <article className="setup-card"><div className="setup-icon setup-icon-amber"><Sparkles size={19} /></div><span className="setup-step">03 — EXPLORE</span><h4>Find any moment</h4><p>Search messages, browse media, bookmark important moments and understand your archive.</p><span className="card-footnote"><Zap size={13} />Built for large histories</span></article>
          </section>
          <section className="bottom-strip"><div className="bottom-strip-icon"><Users size={17} /></div><div><strong>Designed for your entire message history</strong><p>Virtualized timelines and indexed search are part of the architecture, not afterthoughts.</p></div><div className="bottom-strip-status"><span className="status-dot" />Foundation ready</div></section>
          <footer className="app-footer"><span>ADVANCED INSTAGRAM DM ARCHIVE</span><span>V0.1.0 · LOCAL-FIRST</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
