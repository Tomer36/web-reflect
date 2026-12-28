import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/PageHead";
import { SimpleCta, SimpleHead } from "@/components/Simple";
import { getDict, href, toLocale } from "@/lib/i18n";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { services } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getDict(locale);
  return pageMetadata(locale, "/services", t, t.meta.services);
}

export default async function ServicesPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getDict(locale);
  const crumbs = [{ name: t.nav.services, path: "/services" }];

  return (
    <div className="sh">
      <JsonLd data={breadcrumbSchema(locale, [{ name: t.nav.home, path: "/" }, ...crumbs])} />
      <SimpleHead
        locale={locale}
        t={t}
        title={t.services.title}
        lead={t.services.lead}
        crumbs={crumbs}
        waMessage={t.wa.general}
      />

      <section className="sh-list" aria-label={t.nav.services}>
        <ul className="sh-wrap sh-cards">
          {services.map((service) => {
            const s = t.services.items[service.slug];
            return (
              <li key={service.slug} className="sh-card is-text">
                <div className="sh-card-head">
                  <h2>{s.name}</h2>
                  <p>{s.description}</p>
                  <Link
                    className="sh-pill"
                    href={href(locale, `/services/${service.slug}`)}
                    aria-label={`${t.common.details}: ${s.name}`}
                  >
                    {t.common.details}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <SimpleCta t={t} title={t.services.cta.title} text={t.services.cta.text} waMessage={t.wa.general} />
    </div>
  );
}
