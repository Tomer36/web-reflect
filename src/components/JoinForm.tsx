"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site-config";
import { Icon } from "./Icon";

type Option = { value: string; label: string };

type Props = {
  labels: {
    business: string;
    type: string;
    name: string;
    city: string;
    plan: string;
    noPlan: string;
    submit: string;
    note: string;
  };
  types: Option[];
  plans: Option[];
  /** The WhatsApp message, with {business} {type} {name} {city} {plan}. */
  template: string;
};

// The ReflectFlow trial request (/join): nothing is sent to or kept by this
// site. The details open as a ready message in the visitor's own WhatsApp,
// to Web Reflect; the business is then set up by hand.
export function JoinForm({ labels, types, plans, template }: Props) {
  const [values, setValues] = useState({ business: "", type: types[0]?.value ?? "", name: "", city: "", plan: "" });
  const set = (key: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const label = (options: Option[], value: string, fallback: string) =>
      options.find((option) => option.value === value)?.label ?? fallback;
    const message = template.replace(/\{(\w+)\}/g, (match, key: string) => {
      if (key === "type") return label(types, values.type, "");
      if (key === "plan") return label(plans, values.plan, labels.noPlan);
      if (key === "city") return values.city.trim() || "-";
      return key in values ? values[key as keyof typeof values].trim() : match;
    });
    window.open(whatsappLink(message), "_blank", "noopener");
  };

  return (
    <form className="join-form" onSubmit={submit}>
      <label className="field">
        <span className="field-label">{labels.business}</span>
        <input value={values.business} onChange={set("business")} required maxLength={80} autoComplete="organization" />
      </label>
      <label className="field">
        <span className="field-label">{labels.type}</span>
        <select value={values.type} onChange={set("type")}>
          {types.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="field-label">{labels.name}</span>
        <input value={values.name} onChange={set("name")} required maxLength={80} autoComplete="name" />
      </label>
      <label className="field">
        <span className="field-label">{labels.city}</span>
        <input value={values.city} onChange={set("city")} maxLength={60} autoComplete="address-level2" />
      </label>
      <label className="field">
        <span className="field-label">{labels.plan}</span>
        <select value={values.plan} onChange={set("plan")}>
          <option value="">{labels.noPlan}</option>
          {plans.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <div className="join-submit">
        <button type="submit" className="btn btn-primary btn-lg">
          <Icon name="whatsapp" />
          {labels.submit}
        </button>
        <p className="field-note">{labels.note}</p>
      </div>
    </form>
  );
}
