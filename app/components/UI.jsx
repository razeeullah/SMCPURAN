import Link from "next/link";
import { CONTACT, HOSPITAL, whatsappLink } from "../data/hospital";

export function Icon({ type = "plus", size = 24, className = "" }) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    phone: (
      <path d="M4 3h4l2 5-3 2a15 15 0 0 0 7 7l2-3 5 2v4c0 1-1 2-2 2C9 21 3 15 2 5c0-1 1-2 2-2Z" />
    ),
    heart: (
      <>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
        <path d="M3 12h5l2-4 3 7 2-3h6" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    shield: (
      <>
        <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    chat: <path d="M20 11a8 8 0 0 1-8 8H5l-3 3 1.5-6A8.5 8.5 0 1 1 20 11Z" />,
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    close: <path d="M18 6 6 18M6 6l12 12" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    external: (
      <>
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[type] || paths.plus}
    </svg>
  );
}

export function SectionHead({ eyebrow, title, description, children }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="lede">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function Action({ href, children, secondary = false, className = "" }) {
  const classes = `btn ${secondary ? "btn-secondary" : "btn-primary"} ${className}`.trim();
  if (href.startsWith("/")) {
    return (
      <Link className={classes} href={href}>
        {children}
        <Icon type="arrow" size={16} />
      </Link>
    );
  }
  const externalProps = href.startsWith("https:")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <a className={classes} href={href} {...externalProps}>
      {children}
      <Icon type="arrow" size={16} />
    </a>
  );
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function PageIntro({ title, eyebrow, description, trail = [] }) {
  const crumbs = [{ name: "Home", href: "/" }, ...trail, { name: title }];
  return (
    <section className="page-intro">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          {crumbs.map((c, i) => (
            <span key={i}>
              {i > 0 && <span aria-hidden="true"> / </span>}
              {c.href ? (
                <Link href={c.href}>{c.name}</Link>
              ) : (
                <span aria-current="page">{c.name}</span>
              )}
            </span>
          ))}
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            ...(c.href ? { item: new URL(c.href, HOSPITAL.siteUrl).href } : {}),
          })),
        }}
      />
    </section>
  );
}

export function pageMeta(title, description, path) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: ["/images/hero.webp"],
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
      images: ["/images/hero.webp"],
    },
  };
}

export function AppointmentCTA() {
  return (
    <section id="booking" className="cta-band">
      <div className="wrap">
        <h2>Need care now?</h2>
        <p>Book an appointment online, or call reception for urgent help.</p>
        <div className="cta-band-actions">
          <a
            className="btn btn-primary"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book appointment
          </a>
          <a className="btn btn-secondary" href={CONTACT.phoneHref}>
            Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
