"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <div className="site-shell site-header__inner">
        <Link href="/" className="brand" aria-label="Eddie Noel home page">
          <Image
            src="/assets/brand/Portfolio_logo 1_noBG.png"
            alt="My Portfolio"
            width={3386}
            height={966}
            className="brand__logo"
            priority
          />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="header-resume" href="/Almonia_Eddie_Noel_Resume.pdf">
          Download CV
        </a>
      </div>
    </header>
  );
}
