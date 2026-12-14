"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Home", sub: [] },
  { href: "/purpose", label: "Our Purpose", sub: [["/purpose", "Discover Our Purpose"], ["/purpose#s-why", "Why We Exist"], ["/purpose#s-pillars", "Our Five Pillars"], ["/purpose#s-safety", "Youth Safety & Well-Being"], ["/purpose#s-team", "Our Team"]] },
  { href: "/get-involved", label: "Get Involved", sub: [["/get-involved", "Ways to Get Involved"], ["/get-involved#s-donate", "Donate"], ["/get-involved#s-school", "Invite Us to Your School"], ["/get-involved#s-mentor", "Become a Mentor"], ["/get-involved#s-partner", "Partner With Us"]] },
  { href: "/programs", label: "Programs", sub: [["/programs", "Discover Our Programs"], ["/programs#s-visits", "School Visits"], ["/programs#s-panels", "Career & Mentor Panels"], ["/programs#s-homes", "Children’s Homes & Community"], ["/programs#s-future", "Where We Are Going"]] },
  { href: "/impact-stories", label: "Impact Stories", sub: [] },
  { href: "/news-media", label: "News & Media", sub: [] },
  { href: "/contact-us", label: "Contact Us", sub: [] },
];

export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState("");
  const close = () => {
    setMenu(false);
    setOpen("");
  };
  useEffect(close, [path]);

  return (
    <header>
      <div className="wrap nav">
<Link className="brand" href="/"><svg className="mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#262626" /><circle cx="32" cy="32" r="28" fill="none" stroke="#a3a1a2" strokeWidth="1.2" /><g fontFamily="'Playfair Display Variable',Georgia,serif" fontWeight="700" fontSize="25" textAnchor="middle"><text x="21" y="40.5" fill="#fff">Y</text><text x="43.5" y="40.5" fill="#c4c2c3">V</text></g><path d="M32 17v30" stroke="#a3a1a2" strokeWidth="1" /></svg><span className="bn">Youth <span>Voice</span></span></Link>
        <button className="burger" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
          <span />
          <span />
          <span />
        </button>
        <nav id="menu" className={menu ? "open" : ""} aria-label="Main">
          {NAV.map((item) => (
            <div key={item.href} className={open === item.href ? "ni open" : "ni"}>
              <Link className="l" href={item.href} onClick={close} aria-current={path === item.href ? "page" : undefined}>
                {item.label}
              </Link>
              {item.sub.length > 0 && (
                <>
                  <button
                    className="car"
                    aria-label={`Show ${item.label} menu`}
                    aria-expanded={open === item.href}
                    onClick={() => setOpen(open === item.href ? "" : item.href)}
                  >
                    ▾
                  </button>
                  <div className="sub">
                    {item.sub.map(([href, label]) => (
                      <Link key={href} href={href} onClick={close}>
                        {label}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
