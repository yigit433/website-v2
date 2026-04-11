"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check } from "lucide-react";

import Config from "@/yigit433.config";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const t = useTranslations("Contact");
  const [state, setState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(s: FormState): FormErrors {
    const e: FormErrors = {};
    if (s.name.trim().length < 2) e.name = t("errors.name");
    if (!emailRegex.test(s.email.trim())) e.email = t("errors.email");
    if (s.message.trim().length < 10) e.message = t("errors.message");
    return e;
  }

  function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const eMap = validate(state);
    setErrors(eMap);
    if (Object.keys(eMap).length > 0) return;

    const subject = encodeURIComponent(
      t("mailSubject", { name: state.name })
    );
    const body = encodeURIComponent(
      `${state.message}\n\n— ${state.name}\n${state.email}`
    );
    const url = `mailto:${Config.personal.email}?subject=${subject}&body=${body}`;

    window.location.href = url;
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="card p-7 md:p-8 flex flex-col gap-5"
      aria-label={t("formAriaLabel")}
    >
      <Field
        id="contact-name"
        label={t("fields.name")}
        error={errors.name}
        value={state.name}
        onChange={(v) => onChange("name", v)}
        placeholder={t("placeholders.name")}
        autoComplete="name"
      />

      <Field
        id="contact-email"
        label={t("fields.email")}
        type="email"
        error={errors.email}
        value={state.email}
        onChange={(v) => onChange("email", v)}
        placeholder={t("placeholders.email")}
        autoComplete="email"
      />

      <Field
        id="contact-message"
        label={t("fields.message")}
        error={errors.message}
        value={state.message}
        onChange={(v) => onChange("message", v)}
        placeholder={t("placeholders.message")}
        multiline
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-[11px] text-[color:var(--muted-foreground)]">
          {t("disclaimer")}
        </p>
        <button type="submit" className="btn btn-primary">
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.span
                key="sent"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="inline-flex items-center gap-2"
              >
                <Check className="w-4 h-4" strokeWidth={2.25} />
                {t("submitted")}
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="inline-flex items-center gap-2"
              >
                {t("submit")}
                <Send className="w-4 h-4" strokeWidth={1.75} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  multiline?: boolean;
  autoComplete?: string;
};

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  multiline = false,
  autoComplete,
}: FieldProps) {
  const baseClass = `w-full px-4 py-3 rounded-lg text-sm text-[color:var(--foreground)] placeholder:text-[color:var(--muted-foreground)] border bg-[color:var(--background-elevated)] transition-colors focus:outline-none ${
    error
      ? "border-red-400/70 focus:border-red-400"
      : "border-[color:var(--card-border)] focus:border-[color:var(--accent-ring)]"
  }`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={5}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${baseClass} resize-y min-h-[140px]`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseClass}
        />
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs text-red-500 mt-0.5"
        >
          {error}
        </p>
      )}
    </div>
  );
}
