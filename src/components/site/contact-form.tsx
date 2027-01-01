"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { ButtonHem } from "@/components/ui/button-hem";
import { ArrowUpRight } from "@/components/ui/icons";
import { useLit } from "@/hooks/use-lit";
import { ApiClientError, apiFetch } from "@/lib/api-client";
import { turnTo } from "@/lib/page-turn";
import { BRIEF_LIMITS, type BriefKind } from "@/lib/brief";

const FIELD =
  "mt-1 block min-h-11 w-full border-b border-line-strong pb-2.5 pt-2 text-base font-normal text-foreground placeholder:text-placeholder";

const messageFor = (error: unknown): string => {
  if (!(error instanceof ApiClientError)) return "Your message could not be sent. Please check your connection and try again.";
  if (error.code === "invalid_input") return "Please fill in your name, a working email address and a few words about the project.";
  if (error.code === "busy") return "That is a lot of messages in a short time. Please try again in a few minutes.";
  return "Your message could not be sent. Please try again later.";
};

export interface ContactFormProps {
  /** The kinds of work to choose from. */
  kinds: readonly BriefKind[];
  /** Also asks for the company, on the contact page. */
  long?: boolean;
}

export const ContactForm = ({ kinds, long = false }: ContactFormProps) => {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState("");
  const { lit, bind } = useLit();

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    setSending(true);
    setProblem("");
    try {
      await apiFetch("/api/contact", { method: "POST", body });
      if (!turnTo("/message-sent")) router.push("/message-sent");
    } catch (error) {
      setProblem(messageFor(error));
      setSending(false);
    }
  };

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
      {long && (
        <label className="mt-6 block md:mt-8">
          Company (optional)
          <input name="company" autoComplete="organization" placeholder="Company name" maxLength={BRIEF_LIMITS.company} className={FIELD} />
        </label>
      )}
      <label className="mt-6 block md:mt-8">
        What are you building?
        <textarea name="about" rows={1} placeholder="A few words are enough" maxLength={BRIEF_LIMITS.about} required className={`${FIELD} field-sizing-content resize-none`} />
      </label>
      <label aria-hidden="true" className="absolute -left-[9999px]">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <fieldset className="my-8 flex flex-wrap gap-2.5">
        <legend className={long ? "mb-3.5" : "sr-only"}>What do you need?</legend>
        {kinds.map((kind) => (
          <label key={kind} className="flex min-h-11 cursor-pointer items-center rounded-full border border-line-chip px-4.5 font-normal transition-colors duration-[var(--duration-fast)] ease-entrance has-checked:border-foreground has-checked:bg-foreground has-checked:text-on-action has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-action-hover">
            <input type="radio" name="kind" value={kind} defaultChecked={kind === "Web platform"} className="sr-only" />
            {kind}
          </label>
        ))}
      </fieldset>
      <button type="submit" disabled={sending} {...bind} className="relative isolate inline-flex min-h-13 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-action px-6.5 text-base text-on-action shadow-action disabled:cursor-progress disabled:opacity-60 md:w-auto">
        <ButtonHem lit={lit} className="text-panel-line" />
        {sending ? "Sending" : "Send my brief"}
        <ArrowUpRight />
      </button>
    </form>
  );
};
