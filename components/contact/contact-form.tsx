"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { ArrowOut } from "@/components/ui/icons";
import { contact, emailHref, whatsappHref } from "@/data/contact";
import { contactServices, limits, validateContact, type ContactErrors } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "mt-3 block w-full rounded-control border bg-background px-4 py-3.5 text-base text-text-primary placeholder:text-text-secondary/60 transition-colors duration-200 hover:border-text-primary/25 focus:border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary/40";

/** One question at a time. Each step lists the fields it checks before moving on. */
const steps = [
  { title: "What do you need?", fields: ["services"] },
  { title: "Tell us about your project.", fields: ["message"] },
  { title: "Where should we reply?", fields: ["name", "email", "organization"] },
] as const;

const fieldOrder = steps.flatMap((step) => [...step.fields]);
const lastStep = steps.length - 1;

export function ContactForm() {
  const reduceMotion = useReducedMotion();
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const stepTitleRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  /** Opens the step holding the first problem and puts the cursor on it. */
  function showFirstError(found: ContactErrors) {
    const first = fieldOrder.find((key) => found[key]);
    if (!first) return;
    setStep(steps.findIndex((item) => (item.fields as readonly string[]).includes(first)));
    window.setTimeout(() => formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(), 0);
  }

  function goTo(next: number) {
    setErrors({});
    setStep(next);
    window.setTimeout(() => stepTitleRef.current?.focus(), 0);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      organization: String(data.get("organization") ?? ""),
      message: String(data.get("message") ?? ""),
      services: data.getAll("services").map(String),
      website: String(data.get("website") ?? ""), // hidden trap for bots
    };

    const result = validateContact(payload);

    if (step < lastStep) {
      const found: ContactErrors = {};
      if (!result.ok) for (const key of steps[step].fields) if (result.errors[key]) found[key] = result.errors[key];
      if (Object.keys(found).length === 0) return goTo(step + 1);
      setErrors(found);
      showFirstError(found);
      return;
    }

    if (!result.ok) {
      setErrors(result.errors);
      setStatus("idle");
      showFirstError(result.errors);
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => null)) as { ok?: boolean; errors?: ContactErrors } | null;

      if (response.ok && body?.ok) {
        setSentTo({ name: result.value.name, email: result.value.email });
        setStatus("success");
        setStep(0);
        form.reset();
        return;
      }

      if (response.status === 400 && body?.errors) {
        setErrors(body.errors);
        setStatus("idle");
        showFirstError(body.errors);
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <div className="card p-6 sm:p-10 lg:p-12">
      {status === "success" ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Message sent</p>
          <h2
            className="mt-5 font-display text-4xl font-semibold leading-[0.95] tracking-[-0.025em] text-text-primary outline-none sm:text-5xl"
            ref={successRef}
            tabIndex={-1}
          >
            Thanks, {sentTo.name.split(" ")[0]}.
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            We&apos;ve got your message and will reply to <span className="text-text-primary [overflow-wrap:anywhere]">{sentTo.email}</span>.
            If it&apos;s urgent, message us on WhatsApp too.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="button button-primary" href={whatsappHref} rel="noopener noreferrer" target="_blank">
              Open WhatsApp <ArrowOut size={16} />
            </a>
            <button className="button button-secondary" onClick={() => setStatus("idle")} type="button">
              Send another message
            </button>
          </div>
        </motion.div>
      ) : (
        <form noValidate onSubmit={onSubmit} ref={formRef}>
          <div className="flex items-center gap-4">
            <p className="shrink-0 text-sm font-semibold text-text-secondary">Step {step + 1} of {steps.length}</p>
            <span aria-hidden="true" className="h-0.5 w-full bg-border">
              <span className="block h-full origin-left bg-brand-soft transition-transform duration-500 ease-out" style={{ transform: `scaleX(${(step + 1) / steps.length})` }} />
            </span>
          </div>
          <h2
            className="mt-8 max-w-lg font-display text-3xl font-semibold leading-[1] tracking-[-0.02em] text-text-primary outline-none sm:text-5xl"
            ref={stepTitleRef}
            tabIndex={-1}
          >
            {steps[step].title}
          </h2>

          {/* Every step stays in the page, so nothing typed is lost when moving back and forth. */}
          <div className="mt-9 sm:min-h-64">
          <div hidden={step !== 0}>
          <fieldset
            aria-describedby={errors.services ? "contact-services-error" : undefined}
            className="min-w-0"
          >
            <legend className="sr-only">What do you need?</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {contactServices.map((service) => (
                <label className="cursor-pointer" key={service}>
                  <input
                    aria-invalid={Boolean(errors.services)}
                    className="peer sr-only"
                    name="services"
                    type="checkbox"
                    value={service}
                  />
                  <span
                    className={cn(
                      "block rounded-full border px-5 py-3.5 text-base text-text-primary/90 transition-colors duration-200 hover:border-text-primary/30 peer-checked:border-brand peer-checked:bg-brand peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brand",
                      errors.services ? "border-red-400/70" : "border-border",
                    )}
                  >
                    {service}
                  </span>
                </label>
              ))}
            </div>
            {errors.services && <p className="mt-3 text-sm text-red-300" id="contact-services-error">{errors.services}</p>}
          </fieldset>
          </div>
          <div hidden={step !== 1}>
          <div>
            <label className="sr-only" htmlFor="contact-message">Tell us about your project</label>
            <textarea
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              aria-invalid={Boolean(errors.message)}
              className={cn(field, "min-h-40 resize-y leading-7", errors.message ? "border-red-400/70" : "border-border")}
              id="contact-message"
              maxLength={limits.message}
              name="message"
              placeholder="What are you building, who is it for, and when would you like it live?"
              rows={6}
            />
            {errors.message && <p className="mt-2 text-sm text-red-300" id="contact-message-error">{errors.message}</p>}
          </div>
          </div>
          <div hidden={step !== 2}>
          <div className="grid gap-7 sm:grid-cols-2">
            <div>
              <label className="eyebrow" htmlFor="contact-name">Your name</label>
              <input
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                aria-invalid={Boolean(errors.name)}
                autoComplete="name"
                className={cn(field, errors.name ? "border-red-400/70" : "border-border")}
                id="contact-name"
                maxLength={limits.name}
                name="name"
                type="text"
              />
              {errors.name && <p className="mt-2 text-sm text-red-300" id="contact-name-error">{errors.name}</p>}
            </div>

            <div>
              <label className="eyebrow" htmlFor="contact-email">Email</label>
              <input
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                className={cn(field, errors.email ? "border-red-400/70" : "border-border")}
                id="contact-email"
                inputMode="email"
                maxLength={limits.email}
                name="email"
                type="email"
              />
              {errors.email && <p className="mt-2 text-sm text-red-300" id="contact-email-error">{errors.email}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="eyebrow" htmlFor="contact-organization">
                Organization <span className="normal-case tracking-normal text-text-secondary/70">(optional)</span>
              </label>
              <input
                aria-describedby={errors.organization ? "contact-organization-error" : undefined}
                aria-invalid={Boolean(errors.organization)}
                autoComplete="organization"
                className={cn(field, errors.organization ? "border-red-400/70" : "border-border")}
                id="contact-organization"
                maxLength={limits.organization}
                name="organization"
                type="text"
              />
              {errors.organization && (
                <p className="mt-2 text-sm text-red-300" id="contact-organization-error">{errors.organization}</p>
              )}
            </div>
          </div>
          </div>
          </div>

          {/* Honeypot: invisible to people and screen readers, tempting to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] size-0 overflow-hidden">
            <label htmlFor="contact-website">Leave this empty</label>
            <input autoComplete="off" id="contact-website" name="website" tabIndex={-1} type="text" />
          </div>

          {status === "error" && (
            <div className="mt-8 rounded-control border border-red-400/40 bg-red-400/5 p-5 text-sm leading-6 text-text-primary" role="alert">
              <p className="font-semibold">We couldn&apos;t send that just now.</p>
              <p className="mt-2 text-text-secondary">
                Your message is still here, so you can try again. Or reach us directly:{" "}
                <a className="text-text-primary underline underline-offset-4 hover:text-brand-soft [overflow-wrap:anywhere]" href={emailHref}>
                  {contact.email}
                </a>{" "}
                or{" "}
                <a className="text-text-primary underline underline-offset-4 hover:text-brand-soft" href={whatsappHref} rel="noopener noreferrer" target="_blank">
                  WhatsApp
                </a>
                .
              </p>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {step > 0 && (
              <button className="button button-secondary" disabled={sending} onClick={() => goTo(step - 1)} type="button">Back</button>
            )}
            <Button aria-disabled={sending} className="grow disabled:pointer-events-none disabled:opacity-60 sm:grow-0" disabled={sending} type="submit">
              {step < lastStep ? "Next" : sending ? "Sending…" : "Send message"}
              {step === lastStep && !sending && <ArrowOut size={16} />}
            </Button>
            {step === lastStep && <p className="basis-full text-sm text-text-secondary">We&apos;ll reply to the email you give us.</p>}
          </div>
        </form>
      )}
    </div>
  );
}
