
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ArrowRight,
  GraduationCap,
  Clock,
  BookOpen,
  X,
  BriefcaseBusiness,
} from "lucide-react";

type Program = {
  id: number;
  name: string;
  category: string;
  duration: string;
  description: string;
  image: string;
  degree: string;
};

const programs: Program[] = [
  {
    id: 1,
    name: "Программ хангамж",
    category: "Мэдээллийн технологи",
    duration: "4 жил",
    degree: "Бакалавр",
    description:
      "Программ хөгжүүлэлт, веб технологи, өгөгдлийн сан, системийн зохиомжийн чиглэлээр мэргэшсэн боловсон хүчин бэлтгэнэ.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Бизнесийн удирдлага",
    category: "Бизнес, менежмент",
    duration: "4 жил",
    degree: "Бакалавр",
    description:
      "Бизнесийн стратеги, байгууллагын удирдлага, маркетинг, хүний нөөцийн чиглэлээр мэдлэг олгоно.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Санхүү, нягтлан бодох бүртгэл",
    category: "Эдийн засаг, санхүү",
    duration: "4 жил",
    degree: "Бакалавр",
    description:
      "Санхүүгийн шинжилгээ, бүртгэл, аудит болон байгууллагын санхүүгийн удирдлагын мэдлэг эзэмшинэ.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "График дизайн",
    category: "Урлаг, дизайн",
    duration: "4 жил",
    degree: "Бакалавр",
    description:
      "Дүрслэх урлаг, брэнд дизайн, дижитал график болон визуал харилцааны чиглэлээр суралцана.",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Олон улсын харилцаа",
    category: "Нийгмийн ухаан",
    duration: "4 жил",
    degree: "Бакалавр",
    description:
      "Олон улсын харилцаа, дипломат ажиллагаа, гадаад бодлого болон бүс нутаг судлалын мэдлэг олгоно.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Мэдээллийн систем",
    category: "Мэдээллийн технологи",
    duration: "4 жил",
    degree: "Бакалавр",
    description:
      "Байгууллагын мэдээллийн систем, өгөгдлийн удирдлага, системийн шинжилгээний чиглэлээр мэргэшүүлнэ.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = [
  "Бүгд",
  "Мэдээллийн технологи",
  "Бизнес, менежмент",
  "Эдийн засаг, санхүү",
  "Урлаг, дизайн",
  "Нийгмийн ухаан",
];

export default function ProgramsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Бүгд");
  const [selected, setSelected] = useState<Program | null>(null);

  const filtered = useMemo(() => {
    return programs.filter((item) => {
      const matchesCategory =
        category === "Бүгд" || item.category === category;

      const text =
        `${item.name} ${item.category} ${item.description}`.toLowerCase();

      return matchesCategory && text.includes(search.toLowerCase().trim());
    });
  }, [search, category]);

  return (
    <main className="programs-page">
      {/* HERO */}
      <section className="programs-hero">
        <div className="container programs-hero-inner">
          <div>
            <span className="programs-label">
              <GraduationCap size={18} />
              СУРГАЛТЫН ХӨТӨЛБӨР
            </span>

            <h1>
              Өөрийн ирээдүйг
              <br />
              <span>өөрөө бүтээ.</span>
            </h1>

            <p>
              Сонирхол, авьяас, зорилгодоо тохирсон мэргэжлээ
              сонгож, ирээдүйн карьераа эндээс эхлүүлээрэй.
            </p>

            <a href="#program-list" className="programs-button">
              Хөтөлбөрүүд үзэх <ArrowRight size={18} />
            </a>
          </div>

          <div className="programs-hero-image" />
        </div>
      </section>

      {/* INTRO */}
      <section className="container programs-intro">
        <span className="programs-kicker">БОЛОМЖОО НЭЭ</span>
        <h2>Танд тохирох мэргэжлийг сонгоорой.</h2>
        <p>
          Сургалтын чиглэлүүдтэй танилцаж, өөрийн ирээдүйн
          мэргэжлийн замналаа төлөвлөөрэй.
        </p>
      </section>

      {/* PROGRAM LIST */}
      <section className="container programs-list" id="program-list">
        <div className="programs-heading">
          <div>
            <span className="programs-kicker">МЭРГЭЖЛИЙН ЧИГЛЭЛ</span>
            <h2>Сургалтын хөтөлбөрүүд</h2>
          </div>

          <span className="programs-count">
            {filtered.length} хөтөлбөр
          </span>
        </div>

        <div className="programs-search">
          <Search size={20} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Мэргэжил хайх..."
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Хайлт арилгах">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="programs-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="programs-grid">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="program-card"
              onClick={() => setSelected(item)}
            >
              <div
                className="program-card-image"
                style={{ backgroundImage: `url("${item.image}")` }}
              >
                <span>{item.degree}</span>
              </div>

              <div className="program-card-body">
                <span className="program-category">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="program-card-footer">
                  <span>
                    <Clock size={15} />
                    {item.duration}
                  </span>

                  <span className="program-more">
                    Дэлгэрэнгүй <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="program-empty">
            <Search size={35} />
            <h3>Хөтөлбөр олдсонгүй</h3>
            <p>Өөр нэр эсвэл ангиллаар хайж үзээрэй.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("Бүгд");
              }}
            >
              Шүүлтүүр цэвэрлэх
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="programs-cta">
        <div className="container programs-cta-inner">
          <div>
            <span className="programs-label">ИРЭЭДҮЙГЭЭ ЭХЛҮҮЛ</span>
            <h2>Мэргэжлээ сонгоход бэлэн үү?</h2>
            <p>Элсэлтийн мэдээлэлтэй танилцаарай.</p>
          </div>

          <a href="/admission" className="programs-button">
            Элсэлтийн мэдээлэл <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* DETAIL MODAL */}
      {selected && (
        <div
          className="program-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="program-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="program-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Хаах"
            >
              <X />
            </button>

            <div
              className="program-modal-image"
              style={{ backgroundImage: `url("${selected.image}")` }}
            />

            <div className="program-modal-content">
              <span className="program-category">
                {selected.category}
              </span>

              <h2>{selected.name}</h2>

              <div className="program-modal-info">
                <span>
                  <Clock size={17} /> {selected.duration}
                </span>
                <span>
                  <BookOpen size={17} /> {selected.degree}
                </span>
                <span>
                  <BriefcaseBusiness size={17} /> Мэргэжлийн чиглэл
                </span>
              </div>

              <p>{selected.description}</p>

              <a href="/admission" className="programs-button">
                Элсэлтийн мэдээлэл авах <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
