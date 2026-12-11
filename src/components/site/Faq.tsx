import { Plus } from "lucide-react";
import { faq } from "@/content/faq";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <Reveal className="mx-auto mt-12 max-w-3xl border-t border-border">
      {faq.map((item) => (
        <details key={item.question} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-serif text-xl leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-[1.45rem] [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden="true"
              strokeWidth={1.3}
              className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
            />
          </summary>
          <p className="pb-6 pr-10 text-[0.95rem] leading-relaxed text-silver">{item.answer}</p>
        </details>
      ))}
      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
        As respostas têm caráter informativo e não substituem a análise individual de um advogado.
      </p>
    </Reveal>
  );
}
