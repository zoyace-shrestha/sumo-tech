import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { faq } from "@/data/home";

const SIGN = "absolute left-0 top-1/2 h-0.5 w-3.5 -translate-y-1/2 rounded-full bg-current";

export const Faq = () => (
  <Section id="faq" labelledBy="faq-title">
    <Headline id="faq-title" text={faq.headline} />
    <div className="mt-6 flex flex-col md:mt-10 lg:flex-row lg:gap-16">
      {faq.columns.map((questions, column) => (
        <div key={questions[0].question} className="flex-1">
          {questions.map(({ question, answer }, i) => (
            <details key={question} name="faq" open={column === 0 && i === 0} className="group border-b border-line">
              <summary className="flex list-none items-center justify-between gap-5 py-6 text-foreground group-open:pb-2.5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-medium leading-snug">{question}</h3>
                <span aria-hidden="true" className="relative size-3.5 shrink-0">
                  <span className={SIGN} />
                  <span className={`${SIGN} rotate-90 transition-opacity duration-[var(--duration-fast)] ease-entrance group-open:opacity-0`} />
                </span>
              </summary>
              <p className="pb-6 pr-6 md:pr-10">{answer}</p>
            </details>
          ))}
        </div>
      ))}
    </div>
  </Section>
);
