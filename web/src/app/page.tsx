import Link from 'next/link'
import { ArrowUpRight, Github, Sparkles } from 'lucide-react'

const pinnedProjects = [
  {
    num: '01',
    category: 'Research · Computational Neuroscience',
    name: 'drosophila-pd-neural-disease',
    language: 'Python',
    image: '/assets/images/projects/drosophila-analysis.webp',
    alt: 'Biểu đồ phân tích thí nghiệm mô phỏng Drosophila trong FlyGym',
    tags: ['Python', 'FlyGym', 'NeuroMechFly', 'MuJoCo'],
    description:
      'Các thí nghiệm gây nhiễu bệnh thần kinh bằng máy tính có ràng buộc bằng chứng đối với chuyển động của ruồi giấm Drosophila trong FlyGym.',
    href: 'https://github.com/TanVi3001/drosophila-pd-neural-disease',
  },
  {
    num: '02',
    category: 'MEV Research · Blockchain Systems',
    name: 'sandwich-verification',
    language: 'Python',
    image: '/assets/images/projects/sandwich-mev.svg',
    alt: 'Minh họa quy trình xác minh giao dịch sandwich và counterfactual trên Ethereum',
    tags: ['Python', 'MEV', 'Ethereum', 'Counterfactuals'],
    description:
      'Offline sandwich verification research: versioned counterfactuals, synthetic fixtures, and read-only Ethereum ingestion.',
    href: 'https://github.com/TanVi3001/sandwich-verification',
  },
  {
    num: '03',
    category: 'Desktop Software · Retail System',
    name: 'SieuThiThongMinh_Java',
    language: 'Java',
    image: '/assets/images/projects/supermarket-dashboard.webp',
    alt: 'Giao diện hệ thống quản trị siêu thị thông minh bằng Java',
    tags: ['Java', 'Desktop App', 'Oracle SQL', 'POS'],
    description:
      'Đề tài "Xây dựng Hệ thống Quản trị Siêu thị Thông Minh" — phần mềm Desktop toàn diện giải quyết bài toán vận hành của mô hình bán lẻ hiện đại.',
    href: 'https://github.com/TanVi3001/SieuThiThongMinh_Java',
  },
  {
    num: '04',
    category: 'Data Engineering · Business Intelligence',
    name: 'DW-OLAP',
    language: 'Jupyter Notebook',
    image: '/assets/images/projects/dw-olap.svg',
    alt: 'Minh họa khối dữ liệu đa chiều Data Warehouse và OLAP',
    tags: ['Jupyter Notebook', 'Data Warehouse', 'OLAP', 'ETL'],
    description:
      'Thiết kế kho dữ liệu (Data Warehouse), xây dựng lược đồ sao và phân tích đa chiều OLAP hỗ trợ ra quyết định kinh doanh.',
    href: 'https://github.com/TanVi3001/DW-OLAP',
  },
  {
    num: '05',
    category: 'Data Analytics · Dashboarding',
    name: 'PBI-Data-Analyst',
    language: 'Power BI',
    image: '/assets/images/projects/pbi-analytics.svg',
    alt: 'Minh họa Power BI Contoso Dashboard và phân tích KPI',
    tags: ['Power BI', 'DAX', 'Data Analysis', 'Contoso'],
    description:
      'Contoso Power BI dashboards and analysis — trực quan hóa KPI doanh thu, lợi nhuận và xu hướng bán lẻ tương tác.',
    href: 'https://github.com/TanVi3001/PBI-Data-Analyst',
  },
  {
    num: '06',
    category: 'Machine Learning · Time Series',
    name: 'cooper_price_prediction_project',
    language: 'Jupyter Notebook',
    image: '/assets/images/projects/copper-forecast.svg',
    alt: 'Biểu đồ dự báo chuỗi thời gian giá đồng',
    tags: ['Jupyter Notebook', 'Time Series', 'Deep Learning', 'Forecasting'],
    description:
      'Dự báo giá đồng (Copper Price Prediction) sử dụng các mô hình chuỗi thời gian và học sâu với quy trình tiền xử lý và đánh giá thực nghiệm.',
    href: 'https://github.com/lancelotviendangkhoa710/cooper_price_prediction_project',
  },
]

