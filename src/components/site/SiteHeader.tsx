import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Monogram, WhatsAppIcon } from "./icons";
import { buttonGold, container, externalLink } from "./styles";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled || open
          ? "border-border bg-background/92 backdrop-blur-md"
          : "border-transparent bg-background/60 backdrop-blur-sm",
      )}
    >
      <div className={cn(container, "flex h-[4.5rem] items-center justify-between gap-6")}>
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-3"
          aria-label={`${site.name} — ${site.practice}`}
        >
          <Monogram className="text-[2.25rem] sm:text-[2.5rem]" />
          <span aria-hidden="true" className="h-9 w-px shrink-0 bg-gold-line" />
          <span className="min-w-0">
            <span className="block truncate font-serif text-[0.84rem] uppercase leading-tight tracking-[0.06em] text-foreground sm:text-base sm:tracking-[0.08em]">
              {site.name}
            </span>
            <span className="mt-0.5 block text-[0.58rem] font-semibold uppercase tracking-[0.34em] text-primary">
              {site.practice}
            </span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              {...("hash" in item ? { hash: item.hash } : {})}
              className="whitespace-nowrap text-[0.8rem] tracking-wide text-silver transition-colors duration-300 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={site.whatsappUrl}
            {...externalLink}
            className={cn(buttonGold, "hidden px-4 py-3 tracking-[0.14em] lg:inline-flex")}
          >
            <WhatsAppIcon className="size-4" />
            Falar com o advogado
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-11 items-center justify-center rounded-sm border border-gold-line text-primary transition-colors hover:border-primary xl:hidden"
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-principal"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background animate-in fade-in slide-in-from-top-2 duration-300 xl:hidden"
        >
          <nav aria-label="Menu" className={cn(container, "flex flex-col py-4")}>
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                {...("hash" in item ? { hash: item.hash } : {})}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-serif text-xl uppercase tracking-[0.12em] text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <a href={site.whatsappUrl} {...externalLink} className={cn(buttonGold, "mt-6 w-full")}>
              <WhatsAppIcon className="size-4" />
              Falar com o advogado
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
