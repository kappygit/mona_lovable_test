import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { services, whatsappLink } from "@/content/site";
import { PageHeader } from "@/components/site/Layout";
import { validateEnquiry, enquiryMessage, type Enquiry } from "@/lib/enquiry";

type Search = { design?: string; service?: string };

export const Route = createFileRoute("/enquiry")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(typeof s["design"] === "string" ? { design: s["design"] } : {}),
    ...(typeof s["service"] === "string" ? { service: s["service"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Order Enquiry — Mohini Creation" },
      {
        name: "description",
        content:
          "Send a custom stitching enquiry — Mohini Creation will follow up with you to confirm details.",
      },
      { property: "og:title", content: "Order Enquiry — Mohini Creation" },
      { property: "og:description", content: "Send a custom stitching enquiry." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnquiryPage,
});

const fabricOpts = ["I have my own fabric", "Need fabric sourcing", "Not decided yet"];
const measureOpts = ["I have my measurements", "Need a fitting appointment", "Will share later"];

function EnquiryPage() {
  const search = Route.useSearch();
  const serviceNames = [...services.map((s) => s.name), "Other"];
  const [f, setF] = useState<Enquiry>({
    name: "",
    phone: "",
    service: search.service && serviceNames.includes(search.service) ? search.service : "",
    design: search.design ?? "",
    occasion: "",
    date: "",
    fabric: "",
    measurements: "",
    notes: "",
    consent: false,
  });
  const [errors, setErrors] = useState<ReturnType<typeof validateEnquiry>>({});
  const [busy, setBusy] = useState(false);
  const [sentLink, setSentLink] = useState<string | null>(null);
  const set = <K extends keyof Enquiry>(k: K, v: Enquiry[K]) => setF((p) => ({ ...p, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const err = validateEnquiry(f);
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`f-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    const link = whatsappLink(enquiryMessage(f));
    window.open(link, "_blank", "noopener");
    setSentLink(link);
    setBusy(false);
  };

  if (sentLink)
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="eyebrow">Thank you</p>
        <h1 className="mt-3 font-display text-4xl">
          Your enquiry is ready. Mohini Creation will contact you to confirm the details.
        </h1>
        <p className="mt-4 text-muted-foreground">
          If WhatsApp did not open automatically, tap the button below to send your message —
          enquiries are only received once sent on WhatsApp. Orders are finalized after confirmation
          from the designer.
        </p>
        <a href={sentLink} target="_blank" rel="noreferrer" className="btn-primary mt-6">
          <MessageCircle className="h-4 w-4" />
          Send on WhatsApp
        </a>
      </div>
    );

  const Err = ({ k }: { k: keyof Enquiry }) =>
    errors[k] ? (
      <p id={`e-${k}`} role="alert" className="mt-1 text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;
  const label = "mb-1 block text-sm font-medium";
  const errorCount = Object.keys(errors).length;

  return (
    <>
      <PageHeader
        eyebrow="Order Enquiry"
        title="Send your enquiry"
        text="Filling this form prepares your details in a WhatsApp message — just tap Send."
      />
      <form onSubmit={submit} noValidate className="mx-auto grid max-w-2xl gap-5 px-4">
        <div aria-live="polite" className="sr-only">
          {errorCount > 0
            ? `Please fix ${errorCount} required ${errorCount === 1 ? "field" : "fields"} before sending.`
            : ""}
        </div>
        <div>
          <label htmlFor="f-name" className={label}>
            Name *
          </label>
          <input
            id="f-name"
            className="field"
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "e-name" : undefined}
            autoComplete="name"
          />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="f-phone" className={label}>
            WhatsApp / mobile number *
          </label>
          <input
            id="f-phone"
            type="tel"
            inputMode="tel"
            className="field"
            value={f.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "e-phone" : undefined}
            autoComplete="tel"
          />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="f-service" className={label}>
            Service / outfit type *
          </label>
          <select
            id="f-service"
            className="field"
            value={f.service}
            onChange={(e) => set("service", e.target.value)}
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "e-service" : undefined}
          >
            <option value="">Choose…</option>
            {serviceNames.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <Err k="service" />
        </div>
        <div>
          <label htmlFor="f-design" className={label}>
            Design reference / gallery item
          </label>
          <input
            id="f-design"
            className="field"
            value={f.design}
            onChange={(e) => set("design", e.target.value)}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="f-occasion" className={label}>
              Occasion
            </label>
            <input
              id="f-occasion"
              className="field"
              value={f.occasion}
              onChange={(e) => set("occasion", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="f-date" className={label}>
              Needed by
            </label>
            <input
              id="f-date"
              type="date"
              className="field"
              value={f.date}
              onChange={(e) => set("date", e.target.value)}
            />
          </div>
        </div>
        <fieldset>
          <legend className={label}>Fabric</legend>
          <div className="flex flex-wrap gap-2">
            {fabricOpts.map((o) => (
              <Choice
                key={o}
                name="fabric"
                value={o}
                checked={f.fabric === o}
                onChange={() => set("fabric", o)}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>Measurements</legend>
          <div className="flex flex-wrap gap-2">
            {measureOpts.map((o) => (
              <Choice
                key={o}
                name="measure"
                value={o}
                checked={f.measurements === o}
                onChange={() => set("measurements", o)}
              />
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="f-notes" className={label}>
            Notes
          </label>
          <textarea
            id="f-notes"
            rows={4}
            className="field"
            value={f.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="f-consent"
            className="flex min-h-11 cursor-pointer items-start gap-3 py-1 text-sm"
          >
            <input
              id="f-consent"
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
              checked={f.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-required="true"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "e-consent" : undefined}
            />
            <span>I agree to be contacted regarding my order using these details.</span>
          </label>
          <Err k="consent" />
        </div>
        <button type="submit" disabled={busy} className="btn-primary w-full sm:w-auto">
          {busy ? "Preparing…" : "Send enquiry on WhatsApp"}
        </button>
      </form>
    </>
  );
}

function Choice({
  name,
  value,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm focus-within:ring-2 focus-within:ring-ring ${checked ? "border-primary bg-accent text-accent-foreground" : "border-border bg-card"}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {value}
    </label>
  );
}
