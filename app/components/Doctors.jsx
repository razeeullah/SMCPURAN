"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DOCTORS,
  DOCTOR_SPECIALTIES,
  appointmentFor,
  getInitials,
  slug,
} from "../data/hospital";
import { Icon } from "./UI";

const FEATURED_NAMES = [
  "Dr. Muhammad Waqas",
  "Dr. Shafaq Bakhtawar",
  "Dr. Irshad Ahmad",
  "Dr. Maria Siddiqi",
  "Dr. Junaid Khan",
  "Dr. Suleman Khan",
];

const FEATURED_DOCTORS = DOCTORS.filter((d) => FEATURED_NAMES.includes(d.name));

export function DoctorCard({ doctor }) {
  return (
    <article className="doctor-card">
      <div className="doctor-top">
        <span className="doctor-avatar" aria-hidden="true">
          {getInitials(doctor.name)}
        </span>
        <div>
          <span className="doctor-specialty">{doctor.specialty}</span>
          <h3>{doctor.name}</h3>
        </div>
      </div>

      <p className="qualifications">{doctor.qualifications}</p>

      <p className="doctor-timing">
        <Icon type="clock" size={16} />
        <span>{doctor.timing}</span>
      </p>

      <div className="doctor-actions">
        <Link href={`/doctors/${slug(doctor.name)}`}>View Profile</Link>
        <a
          href={appointmentFor(doctor.name)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book WhatsApp
        </a>
      </div>
    </article>
  );
}

export function DoctorDirectory({ initialQuery = "", initialSpecialty = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [specialty, setSpecialty] = useState(initialSpecialty);

  const normalizedQuery = query.trim().toLowerCase();
  const results = DOCTORS.filter(
    (d) =>
      (!specialty || d.specialty === specialty) &&
      `${d.name} ${d.specialty} ${d.qualifications}`
        .toLowerCase()
        .includes(normalizedQuery)
  );

  return (
    <>
      <div className="filters">
        <label>
          Search by name, specialty or qualification
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Pediatrics, Cardiology, FCPS..."
          />
        </label>
        <label>
          Specialty
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            <option value="">All specialties</option>
            {DOCTOR_SPECIALTIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="filter-pills" role="group" aria-label="Filter by specialty">
        <button
          type="button"
          className={`filter-pill ${specialty === "" ? "active" : ""}`}
          onClick={() => setSpecialty("")}
        >
          All ({DOCTORS.length})
        </button>
        {DOCTOR_SPECIALTIES.map((s) => (
          <button
            type="button"
            key={s}
            className={`filter-pill ${specialty === s ? "active" : ""}`}
            onClick={() => setSpecialty(s === specialty ? "" : s)}
          >
            {s}
          </button>
        ))}
      </div>

      <p className="result-count" role="status">
        {results.length} consultant{results.length === 1 ? "" : "s"} found. Always confirm OPD timings with reception.
      </p>

      {results.length > 0 ? (
        <div className="grid-3">
          {results.map((d) => (
            <DoctorCard key={d.name} doctor={d} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>No matching doctors</h3>
          <p>Try a different name, qualification, or specialty filter.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setQuery("");
              setSpecialty("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

export default function Doctors() {
  return (
    <section id="doctors" className="section ice-band">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our medical team</p>
            <h2>Meet Our Specialists</h2>
            <p className="lede">
              Verified consultant qualifications and listed OPD schedules. Confirm timings with reception before your visit.
            </p>
          </div>
          <Link href="/doctors" className="view-all-link">
            All {DOCTORS.length} Doctors <Icon type="arrow" size={16} />
          </Link>
        </div>
        <div className="grid-3">
          {FEATURED_DOCTORS.map((d) => (
            <DoctorCard key={d.name} doctor={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
