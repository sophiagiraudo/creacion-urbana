import { contactChannels } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Botón flotante de WhatsApp, abajo a la derecha en todas las páginas. Solo aparece si el canal está confirmado. */
export function WhatsAppFloat() {
  const wa = contactChannels.whatsapp;
  if (!wa.verified || !wa.href) return null;
  return (
    <a
      href={wa.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp (se abre en una pestaña nueva)"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_rgba(36,45,54,0.25)] transition-transform duration-300 hover:scale-105 md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
