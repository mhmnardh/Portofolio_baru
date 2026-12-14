export type Project = {
  id: string;
  title: string;
  category: string;
  status: string;
  statusTone: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  highlights: string[];
  visual: "curve" | "kit" | "chart" | "terminal" | "nodes" | "type";
};

export const projects: Project[] = [
  {
    id: "01",
    title: "VectorCraft Web",
    category: "Web Apps",
    status: "Live",
    statusTone: "green",
    shortDesc: "Editor ilustrasi vektor berbasis browser dengan akselerasi WebAssembly dan dukungan ekspor SVG presisi.",
    fullDesc: "VectorCraft Web menghadirkan pengalaman penyuntingan kurva Bezier, boolean path, dan manajemen layer dengan performa 60fps langsung di browser tanpa instalasi.",
    tags: ["Next.js", "Rust / Wasm", "TypeScript", "Canvas 2D"],
    highlights: ["Mesin geometri ditulis dalam Rust dan dikompilasi ke WebAssembly.", "Dukungan undo/redo non-destruktif dengan penggunaan memori rendah.", "Ekspor bersih ke SVG, PNG, dan token desain JSON."],
    visual: "curve",
  },
  {
    id: "02",
    title: "Monolith UI Kit",
    category: "Design Systems",
    status: "Open Source",
    statusTone: "blue",
    shortDesc: "Sistem desain minimalis dengan 45+ komponen aksesibel, hairline borders, dan dukungan multi-tema otomatis.",
    fullDesc: "Monolith UI dibangun untuk tim rekayasa yang menginginkan tampilan bersih ala perangkat lunak teknis dengan aksesibilitas keyboard lengkap dan zero-runtime CSS.",
    tags: ["React", "Tailwind CSS", "Radix Primitives", "TypeScript"],
    highlights: ["45+ komponen siap produksi dengan dukungan penuh ARIA & screen reader.", "Arsitektur token semantik untuk sinkronisasi langsung dengan Figma.", "Ukuran bundle inti di bawah 9 KB (gzipped)."],
    visual: "kit",
  },
  {
    id: "03",
    title: "GridPulse Analytics",
    category: "Web Apps",
    status: "Live",
    statusTone: "green",
    shortDesc: "Dasbor telemetri real-time ringan untuk memantau latensi API, penggunaan edge worker, dan metrik Web Vitals.",
    fullDesc: "Dirancang untuk memvisualisasikan jutaan titik data per menit tanpa membebani browser menggunakan teknik agregasi streaming dan rendering SVG adaptif.",
    tags: ["Next.js", "ClickHouse", "Tailwind", "WebSockets"],
    highlights: ["Pembaruan latensi sub-detik melalui koneksi WebSocket terkompresi.", "Skrip pelacak klien hanya 1.4 KB tanpa cookie pihak ketiga.", "Deteksi anomali otomatis dengan notifikasi webhook terintegrasi."],
    visual: "chart",
  },
  {
    id: "04",
    title: "Kinetix CLI & MCP",
    category: "Open Source",
    status: "Open Source",
    statusTone: "blue",
    shortDesc: "Perkakas baris perintah (CLI) dan server Model Context Protocol untuk mengotomatisasi audit token desain.",
    fullDesc: "Menghubungkan repositori frontend dengan asisten AI dan pipeline CI/CD untuk mendeteksi inkonsistensi warna, kontras aksesibilitas, dan komponen usang.",
    tags: ["Rust", "CLI", "MCP Server", "JSON Schema"],
    highlights: ["Memindai 10.000+ file komponen dalam waktu kurang dari 120ms.", "Mendukung protokol MCP untuk integrasi langsung dengan agen coding.", "Tersedia sebagai binary tunggal untuk macOS, Linux, dan Windows."],
    visual: "terminal",
  },
  {
    id: "05",
    title: "NodeFlow Studio",
    category: "Web Apps",
    status: "In Development",
    statusTone: "amber",
    shortDesc: "Kanvas pemrograman visual berbasis node untuk merangkai pipeline pemrosesan gambar dan alur kerja AI generatif.",
    fullDesc: "NodeFlow menggabungkan estetika editorial bersih dengan eksekusi graf terarah asiklik (DAG) secara lokal di browser.",
    tags: ["TypeScript", "WebGL", "React", "State Machines"],
    highlights: ["Kanvas tak terbatas dengan zoom halus dan snapping grid magnetik.", "Eksekusi paralel per node dengan indikator progres real-time.", "Skema graf dapat disimpan dan dibagikan sebagai berkas JSON ringkas."],
    visual: "nodes",
  },
  {
    id: "06",
    title: "Forma Typography Scale",
    category: "Design Systems",
    status: "Open Source",
    statusTone: "blue",
    shortDesc: "Generator skala tipografi fluid berbasis clamp() dengan pratinjau ritme vertikal dan ekspor Tailwind config.",
    fullDesc: "Membantu desainer dan developer menghitung skala ukuran huruf responsif yang mulus di setiap lebar viewport tanpa breakpoint manual yang rumit.",
    tags: ["TypeScript", "CSS Fluid", "Tailwind Plugin"],
    highlights: ["Perhitungan otomatis fungsi CSS clamp() bebas distorsi zoom.", "Ekspor instan ke konfigurasi Tailwind CSS v3/v4 dan CSS Custom Properties.", "Inspektor garis dasar (baseline grid) terintegrasi."],
    visual: "type",
  },
];
