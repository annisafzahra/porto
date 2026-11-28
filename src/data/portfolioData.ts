export interface Project {
  id: string;
  title: string;
  titleEn?: string;
  category: 'Next.js & Web' | 'Mobile App' | 'UI/UX & Research';
  badge: string;
  badgeEn?: string;
  partner: string;
  tagline: string;
  taglineEn?: string;
  overview: string;
  overviewEn?: string;
  problem: string;
  problemEn?: string;
  solution: string;
  solutionEn?: string;
  keyFeatures: string[];
  keyFeaturesEn?: string[];
  contributions: string[];
  contributionsEn?: string[];
  techStack: string[];
  designAspects: string[];
  designAspectsEn?: string[];
  metrics: string[];
  metricsEn?: string[];
  demoUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  accentColor: string;
  image?: string;
  featured: boolean;
}

export type ProjectItem = Project;

export interface Certificate {
  id: string;
  title: string;
  titleEn?: string;
  issuer: string;
  date: string;
  dateEn?: string;
  credentialId: string;
  image: string;
}

export interface SkillItem {
  name: string;
  nameEn?: string;
  level: string;
  levelEn?: string;
  iconType: string;
}

export interface SkillCategory {
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  period: string;
  periodEn?: string;
  role: string;
  roleEn?: string;
  organization: string;
  location: string;
  locationEn?: string;
  type: 'Magang' | 'Kerja' | 'Akademik';
  typeEn?: 'Internship' | 'Full-time' | 'Academic';
  description: string;
  descriptionEn?: string;
  achievements: string[];
  achievementsEn?: string[];
}

export const PERSONAL_INFO = {
  name: "Annisa Fathimatuz Zahra",
  nickname: "Annisa",
  title: "Informatics Graduate • Frontend Developer",
  subTitle: "Lulusan D3 Teknik Informatika Polindra (IPK 3,94/4,00) dengan pengalaman magang Frontend Developer serta ketertarikan pada IT Technical Writing dan Software QA.",
  subTitleEn: "Informatics Engineering Graduate from Polindra (GPA 3.94/4.00) with Frontend Developer internship experience and strong interest in IT Technical Writing and Software QA.",
  headline: "Informatics Graduate | Frontend Developer, Technical Documentation & QA",
  education: {
    degree: "Diploma III (A.Md.Kom)",
    degreeEn: "Associate Degree in Computer Science (A.Md.Kom)",
    major: "Teknik Informatika",
    majorEn: "Informatics Engineering",
    institution: "Politeknik Negeri Indramayu",
    period: "2023 - 2026",
    gpa: "3.94 / 4.00",
    status: "Lulusan Berprestasi (IPK 3,94)",
    statusEn: "Honors Graduate (GPA 3.94/4.00)",
    highlight: "Fokus pada rekayasa web, perancangan antarmuka, UML & flowchart, basis data relasional, dan analisis sistem. Tugas akhir: Sistem Pendukung Keputusan K-Means Clustering.",
    highlightEn: "Focused on web engineering, UI design, UML & flowcharts, relational databases, and systems analysis. Final Project: Decision Support System using K-Means Clustering."
  },
  secondaryEducation: {
    degree: "Sekolah Menengah Kejuruan (SMK)",
    degreeEn: "Vocational High School (SMK)",
    institution: "SMK Negeri 1 Indramayu",
    major: "Akomodasi Perhotelan",
    majorEn: "Hospitality Accommodation",
    period: "2019 - 2022",
    highlight: "Membangun ketelitian administrasi, kedisiplinan kerja, komunikasi tim, dan kepedulian terhadap kebutuhan pengguna.",
    highlightEn: "Cultivated administrative rigor, operational discipline, team collaboration, and a user-centric mindset."
  },
  location: "Indramayu, Jawa Barat",
  locationEn: "Indramayu & Cirebon, West Java",
  availability: "Terbuka untuk posisi Frontend Developer / IT Technical Writer / Junior QA (Full-Time / Remote / On-Site)",
  availabilityEn: "Open for Frontend Developer / IT Technical Writer / Junior QA positions (Full-Time / Remote / On-Site)",
  email: "annisafzahra1117@gmail.com",
  phone: "+62 895 325 841 902",
  phoneDisplay: "+62 895-3258-41902",
  whatsappUrl: "https://wa.me/62895325841902",
  github: "https://github.com/annisafzahra",
  linkedin: "https://www.linkedin.com/in/annisa-fathimatuz-zahra-231228445",
  aboutEn: "Hi! I'm Annisa Fathimatuz Zahra, a fresh graduate of D3 Teknik Informatika from Politeknik Negeri Indramayu (GPA 3.94/4.00) with internship experience as a Frontend Developer using Figma, Next.js, and React. Alongside frontend work, I am accustomed to Flowchart & UML modeling, assisting with API documentation, manual testing, and structured document preparation.",
  aboutId: "Halo! Saya Annisa Fathimatuz Zahra, lulusan D3 Teknik Informatika Politeknik Negeri Indramayu (IPK 3,94/4,00) dengan pengalaman magang sebagai Frontend Developer menggunakan Figma, Next.js, dan React. Di samping pengembangan frontend, saya juga terbiasa membuat Flowchart & UML, membantu dokumentasi API, pengujian manual, serta penyusunan dokumen teknis yang terstruktur."
};

