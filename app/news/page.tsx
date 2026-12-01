
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  ArrowRight,
  X,
  Newspaper,
  ChevronRight,
} from "lucide-react";

type NewsItem = {
  id: number;
  category: string;
  title: string;
  description: string;
  date: string;
  image: string;
  featured?: boolean;
};

const newsData: NewsItem[] = [
  {
    id: 1,
    category: "Элсэлт",
    title: "2026–2027 оны хичээлийн жилийн элсэлтийн бүртгэл",
    description:
      "Шинээр элсэгчдэд зориулсан бүртгэл, элсэлтийн нөхцөл болон бүрдүүлэх материалын талаарх мэдээлэл.",
    date: "2026.11.20",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    id: 2,
    category: "Сургалт",
    title: "Оюутны эрдэм шинжилгээний өдөрлөг зохион байгуулна",
    description:
      "Оюутнууд өөрсдийн судалгааны ажил, шинэ санаа, бүтээлээ танилцуулах боломжтой.",
    date: "2026.11.18",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    category: "Оюутны амьдрал",
    title: "Оюутны клубүүд шинэ гишүүдээ бүртгэж байна",
    description:
      "Спорт, урлаг, технологи болон сайн дурын клубүүдэд нэгдэж, өөрийгөө хөгжүүлээрэй.",
    date: "2026.11.15",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    category: "Зарлал",
    title: "Номын сангийн үйлчилгээний мэдээлэл",
    description:
      "Оюутан, багш нарын номын сангийн үйлчилгээ болон ашиглах боломжийн талаарх мэдээлэл.",
    date: "2026.11.12",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    category: "Хамтын ажиллагаа",
    title: "Олон улсын хамтын ажиллагааны шинэ боломж",
    description:
      "Гадаадын их, дээд сургуулиудтай хамтарсан сургалт, солилцооны боломжуудыг танилцуулж байна.",
    date: "2026.11.08",
    image:
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    category: "Сургалт",
    title: "Цахим сургалтын шинэ боломжууд",
    description:
      "Сургалтын цахим орчин, шинэ платформ болон суралцах нөөцийн мэдээлэл.",
    date: "2026.11.05",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = [
  "Бүгд",
  "Элсэлт",
  "Сургалт",
  "Зарлал",
  "Оюутны амьдрал",
  "Хамтын ажиллагаа",
];

export default function NewsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Бүгд");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filteredNews = useMemo(() => {
    return newsData.filter((item) => {
      const matchesCategory =
        activeCategory === "Бүгд" ||
        item.category === activeCategory;

      const text =
        `${item.title} ${item.description} ${item.category}`.toLowerCase();

      return matchesCategory && text.includes(search.toLowerCase().trim());
    });
  }, [search, activeCategory]);

  const featuredNews = newsData[0];

  return (
    <main className="news-page">
      {/* HERO */}
      <section className="news-hero">
        <div className="container news-hero-content">
          <span className="news-hero-label">
            <Newspaper size={17} />
            ИХ СУРГУУЛИЙН МЭДЭЭЛЛИЙН ТӨВ
          </span>

          <h1>
            Мэдээ, <span>мэдээлэл.</span>
          </h1>

          <p>
            Сургуулийн үйл ажиллагаа, оюутны амьдрал,
            сургалт болон шинэ боломжуудын талаарх мэдээлэл.
          </p>

          <a href="#all-news" className="news-hero-button">
            Бүх мэдээ үзэх <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FEATURED */}
      <section className="container news-featured-section">
        <div className="news-section-heading">
          <div>
            <span className="news-kicker">ОНЦЛОХ</span>
            <h2>Онцлох мэдээ</h2>
          </div>
        </div>

        <article
          className="news-featured-card"
          onClick={() => setSelectedNews(featuredNews)}
        >
          <div
            className="news-featured-image"
            style={{ backgroundImage: `url("${featuredNews.image}")` }}
          />

          <div className="news-featured-content">
            <span className="news-category-label">
              {featuredNews.category}
            </span>

            <div className="news-date">
              <CalendarDays size={15} />
              {featuredNews.date}
            </div>

            <h3>{featuredNews.title}</h3>

            <p>{featuredNews.description}</p>

            <span className="news-read-more">
              Дэлгэрэнгүй унших <ArrowRight size={17} />
            </span>
          </div>
        </article>
      </section>

      {/* ALL NEWS */}
      <section className="container news-list-section" id="all-news">
        <div className="news-section-heading">
          <div>
            <span className="news-kicker">ШИНЭ МЭДЭЭ</span>
            <h2>Бүх мэдээ</h2>
            <p>Хамгийн сүүлийн мэдээллүүдтэй танилцаарай.</p>
          </div>

          <span className="news-total">
            {filteredNews.length} мэдээ
          </span>
        </div>

        {/* SEARCH */}
        <div className="news-search">
          <Search size={20} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Мэдээ хайх..."
          />

          {search && (
            <button onClick={() => setSearch("")} aria-label="Хайлт арилгах">
              <X size={18} />
            </button>
          )}
        </div>

        {/* CATEGORIES */}
        <div className="news-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                activeCategory === item
                  ? "news-filter active"
                  : "news-filter"
              }
              onClick={() => setActiveCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* NEWS CARDS */}
        <div className="news-page-grid">
          {filteredNews.map((item) => (
            <article
              className="news-page-card"
              key={item.id}
              onClick={() => setSelectedNews(item)}
            >
              <div
                className="news-page-card-image"
                style={{ backgroundImage: `url("${item.image}")` }}
              >
                <span>{item.category}</span>
              </div>

              <div className="news-page-card-content">
                <div className="news-date">
                  <CalendarDays size={14} />
                  {item.date}
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="news-read-more">
                  Дэлгэрэнгүй <ChevronRight size={17} />
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="news-empty">
            <Search size={35} />
            <h3>Мэдээ олдсонгүй</h3>
            <p>Өөр түлхүүр үгээр дахин хайж үзээрэй.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("Бүгд");
              }}
            >
              Хайлтыг цэвэрлэх
            </button>
          </div>
        )}
      </section>

      {/* DETAIL MODAL */}
      {selectedNews && (
        <div
          className="news-detail-backdrop"
          onClick={() => setSelectedNews(null)}
        >
          <article
            className="news-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="news-detail-close"
              onClick={() => setSelectedNews(null)}
              aria-label="Хаах"
            >
              <X size={23} />
            </button>

            <div
              className="news-detail-image"
              style={{
                backgroundImage: `url("${selectedNews.image}")`,
              }}
            />

            <div className="news-detail-body">
              <span className="news-category-label">
                {selectedNews.category}
              </span>

              <div className="news-date">
                <CalendarDays size={15} />
                {selectedNews.date}
              </div>

              <h2>{selectedNews.title}</h2>
              <p>{selectedNews.description}</p>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
