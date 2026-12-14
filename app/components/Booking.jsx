"use client";

import { useState } from "react";
import {
  CONTACT,
  DOCTORS,
  SERVICES,
  TIME_SLOTS,
  appointmentMessage,
  whatsappLink,
} from "../data/hospital";
import { Icon } from "./UI";

export default function Booking({ initial = "" }) {
  const [specialty, setSpecialty] = useState(initial);
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState("");

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  function submit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const selected = formData.get("specialty") || "Any";
    const date = formData.get("date");
    const time = formData.get("time");

    const message = [
      appointmentMessage,
      `Preferred doctor or service: ${selected}`,
      date ? `Preferred date: ${date}` : "",
      time ? `Preferred time: ${time}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(message);
    setFallback(url);
    setStatus(
      "WhatsApp has been prepared with your inquiry. Your appointment is not confirmed until hospital reception replies."
    );
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="booking-grid">
      <div className="booking-info">
        <p className="eyebrow">How appointments work</p>
        <h2>Simple, direct and personal.</h2>
        <div className="steps">
          {[
            "Choose a doctor or medical service.",
            "Select a preferred date or time, if you have one.",
            "Send your prepared inquiry through WhatsApp.",
            "Wait for hospital reception to confirm your appointment.",
          ].map((step, index) => (
            <div key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
        <p className="notice">
          <Icon type="phone" size={18} /> For urgent medical needs, call{" "}
          <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> directly. Do not wait for a WhatsApp response in an emergency.
        </p>
      </div>

      <form className="booking-form" onSubmit={submit}>
        <h2>Request an appointment</h2>
        <p>Preferred times are requests only and do not represent live booking slots.</p>

        <label>
          Doctor or service
          <select
            name="specialty"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            <option value="">Any / ask reception</option>
            <optgroup label="Services">
              {SERVICES.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Doctors">
              {DOCTORS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <div className="form-row">
          <label>
            Preferred date (optional)
            <input type="date" name="date" min={today} />
          </label>
          <label>
            Preferred time (optional)
            <select name="time" defaultValue="">
              <option value="">Any time</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="privacy-note">
          Do not include medical records, symptoms, CNIC, or other sensitive information here. This form prepares a WhatsApp message locally and does not submit data to a server.
        </p>

        <button className="btn btn-primary" type="submit">
          Continue to WhatsApp <Icon type="arrow" size={18} />
        </button>

        {status && (
          <p role="status" className="notice" style={{ marginTop: "4px" }}>
            {status}
          </p>
        )}

        {fallback && (
          <a
            href={fallback}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
          >
            Open the prepared WhatsApp message again <Icon type="external" size={15} />
          </a>
        )}
      </form>
    </div>
  );
}
