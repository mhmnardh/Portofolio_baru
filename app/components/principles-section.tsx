import MotionReveal from "./motion-reveal";
import ScrollWordReveal from "./scroll-word-reveal";

const principles = [
  ["01", "60FPS · ZERO BLOAT", "Performance First", "Setiap milidetik berarti. Menggunakan rendering efisien, bundle minimal, dan optimasi WebAssembly/Rust untuk responsivitas setara aplikasi desktop native."],
  ["02", "STRICT TYPING", "Clean Architecture", "Pemisahan state, logika bisnis, dan lapisan UI secara modular agar basis kode mudah dipelihara, diuji, dan dikembangkan dalam jangka panjang."],
  ["03", "WCAG AA · KEYBOARD", "Familiar & Intuitive UX", "Menghormati model mental pengguna dengan pintasan keyboard konsisten, hierarki visual tajam, dan aksesibilitas penuh di berbagai ukuran layar."],
  ["04", "MIT / APACHE-2.0", "Open & Transparent", "Berbagi komponen, perkakas CLI, dan dokumentasi arsitektur secara terbuka untuk membantu komunitas pengembang bergerak lebih cepat."],
  ["05", "MCP · CLI · JSON", "AI & Automation Ready", "Merancang aplikasi dengan antarmuka terstruktur yang siap diintegrasikan dengan alur kerja otomatis, API, maupun agen AI modern."],
  ["06", "WEB · DESKTOP · WASM", "Cross-Platform Reach", "Pengalaman konsisten dari perangkat mobile hingga layar desktop ultra-wide tanpa mengorbankan presisi tata letak maupun performa."],
] as const;

export default function PrinciplesSection() {
  return (
    <section id="principles" className="section section-border">
      <div className="container">
        <MotionReveal className="section-intro motion-reveal">
          <p className="eyebrow">02 / PRINCIPLES</p>
          <h2>
            <ScrollWordReveal text="Built with" />
            <br />
            <ScrollWordReveal text="intention" />
            <span className="heading-accent">.</span>
          </h2>
          <p>
            <ScrollWordReveal text="Standar rekayasa yang menjadi fondasi setiap baris kode, sistem komponen, dan antarmuka yang saya bangun." />
          </p>
        </MotionReveal>
        <div className="principles-grid">
          {principles.map(([num, meta, title, desc], index) => (
            <MotionReveal as="article" className="principle-card motion-reveal" key={num} delay={(index % 3) * 0.08}>
              <div className="principle-meta">
                <b>{num}</b>
                <small>{meta}</small>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
