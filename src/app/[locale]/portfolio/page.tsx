import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { JsonLd, StatusChip } from "@/components/PageHead";
import { InlineList, SimpleCta, SimpleHead } from "@/components/Simple";
import { getDict, href, toLocale } from "@/lib/i18n";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { projects } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getDict(locale);
  return pageMetadata(locale, "/portfolio", t, t.meta.portfolio);
}

export default async function PortfolioPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getDict(locale);
  const crumbs = [{ name: t.nav.portfolio, path: "/portfolio" }];

  return (
    <div className="sh">
      <JsonLd data={breadcrumbSchema(locale, [{ name: t.nav.home, path: "/" }, ...crumbs])} />
      <SimpleHead
        locale={locale}
        t={t}
        title={t.portfolio.title}
        lead={t.portfolio.lead}
        crumbs={crumbs}
        waMessage={t.wa.general}
      />

      <section className="sh-list" aria-label={t.nav.portfolio}>
        <ul className="sh-wrap sh-cards">
          {projects.map((project) => {
            const p = t.portfolio.items[project.slug];
            return (
              <li key={project.slug} className="sh-card is-text">
                <div className="sh-card-head">
                  <StatusChip status={project.status} t={t} />
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  <InlineList items={p.stack} />
                  <Link
                    className="sh-pill"
                    href={href(locale, `/portfolio/${project.slug}`)}
                    aria-label={`${t.common.details}: ${p.title}`}
                  >
                    {t.common.details}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <SimpleCta t={t} title={t.portfolio.cta.title} text={t.portfolio.cta.text} waMessage={t.wa.general} />
    </div>
  );
}
