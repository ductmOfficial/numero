"use client";

import { Button, TextField } from "@ductmofficial/sen-ui";
import { type InputError, type PersonInput, validateInput } from "@numero/core";
import { useRouter } from "next/navigation";
import { type SubmitEvent, useRef, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { localToday, saveInput } from "../lib/input";
import { useStoredInput } from "../lib/useStoredInput";

type Field = InputError["field"];
type FieldErrors = Partial<Record<Field, InputError["code"]>>;

interface InputFormProps {
  readonly locale: Locale;
  readonly t: Messages["form"];
}

/**
 * Full name and birth date. Valid input is kept for this tab only, then the report opens;
 * nothing is sent anywhere.
 */
export function InputForm({ locale, t }: InputFormProps) {
  const router = useRouter();
  const stored = useStoredInput();
  const [errors, setErrors] = useState<FieldErrors>({});
  const fieldsRef = useRef<Partial<Record<Field, HTMLInputElement | null>>>({});

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // Both fields are always rendered.
    const field = (name: Field) => event.currentTarget.elements.namedItem(name) as HTMLInputElement;
    const input: PersonInput = {
      fullName: field("fullName").value.trim(),
      birthDate: field("birthDate").value,
    };
    const found = validateInput(input, localToday());
    const next = Object.fromEntries(found.map((e) => [e.field, e.code])) as FieldErrors;
    setErrors(next);
    const first = found[0];
    if (first) {
      fieldsRef.current[first.field]?.focus();
      return;
    }
    saveInput(input);
    router.push(`/${locale}/report`);
  }

  const initial = stored.ready ? stored.input : undefined;
  return (
    <form
      // Remount once storage is readable so the fields start from the kept input.
      key={stored.ready ? "ready" : "server"}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="input-form-title"
      className="flex flex-col gap-4"
    >
      <h2 id="input-form-title" className="text-xl font-semibold">
        {t.title}
      </h2>
      <TextField
        ref={(el) => {
          fieldsRef.current.fullName = el;
        }}
        name="fullName"
        label={t.fullName}
        description={t.fullNameHint}
        defaultValue={initial?.fullName}
        autoComplete="name"
        required
        error={errors.fullName && t.errors[errors.fullName]}
      />
      <TextField
        ref={(el) => {
          fieldsRef.current.birthDate = el;
        }}
        name="birthDate"
        type="date"
        label={t.birthDate}
        defaultValue={initial?.birthDate}
        min="1900-01-01"
        autoComplete="bday"
        required
        error={errors.birthDate && t.errors[errors.birthDate]}
      />
      <div>
        <Button type="submit" variant="primary">
          {t.submit}
        </Button>
      </div>
    </form>
  );
}
