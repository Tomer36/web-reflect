import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hours } from "@/components/Hours";
import type { IconName } from "@/components/Icon";
import { JsonLd } from "@/components/PageHead";
import { CheckList, SimpleHead } from "@/components/Simple";
import { getDict, toLocale } from "@/lib/i18n";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappLink } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getDict(locale);
  return pageMetadata(locale, "/contact", t, t.meta.contact);
}

// Address, opening hours and social cards appear once they are filled in
// in src/lib/site-config.ts.
export default async function ContactPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getDict(locale);
  const { contact } = t;
  const crumbs = [{ name: t.nav.contact, path: "/contact" }];
  const { address, hours, social } = siteConfig;

  const tiles: { icon: IconName; label: string; sub: string; href: string; external?: boolean; ltr?: boolean }[] = [
    {
      icon: "whatsapp",
      label: contact.tiles.whatsapp,
      sub: siteConfig.phoneDisplay,
      href: whatsappLink(t.wa.general),
      external: true,
      ltr: true,
    },
    { icon: "phone", label: contact.tiles.phone, sub: siteConfig.phoneDisplay, href: siteConfig.phoneHref, ltr: true },
    { icon: "mail", label: contact.tiles.email, sub: siteConfig.email, href: `mailto:${siteConfig.email}`, ltr: true },
    ...(address
      ? [
          {
            icon: "navigate" as const,
            label: contact.tiles.navigate,
            sub: address[locale],
            href: address.wazeUrl ?? address.mapsUrl,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <div className="sh">
      <JsonLd data={breadcrumbSchema(locale, [{ name: t.nav.home, path: "/" }, ...crumbs])} />
      <SimpleHead locale={locale} t={t} title={contact.title} lead={contact.lead} crumbs={crumbs} />

      <section className="sh-wrap sh-body">
        <h2 className="sr-only">{contact.detailsTitle}</h2>
        <ul className="sh-cards">
          {tiles.map((tile) => (
            <li key={tile.icon} className="sh-card is-text is-link">
              <a href={tile.href} {...(tile.external ? { target: "_blank", rel: "noopener" } : {})}>
                <span className="sh-contact-label">{tile.label}</span>
                <span className="sh-contact-value">{tile.ltr ? <bdi dir="ltr">{tile.sub}</bdi> : tile.sub}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="sh-split">
          <Brief title={contact.brief.title} items={contact.brief.items} />
          {hours.length > 0 && (
            <div className="sh-panel">
              <h2>{contact.hoursTitle}</h2>
              <Hours locale={locale} t={t} />
            </div>
          )}
        </div>

        {social.length > 0 && (
          <div className="sh-panel">
            <h2>{contact.socialTitle}</h2>
            <ul className="sh-inline">
              {social.map((item) => (
                <li key={item.key}>
                  <a href={item.url} target="_blank" rel="noopener">
                    {item.name} <bdi dir="ltr">{item.handle}</bdi>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

function Brief({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="sh-panel">
      <h2>{title}</h2>
      <CheckList items={items} />
    </div>
  );
}
