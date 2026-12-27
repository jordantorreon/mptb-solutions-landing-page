"use client";

import { useActionState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { sendContactMessage, type ContactState } from "@/app/actions/contact";
import { productLinks } from "@/lib/site";

const initialState: ContactState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-8 text-center sm:p-10">
        <CheckCircle2 className="size-12 text-brand" />
        <p className="mt-4 text-lg font-medium text-ink">Message sent</p>
        <p className="mt-2 text-sm text-ink/70" aria-live="polite">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-2xl bg-white p-8 sm:p-10">
      {/* Honeypot field for bots — hidden from real users */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
        <label className="block">
          <span className="text-sm font-medium text-ink">Product</span>
          <select
            name="product"
            className="mt-2 w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            defaultValue=""
          >
            <option value="" disabled>
              Select a product
            </option>
            {productLinks.map((p) => (
              <option key={p.label}>{p.label}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-medium text-ink">Message</span>
        <textarea
          name="message"
          rows={5}
          required
          className="mt-2 w-full resize-none rounded-lg border border-black/15 px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          placeholder="For equipment, the models and quantities. For software, your number of employees or sites…"
        />
      </label>
      {state.status === "error" && (
        <p className="mt-4 text-sm text-red-600" aria-live="polite">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? (
          <>
            Sending…
            <Loader2 className="size-4 animate-spin" />
          </>
        ) : (
          <>
            Send Message
            <ArrowRight className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-lg border border-black/15 px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </label>
  );
}
