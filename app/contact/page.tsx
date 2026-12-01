
"use client";
import { supabase } from "../../lib/supabase";
import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
const [error, setError] = useState("");
 
async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  setSubmitted(false);
  setError("");

  const { error } = await supabase
    .from("contact_messages")
    .insert([
      {
        name,
        email,
        subject,
        message,
      },
    ]);

  if (error) {
    setError("Мессеж илгээхэд алдаа гарлаа. Дахин оролдоно уу.");
    console.error(error.message);
    return;
  }

  setSubmitted(true);
  setName("");
  setEmail("");
  setSubject("");
  setMessage("");
}

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content">
          <span className="contact-eyebrow">БИДЭНТЭЙ ХОЛБОГДОХ</span>
          <h1>
            Танд туслахад
            <br />
            бид үргэлж бэлэн.
          </h1>
          <p>
            Асуулт, санал хүсэлт, хамтын ажиллагааны талаар
            бидэнтэй холбогдоорой.
          </p>
          <a href="#contact-details" className="contact-hero-btn">
            Холбоо барих мэдээлэл
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="contact-info-section" id="contact-details">
        <div className="contact-heading">
          <span className="contact-kicker">ХОЛБОО БАРИХ</span>
          <h2>Бидэнтэй холбогдох</h2>
          <p>
            Танд хэрэгтэй мэдээллийг авахын тулд доорх
            сувгуудаар холбогдоно уу.
          </p>
        </div>

        <div className="contact-info-grid">
          <article className="contact-info-card">
            <div className="contact-icon">
              <MapPin size={26} />
            </div>
            <h3>Манай хаяг</h3>
            <p>Улаанбаатар хот, Монгол Улс</p>
            <span>Байршлын дэлгэрэнгүйг лавлана уу</span>
          </article>

          <article className="contact-info-card">
            <div className="contact-icon">
              <Phone size={26} />
            </div>
            <h3>Утас</h3>
            <a href="tel:+97600000000">+976 8997-7571</a>
            <span>Ажлын цагаар холбогдоно уу</span>
          </article>

          <article className="contact-info-card">
            <div className="contact-icon">
              <Mail size={26} />
            </div>
            <h3>И-мэйл</h3>
            <a href="mailto:info@university.mn">
              info@university.mn
            </a>
            <span>Бидэнд и-мэйл илгээгээрэй</span>
          </article>

          <article className="contact-info-card">
            <div className="contact-icon">
              <Clock size={26} />
            </div>
            <h3>Ажлын цаг</h3>
            <p>Даваа – Баасан</p>
            <span>09:00 – 18:00</span>
          </article>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span className="contact-kicker">САНАЛ ХҮСЭЛТ</span>
            <h2>Бидэнд зурвас илгээгээрэй</h2>
            <p>
              Доорх мэдээллийг бөглөөд илгээх товчийг дарна уу.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Таны нэр</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Нэрээ оруулна уу"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">И-мэйл хаяг</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Гарчиг</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Зурвасын гарчиг"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Таны зурвас</label>
              <textarea
                id="contact-message"
                rows={6}
                placeholder="Санал хүсэлтээ энд бичнэ үү..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Зурвас илгээх
              <Send size={18} />
            </button>

            {submitted && (
  <p className="contact-success">
    <CheckCircle2 size={18} />
    Таны мессеж амжилттай хадгалагдлаа!
  </p>
)}

{error && (
  <p style={{ color: "red", fontSize: "14px" }}>
    {error}
  </p>
)}
          </form>
        </div>

        <aside className="contact-side">
          <div className="contact-side-card">
            <div className="contact-side-icon">
              <MessageCircle size={28} />
            </div>
            <h3>Танд асуух зүйл байна уу?</h3>
            <p>
              Элсэлт, сургалтын хөтөлбөр болон бусад
              мэдээллийг манай ажилтнуудаас лавлаарай.
            </p>
            <a href="mailto:info@university.mn">
              Бидэнтэй холбогдох
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="contact-side-bottom">
            <GraduationCap size={34} />
            <h3>Таны ирээдүй эндээс эхэлнэ.</h3>
            <p>Мэдлэг · Хөгжил · Ирээдүй</p>
          </div>
        </aside>
      </section>

      <section className="contact-map-section">
        <div className="contact-map-heading">
          <div>
            <span className="contact-kicker">БАЙРШИЛ</span>
            <h2>Биднийг олоорой</h2>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Ulaanbaatar%2C+Mongolia"
            target="_blank"
            rel="noreferrer"
          >
            Газрын зураг нээх <ArrowRight size={17} />
          </a>
        </div>

        <iframe
          title="Улаанбаатар хотын газрын зураг"
          src="https://maps.google.com/maps?q=Ulaanbaatar%2C%20Mongolia&t=&z=12&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="contact-map"
        />
      </section>

      <section className="contact-bottom-cta">
        <div>
          <span>ЭЛСЭЛТИЙН МЭДЭЭЛЭЛ</span>
          <h2>Ирээдүйн алхмаа өнөөдөр эхлүүл.</h2>
          <p>Манай сургалтын хөтөлбөрүүдтэй танилцаарай.</p>
        </div>
        <Link href="/admission">
          Элсэлтийн мэдээлэл
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}