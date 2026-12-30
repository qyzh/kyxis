/** Each theme restyles the whole page: background scene, colours and panel. */
export type ThemeId = "space" | "library" | "d2" | "terminal" | "discord" | "workers";

export type Chapter = {
  title: string;
  navLabel?: string;
  url: string;
  note: string;
  tagline: string;
  theme: ThemeId;
};

/** Per-theme copy (card ornament, world label, code prefix, CTA). */
export const themes: Record<
  ThemeId,
  { ornament: string; worldLabel: string; codePrefix: string; cta: string }
> = {
  space: {
    ornament: "* .  +   .",
    worldLabel: "DEEP SPACE",
    codePrefix: "SEC",
    cta: "TRANSMIT",
  },
  library: {
    ornament: "— ex libris —",
    worldLabel: "ARCHIVE STACKS",
    codePrefix: "CAT",
    cta: "OPEN",
  },
  d2: {
    ornament: "GG · WP",
    worldLabel: "PIXEL ARCADE",
    codePrefix: "STG",
    cta: "ENTER",
  },
  terminal: {
    ornament: ">_  [±]",
    worldLabel: "Split Terminal",
    codePrefix: "TTY",
    cta: "RUN",
  },
  discord: {
    ornament: "⠿⠿⠿",
    worldLabel: "Discord",
    codePrefix: "DCP",
    cta: "OPEN",
  },
  workers: {
    ornament: "■ ● ✓ ○",
    worldLabel: "Worker States",
    codePrefix: "HWT",
    cta: "OPEN",
  },
};

export const site = {
  name: "thisnot.my.id",
  // Add new chapters to the end of this list; numbering is automatic.
  chapters: [
    {
      title: "DIR-DIARE",
      url: "https://dir.thisnot.my.id",
      note: "diary",
      tagline: "Late-night notes, dispatches & thoughts.",
      theme: "space",
    },
    {
      title: "UKBOOK",
      url: "https://buku.thisnot.my.id",
      note: "bookshelf",
      tagline: "Shelf of books read, kept & annotated.",
      theme: "library",
    },
    {
      title: "PERSONAL-D2",
      url: "https://d2.thisnot.my.id",
      note: "dota 2 stats",
      tagline: "Match history, heroes & winrate ledger.",
      theme: "d2",
    },
    {
      title: "Herdr Projects",
      url: "https://herdr-projects.thisnot.my.id/",
      note: "agent threads",
      tagline: "One coordinator, parallel branches & shared memory.",
      theme: "terminal",
    },
    {
      title: "Herdr Discord Presence",
      url: "https://herdr-dcp.thisnot.my.id/",
      note: "rich presence",
      tagline: "Focused agent, project & worker count on Discord.",
      theme: "discord",
    },
    {
      title: "Herdr Worker Tracking",
      navLabel: "Workers",
      url: "https://herdr-wt.thisnot.my.id/",
      note: "worker monitor",
      tagline: "Agent states, tasks & token usage in one popup.",
      theme: "workers",
    },
  ] satisfies Chapter[] as Chapter[],
};
