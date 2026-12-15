// Hero工廠 H10 Editorial Cover — magazine-cover layout: serif masthead, issue number, captions.
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { HeroStage, type HeroSlide, type Reveal, type TextFx } from "@/components/hero-stage";
import { buttonStyles } from "@/components/site/Button";
import { HOME_HERO, META, type HeroCover, type HeroCta } from "@/content/pages";
import { CLINIC, routeTo, UI, type Lang } from "@/content/site";

// header = 44px utility bar + 92px main bar (80px on phones)
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-244px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-200px)))]";

function Cta({ cta, lang, primary }: { cta: HeroCta; lang: Lang; primary?: boolean }) {
  const cls = buttonStyles({ variant: primary ? "champagne" : "ghostDark", size: "lg" });
  if ("tel" in cta)
    return (
      <a href={CLINIC.phoneHref} className={cls}>
        {cta.label}
      </a>
    );
  return (
    <Link to={routeTo(cta.page, lang)} {...(cta.hash ? { hash: cta.hash } : {})} className={cls}>
      {cta.label}
      {primary && <ArrowUpRight aria-hidden className="size-4" />}
    </Link>
  );
}

/** Shared cover frame: issue strip on top, masthead in the middle, cover line + CTAs at the bottom. */
function Cover({
  top,
  masthead,
  bottom,
}: {
  top: [string, string];
  masthead: ReactNode;
  bottom: ReactNode;
}) {
  return (
    <div className="container-page flex h-full flex-col pb-16 pt-6 md:pb-20 md:pt-8">
      <div
        data-hero-in
        className="flex items-center justify-between gap-4 border-b border-on-dark/30 pb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light md:text-xs"
      >
        <span className="truncate">{top[0]}</span>
        <span className="shrink-0">{top[1]}</span>
      </div>
      <div className="flex flex-1 items-center">{masthead}</div>
      {bottom}
    </div>
  );
}

function Opening({ lang }: { lang: Lang }) {
  const h = HOME_HERO[lang];
  const ui = UI[lang];
  const m = META.home[lang];
  return (
    <Cover
      top={[h.kicker, `${lang === "en" ? "No. 01" : "第 01 期"} — ${h.issue}`]}
      masthead={
        <h1 data-hero-title className="font-display font-medium text-on-dark">
          <span className="block max-w-[22ch] text-[clamp(1.35rem,2.6vw,2.4rem)] leading-tight text-on-dark-muted">
            {h.h1[0]}
          </span>
          <span
            className={`block leading-[0.88] tracking-[-0.02em] ${lang === "en" ? "text-[clamp(4.2rem,15vw,13.5rem)] italic" : "mt-2 text-[clamp(2.4rem,6.4vw,5.6rem)]"}`}
          >
            {h.h1[1]}
          </span>
        </h1>
      }
      bottom={
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <p data-hero-in className="max-w-xl text-on-dark-muted max-sm:hidden">
            {m.intro}
          </p>
          <div data-hero-in className="flex flex-wrap gap-3">
            <Link
              to={routeTo("contact", lang)}
              hash="inquiry"
              className={buttonStyles({ variant: "champagne", size: "lg" })}
            >
              {ui.request}
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            <Link
              to={routeTo("home", lang)}
              hash="services"
              className={buttonStyles({ variant: "ghostDark", size: "lg" })}
            >
              {ui.explore}
            </Link>
          </div>
        </div>
      }
    />
  );
}

function PhotoCover({ lang, s }: { lang: Lang; s: HeroCover }) {
  const h = HOME_HERO[lang];
  return (
    <Cover
      top={[h.kicker, `${s.no} — ${s.topic}`]}
      masthead={
        <h2
          data-hero-title
          className={`font-display font-medium leading-[0.86] tracking-[-0.025em] text-on-dark ${lang === "en" ? "text-[clamp(4.2rem,14vw,12.5rem)] italic" : "text-[clamp(3.6rem,11vw,9.5rem)]"}`}
        >
          {s.masthead}
        </h2>
      }
      bottom={
        <div className="grid items-end gap-5 md:grid-cols-[1fr_auto] md:gap-10">
          <div className="max-w-xl">
            <p
              data-hero-in
              className="font-display text-[clamp(1.25rem,2vw,1.75rem)] leading-snug text-on-dark"
            >
              {s.line}
            </p>
            <p
              data-hero-in
              className="mt-3 text-[11px] uppercase tracking-[0.24em] text-on-dark-muted max-sm:hidden"
            >
              {s.caption}
            </p>
          </div>
          <div data-hero-in className="flex flex-wrap gap-3">
            <Cta cta={s.primary} lang={lang} primary />
            <Cta cta={s.secondary} lang={lang} />
          </div>
        </div>
      }
    />
  );
}

const PHOTOS: { src: string; alt: Record<Lang, string>; reveal: Reveal; textFx: TextFx }[] = [
  {
    src: "/images/clinic-waiting-area.webp",
    alt: { en: "Bright patient waiting area with large windows", zh: "光線充足的候診區" },
    reveal: "zoom",
    textFx: "chars",
  },
  {
    src: "/images/service-general-consultation.webp",
    alt: { en: "Dentist explaining treatment to a patient", zh: "牙醫向患者說明治療選擇" },
    reveal: "shutters",
    textFx: "blur",
  },
  {
    src: "/images/clinic-treatment-room.webp",
    alt: { en: "Clean treatment room with dental chair", zh: "整潔的牙科治療室" },
    reveal: "circle",
    textFx: "lines",
  },
  {
    src: "/images/clinic-reception-front-desk.webp",
    alt: { en: "Reception desk at Dr. Joyce Wu Dental Kerrisdale", zh: "診所接待處" },
    reveal: "slices",
    textFx: "chars",
  },
];

export function HomeHero({ lang }: { lang: Lang }) {
  const slides: HeroSlide[] = [
    {
      kind: "designed",
      canvas: "flow",
      reveal: "fade",
      textFx: "words",
      content: <Opening lang={lang} />,
    },
    ...HOME_HERO[lang].slides
      .slice(0, PHOTOS.length)
      .map((copy, i) => ({ copy, p: PHOTOS[i]! }))
      .map(({ copy, p }) => ({
        kind: "photo" as const,
        src: p.src,
        alt: p.alt[lang],
        reveal: p.reveal,
        textFx: p.textFx,
        content: <PhotoCover lang={lang} s={copy} />,
      })),
  ];
  return (
    <HeroStage
      slides={slides}
      className={`bg-primary-deep ${HERO_H}`}
      overlay="linear-gradient(180deg, rgba(18,42,38,.62) 0%, rgba(18,42,38,.25) 38%, rgba(18,42,38,.35) 58%, rgba(18,42,38,.86) 100%)"
      designedBg="radial-gradient(120% 100% at 85% 20%, #2c5a50 0%, #1d4740 48%, #14352f 100%)"
      canvasColor="#d9bf8f"
      accent="#d9bf8f"
    />
  );
}
