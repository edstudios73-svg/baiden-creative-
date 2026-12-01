import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { studio, type StudioPiece } from "@/content/studio";
import type { Img, Project } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight } from "@/components/icons";
import { Label } from "@/components/ui";

/*
 * Private portfolio: the work we have done for clients, by category (our own products are
 * on the public site, not here).
 * Unlisted on purpose: not in the menu, footer or sitemap, and marked noindex so search
 * engines leave it out. Only people given the link see it.
 */
export const metadata: Metadata = pageMetadata({
  title: "My Portfolio",
  description: `Work by ${site.name}, Accra: websites, online stores, platforms, brands, campaigns and interface design.`,
  path: "/portfolio",
  image: { src: "/portfolio/opengraph-image", alt: `My Portfolio · ${site.name}`, width: 1200, height: 630 },
  noindex: true,
});

const client = projects.filter((p) => !p.inHouse);
const websites = client.filter((p) => p.category === "Websites");
const commerce = client.filter((p) => p.category === "E-commerce" || p.category === "Platforms & products");
const brandClients = client.filter((p) => p.category === "Brand & graphics");

// Print work: client flyers and menus, plus studio identities and campaign pieces.
type PieceItem = { src: string; alt: string; width: number; height: number; title: string; kind?: string };
const clientPrint: PieceItem[] = client.flatMap((p) => p.gallery.filter((g) => g.kind === "print").map((g) => ({ ...g, title: p.title, kind: "Campaign" })));
const studioPieces = Object.values(studio) as StudioPiece[];
const brandWork: PieceItem[] = [...studioPieces.filter((s) => s.kind === "Brand identity" || s.kind === "Campaign"), ...clientPrint];
const webDesign = studioPieces.filter((s) => s.kind === "Web design");
const appDesign = studioPieces.filter((s) => s.kind === "App UI");

type Section = { id: string; label: string; title: string; items?: Project[]; pieces?: PieceItem[] };
const sections: Section[] = [
  { id: "websites", label: "Websites", title: "Sites for businesses and churches.", items: websites },
  { id: "commerce", label: "Stores & platforms", title: "Online stores and platforms.", items: commerce },
  { id: "brand", label: "Brand & campaigns", title: "Identities, menus and campaigns.", items: brandClients, pieces: brandWork },
  { id: "web-design", label: "Web design", title: "Interfaces for the web.", pieces: webDesign },
  { id: "app-design", label: "App design", title: "Interfaces for the phone.", pieces: appDesign },
];

const pad = (n: number) => String(n).padStart(2, "0");
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");

function ProjectTile({ p, n, dark }: { p: Project; n: number; dark: boolean }) {
  const muted = dark ? "text-mist" : "text-graphite";
  const cover = p.coverImage as Img | undefined;
  // Show the address only on a real domain; free hosting addresses are linked but not printed.
  const showHost = p.externalUrl && !/vercel\.app|netlify\.app/.test(p.externalUrl);
  return (
    <article className="group flex flex-col">
      <div className="frame relative aspect-[16/10] overflow-hidden">
        {cover && (
          <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
        )}
      </div>
      <div className={`mt-4 flex items-baseline justify-between gap-4 border-t pt-3 ${dark ? "border-ivory/25" : "border-ink"}`}>
        <span className={`text-label ${muted}`}>{pad(n)}</span>
        <span className={`text-label ${muted}`}>{p.category}</span>
      </div>
      <h3 className="text-heading mt-2">{p.title}</h3>
      <p className={`mt-1 text-sm ${muted}`}>
        {p.clientOrOwner} · {p.projectRole[0]}
      </p>
      {p.externalUrl && (
        <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="link-draw mt-3 inline-flex items-center gap-1.5 self-start text-sm">
          {showHost ? host(p.externalUrl) : "Visit the site"}
          <ArrowUpRight className="size-3.5" />
        </a>
      )}
    </article>
  );
}

function Piece({ s, dark }: { s: PieceItem; dark: boolean }) {
  return (
    <figure className="mb-4 break-inside-avoid sm:mb-6">
      <div className="frame overflow-hidden">
        <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw" className="block h-auto w-full" />
      </div>
      <figcaption className={`text-label mt-2 flex justify-between gap-3 ${dark ? "text-mist" : "text-graphite"}`}>
        <span>{s.title}</span>
        {s.kind && s.kind !== s.title && <span className="hidden sm:inline">{s.kind}</span>}
      </figcaption>
    </figure>
  );
}

