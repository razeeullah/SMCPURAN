import { CONTACT, whatsappLink } from "../data/hospital";
import { Icon } from "./UI";

export default function WhatsAppButton() {
  return (
    <div className="sticky-actions" role="region" aria-label="Quick contact actions">
      <a className="sticky-call" href={CONTACT.phoneHref}>
        <Icon type="phone" size={18} /> Call reception
      </a>
      <a
        className="sticky-wa"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon type="chat" size={18} /> Chat on WhatsApp
      </a>
    </div>
  );
}
