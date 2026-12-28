import type { Messages } from "@/lib/i18n";

export type Crumb = { name: string; path: string };

export function StatusChip({ status, t }: { status: "live" | "inProgress"; t: Messages }) {
  return (
    <span className={status === "live" ? "status" : "status status-progress"}>
      {status === "live" ? t.common.live : t.common.inProgress}
    </span>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <>
      {(Array.isArray(data) ? data : [data]).map((node, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(node).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