export const PROJECTS: Project[] = [
  {
    id: "spk-jurusan-kmeans",
    title: "SPK Penjurusan Siswa (K-Means Clustering)",
    titleEn: "Student Major Recommendation DSS (K-Means)",
    category: "Next.js & Web",
    badge: "Tugas Akhir (IPK 3,94)",
    badgeEn: "Final Project (GPA 3.94)",
    partner: "Riset Akademik Polindra",
    tagline: "Aplikasi web rekomendasi penjurusan siswa dengan K-Means Clustering yang dikerjakan mandiri dari analisis hingga dokumentasi.",
    taglineEn: "Web-based student major recommendation system using K-Means Clustering built end-to-end from analysis to documentation.",
    overview: "Proyek Tugas Akhir yang dikerjakan penuh secara mandiri dari awal hingga akhir (Bab 1 sampai Bab 5), mencakup analisis kebutuhan, UML, UI/UX, implementasi Next.js, Django REST API, PostgreSQL, hingga testing dan dokumentasi.",
    overviewEn: "Final project built independently end-to-end (Chapters 1 to 5), covering requirements analysis, UML modeling, UI/UX, full-stack implementation with Next.js, Django REST API, PostgreSQL, web testing, and final documentation.",
    problem: "Penjurusan manual memerlukan waktu lama dan rentan inkonsistensi penilaian saat mengolah banyak variabel minat dan nilai siswa.",
    problemEn: "Manual major placement required extensive time and suffered from assessment inconsistencies when processing multiple student interest and grade variables.",
    solution: "Merancang alur sistem, UML, dan antarmuka kuesioner bertahap yang terhubung dengan perhitungan K-Means Clustering di backend Django REST API & PostgreSQL.",
    solutionEn: "Designed system flows, UML diagrams, and a multi-step questionnaire UI connected to K-Means Clustering calculations on a Django REST API & PostgreSQL backend.",
    keyFeatures: [
      "Formulir asesmen bertahap dengan validasi input nilai siswa",
      "Kalkulasi pengelompokan jurusan otomatis menggunakan algoritma K-Means",
      "Visualisasi ringkasan hasil klaster untuk siswa dan guru",
      "Tampilan responsif untuk penggunaan desktop maupun ponsel"
    ],
    keyFeaturesEn: [
      "Multi-step assessment form with student score input validation",
      "Automated major grouping calculation powered by K-Means clustering",
      "Clear cluster summary visualization for students and teachers",
      "Responsive interface supporting both desktop and mobile screens"
    ],
    contributions: [
      "Menganalisis kebutuhan sistem, merancang UML, dan menyusun laporan dokumentasi Tugas Akhir.",
      "Merancang UI/UX dan membangun kode penuh menggunakan Next.js, Django REST API, serta PostgreSQL.",
      "Mengimplementasikan perhitungan algoritma K-Means Clustering hingga proses testing aplikasi web."
    ],
    contributionsEn: [
      "Conducted requirements analysis, created UML diagrams, and authored the complete thesis documentation.",
      "Designed UI/UX interfaces and built full-stack features with Next.js, Django REST API, and PostgreSQL.",
      "Implemented K-Means Clustering calculations and executed functional web application testing."
    ],
    techStack: ["Next.js", "Django REST API", "PostgreSQL", "Python", "UML", "Vercel"],
    designAspects: [
      "Struktur form bertingkat untuk mengurangi beban visual pengguna",
      "Hierarki teks yang jelas untuk memudahkan pengisian data",
      "Tampilan ringkas yang mudah dipahami siswa dan guru"
    ],
    designAspectsEn: [
      "Multi-step form structure to keep data entry focused and simple",
      "Clear typographic hierarchy for smooth questionnaire flow",
      "Concise result summary easy to read by students and teachers"
    ],
    metrics: [
      "Proyek Tugas Akhir diselesaikan menyeluruh hingga sidang (IPK 3,94)",
      "Seluruh alur form dan kalkulasi K-Means teruji berjalan sesuai kebutuhan"
    ],
    metricsEn: [
      "Completed end-to-end as Final Thesis Project (GPA 3.94)",
      "All assessment flows and K-Means calculations verified working"
    ],
    accentColor: "#8c735d",
    image: "/projects/spk-kmeans.jpg",
    featured: true
  },
  {
    id: "indokoding-mobile-payroll",
    title: "Aplikasi Mobile Payroll & Presensi Karyawan",
    titleEn: "Employee Payroll & Attendance Mobile App",
    category: "Mobile App",
    badge: "Proyek Magang Indokoding",
    badgeEn: "Indokoding Internship Project",
    partner: "CV. Indokoding Sukses Makmur",
    tagline: "Aplikasi operasional internal untuk pencatatan jam lembur otomatis dan tracking reimbursement.",
    taglineEn: "Internal operational app for automated overtime logging and claim reimbursement tracking.",
    overview: "Proyek magang kuliah dengan peran sebagai Frontend Developer—mulai dari riset referensi, diskusi klien, desain Figma, implementasi frontend, hingga pengujian manual dan pelaporan bug.",
    overviewEn: "College internship project as Frontend Developer—handling design research, client requirement discussions, Figma UI design, frontend implementation, manual testing, and bug documentation.",
    problem: "Pengajuan lembur dan bukti reimbursement yang sebelumnya dikirim lewat pesan chat sering tercecer dan memperlambat rekapitulasi bulanan.",
    problemEn: "Overtime submissions and reimbursement receipts previously sent via chat apps were often misplaced, delaying monthly reconciliation.",
    solution: "Merancang antarmuka mobile di Figma bersama klien dan mengimplementasikannya pada sisi frontend agar proses pengajuan dan pemantauan status lebih terstruktur.",
    solutionEn: "Designed mobile interfaces in Figma with client feedback and implemented the frontend screens for structured submission and status tracking.",
    keyFeatures: [
      "Form pencatatan durasi jam lembur karyawan",
      "Form pengajuan klaim biaya dengan unggah foto bukti struk",
      "Pemantauan status pengajuan (Pending, Approved, Rejected)",
      "Tampilan sesuai kebutuhan pengguna internal perusahaan"
    ],
    keyFeaturesEn: [
      "Employee overtime duration logging form",
      "Expense claim submission form supporting receipt photo uploads",
      "Submission status tracking (Pending, Approved, Rejected)",
      "Clean interface tailored for internal company users"
    ],
    contributions: [
      "Mencari referensi desain, berdiskusi dengan klien pengguna, dan membuat desain UI di Figma.",
      "Mengimplementasikan kode frontend mobile agar sesuai dengan rancangan Figma.",
      "Melakukan testing manual setelah integrasi backend selesai serta mendokumentasikan temuan bug."
    ],
    contributionsEn: [
      "Researched design references, gathered requirements from client users, and designed UI screens in Figma.",
      "Implemented mobile frontend code faithful to Figma specifications.",
      "Performed manual testing after backend integration and documented bug findings for fixes."
    ],
    techStack: ["React Native", "Expo", "Figma", "Manual Testing", "Bug Reporting"],
    designAspects: [
      "Tata letak mobile yang ringkas untuk input data cepat",
      "Indikator status visual agar mudah dipantau",
      "Form pengisian terstruktur sesuai kebutuhan klien"
    ],
    designAspectsEn: [
      "Compact mobile layout built for quick daily data entry",
      "Clear visual status indicators for easy tracking",
      "Structured forms aligned with client workflow discussions"
    ],
    metrics: [
      "Desain dan implementasi frontend diselesaikan sesuai kebutuhan klien",
      "Temuan bug saat pengujian manual terdokumentasi dan terselesaikan"
    ],
    metricsEn: [
      "Frontend UI delivered in alignment with client requirements",
      "Manual testing issues documented and resolved with backend team"
    ],
    accentColor: "#546e63",
    image: "/projects/payroll-app.jpg",
    featured: true
  },
  {
    id: "indokoding-corporate-cms",
    title: "Website Perusahaan & Sistem CMS Konten",
    titleEn: "Corporate Website & Content CMS System",
    category: "Next.js & Web",
    badge: "Proyek Magang Indokoding",
    badgeEn: "Indokoding Internship Project",
    partner: "CV. Indokoding Sukses Makmur",
    tagline: "Pembaruan portal profil perusahaan dan panel admin konten berbasis web.",
    taglineEn: "Corporate profile portal refresh and web-based content management dashboard.",
    overview: "Proyek magang kuliah dengan peran sebagai Frontend Developer untuk memperbarui tampilan website perusahaan mulai dari riset referensi, diskusi klien, desain Figma, hingga coding frontend.",
    overviewEn: "College internship project as Frontend Developer refreshing the corporate website—from visual research and client discussions to Figma UI design and frontend coding.",
    problem: "Tampilan website lama perlu diperbarui dan pembaruan konten portofolio sebelumnya harus mengubah kode secara manual.",
    problemEn: "The previous company website needed a modern UI refresh and easier content updates without manual code edits.",
    solution: "Merancang ulang antarmuka web di Figma sesuai masukan klien lalu mengimplementasikannya pada sisi frontend Next.js beserta tampilan panel kelola konten.",
    solutionEn: "Redesigned the web interface in Figma based on client discussions and implemented the responsive Next.js frontend and admin views.",
    keyFeatures: [
      "Tampilan profil perusahaan, layanan, dan etalase proyek yang diperbarui",
      "Antarmuka panel kelola konten untuk layanan dan portofolio",
      "Tata letak responsif untuk tampilan desktop maupun mobile",
      "Struktur halaman web yang rapi menggunakan Next.js"
    ],
    keyFeaturesEn: [
      "Refreshed company profile, services, and project showcase views",
      "Admin content management interface for services and portfolios",
      "Responsive layout across desktop and mobile viewports",
      "Clean web page architecture built with Next.js"
    ],
    contributions: [
      "Mencari referensi desain untuk pembaruan tampilan website perusahaan.",
      "Berdiskusi langsung dengan klien untuk menyelaraskan kebutuhan konten dan tampilan.",
      "Membuat desain antarmuka di Figma serta mengimplementasikannya ke dalam kode frontend."
    ],
    contributionsEn: [
      "Researched modern web design references for the corporate site refresh.",
      "Discussed content structure and visual expectations directly with clients.",
      "Created UI designs in Figma and implemented them into responsive frontend code."
    ],
    techStack: ["Next.js", "Figma", "Firebase Auth", "Firestore", "CSS Modules"],
    designAspects: [
      "Gaya visual korporat yang bersih dan profesional",
      "Tampilan panel admin yang sederhana bagi pengguna",
      "Navigasi responsif di berbagai ukuran layar"
    ],
    designAspectsEn: [
      "Clean, professional corporate visual presentation",
      "Simple admin interface tailored for non-technical staff",
      "Responsive navigation across screen sizes"
    ],
    metrics: [
      "Desain pembaruan web disetujui oleh klien dan tim internal",
      "Implementasi frontend berjalan konsisten dengan desain Figma"
    ],
    metricsEn: [
      "Redesigned layout approved by client and internal team",
      "Frontend implementation delivered matching Figma prototypes"
    ],
    accentColor: "#7a6252",
    image: "/projects/corporate-cms.jpg",
    featured: true
  },
  {
    id: "perpusda-indramayu-circulation",
    title: "Katalog & Sirkulasi Perpustakaan Daerah",
    titleEn: "Regional Library Catalog & Circulation System",
    category: "UI/UX & Research",
    badge: "Proyek Kuliah",
    badgeEn: "Academic Project",
    partner: "Disarpus Kabupaten Indramayu",
    tagline: "Analisis kebutuhan, perancangan UML, desain UI/UX, serta pengujian alur katalog buku pemustaka.",
    taglineEn: "Requirements analysis, UML modeling, UI/UX design, and functional testing for library catalog lookup.",
    overview: "Proyek kuliah perancangan sistem sirkulasi buku digital untuk memudahkan pengunjung memeriksa ketersediaan koleksi sebelum datang ke perpustakaan.",
    overviewEn: "Academic project designing a digital book circulation system enabling library visitors to check book availability and reserve titles ahead of time.",
    problem: "Pengunjung sering kesulitan mengetahui ketersediaan dan lokasi rak buku sebelum datang ke perpustakaan.",
    problemEn: "Visitors struggled to know book availability and shelf locations before visiting the library.",
    solution: "Menyusun analisis kebutuhan, diagram UML, desain antarmuka katalog buku, serta melakukan pengujian dan pencatatan bug alur peminjaman.",
    solutionEn: "Prepared requirements analysis, UML diagrams, catalog UI design, and performed flow testing along with bug logging.",
    keyFeatures: [
      "Pencarian koleksi buku berdasarkan judul, pengarang, dan kategori rak",
      "Informasi status ketersediaan koleksi secara langsung",
      "Alur pengajuan peminjaman bertahap dengan tiket reservasi",
      "Desain antarmuka yang mudah dipahami masyarakat umum"
    ],
    keyFeaturesEn: [
      "Book collection search by title, author, and shelf category",
      "Clear book availability status indicators",
      "Step-by-step reservation flow with pickup pass",
      "Accessible interface designed for general library visitors"
    ],
    contributions: [
      "Menganalisis kebutuhan sistem dan menyusun pemodelan diagram UML.",
      "Merancang alur pengalaman pengguna (UI/UX) serta desain antarmuka aplikasi.",
      "Melakukan pengujian fungsional sistem dan mencatat temuan bug untuk perbaikan."
    ],
    contributionsEn: [
      "Analyzed system requirements and modeled system flows using UML diagrams.",
      "Designed user experience flows (UI/UX) and interface screens.",
      "Executed functional testing and documented bug reports for improvement."
    ],
    techStack: ["Figma", "UML", "Laravel", "MySQL", "Manual Testing"],
    designAspects: [
      "Pemetaan user journey pemustaka dari pencarian hingga reservasi",
      "Desain antarmuka yang bersih dan mudah dibaca",
      "Tipografi dengan kontras yang jelas untuk kenyamanan pengguna"
    ],
    designAspectsEn: [
      "Clear user journey mapping from book search to reservation",
      "Clean and legible interface design",
      "High-contrast typography for comfortable reading"
    ],
    metrics: [
      "Rancangan sistem dan desain UI/UX disetujui pengelola perpustakaan",
      "Alur pencarian hingga reservasi diuji dan bug terdokumentasi rapi"
    ],
    metricsEn: [
      "System design and UI/UX prototype approved by library stakeholders",
      "Search-to-reservation flow tested with issues clearly documented"
    ],
    accentColor: "#617066",
    image: "/projects/perpusda-catalog.jpg",
    featured: true
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend & UI/UX",
    titleEn: "Frontend & UI/UX",
    description: "Pengembangan antarmuka web responsif dari riset dan desain Figma hingga implementasi kode.",
    descriptionEn: "Building responsive web interfaces from visual research and Figma design to frontend code.",
    skills: [
      { name: "Next.js & React", nameEn: "Next.js & React", level: "Komponen antarmuka, routing, dan state", levelEn: "UI components, routing, and state", iconType: "code" },
      { name: "Figma UI/UX Design", nameEn: "Figma UI/UX Design", level: "Wireframing, desain antarmuka, dan alur UI", levelEn: "Wireframing, UI screens, and user flows", iconType: "figma" },
      { name: "HTML, CSS & Responsif", nameEn: "HTML, CSS & Responsive UI", level: "Tata letak mobile hingga desktop", levelEn: "Mobile-to-desktop responsive layouts", iconType: "layers" },
      { name: "Pemahaman Backend & DB", nameEn: "Backend & DB Comprehension", level: "Dasar Django REST API & PostgreSQL/MySQL", levelEn: "Basic Django REST API & PostgreSQL/MySQL", iconType: "wrench" },
      { name: "Git & GitHub", nameEn: "Git & GitHub", level: "Commit history, branching, dan kolaborasi", levelEn: "Commit tracking, branching, and collaboration", iconType: "git" }
    ]
  },
  {
    title: "Dokumentasi & Analisis Sistem",
    titleEn: "Technical Docs & System Design",
    description: "Penyusunan alur sistem, UML, dokumentasi fitur/API, dan pengolahan dokumen terstruktur.",
    descriptionEn: "System flow modeling, UML diagrams, API/feature documentation, and structured document work.",
    skills: [
      { name: "Flowchart & UML", nameEn: "Flowchart & UML", level: "Use Case, Activity, & perancangan alur sistem", levelEn: "Use Case, Activity, & system flow design", iconType: "layers" },
      { name: "Dokumentasi API & Sistem", nameEn: "API & System Documentation", level: "Bantu dokumentasi API & laporan proyek", levelEn: "Assisting API docs & project documentation", iconType: "chat" },
      { name: "Analisis Kebutuhan", nameEn: "Requirements Analysis", level: "Diskusi klien dan pemetaan alur fitur", levelEn: "Client discussions & feature flow mapping", iconType: "target" },
      { name: "Ms. Word & Ms. Excel", nameEn: "Ms. Word & Ms. Excel", level: "Penyusunan dokumen & olah data terstruktur", levelEn: "Structured document & spreadsheet work", iconType: "check" },
      { name: "Ketelitian & Administrasi", nameEn: "Detail & Administration", level: "Disiplin pencatatan dan keterbacaan info", levelEn: "Organized record-keeping and clarity", iconType: "clock" }
    ]
  },
  {
    title: "Pengujian & Tools Modern",
    titleEn: "Quality Assurance & Tools",
    description: "Pengujian fungsional manual, pencatatan bug, dasar automation, dan pemanfaatan AI.",
    descriptionEn: "Manual functional testing, bug logging, basic automation, and AI-assisted workflows.",
    skills: [
      { name: "Manual Functional Testing", nameEn: "Manual Functional Testing", level: "Pengujian alur form dan fungsi web/mobile", levelEn: "Testing form flows and web/mobile features", iconType: "check" },
      { name: "Dokumentasi Bug", nameEn: "Bug Documentation", level: "Pencatatan temuan isu untuk tim developer", levelEn: "Logging clear defect findings for devs", iconType: "target" },
      { name: "Basic Automation Testing", nameEn: "Basic Automation Testing", level: "Fundamental SQA & pengenalan automation", levelEn: "SQA fundamentals & intro to automation", iconType: "shield" },
      { name: "Postman & DevTools (Dasar)", nameEn: "Postman & DevTools (Basic)", level: "Bantu cek endpoint & inspeksi error browser", levelEn: "Basic endpoint checks & console inspection", iconType: "eye" },
      { name: "AI Tools (Claude AI)", nameEn: "AI Tools (Claude AI)", level: "Pemanfaatan AI agent untuk produktivitas", levelEn: "Using AI agents to support workflows", iconType: "cpu" }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "Juli 2025 - Desember 2025",
    periodEn: "July 2025 - December 2025",
    role: "Frontend Developer Intern",
    roleEn: "Frontend Developer Intern",
    organization: "CV. Indokoding Sukses Makmur",
    location: "Daerah Istimewa Yogyakarta",
    locationEn: "Special Region of Yogyakarta",
    type: "Magang",
    typeEn: "Internship",
    description: "Berperan sebagai Frontend Developer magang yang menangani riset referensi, diskusi klien, desain Figma, hingga implementasi kode antarmuka, serta turut membantu testing manual, pencatatan bug, dan dokumentasi API.",
    descriptionEn: "Worked as a Frontend Developer Intern handling visual research, client discussions, Figma UI design, and frontend coding, while assisting with manual testing, bug logging, and API documentation.",
    achievements: [
      "Mencari referensi desain dan berdiskusi dengan klien untuk memahami kebutuhan aplikasi sebelum perancangan.",
      "Merancang antarmuka di Figma lalu mengimplementasikannya ke kode frontend web (Next.js) dan mobile.",
      "Terbiasa menyusun serta membaca alur sistem menggunakan flowchart dan diagram UML dalam tim.",
      "Membantu pengujian manual setelah implementasi backend, mencatat temuan bug, serta membantu penyusunan dokumentasi API pasca-pengujian.",
      "Berkolaborasi menggunakan GitHub dalam pengelolaan kode dan koordinasi progres proyek."
    ],
    achievementsEn: [
      "Researched design references and discussed requirements directly with client users prior to design.",
      "Designed UI prototypes in Figma and implemented them into responsive web (Next.js) and mobile frontend code.",
      "Used flowcharts and UML diagrams to map and align system workflows with the team.",
      "Assisted with manual testing after backend integration, documented bug reports, and helped prepare post-testing API documentation.",
      "Collaborated via GitHub for code version control and project progress syncs."
    ]
  },
  {
    period: "Januari 2021 - Maret 2021",
    periodEn: "January 2021 - March 2021",
    role: "Receptionist",
    roleEn: "Receptionist",
    organization: "Vinotel Cirebon",
    location: "Cirebon, Jawa Barat",
    locationEn: "Cirebon, West Java",
    type: "Magang",
    typeEn: "Internship",
    description: "Menangani administrasi reservasi, akurasi data transaksi, dan pelayanan kebutuhan tamu dengan standar ketelitian tinggi.",
    descriptionEn: "Managed guest reservations, transaction record accuracy, and customer service adhering to strict operational standards.",
    achievements: [
      "Menjalankan prosedur check-in, check-out, dan input transaksi pembayaran dengan kepatuhan standar sistem hotel.",
      "Memelihara catatan data tamu dan ketersediaan kamar pada sistem operasional dengan ketelitian administrasi.",
      "Merespons kebutuhan dan keluhan tamu secara profesional, mengasah kemampuan komunikasi dan pemecahan masalah.",
      "Berkoordinasi dengan tim operasional lintas divisi untuk memastikan kesiapan kamar dan kelancaran operasional harian."
    ],
    achievementsEn: [
      "Executed check-in/out protocols and entered transaction data with meticulous compliance to hospitality system standards.",
      "Maintained guest database records and real-time room availability logs with high administrative accuracy.",
      "Handled guest inquiries and resolved complaints calmly and professionally, sharpening communication and problem-solving.",
      "Coordinated with housekeeping and management to ensure operational readiness and seamless daily workflows."
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "yureka-word-excel",
    title: "Mengolah Dokumen dengan Ms. Word & Ms. Excel",
    titleEn: "Document Processing with Ms. Word & Ms. Excel",
    issuer: "Yureka Education Center",
    date: "20 November 2026",
    dateEn: "November 20, 2026",
    credentialId: "00175345-YECOOJIWZ3Z5IT",
    image: "/certificates/yureka-word-excel.jpg"
  },
  {
    id: "myskill-automation",
    title: "Automation Testing",
    titleEn: "Automation Testing",
    issuer: "MySkill",
    date: "25 November 2026",
    dateEn: "November 25, 2026",
    credentialId: "MS-20261125-kHLYTpjfuLLGn7RiXX7K",
    image: "/certificates/myskill-automation.jpg"
  },
  {
    id: "myskill-sqa",
    title: "Basic QA Automation",
    titleEn: "Basic QA Automation",
    issuer: "MySkill",
    date: "27 November 2026",
    dateEn: "November 27, 2026",
    credentialId: "MS-20261127-oz7jMkLrbILIEhuWLnQj",
    image: "/certificates/myskill-sqa.jpg"
  },
  {
    id: "myskill-ai-agent",
    title: "AI Agent with Claude AI",
    titleEn: "AI Agent with Claude AI",
    issuer: "MySkill",
    date: "28 November 2026",
    dateEn: "November 28, 2026",
    credentialId: "MS-20261128-fhu1XnqoyW28UjtQnJ1K",
    image: "/certificates/myskill-ai-agent.jpg"
  }
];
