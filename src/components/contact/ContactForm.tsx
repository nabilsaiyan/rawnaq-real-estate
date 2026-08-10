"use client";

import { useState, type FormEvent } from "react";

import type { Dictionary } from "@/i18n";
import { TextField, TextareaField, SelectField } from "@/components/ui/Field";
import { ArrowIcon } from "@/components/ui/icons";

type State = "idle" | "sending" | "success" | "error";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const copy = dict.contact.form;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const nextErrors: Record<string, string> = {};
    if (!data.name?.trim()) nextErrors.name = copy.requiredField;
    if (!data.company?.trim()) nextErrors.company = copy.requiredField;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email ?? "")) {
      nextErrors.email = copy.invalidEmail;
    }
    if (!data.message?.trim()) nextErrors.message = copy.requiredField;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setState("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "consultation", ...data }),
      });
      setState(response.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="border border-clay/40 bg-clay/5 p-10">
        <p className="font-display text-display-3 text-ink">{copy.success}</p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
          {copy.successNote}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <TextField id="name" label={copy.name} required error={errors.name} />
        <TextField
          id="company"
          label={copy.company}
          required
          error={errors.company}
        />
        <TextField id="role" label={copy.role} />
        <TextField
          id="email"
          label={copy.email}
          type="email"
          required
          latin
          error={errors.email}
        />
        <TextField id="phone" label={copy.phone} type="tel" latin />
        <SelectField
          id="market"
          label={copy.market}
          options={copy.marketOptions}
        />
      </div>

      <SelectField
        id="mandate"
        label={copy.mandate}
        options={copy.mandateOptions}
      />

      <TextareaField
        id="message"
        label={copy.message}
        placeholder={copy.messagePlaceholder}
        required
        rows={5}
        error={errors.message}
      />

      <label className="flex cursor-pointer items-start gap-3 text-sm text-stone">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-clay)]"
        />
        <span className="leading-relaxed">{copy.consent}</span>
      </label>

      {state === "error" && (
        <p role="alert" className="text-sm text-clay">
          {copy.error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="pressable group inline-flex items-center justify-center gap-3 bg-pine px-9 py-4 text-xs font-medium tracking-[0.16em] uppercase text-paper transition-colors hover:bg-clay disabled:opacity-60"
      >
        {state === "sending" ? dict.common.sending : copy.submit}
        <span className="nudge">
          <ArrowIcon className="mirror-rtl h-3 w-4" />
        </span>
      </button>
    </form>
  );
}
