import Image from "next/image";

export function Gallery({ compact = false }: { compact?: boolean }) {
  const photos = compact ? [["/frozen-drink-machine.jpg", "Viva’s frozen drink machine", "Viva equipment"]] : [
    ["/rental-bounce.svg", "Children jumping inside a yellow bounce house", "Bounce-house fun"],
    ["/rental-tables.svg", "Tables and folding chairs under a white event canopy", "Gather together"],
    ["/frozen-drink-machine.jpg", "Viva’s frozen drink machine", "A refreshing party favorite"],
  ];
  return <section className="section gallery-section" id="gallery"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Picture the party</p><h2>Big smiles.<br />Great company.</h2></div><p>Real photos to help you picture your celebration. Our own event gallery is coming as Viva gets started.</p></div><div className={`photo-gallery${compact ? " compact" : ""}`}>{photos.map(([src, alt, caption]) => <figure key={src}><div><Image src={src} alt={alt} fill unoptimized sizes="(max-width: 680px) 100vw, 33vw" /></div><figcaption>{caption}<small>{src.includes("frozen") ? "Viva equipment" : "Inspiration photo · model availability varies"}</small></figcaption></figure>)}</div></div></section>;
}
