"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./UI";
import { EXTENDED_GALLERY, FACILITIES, GALLERY } from "../data/hospital";

function LightboxModal({ items, activeIndex, setActiveIndex }) {
  const activePhoto = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, setActiveIndex]);

  if (!activePhoto) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.caption}
      onClick={() => setActiveIndex(null)}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-media">
          <Image
            src={activePhoto.src}
            alt={`${activePhoto.caption} at Shifa Medical Complex`}
            fill
            sizes="90vw"
            className="cover"
          />
        </div>
        <div className="lightbox-bar">
          <div>
            <strong>{activePhoto.caption}</strong>
            <p style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
              {activeIndex + 1} / {items.length} · Shifa Medical Complex, Puran
            </p>
          </div>
          <div className="lightbox-controls">
            <button
              type="button"
              className="lightbox-btn"
              aria-label="Previous photo"
              onClick={() =>
                setActiveIndex((activeIndex - 1 + items.length) % items.length)
              }
            >
              <Icon type="chevronLeft" size={19} />
            </button>
            <button
              type="button"
              className="lightbox-btn"
              aria-label="Next photo"
              onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
            >
              <Icon type="chevronRight" size={19} />
            </button>
            <button
              type="button"
              className="lightbox-btn"
              aria-label="Close photo viewer"
              onClick={() => setActiveIndex(null)}
            >
              <Icon type="close" size={19} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Gallery({ items = GALLERY }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <div className="grid-4">
        {items.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            className="facility-card-btn"
            onClick={() => setActiveIndex(index)}
            aria-label={`View larger photo: ${photo.caption}`}
          >
            <article className="photo-card">
              <div className="photo-card-media">
                <Image
                  src={photo.src}
                  alt={`${photo.caption} at Shifa Medical Complex`}
                  width={500}
                  height={320}
                  sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 25vw"
                />
              </div>
              <div
                className="photo-card-body"
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 16px",
                }}
              >
                <h3 style={{ fontSize: "0.96rem" }}>{photo.caption}</h3>
                <Icon type="search" size={16} />
              </div>
            </article>
          </button>
        ))}
      </div>

      <LightboxModal
        items={items}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </>
  );
}

export default function Facilities({ full = false }) {
  return (
    <section id="facilities" className="section wrap">
      <div className="section-head">
        <div>
          <p className="eyebrow">Hospital environment</p>
          <h2>Featured Facilities</h2>
          <p className="lede">
            Authentic photographs of Shifa Medical Complex in Puran. Click any photo to enlarge.
          </p>
        </div>
        <div style={{ display: "flex", gap: "18px", alignItems: "center", flexWrap: "wrap" }}>
          <Link href="/scroll-world" className="view-all-link">
            3D Video Tour <Icon type="arrow" size={16} />
          </Link>
          {!full && (
            <Link href="/facilities" className="view-all-link">
              All Facilities <Icon type="arrow" size={16} />
            </Link>
          )}
        </div>
      </div>

      <Gallery items={full ? EXTENDED_GALLERY : GALLERY} />

      {full && (
        <div className="grid-3" style={{ marginTop: "36px" }}>
          {FACILITIES.map((facility) => (
            <article className="service-card" key={facility.key}>
              <h3>{facility.name}</h3>
              <p>{facility.description}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
