
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  CalendarDays,
  GraduationCap,
  ClipboardList,
  Phone,
  BookOpen,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Мэргэжлээ сонгох",
    description: "Өөрийн сонирхол, зорилгод тохирсон сургалтын хөтөлбөрөө сонгоно.",
  },
  {
    number: "02",
    title: "Материалаа бүрдүүлэх",
    description: "Шаардлагатай бичиг баримтаа бэлтгэж, бүртгэлдээ хавсаргана.",
  },
  {
    number: "03",
    title: "Бүртгүүлэх",
    description: "Элсэлтийн бүртгэлийн мэдээллээ үнэн зөв бөглөнө.",
  },
  {
    number: "04",
    title: "Хариугаа авах",
    description: "Элсэлтийн шийдвэр болон дараагийн алхмын мэдээллийг авна.",
  },
];

const documents = [
  "Бүрэн дунд боловсролын гэрчилгээ",
  "Иргэний үнэмлэх эсвэл түүнтэй адилтгах баримт",
  "Цээж зураг",
  "Элсэлтийн шалгалтын онооны мэдээлэл",
];

export default function AdmissionPage() {
  return (
    <main>
      {/* HERO */}
      <section className="admission-hero">
        <div className="container admission-hero-inner">
          <div className="admission-hero-copy">
            <span className="admission-label">
              <GraduationCap size={17} />
              ЭЛСЭЛТ 2026–2027
            </span>

            <h1>
              Таны ирээдүй
              <br />
              <span>эндээс эхэлнэ.</span>
            </h1>

            <p>
              Мэдлэг, ур чадвараа хөгжүүлж, хүссэн мэргэжлээрээ
              амжилттай суралцах эхний алхмаа өнөөдөр хийгээрэй.
            </p>

            <div className="admission-hero-actions">
              <a href="#requirements" className="admission-primary-button">
                Элсэлтийн шаардлага <ArrowRight size={18} />
              </a>
              <a href="#steps" className="admission-secondary-button">
                Бүртгэлийн үе шат
              </a>
            </div>
          </div>

          <div className="admission-hero-image">
            <div className="admission-image-overlay">
              <GraduationCap size={42} />
              <strong>Ирээдүйгээ бүтээ</strong>
              <span>Шинэ боломж · Шинэ эхлэл</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="admission-intro container">
        <div>
          <span className="admission-section-label">ЯАГААД МАНАЙ СУРГУУЛЬ ВЭ?</span>
          <h2>Мөрөөдлөө зорилго болго.</h2>
        </div>

        <p>
          Бид оюутан бүрийн авьяас чадварыг нээн хөгжүүлэх,
          мэдлэгийг практикт хэрэгжүүлэх, ирээдүйн мэргэжилтэн
          бэлтгэхэд чиглэсэн сургалтын орчныг бүрдүүлэхийг зорьдог.
        </p>
      </section>

      {/* BENEFITS */}
      <section className="admission-benefits">
        <div className="container admission-benefit-grid">
          <div className="admission-benefit">
            <span><BookOpen size={25} /></span>
            <h3>Чанартай сургалт</h3>
            <p>Мэдлэг, ур чадвар хөгжүүлэх сургалтын орчин.</p>
          </div>

          <div className="admission-benefit">
            <span><UsersIcon /></span>
            <h3>Нээлттэй хамт олон</h3>
            <p>Хамтран суралцах, хөгжих боломж.</p>
          </div>

          <div className="admission-benefit">
            <span><GraduationCap size={25} /></span>
            <h3>Ирээдүйн боломж</h3>
            <p>Мэргэжлийн хөгжил, карьерын эхлэл.</p>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="admission-steps container" id="steps">
        <div className="admission-heading">
          <span className="admission-section-label">БҮРТГЭЛИЙН ЯВЦ</span>
          <h2>Элсэх 4 алхам</h2>
          <p>Элсэлтийн үйл явц дараах үндсэн үе шаттай.</p>
        </div>

        <div className="admission-step-grid">
          {steps.map((step) => (
            <article className="admission-step" key={step.number}>
              <span className="admission-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section className="admission-requirements" id="requirements">
        <div className="container admission-requirements-grid">
          <div>
            <span className="admission-section-label">БИЧИГ БАРИМТ</span>
            <h2>Бүрдүүлэх материал</h2>
            <p>
              Элсэлтийн бүртгэлд шаардлагатай байж болох
              материалын жагсаалттай танилцана уу.
            </p>

            <div className="document-list">
              {documents.map((doc, index) => (
                <div className="document-item" key={index}>
                  <CheckCircle2 size={20} />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="admission-document-card">
            <FileText size={48} />
            <h3>Материалаа урьдчилан бэлтгээрэй</h3>
            <p>
              Материалын эцсийн жагсаалт болон тавигдах
              шаардлагыг сургуулийн элсэлтийн албанаас баталгаажуулна уу.
            </p>
            <a href="#contact">
              Холбоо барих <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="admission-cta" id="contact">
        <div className="container admission-cta-inner">
          <div>
            <span className="admission-label">ТАНЫ ДАРААГИЙН АЛХАМ</span>
            <h2>Асуух зүйл байна уу?</h2>
            <p>Элсэлтийн мэдээллийг сургуулийн холбогдох нэгжээс лавлаарай.</p>
          </div>

          <a href="tel:+97600000000" className="admission-primary-button">
            <Phone size={18} />
            Холбогдох
          </a>
        </div>
      </section>

      <div className="container admission-back">
        <a href="/">← Нүүр хуудас руу буцах</a>
      </div>
    </main>
  );
}

function UsersIcon() {
  return <ClipboardList size={25} />;
}
