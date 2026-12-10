const base =
  "inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const buttonGold = `${base} bg-primary text-primary-foreground hover:bg-gold-bright`;
export const buttonOutline = `${base} border border-gold-line text-foreground hover:border-primary hover:text-primary`;
export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
export const eyebrow = "text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-primary";
export const externalLink = { target: "_blank", rel: "noopener noreferrer" } as const;
