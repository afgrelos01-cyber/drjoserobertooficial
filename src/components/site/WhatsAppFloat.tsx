import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";
import { externalLink } from "./styles";

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappUrl}
      {...externalLink}
      aria-label="Falar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-foreground shadow-soft transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
