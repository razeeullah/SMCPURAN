import { CONTACT } from "../data/hospital";
import { Icon } from "./UI";

export default function Emergency() {
  return (
    <section className="wrap emergency-wrap" aria-label="Emergency care information">
      <div className="emergency">
        <div>
          <p className="eyebrow" style={{ color: "#9f2323" }}>
            24/7 Emergency Care
          </p>
          <h2>For urgent medical needs, call reception directly.</h2>
          <p>
            Do not wait for a WhatsApp reply in an emergency. Contact hospital reception immediately for urgent triage and emergency room assistance.
          </p>
        </div>
        <a className="btn btn-emergency" href={CONTACT.phoneHref}>
          <Icon type="phone" size={18} /> Call {CONTACT.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
