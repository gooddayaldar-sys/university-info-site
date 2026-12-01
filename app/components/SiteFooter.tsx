
import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="site-brand">
            <span className="brand-mark">
              <GraduationCap size={28} />
            </span>
            <span className="brand-text">
              <strong>ИХ СУРГУУЛЬ</strong>
              <small>МЭДЭЭЛЛИЙН ПОРТАЛ</small>
            </span>
          </Link>
          <p>
            Мэдлэг, боловсрол, хөгжлөөр дамжуулан
            ирээдүйг бүтээнэ.
          </p>
        </div>

        <div className="footer-column">
          <h3>Цэс</h3>
          <Link href="/">Нүүр</Link>
          <Link href="/about">Бидний тухай</Link>
          <Link href="/news">Мэдээ</Link>
          <Link href="/admission">Элсэлт</Link>
        </div>

        <div className="footer-column">
          <h3>Холбоо барих</h3>
          <p><MapPin size={16} /> Улаанбаатар, Монгол</p>
          <p><Phone size={16} /> +976 0000-0000</p>
          <p><Mail size={16} /> info@university.mn</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Их Сургууль. Бүх эрх хуулиар хамгаалагдсан.</p>
      </div>
    </footer>
  );
}
