import { ClockIcon, HeartHandshakeIcon, LeafIcon, MapPinIcon, MessageSquareIcon, PhoneIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { BookingForm } from "@/components/booking-form";
import { Photo } from "@/components/photo";
import { gallerySlots, photoCredits } from "@/content/photos";
import { type Locale, formatPrice, getText, isLocale, salon, serviceDetails } from "@/content/salon";

const pointIcons = [HeartHandshakeIcon, LeafIcon, SparklesIcon];

export default async function Home() {
  const value = await lang();
  if (!isLocale(value)) notFound();
  const locale: Locale = value;
  const t = getText(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-plum px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.nav.skip}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-shell/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <a href="#top" aria-label={salon.name} className="shrink-0 font-serif text-2xl leading-none font-semibold whitespace-nowrap text-plum">
            Lirio <span className="hidden font-sans text-xs font-medium tracking-[0.3em] text-ink uppercase sm:inline">Hair Studio</span>
          </a>
          <nav aria-label={t.nav.main} className="ml-auto hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#services" className="hover:text-plum">{t.nav.services}</a>
            <a href="#about" className="hover:text-plum">{t.nav.about}</a>
            <a href="#visit" className="hover:text-plum">{t.nav.visit}</a>
          </nav>
          <nav aria-label={t.nav.language} className="ml-auto flex rounded-full border border-ink/15 p-0.5 text-xs font-semibold md:ml-0">
            {(["en", "es"] as const).map((l) => (
              <Link
                key={l}
                href={l === "en" ? "/" : "/es"}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                className={l === locale ? "rounded-full bg-plum px-2.5 py-1.5 text-white uppercase" : "rounded-full px-2.5 py-1.5 text-ink/70 uppercase hover:text-plum"}
              >
                {l}
                <span className="sr-only"> ({l === "en" ? "English" : "Español"})</span>
              </Link>
            ))}
          </nav>
          <a href="#book" className="rounded-full bg-plum px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-plum-dark">
            {t.nav.book}
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-2 md:pt-16 lg:gap-16">
          <div>
            <h1 className="text-5xl leading-[1.05] text-plum-dark sm:text-6xl lg:text-7xl">{t.hero.title}</h1>
            <p className="mt-5 max-w-md text-lg text-muted">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#book" className="rounded-full bg-plum px-6 py-3 font-semibold text-white transition-colors hover:bg-plum-dark">
                {t.hero.book}
              </a>
              <a href="#services" className="rounded-full border border-plum/30 px-6 py-3 font-semibold text-plum transition-colors hover:bg-blush">
                {t.hero.services}
              </a>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden className="absolute -top-3 -right-3 h-full w-full rounded-[2rem] bg-blush sm:-top-4 sm:-right-4 sm:rounded-[2.5rem]" />
            <Photo slot="hero" locale={locale} sizes="(min-width: 768px) 540px, 92vw" priority className="relative aspect-4/3 w-full rounded-[2rem] sm:aspect-square sm:rounded-[2.5rem] md:aspect-4/5" />
          </div>
        </section>

        {/* Approach */}
        <section id="about" className="scroll-mt-16 bg-blush/60">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Photo slot="about" locale={locale} sizes="(min-width: 768px) 460px, 92vw" className="aspect-4/5 w-full rounded-[2rem]" />
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-plum uppercase">{t.about.eyebrow}</p>
              <h2 className="mt-2 text-4xl text-plum-dark sm:text-5xl">{t.about.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{t.about.text}</p>
              <ul className="mt-8 space-y-5">
                {t.about.points.map(({ title, text }, i) => {
                  const Icon = pointIcons[i];
                  return (
                    <li key={title} className="flex gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-shell text-plum">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-semibold">{title}</h3>
                        <p className="text-muted">{text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="text-sm font-semibold tracking-[0.2em] text-plum uppercase">{t.services.eyebrow}</p>
            <h2 className="mt-2 text-4xl text-plum-dark sm:text-5xl">{t.services.title}</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {t.services.groups.map((group) => (
                <div key={group.title} className="rounded-3xl border border-ink/10 bg-white p-6">
                  <h3 className="text-3xl text-plum-dark">{group.title}</h3>
                  <ul className="mt-4 divide-y divide-ink/10">
                    {group.items.map((id) => {
                      const d = serviceDetails[id];
                      return (
                        <li key={id} className="flex items-baseline justify-between gap-4 py-3">
                          <div>
                            <p className="font-medium">{t.services.names[id]}</p>
                            <p className="text-sm text-muted">
                              {d.minutes} {t.services.minutes}
                            </p>
                          </div>
                          <p className="shrink-0 font-semibold whitespace-nowrap text-plum">
                            {d.from && <span className="text-sm font-normal text-muted">{t.services.from} </span>}
                            {formatPrice(d.price)}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">{t.services.note}</p>
          </div>
        </section>

        {/* Gallery */}
        {gallerySlots.length > 0 && (
          <section className="bg-blush/40">
            <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
              <p className="text-sm font-semibold tracking-[0.2em] text-plum uppercase">{t.gallery.eyebrow}</p>
              <h2 className="mt-2 text-4xl text-plum-dark sm:text-5xl">{t.gallery.title}</h2>
              <div className={`mt-10 grid gap-3 sm:gap-5 ${{ 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" }[gallerySlots.length] ?? "grid-cols-2 md:grid-cols-4"}`}>
                {gallerySlots.map((slot) => (
                  <Photo
                    key={slot}
                    slot={slot}
                    locale={locale}
                    sizes={`(min-width: 1152px) ${Math.round(1100 / gallerySlots.length)}px, ${Math.round(100 / Math.min(gallerySlots.length, 3))}vw`}
                    className="aspect-square w-full rounded-2xl sm:aspect-4/5 sm:rounded-3xl"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Booking (demo) */}
        <section id="book" className="scroll-mt-16 bg-plum-dark">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            <p className="text-sm font-semibold tracking-[0.2em] text-blush uppercase">{t.booking.eyebrow}</p>
            <h2 className="mt-2 text-4xl text-white sm:text-5xl">{t.booking.title}</h2>
            <div className="mt-10">
              <BookingForm locale={locale} t={t} />
            </div>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="text-sm font-semibold tracking-[0.2em] text-plum uppercase">{t.visit.eyebrow}</p>
            <h2 className="mt-2 text-4xl text-plum-dark sm:text-5xl">{t.visit.title}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-blush/60 p-6">
                <h3 className="flex items-center gap-2 font-sans text-base font-semibold">
                  <ClockIcon className="size-5 text-plum" aria-hidden /> {t.visit.hoursTitle}
                </h3>
                <dl className="mt-4 space-y-2">
                  {t.visit.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 text-sm">
                      <dt className="text-muted">{h.days}</dt>
                      <dd className="text-right font-medium">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="rounded-3xl bg-blush/60 p-6">
                <h3 className="flex items-center gap-2 font-sans text-base font-semibold">
                  <MapPinIcon className="size-5 text-plum" aria-hidden /> {t.visit.addressTitle}
                </h3>
                <address className="mt-4 not-italic">
                  {salon.address.line1}
                  <br />
                  {salon.address.line2}
                </address>
              </div>
              <div className="rounded-3xl bg-blush/60 p-6">
                <h3 className="flex items-center gap-2 font-sans text-base font-semibold">
                  <PhoneIcon className="size-5 text-plum" aria-hidden /> {t.visit.phoneTitle}
                </h3>
                <p className="mt-4 text-lg font-medium">{salon.phone}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={salon.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2 text-sm font-semibold text-white hover:bg-plum-dark">
                    <PhoneIcon className="size-4" aria-hidden /> {t.visit.call}
                  </a>
                  <a href={salon.smsHref} className="inline-flex items-center gap-2 rounded-full border border-plum/30 px-4 py-2 text-sm font-semibold text-plum hover:bg-shell">
                    <MessageSquareIcon className="size-4" aria-hidden /> {t.visit.text}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer, with the honest note that this is a concept. */}
      <footer className="bg-plum-dark text-white/80">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <p className="font-serif text-3xl text-white">
            Lirio <span className="font-sans text-xs font-medium tracking-[0.3em] uppercase">Hair Studio</span>
          </p>
          <div className="mt-6 rounded-2xl border border-white/15 p-5 text-sm">
            <p className="font-semibold tracking-wide text-blush uppercase">{t.concept.badge}</p>
            <p className="mt-2 leading-relaxed">{t.concept.text}</p>
            {photoCredits.length > 0 && (
              <p className="mt-3 text-xs text-white/60">
                {t.concept.photos}: {photoCredits.join(", ")} / Unsplash
              </p>
            )}
            <a href={salon.logicynUrl[locale]} className="mt-3 inline-block font-semibold text-white underline underline-offset-4 hover:text-blush">
              {t.concept.link} →
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
