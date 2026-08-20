"use client";

import { useState } from "react";
import Link from "next/link";
import { business, nav } from "../site-config";
import { TrackedLink } from "./TrackedLink";

export function Header({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="shell header-inner">
    <Link className="brand" href="/" aria-label="Viva Party Co. home"><span className="brand-glass" aria-hidden="true">🍸</span><span className="brand-lockup"><b>Viva</b><small>Party Co.</small></span></Link>
    {!minimal && <><nav className="desktop-nav" aria-label="Primary">{nav.slice(1).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? "Close" : "Menu"}</button></>}
    <TrackedLink className="button button-dark header-call" href={`tel:${business.phoneHref}`} event="phone_call_click">Call {business.phoneDisplay}</TrackedLink>
  </div>{open && !minimal && <nav className="mobile-nav" aria-label="Mobile">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>}</header>;
}
