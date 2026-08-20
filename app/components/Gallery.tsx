"use client";

import { useState } from "react";
import { track } from "./TrackedLink";

const slots = ["Machine hero photo", "Machine in action", "Frozen drink closeup", "Party setup", "Backyard event", "Wedding reception", "Birthday celebration", "Graduation party", "Delivery & setup", "Vertical video clip"];

export function Gallery({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const visible = compact ? slots.slice(0, 6) : slots;
  return <section className="section gallery-section" id="gallery"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Picture the party</p><h2>Made for the moments<br />everyone remembers.</h2></div><p>These clearly marked demo spaces are ready for your real machine, setup, drink and event media.</p></div><div className="gallery-grid">{visible.map((slot, i) => <button key={slot} className={`gallery-item gallery-${i + 1}`} onClick={() => { setSelected(slot); track("gallery_view", { gallery_item: slot }); }}><span className="demo-badge">Demo slot</span><span className="gallery-icon">{i === 9 ? "▶" : "✦"}</span><strong>{slot}</strong><small>Replace with real Viva media</small></button>)}</div></div>
  {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${selected} preview`}><button aria-label="Close preview" onClick={() => setSelected(null)}>×</button><div><span>Demo media placeholder</span><h3>{selected}</h3><p>Add authentic Viva Party Co. photography or video here.</p></div></div>}</section>;
}
