
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Target,
  Eye,
  Heart,
  Lightbulb,
  Users,
  Award,
  Globe2,
} from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Чанартай боловсрол",
    description: "Оюутан бүрд мэдлэг, ур чадвараа хөгжүүлэх боломжийг бүрдүүлнэ.",
  },
  {
    icon: Heart,
    title: "Хүндлэл ба ёс зүй",
    description: "Хүн бүрийн үзэл бодол, эрхэм чанарыг хүндэтгэнэ.",
  },
  {
    icon: Lightbulb,
    title: "Инновац ба бүтээлч байдал",
    description: "Шинэ санаа, судалгаа, бүтээлч сэтгэлгээг дэмжинэ.",
  },
  {
    icon: Globe2,
    title: "Нээлттэй хамтын ажиллагаа",
    description: "Дотоод, гадаадын байгууллагуудтай хамтран ажиллана.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <span className="about-eyebrow">БИДНИЙ ТУХАЙ</span>
          <h1>
            Мэдлэгээр жигүүрлэж,
            <br />
            ирээдүйг бүтээнэ.
          </h1>
          <p>
            Бид оюутан бүрийн авьяас чадварыг нээж,
            мэдлэг боловсролтой, хариуцлагатай ирээдүйг
            бүтээхэд хувь нэмрээ оруулахыг зорьдог.
          </p>
          <Link href="/programs" className="about-primary-btn">
            Сургалтын хөтөлбөрүүд
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="about-hero-label">
          <GraduationCap size={22} />
          <span>БОЛОВСРОЛ · ХӨГЖИЛ · ИРЭЭДҮЙ</span>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-intro-left">
          <span className="about-kicker">БИДНИЙ ТУХАЙ</span>
          <h2>
            Ирээдүйн амжилтын
            <br />
            эхлэл эндээс.
          </h2>
        </div>
        <div className="about-intro-right">
          <p>
            Их сургууль бол зөвхөн мэдлэг олгох орчин биш,
            харин хувь хүний хөгжил, нийгмийн оролцоо,
            мэргэжлийн ур чадварыг төлөвшүүлэх чухал орчин юм.
          </p>
          <p>
            Бид сургалт, судалгаа, инновацыг хөгжүүлж,
            нийгмийн хэрэгцээнд нийцсэн чадварлаг мэргэжилтэн
            бэлтгэхийг зорьдог.
          </p>
        </div>
      </section>

      <section className="about-stats">
        <div className="about-stat">
          <GraduationCap size={30} />
          <strong>Боловсрол</strong>
          <span>Мэдлэгт суурилсан хөгжил</span>
        </div>
        <div className="about-stat">
          <Users size={30} />
          <strong>Хамтын ажиллагаа</strong>
          <span>Нээлттэй, хүртээмжтэй орчин</span>
        </div>
        <div className="about-stat">
          <Award size={30} />
          <strong>Чанар</strong>
          <span>Тасралтгүй сайжруулалт</span>
        </div>
      </section>

      <section className="about-mission-section">
        <div className="about-mission-image" />
        <div className="about-mission-content">
          <span className="about-kicker">БИДНИЙ ЧИГЛЭЛ</span>

          <div className="about-mission-item">
            <div className="about-mission-icon">
              <Target size={24} />
            </div>
            <div>
              <h3>Эрхэм зорилго</h3>
              <p>
                Чанартай боловсрол, судалгаа, инновацаар
                дамжуулан нийгэмд үнэ цэн бүтээх чадварлаг
                мэргэжилтэн бэлтгэх.
              </p>
            </div>
          </div>

          <div className="about-mission-item">
            <div className="about-mission-icon">
              <Eye size={24} />
            </div>
            <div>
              <h3>Алсын хараа</h3>
              <p>
                Үндэсний болон олон улсын түвшинд өрсөлдөх
                чадвартай, хөгжлийг манлайлагч боловсролын
                байгууллага болох.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values-section">
        <div className="about-section-heading">
          <span className="about-kicker">БИДНИЙ ҮНЭТ ЗҮЙЛС</span>
          <h2>Бидний баримталдаг зарчим</h2>
          <p>
            Бидний үйл ажиллагаа дараах үнэт зүйлсэд тулгуурлана.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <article className="about-value-card" key={value.title}>
                <span className="about-value-number">
                  0{index + 1}
                </span>
                <div className="about-value-icon">
                  <Icon size={27} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <span>ТАНЫ ИРЭЭДҮЙ ЭНДЭЭС ЭХЭЛНЭ</span>
          <h2>Бидэнтэй хамт хөгжөөрэй.</h2>
          <p>
            Сургалтын хөтөлбөрүүдтэй танилцаж,
            дараагийн алхмаа эхлүүлээрэй.
          </p>
        </div>
        <Link href="/admission" className="about-cta-btn">
          Элсэлтийн мэдээлэл авах
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