const techStack = [
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Oracle', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg' },
  { name: 'GitHub', icon: 'https://skillicons.dev/icons?i=github' },
  { name: 'SolMEV', icon: '/assets/cosmic/solmev-icon.svg' },
  { name: 'SSMS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg' },
  { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
  { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
  { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
  { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
  { name: 'Matplotlib', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
]

function CosmicDivider() {
  return (
    <div className="container cosmic-divider" aria-hidden="true">
      <img src="/assets/cosmic/divider-purple.svg" alt="" width="1200" height="32" />
    </div>
  )
}

export default function Home() {
  return (
    <main id="main-content" className="cosmic-main">
      {/* HERO */}
      <section className="neo-hero container">
        <div className="hero-editorial">
          <p className="hero-kicker cosmic-pill">
            <Sparkles size={13} /> COSMIC NEURAL OBSERVATORY · UIT
          </p>
          <div className="hero-identity">
            <img src="/assets/images/profile.webp" alt="Lê Tấn Vĩ" width="72" height="88" />
            <div>
              <span>Xin chào, mình là</span>
              <strong>@TanVi3001</strong>
            </div>
          </div>
          <h1 className="cosmic-title">
            Lê Tấn Vĩ<span className="brand-period">.</span>
          </h1>
          <p className="hero-role">Deep Learning · Data Analytics · Fly Brain · SolMEV</p>
          <p className="hero-description">
            Sinh viên năm 3 ngành Hệ thống Thông tin tại UIT. Đam mê xây dựng hệ thống AI, phân tích dữ liệu, mô phỏng
            thần kinh ruồi giấm <em>Drosophila</em> và nghiên cứu xác minh MEV.
          </p>
          <div className="hero-links">
            <Link className="neo-button primary" href="/projects/">
              Xem 6 dự án ghim <ArrowUpRight size={18} />
            </Link>
            <a className="neo-button" href="https://github.com/TanVi3001" target="_blank" rel="noopener noreferrer">
              <Github size={17} /> GitHub Profile
            </a>
          </div>
        </div>
        <div className="hero-lab">
          <a
            className="cosmic-hero-stage"
            href="https://github.com/TanVi3001"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Cosmic 3D Neural Observatory — mở GitHub @TanVi3001"
          >
            <img
              src="/assets/cosmic/neural-hero-3d.svg"
              alt="Cosmic 3D Neural Observatory — 3D Neural Network, Solar System & 4 Spiral Galaxies"
              width="1280"
              height="1080"
            />
          </a>
          <p className="hero-footnote">Cosmic 3D Neural Observatory · đồng bộ 1:1 cùng GitHub @TanVi3001</p>
        </div>
      </section>

      <CosmicDivider />

      {/* PINNED PROJECTS (ALL 6 FROM GITHUB) */}
      <section className="home-section container">
        <div className="neo-section-heading">
          <div>
            <p className="mono-label">✦ PINNED REPOSITORIES · 06 PROJECTS</p>
            <h2>Dự án nổi bật trên GitHub</h2>
          </div>
          <Link className="text-link" href="/projects/">
            Xem chi tiết <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="cosmic-project-grid">
          {pinnedProjects.map((p) => (
            <article className="cosmic-card project-tile" key={p.name}>
              <a
                className="project-tile-media"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Mở repository ${p.name}`}
              >
                <img src={p.image} alt={p.alt} loading="lazy" width="800" height="420" />
                <span className="tile-index">{p.num}</span>
                <span className="tile-lang">{p.language}</span>
              </a>
              <div className="project-tile-body">
                <p className="work-category">{p.category}</p>
                <h3>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.name} <ArrowUpRight size={18} />
                  </a>
                </h3>
                <p className="project-tile-desc">{p.description}</p>
                <div className="neo-tags">
                  {p.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CosmicDivider />

      {/* LIVE GITHUB TELEMETRY & 3D CONTRIBUTION SNAKE */}
      <section className="home-section container">
        <div className="neo-section-heading">
          <div>
            <p className="mono-label">✦ LIVE GITHUB TELEMETRY</p>
            <h2>Thống kê &amp; Địa hình Commit 3D</h2>
          </div>
          <a className="text-link" href="https://github.com/TanVi3001" target="_blank" rel="noopener noreferrer">
            Mở GitHub <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="telemetry-grid">
          <img src="/assets/cosmic/github-stats.svg" alt="TanVi3001 GitHub Stats" loading="lazy" />
          <img src="/assets/cosmic/streak-stats.svg" alt="TanVi3001 Contribution Streak" loading="lazy" />
        </div>
        <div className="telemetry-full">
          <img src="/assets/cosmic/top-langs.svg" alt="Top 10 Most Used Languages" loading="lazy" />
        </div>
        <div className="telemetry-full">
          <img src="/assets/cosmic/contribution-snake-3d.svg" alt="3D Isometric Contribution Snake" loading="lazy" />
        </div>
      </section>

      <CosmicDivider />

      {/* ABOUT & FOCUS */}
      <section id="about" className="home-section container">
        <div className="cosmic-card about-cosmic-shell">
          <div className="about-grid">
            <div>
              <p className="mono-label">✦ ABOUT &amp; FOCUS</p>
              <h2>Định hướng học tập &amp; nghiên cứu</h2>
              <p className="about-school">
                Đại học Công nghệ Thông tin
                <br />
                ĐHQG TP.HCM · 2024 — nay
              </p>
              <Link className="text-link" href="/experience/">
                Học tập &amp; nghiên cứu <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="about-copy">
              <p>
                Mình theo hướng <strong>AI, Deep Learning và Data Analytics</strong>, đồng thời xây dựng các hệ thống
                phần mềm, Data Warehouse/OLAP và Power BI Dashboard để hiểu trọn vẹn vòng đời dữ liệu.
              </p>
              <p>
                Hiện tại mình tập trung nghiên cứu mô phỏng bệnh Parkinson trên ruồi giấm <em>Drosophila</em> với
                FlyGym/MuJoCo, các mô hình Time Series &amp; Computer Vision, cùng các hệ thống xác minh MEV /{' '}
                <strong>SolMEV</strong>.
              </p>
              <p className="learning-note">
                <span>Đang đào sâu thêm</span>
                Large Language Models (LLMs), Fly Brain modeling, end-to-end ML pipelines và MLOps deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CosmicDivider />

      {/* TECH STACK (SYNCED WITH GITHUB PROFILE + SOLMEV) */}
      <section className="home-section container">
        <div className="neo-section-heading">
          <div>
            <p className="mono-label">✦ TECH STACK &amp; TOOLS</p>
            <h2>Công nghệ mình sử dụng</h2>
          </div>
          <Link className="text-link" href="/skills/">
            Chi tiết kỹ năng <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="cosmic-card tech-grid-shell">
          <div className="cosmic-tech-grid">
            {techStack.map((item) => (
              <div className="tech-chip" key={item.name}>
                <img src={item.icon} alt={item.name} width="44" height="44" loading="lazy" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CosmicDivider />

      {/* EXPLORE MORE */}
      <section className="container home-notes cosmic-card">
        <div>
          <p className="mono-label">✦ EXPLORE MORE</p>
          <h2>Ngoài các dự án</h2>
          <p>Sách mình đọc, chứng chỉ đã đạt, bộ sưu tập ảnh vũ trụ và lịch học tại UIT.</p>
        </div>
        <div className="notes-links">
          <Link href="/books/">
            Sách <ArrowUpRight size={16} />
          </Link>
          <Link href="/certificates/">
            Chứng chỉ <ArrowUpRight size={16} />
          </Link>
          <Link href="/gallery/">
            Ảnh <ArrowUpRight size={16} />
          </Link>
          <Link href="/schedule/">
            Lịch học <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
