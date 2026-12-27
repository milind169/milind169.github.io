import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download, Star } from "lucide-react";

import { DEVELOPER_URL, playUrl, storeItems, type StoreItem } from "@/lib/apps";

const description =
  "Browse every Android app and game by Zeal Mobiles: handy tools, kids learning apps and casual number puzzles, all free on Google Play.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zeal Mobiles — Android apps and games on Google Play" },
      { name: "description", content: description },
      { property: "og:title", content: "Zeal Mobiles — Android apps and games on Google Play" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const apps = storeItems.filter((item) => item.kind === "app");
const games = storeItems.filter((item) => item.kind === "game");

const tilts = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6", "-rotate-3", "rotate-2"];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground uppercase">
              Android developer on Google Play
            </p>
            <h1 className="mt-5 text-5xl leading-[0.95] font-extrabold text-balance sm:text-6xl md:text-7xl">
              Small apps that <span className="text-primary">just work.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Zeal Mobiles builds simple tools, kids learning apps and casual puzzle games for
              Android. {storeItems.length} titles, all free to download.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#apps"
                className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5"
              >
                Browse the apps
              </a>
              <a
                href={DEVELOPER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-6 py-3 text-sm font-bold transition-colors hover:bg-ink hover:text-ink-foreground"
              >
                Open on Google Play <ArrowUpRight className="size-4" />
              </a>
            </div>
            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
              {[
                [String(apps.length), "Apps"],
                [String(games.length), "Games"],
                ["300K+", "Downloads"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-4xl font-extrabold">{value}</dd>
                  <dd className="text-sm text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div aria-hidden="true" className="grid grid-cols-3 gap-4 sm:gap-6 lg:pl-6">
            {storeItems.slice(0, 9).map((item, i) => (
              <img
                key={item.id}
                src={item.icon}
                alt=""
                width={256}
                height={256}
                fetchPriority={i < 3 ? "high" : "auto"}
                className={`aspect-square w-full rounded-[22%] bg-card shadow-card ${tilts[i % tilts.length] ?? ""} ${i % 3 === 1 ? "translate-y-5" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      <Shelf
        id="apps"
        title="Apps"
        blurb="Everyday tools and learning apps for the whole family."
        items={apps}
      />
      <Shelf
        id="games"
        title="Games"
        blurb="Quick number and color puzzles to pick up any time."
        items={games}
      />

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">See everything in one place</h2>
            <p className="mt-2 max-w-md text-primary-foreground/80">
              Follow the Zeal Mobiles developer page for new releases and updates.
            </p>
          </div>
          <a
            href={DEVELOPER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Zeal Mobiles on Google Play <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}

function Shelf({
  id,
  title,
  blurb,
  items,
}: {
  id: string;
  title: string;
  blurb: string;
  items: StoreItem[];
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-4xl font-extrabold sm:text-5xl">{title}</h2>
          <p className="mt-2 text-muted-foreground">{blurb}</p>
        </div>
        <span className="rounded-full border border-border px-3 py-1 text-sm font-medium text-muted-foreground">
          {items.length} titles
        </span>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <ItemCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ItemCard({ item }: { item: StoreItem }) {
  return (
    <a
      href={playUrl(item.id)}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-card transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <img
          src={item.icon}
          alt={`${item.name} icon`}
          width={256}
          height={256}
          loading="lazy"
          className="size-18 shrink-0 rounded-[22%]"
        />
        <div className="min-w-0">
          <h3 className="text-lg leading-tight font-bold">{item.name}</h3>
          <p className="mt-1 text-xs font-bold tracking-wide text-primary uppercase">
            {item.category}
          </p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm text-muted-foreground">{item.description}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
        <div className="flex items-center gap-4 text-muted-foreground">
          {item.rating ? (
            <span className="inline-flex items-center gap-1">
              <Star className="size-4 fill-coral text-coral" />
              <span className="sr-only">Rating</span>
              {item.rating}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <Download className="size-4" />
            <span className="sr-only">Downloads</span>
            {item.downloads}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-bold text-foreground group-hover:text-primary">
          Get it <ArrowUpRight className="size-4" />
        </span>
      </div>
    </a>
  );
}