export default function PortfolioPage() {
  const liveSites = client.filter((p) => p.externalUrl).length;
  const designCount = brandWork.length + webDesign.length + appDesign.length;
  const stats = [
    { n: client.length, label: "Projects" },
    { n: liveSites, label: "Live sites" },
    { n: designCount, label: "Design pieces" },
  ];

  return (
    <>
      {/* ── Cover (black) ─────────────────────────────────────────── */}
      <header className="on-dark bg-ink text-ivory">
        <div className="container-x pt-8 pb-8 md:pt-16 md:pb-12">
          <p className="text-label flex justify-between gap-4 text-mist">
            <span>{site.name} · {site.base}</span>
            <span>Portfolio</span>
          </p>
          <span aria-hidden="true" className="rule-draw mt-5 text-ivory/25" />
          <h1 className="text-display-1 mt-8 md:mt-14">
            Work <em>we&apos;ve done.</em>
          </h1>
          <p className="mt-5 max-w-xl text-mist md:text-lead md:mt-6">
            Websites, online stores and platforms for businesses and churches in Accra, and the brands, campaigns and interfaces behind them.
          </p>
          <dl className="mt-8 grid grid-cols-3 border-t border-line-dark md:mt-12">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-5 md:py-6 ${i > 0 ? "border-l border-line-dark pl-3 md:pl-6" : "pr-3"}`}>
                <dt className="text-label text-mist">{s.label}</dt>
                <dd className="text-display-2 mt-1 tabular-nums md:mt-2">{pad(s.n)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Category bar: one swipeable row on phones, kept in view while scrolling */}
      <nav aria-label="Categories" className="on-dark sticky top-16 z-30 border-y border-line-dark bg-ink text-ivory md:top-20">
        <div className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 border border-ivory/30 px-3.5 py-2 text-sm whitespace-nowrap transition-colors duration-300 hover:bg-ivory hover:text-ink">
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Categories, alternating white and black ───────────────── */}
      {sections.map((s, i) => {
        const dark = i % 2 === 1;
        const count = (s.items?.length ?? 0) + (s.pieces?.length ?? 0);
        return (
          <section key={s.id} id={s.id} className={`scroll-mt-36 py-12 md:py-24 ${dark ? "on-dark bg-ink text-ivory" : ""}`} aria-labelledby={`${s.id}-title`}>
            <div className="container-x">
              <div className={`flex flex-wrap items-end justify-between gap-4 border-b pb-6 ${dark ? "border-ivory/25" : "border-ink"}`}>
                <div>
                  <Label className={dark ? "text-mist" : "text-graphite"}>
                    {pad(i + 1)} · {s.label}
                  </Label>
                  <h2 id={`${s.id}-title`} className="text-display-3 mt-2 md:mt-3">
                    {s.title}
                  </h2>
                </div>
                <p className={`text-label ${dark ? "text-mist" : "text-graphite"}`}>{pad(count)} {count === 1 ? "piece" : "pieces"}</p>
              </div>

              {s.items && s.items.length > 0 && (
                <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-10 md:gap-y-12 lg:grid-cols-3">
                  {s.items.map((p, j) => (
                    <ProjectTile key={p.slug} p={p} n={j + 1} dark={dark} />
                  ))}
                </div>
              )}

              {s.pieces && s.pieces.length > 0 && (
                <div className={`columns-2 gap-3 sm:columns-3 sm:gap-6 lg:columns-4 ${s.items && s.items.length > 0 ? "mt-12 md:mt-14" : "mt-8 md:mt-10"}`}>
                  {s.pieces.map((piece) => (
                    <Piece key={piece.src} s={piece} dark={dark} />
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* ── Close (white) ─────────────────────────────────────────── */}
      <section className="border-t border-ink">
        <div className="container-x flex flex-col gap-6 py-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:py-20">
          <p className="text-display-3 max-w-xl">
            Have something <em>to build?</em>
          </p>
          <div className="grid gap-3 text-sm sm:flex sm:flex-wrap">
            <a href={`mailto:${site.contact.email}`} className="border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-ivory">
              {site.contact.email}
            </a>
            <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-ivory">
              WhatsApp {site.contact.phoneDisplay}
            </a>
            <Link href="/" className="bg-ink px-5 py-3 text-ivory">
              {host(site.url)}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
