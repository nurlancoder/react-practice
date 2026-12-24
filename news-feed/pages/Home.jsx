import { Link } from 'react-router-dom'

const Home = () => {
  const articles = [
    {
      id: 1,
      title: 'Tələbə astronom sirli kosmik siqnalların mənbəyini müəyyən edib',
      excerpt: 'Universitet tələbəsi uzun müddət izah edilə bilməyən radio siqnallarının mənbəyini tapıb.',
      author: '@headtopics',
      time: '2 saat əvvəl',
      tags: ['#Elm']
    },
    {
      id: 2,
      title: 'Claude Code artıq səhvlərimdən öyrənir və qurğum özü işləyir',
      excerpt: 'AI kod köməkçisi gündəlik iş axınını necə dəyişir — real təcrübə əsasında.',
      author: '@xda-developers',
      time: '5 saat əvvəl',
      tags: ['#claude code']
    },
    {
      id: 3,
      title: 'Qlobal iqtisadiyyat 2026-cı ildə gözlənilməz artım göstərir',
      excerpt: 'Analitiklər inflyasiya təzyiqinə baxmayaraq əsas bazarlarda dayanıqlı böyümə proqnozlaşdırır.',
      author: '@reuters',
      time: '1 gün əvvəl',
      tags: ['#İqtisadiyyat', '#Biznes']
    }
  ]

  const categories = [
    { id: 'all', name: 'Hamısı' },
    { id: 'ai', name: 'Süni İntellekt' },
    { id: 'tech', name: 'Texnologiya' },
    { id: 'science', name: 'Elm' },
    { id: 'sports', name: 'İdman' },
    { id: 'economy', name: 'İqtisadiyyat' }
  ]

  return (
    <div style={{ display: 'flex', maxWidth: '1280px', margin: '0 auto', minHeight: '100vh', width: '100%' }}>
      {/* Left Sidebar - Desktop Only */}
      <aside className="desktop-sidebar" style={{ width: '256px', borderRight: '1px solid #e2e8f0', padding: '20px' }}>
        <Link to="/" style={{ display: 'block', marginBottom: '20px', fontSize: '24px', fontWeight: 'bold', color: '#e0820c', textDecoration: 'none' }}>
          Gündəm
        </Link>
        <nav>
          <Link to="/" style={{ display: 'block', padding: '12px 16px', borderRadius: '9999px', color: '#1e293b', marginBottom: '4px', textDecoration: 'none', fontWeight: '500' }}>
            Lent
          </Link>
          <Link to="/saved" style={{ display: 'block', padding: '12px 16px', borderRadius: '9999px', color: '#1e293b', textDecoration: 'none', fontWeight: '500' }}>
            Saxlanılanlar
          </Link>
        </nav>
        <div style={{ marginTop: 'auto' }}>
          <Link to="/login" style={{ display: 'block', backgroundColor: '#1e293b', color: 'white', padding: '12px 16px', borderRadius: '9999px', textAlign: 'center', fontWeight: 'bold', textDecoration: 'none' }}>
            Daxil ol / Qeydiyyat
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" style={{ flex: 1, maxWidth: '672px', paddingBottom: '64px', width: '100%' }}>
        <header style={{ position: 'sticky', top: 0, backgroundColor: 'white', padding: '16px', borderBottom: '1px solid #e2e8f0', zIndex: 30 }}>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' }}>Lent</h1>
          <nav style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {categories.map((cat) => (
              <button key={cat.id} style={{ padding: '6px 14px', borderRadius: '9999px', backgroundColor: '#f1f5f9', color: '#1e293b', fontSize: '14px', fontWeight: '500', whiteSpace: 'nowrap', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}>
                {cat.name}
              </button>
            ))}
          </nav>
        </header>

        <div>
          {articles.map((article) => (
            <article key={article.id} style={{ padding: '16px', borderBottom: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', fontSize: '14px', color: '#64748b' }}>
                <span>{article.author}</span>
                <span>·</span>
                <span>{article.time}</span>
              </div>
              <Link to={`/article/${article.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#0f172a', lineHeight: 1.4 }}>
                  {article.title}
                </h2>
                <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.5, marginBottom: '8px' }}>
                  {article.excerpt}
                </p>
              </Link>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {article.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: '13px', color: '#e0820c', fontWeight: '500' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Right Sidebar - Desktop Only */}
      <aside className="right-sidebar" style={{ width: '320px', padding: '20px' }}>
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Axtarış</h2>
          <input type="text" placeholder="Xəbər axtar..." style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' }} />
        </div>
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mövzular</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {categories.map((cat) => (
              <button key={cat.id} style={{ padding: '6px 12px', borderRadius: '9999px', backgroundColor: '#f1f5f9', color: '#1e293b', fontSize: '13px', fontWeight: '500', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav" style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '20px 16px',
        backgroundColor: 'white',
        borderTop: '1px solid #e2e8f0',
        zIndex: 40
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#e0820c', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '20px' }}>🏠</span>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Lent</span>
        </Link>
        <Link to="/saved" style={{ textDecoration: 'none', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '20px' }}>🔖</span>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Saxlanılanlar</span>
        </Link>
        <Link to="/login" style={{ textDecoration: 'none', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '20px' }}>👤</span>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Profil</span>
        </Link>
      </nav>
    </div>
  )
}

export default Home
