"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CONTACT, HOSPITAL, whatsappLink } from "../data/hospital";
import { Icon } from "./UI";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/departments", "Departments"],
  ["/doctors", "Doctors"],
  ["/facilities", "Facilities"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="utility">
        <div className="wrap utility-inner">
          <span>
            <Icon type="pin" size={14} /> Main Mingora Road, Bangalai, Aloch Puran, Shangla
          </span>
          <a href={CONTACT.phoneHref}>
            <Icon type="phone" size={14} /> 24/7 Emergency &amp; Reception: {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap nav-inner">
          <Link className="brand" href="/" onClick={() => setOpen(false)}>
            <Image
              src={HOSPITAL.logo}
              width={44}
              height={44}
              alt="Shifa Medical Complex logo"
              priority
            />
            <span>
              <strong>Shifa Medical Complex</strong>
              <small>PURAN · SHANGLA</small>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="desktop-nav">
            {links.map(([href, label]) => {
              const isCurrent =
                href === "/"
                  ? path === "/"
                  : path === href || path.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Link
              href="/doctors"
              className="nav-search-btn"
              aria-label="Search doctors"
              title="Search doctors"
            >
              <Icon type="search" size={18} />
            </Link>
            <a
              className="btn btn-primary nav-appointment"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Appointment
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <Icon type={open ? "close" : "plus"} size={17} />
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <div className="wrap">
              {links.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link href="/patient-guide" onClick={() => setOpen(false)}>
                Patient Guide
              </Link>
              <Link href="/appointments" onClick={() => setOpen(false)}>
                Request Preferred Time
              </Link>
              <div className="mobile-nav-cta">
                <a
                  className="btn btn-primary"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  Book via WhatsApp
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
