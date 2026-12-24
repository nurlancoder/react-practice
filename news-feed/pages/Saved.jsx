import { Link } from 'react-router-dom'

const Saved = () => {
  return (
    <div style={{ display: 'flex', maxWidth: '1280px', margin: '0 auto', minHeight: '100vh', width: '100%' }}>
      {/* Sidebar - Desktop Only */}
      <aside className="desktop-sidebar" style={{ width: '256px', borderRight: '1px solid #e2e8f0', padding: '20px' }}>
        <Link to="/" style={{ display: 'block', marginBottom: '20px', fontSize: '24px', fontWeight: 'bold', color: '#e0820c', textDecoration: 'none' }}>
          Gündəm
        </Link>
        <nav>
          <Link to="/" style={{ display: 'block', padding: '12px 16px', borderRadius: '9999px', color: '#1e293b', marginBottom: '4px', textDecoration: 'none', fontWeight: '500' }}>
            Lent
          </Link>
          <Link to="/saved" style={{ display: 'block', padding: '12px 16px', borderRadius: '9999px', color: '#e0820c', backgroundColor: '#fef3c7', marginBottom: '4px', textDecoration: 'none', fontWeight: '500' }}>
            Saxlanılanlar
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content" style={{ flex: 1, maxWidth: '672px', paddingBottom: '64px', width: '100%' }}>
        <header style={{ position: 'sticky', top: 0, backgroundColor: 'white', padding: '16px', borderBottom: '1px solid #e2e8f0', zIndex: 30 }}>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a' }}>Saxlanılanlar</h1>
          <p style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Sonra oxumaq üçün saxladığın xəbərlər</p>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📖</div>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>Saxlanılan xəbər yoxdur</h2>
          <p style={{ fontSize: '14px', color: '#64748b' }}>Xəbərlər saxlamaq üçün əlfin ikonuna bas</p>
        </div>
      </main>

      {/* Right Sidebar - Desktop Only */}
      <aside className="right-sidebar" style={{ width: '320px', padding: '20px' }}>
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Saxlanılanlar</h2>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>
            Sonra oxumaq üçün saxladığın xəbərlər burada toplanır. Hər xəbərin altındakı əlfəcin ikonuna basaraq əlavə et və ya çıxar.
          </p>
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
        <Link to="/" style={{ textDecoration: 'none', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '20px' }}>🏠</span>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Lent</span>
        </Link>
        <Link to="/saved" style={{ textDecoration: 'none', color: '#e0820c', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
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

export default Saved
