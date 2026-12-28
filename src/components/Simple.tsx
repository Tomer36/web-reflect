import Link from "next/link";
import { href, type Locale, type Messages } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { Icon } from "./Icon";
import type { Crumb } from "./PageHead";

const external = { target: "_blank", rel: "noopener" } as const;

/** Top of an inner page in the home page's design: breadcrumb, one h1, a lead and the page's contact button. */
export function SimpleHead({
  locale,
  t,
  title,
  lead,
  crumbs,
  badge,
  waMessage,
}: {
  locale: Locale;
  t: Messages;
  title: string;
  lead?: string;
  /** Home is added automatically; the last crumb is the current page. */
  crumbs: Crumb[];
  badge?: React.ReactNode;
  /** Pass a message to show the contact button (desktop; phones use the sticky bar). */
  waMessage?: string;
}) {
  const trail = [{ name: t.nav.home, path: "/" }, ...crumbs];
  return (
    <section className="sh-head">
      <div className="sh-wrap">
        <nav className="breadcrumb" aria-label={t.nav.breadcrumb}>
          <ol>
            {trail.map((crumb, i) =>
              i === trail.length - 1 ? (
                <li key={crumb.path} aria-current="page">
                  {crumb.name}
                </li>
              ) : (
                <li key={crumb.path}>
                  <Link href={href(locale, crumb.path)}>{crumb.name}</Link>
                </li>
              ),
            )}
          </ol>
        </nav>
        {badge && <div className="sh-head-badge">{badge}</div>}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {waMessage && (
          <div className="sh-actions desktop-only">
            <a className="sh-pill is-solid" href={whatsappLink(waMessage)} {...external}>
              {t.nav.cta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/** The blue closing band of the home page, on inner pages: a title, a line and the contact links. */
export function SimpleCta({
  t,
  title,
  text,
  waMessage,
}: {
  t: Messages;
  title: string;
  text?: string;
  waMessage: string;
}) {
  return (
    <section className="sh-cta" aria-labelledby="cta-title">
      <div className="sh-wrap">
        <div className="sh-cta-text">
          <h2 id="cta-title">{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="sh-cta-links">
          <a className="sh-cta-wa" href={whatsappLink(waMessage)} {...external}>
            {t.home.simple.ctaWa}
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
  );
}

/** A short list on one line, items between middle dots (a project's tools, capabilities). */
export function InlineList({ items }: { items: string[] }) {
  return (
    <ul className="sh-inline">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** A list with a check before each item (what a service includes, a project's features). */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={18} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
