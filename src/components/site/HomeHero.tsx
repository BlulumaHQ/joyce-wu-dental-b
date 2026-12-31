// Hero工廠 H10 Editorial Cover — three full-bleed photo slides (Sony, Dec 30 2026: slide 1 must have a photo).
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { HeroStage, type HeroSlide, type Reveal, type TextFx } from "@/components/hero-stage";
import { buttonStyles } from "@/components/site/Button";
import { HOME_HERO, type HeroCta, type HeroSlideCopy } from "@/content/pages";
import { CLINIC, routeTo, type Lang } from "@/content/site";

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

function Cover({ lang, s, main }: { lang: Lang; s: HeroSlideCopy; main?: boolean }) {
  const H = main ? "h1" : "h2";
  return (
    <div className="container-page flex h-full flex-col pb-16 pt-6 md:pb-14 md:pt-8">
      <div className="flex flex-1 flex-col justify-end gap-5 md:max-w-[60%] md:justify-center lg:max-w-[52%]">
        <p data-hero-in className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light max-sm:hidden">
          {s.eyebrow}
        </p>
        <H
          data-hero-title
          className={`font-display font-medium tracking-[-0.015em] text-on-dark ${lang === "en" ? "text-[clamp(2.3rem,4.5vw,4.4rem)] leading-[1.02]" : "text-[clamp(2.2rem,4.2vw,4rem)] leading-[1.18]"}`}
        >
          {s.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </H>
        <p data-hero-in className="max-w-md text-base leading-relaxed text-on-dark max-sm:hidden md:text-lg">
          {s.body}
        </p>
        <div data-hero-in className="flex flex-wrap gap-3">
          <Cta cta={s.primary} lang={lang} primary />
          <Cta cta={s.secondary} lang={lang} />
        </div>
      </div>
    </div>
  );
}

type Photo = { src: string; alt: Record<Lang, string>; pos: string; area: string; reveal: Reveal; textFx: TextFx };

const PHOTOS: Photo[] = [
  {
    src: "/images/kerrisdale-dentist-patient-consultation.webp",
    alt: { en: "Smiling patient talking with her dentist", zh: "患者微笑與牙醫交談" },
    pos: "object-[70%_20%] md:object-[50%_25%]",
    area: "inset-x-0 top-0 h-[62%] md:h-full",
    reveal: "zoom",
    textFx: "lines",
  },
  {
    src: "/images/dental-implant-nobel-biocare.webp",
    alt: { en: "Dentist explaining an implant model to a patient", zh: "牙醫以模型向患者說明植牙" },
    pos: "object-[58%_45%] md:object-[50%_55%]",
    area: "inset-x-0 top-0 h-[62%] md:left-[24%] md:h-full",
    reveal: "shutters",
    textFx: "blur",
  },
  {
    src: "/images/clinic-waiting-area.webp",
    alt: { en: "Bright patient waiting area with large windows", zh: "光線充足的候診區" },
    pos: "object-[62%_75%] md:object-[50%_70%]",
    area: "inset-x-0 top-0 h-[62%] md:left-[24%] md:h-full",
    reveal: "circle",
    textFx: "words",
  },
];

export function HomeHero({ lang }: { lang: Lang }) {
  const slides: HeroSlide[] = PHOTOS.map((p, i) => ({
    kind: "photo",
    src: p.src,
    alt: p.alt[lang],
    photoPos: p.pos,
    photoArea: p.area,
    reveal: p.reveal,
    textFx: p.textFx,
    content: <Cover lang={lang} s={HOME_HERO[lang].slides[i]!} main={i === 0} />,
  }));
  return (
    <HeroStage
      slides={slides}
      className={`bg-[#122a26] ${HERO_H}`}
      overlayClassName="bg-[linear-gradient(0deg,#122a26_42%,rgba(18,42,38,0)_62%)] md:bg-[linear-gradient(90deg,#122a26_0%,#122a26_24%,rgba(18,42,38,.8)_38%,rgba(18,42,38,.12)_64%,rgba(18,42,38,0)_80%)]"
      accent="#d9bf8f"
    />
  );
}
