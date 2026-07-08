import { Link, useParams } from 'react-router-dom'

const Article = () => {
  const { id } = useParams()
  
  const article = {
    id: 1,
    title: 'Tələbə astronom sirli kosmik siqnalların mənbəyini müəyyən edib',
    author: '@headtopics',
    time: '2 saat əvvəl',
    tags: ['#Elm'],
    content: `Universitet tələbəsi uzun müddət izah edilə bilməyən radio siqnallarının mənbəyini müəyyən edib. Tədqiqat qrupu siqnalların qalaktikadan kənar bir obyektdən gəldiyini təsdiqləyib.

Kəşf kosmik müşahidə metodlarını yenidən nəzərdən keçirməyə səbəb ola bilər. Mütəxəssislər nəticələrin gələcək missiyalar üçün əhəmiyyətli olduğunu bildirir.`,
    comments: 0,
    likes: 1,
    views: 1
  }

  return (
    <main className="article-main" style={{ maxWidth: '672px', margin: '0 auto', minHeight: '100vh', paddingBottom: '80px', width: '100%' }}>
      <header style={{ position: 'sticky', top: 0, backgroundColor: 'white', padding: '14px 16px', borderBottom: '1px solid #e2e8f0', zIndex: 30, display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link to="/" style={{ padding: '10px', borderRadius: '12px', color: '#475569', backgroundColor: 'transparent', textDecoration: 'none', fontSize: '20px' }}>
          ←
        </Link>
        <h1 style={{ fontSize: '16px', fontWeight: 'bold', color: '#0f172a' }}>Xəbər Mətəni</h1>
      </header>

      <article style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', fontSize: '14px', color: '#64748b' }}>
          <span>{article.author}</span>
          <span>·</span>
          <span>{article.time}</span>
        </div>

        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px', color: '#0f172a', lineHeight: 1.2 }}>
          {article.title}
        </h2>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {article.tags.map((tag) => (
            <span key={tag} style={{ fontSize: '13px', color: '#e0820c', backgroundColor: '#fef3c7', padding: '4px 10px', borderRadius: '9999px' }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ fontSize: '17px', lineHeight: 1.6, color: '#334155', marginBottom: '24px' }}>
          {article.content.split('\n\n').map((paragraph, index) => (
            <p key={index} style={{ marginBottom: '16px' }}>{paragraph}</p>
          ))}
        </div>

        <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#e0820c', color: 'white', padding: '10px 20px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', textDecoration: 'none', transition: 'all 0.2s' }}>
          Orijinal Maqələni Oxu
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '8px 0', marginTop: '20px', flexWrap: 'wrap' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', borderRadius: '9999px', fontSize: '14px', color: '#475569', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.2s' }}>
            💬 {article.comments}
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', borderRadius: '9999px', fontSize: '14px', color: '#475569', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.2s' }}>
            ❤️ {article.likes}
          </button>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', borderRadius: '9999px', fontSize: '14px', color: '#475569' }}>
            👁️ {article.views}
          </span>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', borderRadius: '9999px', fontSize: '14px', color: '#475569', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.2s', marginLeft: 'auto' }}>
            📤 Paylaş
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', borderRadius: '9999px', fontSize: '14px', color: '#475569', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.2s' }}>
            🔖
          </button>
        </div>
      </article>

      <section style={{ padding: '20px 16px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '16px', color: '#0f172a' }}>
          Rəylər ({article.comments})
        </h3>
        <div style={{ textAlign: 'center', padding: '32px 0', color: '#64748b', fontSize: '14px' }}>
          Hələ rəy yoxdur. İlk rəyi sen yaz!
        </div>
      </section>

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
        <Link to="/" style={{ textDecoration: 'none', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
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
    </main>
  )
}

export default Article
