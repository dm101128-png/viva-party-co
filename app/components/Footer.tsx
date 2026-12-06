"use client";
import { business, nav, rentalCategories } from "../site-config";
import { usePartySelection } from "./PartySelection";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  const { selectCategory } = usePartySelection();
  return <footer><div className="shell footer-grid"><div><Link className="brand footer-brand" href="/"><Image className="brand-logo" src="/viva-logo.png" alt="Viva’s original black V logo with green, yellow and coral confetti" width={92} height={92} unoptimized priority /><span className="brand-name">Viva <small>Party Co.</small></span></Link><p>Good times start here.<br />Party rental inquiries across DFW.</p></div><div><strong>Explore</strong>{nav.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div><div><strong>Get in touch</strong><a href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a><a href={`sms:${business.phoneHref}`}>Text Viva</a><span>{business.serviceArea}</span></div></div>
  <div className="shell footer-rentals"><strong>Our Rentals</strong><div>{rentalCategories.map((item) => <Link key={item.id} href="/#rentals" onClick={() => selectCategory(item.id)}>{item.name}</Link>)}<Link href="/#packages">Packages</Link></div></div>
  <div className="shell photo-credits"><details><summary>Photo credits</summary><p>Inspiration photos: <a href="https://commons.wikimedia.org/wiki/File:Inflatable_Park.jpg">Antony Sutton / Wikimedia Commons (CC0)</a>; <a href="https://www.pexels.com/photo/children-playing-on-inflatable-castle-296308/">Lukas Blazek / Pexels</a>; <a href="https://www.pexels.com/photo/tables-and-chairs-under-a-tent-8392460/">Anna Guerrero / Pexels</a>. Photos are resized for this preview and do not represent confirmed Viva inventory.</p></details></div>
  <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Viva Party Co.</span><span>Equipment rental only · Alcohol not provided</span></div></footer>;
}
