import { useEffect, useMemo, useState, type CSSProperties } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Download,
  ExternalLink,
  Headphones,
  Maximize2,
  Moon,
  Pause,
  PictureInPicture2,
  Play,
  Radio,
  RotateCcw,
  Search,
  Settings2,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
  Tv,
  X,
} from "lucide-react";

type MediaKind = "Songs" | "Mixes" | "Videos" | "Clips";
type MediaItem = {
  id: number;
  title: string;
  creator: string;
  kind: MediaKind;
  duration: string;
  size: string;
  art: string;
  color: string;
};

const catalog: MediaItem[] = [
  { id: 1, title: "Late Night Drive", creator: "Kimberly & Brian", kind: "Songs", duration: "3:42", size: "5.8 MB", art: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85", color: "#bf91ff" },
  { id: 2, title: "Sunday Slowdown", creator: "K&B Selects", kind: "Mixes", duration: "42:18", size: "41.2 MB", art: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=900&q=85", color: "#77e1be" },
  { id: 3, title: "Golden Hour", creator: "Bri & The City", kind: "Songs", duration: "4:08", size: "6.4 MB", art: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=85", color: "#ff9b6a" },
  { id: 4, title: "Behind The Signal", creator: "K&B TV", kind: "Videos", duration: "12:04", size: "86 MB", art: "https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&w=900&q=85", color: "#7fa9ff" },
  { id: 5, title: "One More Chorus", creator: "Kimberly", kind: "Clips", duration: "0:47", size: "2.1 MB", art: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85", color: "#ee78a7" },
  { id: 6, title: "Night Bus FM", creator: "Brian", kind: "Songs", duration: "3:18", size: "4.9 MB", art: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85", color: "#8c7dff" },
];

const channels = ["K&B Main Stage", "Kimberly Unplugged", "Brian After Dark"];

export default function Home() {
  const [activeTab, setActiveTab] = useState<MediaKind>("Songs");
  const [current, setCurrent] = useState<MediaItem>(catalog[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(32);
  const [query, setQuery] = useState("");
  const [downloads, setDownloads] = useState<MediaItem[]>([]);
  const [downloadCentre, setDownloadCentre] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [channel, setChannel] = useState(channels[0]);
  const [quality, setQuality] = useState("Auto HD");
  const [tvPlaying, setTvPlaying] = useState(true);
  const [tvMessage, setTvMessage] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("light", !darkMode);
  }, [darkMode]);

  const filtered = useMemo(() => catalog.filter(item => item.kind === activeTab && item.title.toLowerCase().includes(query.toLowerCase())), [activeTab, query]);
  const playItem = (item: MediaItem) => { setCurrent(item); setIsPlaying(true); };
  const next = () => { const index = catalog.findIndex(item => item.id === current.id); playItem(catalog[(index + 1) % catalog.length]); };
  const previous = () => { const index = catalog.findIndex(item => item.id === current.id); playItem(catalog[(index - 1 + catalog.length) % catalog.length]); };
  const addDownload = (item: MediaItem) => { setDownloads(items => items.some(existing => existing.id === item.id) ? items : [...items, item]); setDownloadCentre(true); };
  const formatTime = (value: number) => `0:${String(Math.round(value)).padStart(2, "0")}`;

  return (
    <div className="site-shell">
      <header className="topbar container">
        <a className="brand" href="#top" aria-label="Kimberly and Brian TV home">
          <span className="brand-mark"><span /></span>
          <span><b>KIMBERLY &amp; BRIAN</b><small>TV</small></span>
        </a>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setDarkMode(value => !value)}>{darkMode ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button className="outline-btn" onClick={() => setDownloadCentre(value => !value)}><Download size={15} /> <span className="desktop-only">Downloads</span>{downloads.length > 0 && <i>{downloads.length}</i>}</button>
        </div>
      </header>

      <main id="top" className="container main-content">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> LIVE FROM K&amp;B TV <span className="eyebrow-divider" /> 24 / 7</div>
            <h1>Good vibes,<br /><em>right on time.</em></h1>
            <p>Music, mixes, videos, clips and live TV from Kimberly &amp; Brian. Pick a track and make it yours.</p>
            <div className="hero-actions"><button className="primary-btn" onClick={() => playItem(catalog[0])}><Play size={16} fill="currentColor" /> Start listening</button><button className="text-btn" onClick={() => setDownloadCentre(true)}>Explore downloads <ChevronRight size={15} /></button></div>
          </div>
          <div className="hero-art" aria-label="Live K&B TV visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-card"><div className="hero-card-top"><span className="on-air"><span /> ON AIR</span><span>KB / 01</span></div><div className="hero-card-title">K&amp;B<br /><span>MAIN STAGE</span></div><div className="hero-card-footer"><span>NOW PLAYING</span><b>03:42</b></div></div>
          </div>
        </section>

        <section className="section-head">
          <div><p className="section-kicker"><Sparkles size={14} /> YOUR FREQUENCY</p><h2>Find your next <span>favorite.</span></h2></div>
          <label className="search-box"><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search the hub" aria-label="Search the hub" /></label>
        </section>

        <nav className="tabs" aria-label="Media categories">{(["Songs", "Mixes", "Videos", "Clips"] as MediaKind[]).map(tab => <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>{tab}{tab === "Songs" && <span>12</span>}</button>)}<button className="tv-tab" onClick={() => document.getElementById("live-tv")?.scrollIntoView({ behavior: "smooth" })}><Tv size={15} /> TV</button></nav>

        <div className="catalog-list">{filtered.length === 0 ? <div className="empty-state">No {activeTab.toLowerCase()} match that search. Try another signal.</div> : filtered.map((item, index) => <article className="media-row" key={item.id} style={{ "--accent": item.color } as CSSProperties}>
          <div className="cover" style={{ backgroundImage: `url(${item.art})` }}><button className="cover-play" onClick={() => playItem(item)} aria-label={`Play ${item.title}`}><Play size={18} fill="currentColor" /></button><span className="row-index">0{index + 1}</span></div>
          <div className="media-info"><span className="media-type">{item.kind} <i /> {item.duration}</span><h3>{item.title}</h3><p>{item.creator}</p></div>
          <div className="row-actions"><button className="row-play" onClick={() => playItem(item)}>{current.id === item.id && isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}</button><button className="download-btn" onClick={() => addDownload(item)} aria-label={`Download ${item.title}`}><Download size={16} /></button></div>
        </article>)}</div>

        <section id="live-tv" className="live-section">
          <div className="live-heading"><div><p className="section-kicker"><Radio size={14} /> BROADCAST NOW</p><h2>Live from <span>our studio.</span></h2></div><span className="live-pill"><span /> LIVE</span></div>
          <div className="tv-console"><div className="tv-screen"><div className="screen-noise" /><div className="screen-content"><span className="screen-logo">K&amp;B <b>TV</b></span><div className="screen-center"><Radio size={22} /><strong>{tvPlaying ? "ON AIR" : "PAUSED"}</strong><small>{channel}</small></div><span className="screen-lower">KIMBERLY &amp; BRIAN TV <b>LIVE</b></span></div>{tvMessage && <div className="tv-toast">{tvMessage}</div>}</div><div className="tv-controls"><div className="control-line"><label><span>CHANNEL</span><select value={channel} onChange={event => setChannel(event.target.value)}>{channels.map(item => <option key={item}>{item}</option>)}</select></label><label><span>QUALITY</span><select value={quality} onChange={event => setQuality(event.target.value)}>{["Auto HD", "High", "Medium", "Low · Save data"].map(item => <option key={item}>{item}</option>)}</select></label></div><div className="control-actions"><button onClick={() => setTvPlaying(value => !value)}>{tvPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />} {tvPlaying ? "Pause" : "Play"}</button><button onClick={() => { setTvMessage("Picture-in-picture ready"); setTimeout(() => setTvMessage(""), 1800); }}><PictureInPicture2 size={15} /> PiP</button><button onClick={() => { setTvMessage("Fullscreen mode ready"); setTimeout(() => setTvMessage(""), 1800); }}><Maximize2 size={15} /> Fullscreen</button><button className="retry" onClick={() => { setTvPlaying(true); setTvMessage("Signal refreshed"); setTimeout(() => setTvMessage(""), 1800); }}><RotateCcw size={15} /> Retry</button></div></div></div>
        </section>
      </main>

      <footer className="footer container"><div className="brand footer-brand"><span className="brand-mark"><span /></span><span><b>KIMBERLY &amp; BRIAN</b><small>TV</small></span></div><p>© 2026 Kimberly &amp; Brian TV · Turn it up, keep it close.</p><div className="footer-links"><a href="#live-tv">Live TV</a><a href="#downloads" onClick={() => setDownloadCentre(true)}>Downloads</a><a href="mailto:hello@kimberlybriantv.com">Contact</a></div></footer>

      {downloadCentre && <aside className="download-panel" id="downloads"><div className="panel-head"><div><p className="section-kicker"><Download size={14} /> DOWNLOAD CENTRE</p><h2>Your offline queue.</h2></div><button className="icon-btn" onClick={() => setDownloadCentre(false)} aria-label="Close downloads"><X size={18} /></button></div><div className="data-meter"><span>DATA USED THIS SESSION</span><b>{downloads.reduce((sum, item) => sum + Number(item.size.split(" ")[0]), 0).toFixed(1)} MB</b></div><div className="panel-block"><div className="block-title"><span>DOWNLOADING NOW</span><span className="status-dot">● READY</span></div>{downloads.length === 0 ? <p className="panel-empty">Nothing downloading. Tap the arrow on a full track to start.</p> : downloads.map(item => <div className="download-item" key={item.id}><div className="mini-cover" style={{ backgroundImage: `url(${item.art})` }} /><div><b>{item.title}</b><span>{item.size} · complete</span></div><span className="complete">✓</span></div>)}</div><div className="panel-block"><div className="block-title"><span>FINISHED</span><button onClick={() => setDownloads([])}>Clear finished</button></div>{downloads.length === 0 ? <p className="panel-empty">Finished downloads will show here.</p> : <p className="panel-success"><span>✓</span> Your files are ready offline.</p>}</div><div className="app-promo"><div><span className="app-icon"><Headphones size={18} /></span><b>Take K&amp;B TV with you.</b><p>Install the lightweight Android app for floating TV anywhere.</p></div><button className="outline-btn" onClick={() => setTvMessage("App download coming soon")}>Get app <ExternalLink size={14} /></button></div></aside>}

      <div className="player"><div className="player-track"><div className="player-cover" style={{ backgroundImage: `url(${current.art})` }} /><div><span>NOW PLAYING · {current.kind.toUpperCase()}</span><b>{current.title}</b><small>{current.creator}</small></div></div><div className="player-main"><div className="transport"><button onClick={previous} aria-label="Previous"><SkipBack size={16} fill="currentColor" /></button><button className="big-play" onClick={() => setIsPlaying(value => !value)} aria-label={isPlaying ? "Pause" : "Play"}>{isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}</button><button onClick={next} aria-label="Next"><SkipForward size={16} fill="currentColor" /></button></div><div className="scrubber"><span>{formatTime(progress / 10 * 3.42)}</span><input type="range" min="0" max="100" value={progress} onChange={event => setProgress(Number(event.target.value))} aria-label="Track progress" /><span>{current.duration}</span></div></div><button className="player-settings" aria-label="Player settings"><Settings2 size={17} /></button></div>
    </div>
  );
}
