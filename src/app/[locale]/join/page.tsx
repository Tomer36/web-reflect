import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Icon } from "@/components/Icon";
import { JoinForm } from "@/components/JoinForm";
import { JsonLd, PageHead } from "@/components/PageHead";
import { fill, getDict, toLocale } from "@/lib/i18n";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { reflectflow } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getDict(locale);
  return pageMetadata(locale, "/join", t, t.meta.join);
}

// Western digits with a thousands comma on every language's page.
const number = (value: number) => value.toLocaleString("en-US");

// ReflectFlow: what it does, the plans and the free trial, and the trial
// request that opens in the visitor's own WhatsApp (components/JoinForm).
export default async function JoinPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getDict(locale);
  const { join } = t;
  const days = reflectflow.trialDays;
  const crumbs = [{ name: t.nav.join, path: "/join" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(locale, [{ name: t.nav.home, path: "/" }, ...crumbs])} />
      <PageHead locale={locale} t={t} title={join.title} lead={fill(join.lead, { days })} crumbs={crumbs} icon="dashboard" />

      <section className="section">
        <div className="wrap stack">
          <div className="split">
            <div className="card">
              <h2>{join.featuresTitle}</h2>
              <ul className="check-list">
                {join.features.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2>{fill(join.trialTitle, { days })}</h2>
              <ul className="check-list">
                {join.trial.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="plans-title">{join.plansTitle}</h2>
            <ul className="plans">
              {reflectflow.plans.map((plan) => (
                <li key={plan.key} className="card plan">
                  <h3>{join.plans[plan.key].name}</h3>
                  <p className="plan-fit">{join.plans[plan.key].fit}</p>
                  <p className="plan-price">
                    <bdi dir="ltr">₪{plan.price}</bdi> <span>{join.perMonth}</span>
                  </p>
                  <p className="plan-yearly">{fill(join.yearly, { price: number(plan.price * 10) })}</p>
                  <ul className="check-list">
                    <li>
                      <Icon name="users" size={18} />
                      <span>{fill(join.staff, { n: plan.staff })}</span>
                    </li>
                    {plan.whatsapp > 0 && (
                      <li>
                        <Icon name="whatsapp" size={18} />
                        <span>{fill(join.whatsapp, { n: number(plan.whatsapp) })}</span>
                      </li>
                    )}
                    {plan.sms > 0 && (
                      <li>
                        <Icon name="messages" size={18} />
                        <span>{fill(join.sms, { n: number(plan.sms) })}</span>
                      </li>
                    )}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="plans-note">{join.ownNumber}</p>
          </div>

          <div className="card" id="join">
            <h2>{join.formTitle}</h2>
            <JoinForm
              labels={join.form}
              types={reflectflow.businessTypes.map((value) => ({ value, label: join.types[value] }))}
              plans={reflectflow.plans.map((plan) => ({ value: plan.key, label: join.plans[plan.key].name }))}
              template={t.wa.join}
            />
          </div>
        </div>
      </section>
    </>
  );
}
