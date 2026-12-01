
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";

const navItems = [
  { name: "Нүүр", href: "/" },
  { name: "Бидний тухай", href: "/about" },
  { name: "Мэдээ", href: "/news" },
  { name: "Хөтөлбөр", href: "/programs" },
  { name: "Элсэлт", href: "/admission" },
  { name: "Холбоо барих", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand">
          <span className="brand-mark">
            <GraduationCap size={28} />
          </span>

          <span className="brand-text">
            <strong>ИХ СУРГУУЛЬ</strong>
            <small>МЭДЭЭЛЛИЙН ПОРТАЛ</small>
          </span>
        </Link>

        <nav className="site-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`site-nav-link ${
                pathname === item.href ? "active" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <Link href="/admin" className="site-login-link">
          Админ
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Цэс нээх"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/admin" onClick={() => setMenuOpen(false)}>
            Админ
          </Link>
        </nav>
      )}
    </header>
  );
}
