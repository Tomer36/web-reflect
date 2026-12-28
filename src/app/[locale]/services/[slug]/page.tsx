import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/PageHead";
import { CheckList, SimpleCta, SimpleHead } from "@/components/Simple";
import { fill, getDict, href, locales, toLocale } from "@/lib/i18n";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { projects, services } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

async function load({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = toLocale(rawLocale);
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const t = await getDict(locale);
  return { locale, service, t, s: t.services.items[service.slug], path: `/services/${service.slug}` };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, t, s, path } = await load(props);
  return pageMetadata(locale, path, t, {
    title: fill(t.meta.itemTitle, { name: s.name }),
    description: s.description,
  });
}

// One template for every service page.
export default async function ServicePage(props: Props) {
  const { locale, service, t, s, path } = await load(props);
  setRequestLocale(locale);
  const waMessage = fill(t.wa.service, { name: s.name });
  const crumbs = [
    { name: t.nav.services, path: "/services" },
    { name: s.name, path },
  ];
  const related = projects.filter((project) => project.service === service.slug);
  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <div className="sh">
      <JsonLd
        data={[
          serviceSchema(locale, { name: s.name, description: s.description, path }),
          breadcrumbSchema(locale, [{ name: t.nav.home, path: "/" }, ...crumbs]),
        ]}
      />
      <SimpleHead locale={locale} t={t} title={s.name} lead={s.lead} crumbs={crumbs} waMessage={waMessage} />

      <section className="sh-wrap sh-body">
        <div className="sh-panel">
          <h2>{t.services.introTitle}</h2>
          {s.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="sh-split">
          <div className="sh-panel">
            <h2>{t.services.includesTitle}</h2>
            <CheckList items={s.includes} />
          </div>
          <div className="sh-panel">
            <h2>{t.services.fitTitle}</h2>
            <CheckList items={s.fit} />
          </div>
        </div>

        {related.length > 0 && (
          <div className="sh-panel">
            <h2>{t.services.relatedTitle}</h2>
            <div className="sh-links">
              {related.map((project) => (
                <Link key={project.slug} className="sh-pill" href={href(locale, `/portfolio/${project.slug}`)}>
                  {t.portfolio.items[project.slug].title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="sh-more" aria-labelledby="other-title">
        <div className="sh-wrap">
          <h2 id="other-title">{t.services.otherTitle}</h2>
          <div className="sh-links is-center">
            {others.map((item) => (
              <Link key={item.slug} className="sh-pill" href={href(locale, `/services/${item.slug}`)}>
                {t.services.items[item.slug].name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SimpleCta
        t={t}
        title={fill(t.services.itemCta.title, { name: s.name })}
        text={t.services.itemCta.text}
        waMessage={waMessage}
      />
    </div>
  );
}
