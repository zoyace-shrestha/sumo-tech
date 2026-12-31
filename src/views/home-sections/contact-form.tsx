"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { ArrowUpRight } from "@/components/ui/icons";
import { ApiClientError, apiFetch } from "@/lib/api-client";
import { BRIEF_KINDS, BRIEF_LIMITS } from "@/lib/brief";

type Status = "idle" | "sending" | "sent";

const FIELD =
  "mt-1 block min-h-11 w-full border-b border-line-strong pb-2.5 pt-2 text-base font-normal text-foreground placeholder:text-placeholder";

const messageFor = (error: unknown): string => {
  if (!(error instanceof ApiClientError)) return "Your message could not be sent. Please check your connection and try again.";
  if (error.code === "invalid_input") return "Please fill in your name, a working email address and a few words about the project.";
  if (error.code === "busy") return "That is a lot of messages in a short time. Please try again in a few minutes.";
  return "Your message could not be sent. Please try again later.";
};

export const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const thanks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    setStatus("sending");
    setProblem("");
    try {
      await apiFetch("/api/contact", { method: "POST", body });
      setStatus("sent");
    } catch (error) {
      setProblem(messageFor(error));
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="outline-none">
        <h3 className="font-heading text-subtitle leading-tight">Message sent</h3>
        <p className="mt-2 text-muted">Thank you. We’ll read it and reply by email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="text-small font-medium">
      <p role="alert" className="text-base text-danger not-empty:mb-5">{problem}</p>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <label>
          Your name
          <input name="name" autoComplete="name" placeholder="Jane Doe" maxLength={BRIEF_LIMITS.name} required className={FIELD} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" maxLength={BRIEF_LIMITS.email} required className={FIELD} />
        </label>
      </div>
      <label className="mt-6 block md:mt-8">
        What are you building?
        <textarea name="about" rows={1} placeholder="A few words are enough" maxLength={BRIEF_LIMITS.about} required className={`${FIELD} field-sizing-content resize-none`} />
      </label>
      <label aria-hidden="true" className="absolute -left-[9999px]">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <fieldset className="my-8 flex flex-wrap gap-2.5">
        <legend className="sr-only">What kind of work?</legend>
        {BRIEF_KINDS.map((kind, i) => (
          <label key={kind} className="flex min-h-11 cursor-pointer items-center rounded-full border border-line-chip px-4.5 font-normal transition-colors duration-[var(--duration-fast)] ease-entrance has-checked:border-foreground has-checked:bg-foreground has-checked:text-on-action has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-action-hover">
            <input type="radio" name="kind" value={kind} defaultChecked={i === 1} className="sr-only" />
            {kind}
          </label>
        ))}
      </fieldset>
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-action px-6.5 text-base text-on-action shadow-action transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-action-hover disabled:cursor-progress disabled:opacity-60 md:w-auto">
        {status === "sending" ? "Sending" : "Send my brief"}
        <ArrowUpRight />
      </button>
    </form>
  );
};
