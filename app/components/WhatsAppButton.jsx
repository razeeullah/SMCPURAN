import { CONTACT } from "../data/hospital";

export default function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Shifa Medical Complex on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#1faa55] px-4 py-3 text-sm font-semibold text-white shadow-lg"
    >
      Chat on WhatsApp
    </a>
  );
}
