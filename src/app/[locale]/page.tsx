/* eslint-disable @next/next/no-img-element -- screenshots are pre-sized by scripts/build-images.mjs */
import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ClinicDemo } from "@/components/ClinicDemo";
import images from "@/generated/images.json";
import { getDict, href, toLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappLink } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };
type Shot = { src: string; width: number; height: number };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getDict(locale);
  return pageMetadata(locale, "/", t, t.meta.home);
}

const SHEHAB_MENU = "https://shehab.web-reflect.com/m";
const CALI_SHOP = "https://caliarmor.web-reflect.com";

// Screenshots in content/shots: some exist per language (Shehab has he and ar only).
function shotsFor(locale: Locale) {
  const all = images.shots as Record<string, Shot>;
  const shehab = locale === "ar" ? "ar" : "he";
  return {
    ramiDesk: all["rami-desk"],
    ramiPhone: all["rami-phone"],
    shehabDesk: all[`shehab-desk-${shehab}`],
    shehabPhone: all[`shehab-phone-${shehab}`],
    rivoDesk: all["rivo-desk"],
    rivoPhone: all["rivo-phone"],
    caliDesk: all[`cali-desk-${locale}`],
    caliPhone: all[`cali-phone-${locale}`],
    mark: all["topcosmetics-mark"],
  };
}

function Img({ shot, alt }: { shot: Shot; alt: string }) {
  return <img src={shot.src} alt={alt} width={shot.width} height={shot.height} loading="lazy" />;
}

// A desktop screenshot on wide screens, the phone one inside a phone frame on narrow ones.
// zoom: shows the screen's right part larger (the Rivo screen is wide and small-print).
function Screens({
  desk,
  phone,
  deskAlt,
  phoneAlt,
  zoom,
}: {
  desk: Shot;
  phone: Shot;
  deskAlt: string;
  phoneAlt: string;
  zoom?: boolean;
}) {
  return (
    <div className="sh-screens">
      <div className={zoom ? "sh-desk is-zoom" : "sh-desk"}>
        <Img shot={desk} alt={deskAlt} />
      </div>
      <div className="sh-phone">
        <Img shot={phone} alt={phoneAlt} />
      </div>
    </div>
  );
}

function CardHead({ title, text, cta }: { title: string; text: string; cta: React.ReactNode }) {
  return (
    <div className="sh-card-head">
      <h2>{title}</h2>
      <p>{text}</p>
      {cta}
    </div>
  );
}

const external = { target: "_blank", rel: "noopener" } as const;

export default async function Home({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getDict(locale);
  const s = t.home.simple;
  const shots = shotsFor(locale);
  const wa = whatsappLink(t.wa.general);

  return (
    <div className="sh">
      <section className="sh-hero" aria-labelledby="hero-title">
        <div className="sh-wrap">
          <div className="sh-hero-text">
            <h1 id="hero-title">
              {s.headline}
              <br />
              {s.headline2}
            </h1>
            <p>{s.sub}</p>
            <div className="sh-actions">
              <a className="sh-pill is-solid" href={wa} {...external}>
                {s.talk}
              </a>
              <a className="sh-pill" href="#work">
                {s.how}
              </a>
            </div>
          </div>
          <div className="sh-tile">
            <img
              className="sh-tile-desk"
              src={shots.ramiDesk.src}
              alt={s.heroDesk}
              width={shots.ramiDesk.width}
              height={shots.ramiDesk.height}
              fetchPriority="high"
            />
            <img
              className="sh-tile-phone"
              src={shots.ramiPhone.src}
              alt={s.heroPhone}
              width={shots.ramiPhone.width}
              height={shots.ramiPhone.height}
              loading="lazy"
            />
            <p className="sh-chip is-first">
              <svg aria-hidden="true" width="36" height="36" viewBox="0 0 72 72">
                <circle cx="36" cy="36" r="36" fill="#2F5FD6" />
                <path d="M36 22v28M22 36h28" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
              </svg>
              <span>
                <b>{s.chipNew}</b>
                <br />
                {s.chipNewText}
              </span>
            </p>
            <p className="sh-chip is-second">
              <svg aria-hidden="true" width="36" height="36" viewBox="0 0 72 72">
                <circle cx="36" cy="36" r="36" fill="#1F7A4D" />
                <path
                  d="M21 37l10 10 20-22"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                <b>{s.chipOk}</b>
                <br />
                {s.chipOkText}
              </span>
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="sh-work" aria-label={s.work}>
        <div className="sh-wrap sh-cards">
          <article className="sh-card is-wide">
            <CardHead
              title={s.clinic}
              text={s.clinicText}
              cta={
                <Link className="sh-pill" href={href(locale, "/portfolio/custom-crm")}>
                  {s.clinicCta}
                </Link>
              }
            />
            <div className="sh-demo">
              <ClinicDemo t={s.demo} mark={shots.mark.src} />
              <p className="sh-note">{s.clinicNote}</p>
            </div>
          </article>

          <article className="sh-card is-wide">
            <CardHead
              title={s.bakery}
              text={s.bakeryText}
              cta={
                <a className="sh-pill" href={SHEHAB_MENU} {...external}>
                  {s.bakeryCta}
                </a>
              }
            />
            <Screens
              desk={shots.shehabDesk}
              phone={shots.shehabPhone}
              deskAlt={s.bakeryDesk}
              phoneAlt={s.bakeryPhone}
            />
          </article>
        </div>
      </section>

      <section className="sh-more" aria-labelledby="more-title">
        <div className="sh-wrap">
          <h2 id="more-title">{s.more}</h2>
          <div className="sh-cards">
            <article id="rivo" className="sh-card">
              <CardHead
                title="Rivo"
                text={s.rivoText}
                cta={
                  <a className="sh-pill" href={wa} {...external}>
                    {s.rivoCta}
                  </a>
                }
              />
              <Screens
                desk={shots.rivoDesk}
                phone={shots.rivoPhone}
                deskAlt={s.rivoDesk}
                phoneAlt={s.rivoPhone}
                zoom
              />
            </article>
            <article className="sh-card">
              <CardHead
                title={s.cali}
                text={s.caliText}
                cta={
                  <a className="sh-pill" href={CALI_SHOP} {...external}>
                    {s.caliCta}
                  </a>
                }
              />
              <Screens desk={shots.caliDesk} phone={shots.caliPhone} deskAlt={s.caliDesk} phoneAlt={s.caliPhone} />
            </article>
          </div>
        </div>
      </section>

      <section className="sh-cta" aria-labelledby="cta-title">
        <div className="sh-wrap">
          <h2 id="cta-title">
            {s.cta}
            <br />
            {s.cta2}
          </h2>
          <div className="sh-cta-links">
            <a className="sh-cta-wa" href={wa} {...external}>
              {s.ctaWa}
            </a>
            <a href={siteConfig.phoneHref} dir="ltr">
              {siteConfig.phoneDisplay}
            </a>
            <a href={`mailto:${siteConfig.email}`} dir="ltr">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
