"use client";

import { useState, type FormEvent } from "react";

import type { Dictionary } from "@/i18n";
import { TextField, TextareaField, SelectField } from "@/components/ui/Field";
import { ArrowIcon } from "@/components/ui/icons";

type State = "idle" | "sending" | "success" | "error";

export function InquiryForm({
  dict,
  reference,
}: {
  dict: Dictionary;
  reference: string;
}) {
  const [state, setState] = useState<State>("idle");
  const copy = dict.property.inquiry;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "asset", reference, ...data }),
      });
      setState(response.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="border border-clay/40 bg-clay/5 p-8">
        <p className="font-display text-2xl text-ink">{copy.success}</p>
        <p className="mt-3 text-sm text-stone">{copy.successNote}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7" noValidate={false}>
      <input type="hidden" name="reference" value={reference} />

      <div className="grid gap-7 sm:grid-cols-2">
        <TextField id="name" label={copy.name} required />
        <TextField id="company" label={copy.company} required />
        <TextField id="email" label={copy.email} type="email" required latin />
        <TextField id="phone" label={copy.phone} type="tel" latin />
      </div>

      <SelectField
        id="capacity"
        label={copy.capacity}
        options={copy.capacityOptions}
        required
      />

      <TextareaField
        id="message"
        label={copy.message}
        placeholder={copy.messagePlaceholder}
        rows={4}
      />

      {state === "error" && (
        <p role="alert" className="text-sm text-clay">
          {copy.error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="pressable group inline-flex w-full items-center justify-center gap-3 bg-pine px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase text-paper transition-colors hover:bg-clay disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? dict.common.sending : copy.submit}
        <span className="nudge">
          <ArrowIcon className="mirror-rtl h-3 w-4" />
        </span>
      </button>
    </form>
  );
}
