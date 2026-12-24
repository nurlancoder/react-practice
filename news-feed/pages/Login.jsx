import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9', padding: '20px', width: '100%' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '40px', width: '100%', maxWidth: '400px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a', marginBottom: '8px' }}>Daxil ol</h1>
          <p style={{ fontSize: '14px', color: '#64748b' }}>Hesabınıza daxil olun</p>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>
              Email
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>
              Parol
            </label>
            <input
              type="password"
              placeholder="••••••••"
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <button
            type="submit"
            style={{ backgroundColor: '#e0820c', color: 'white', padding: '14px', borderRadius: '12px', fontSize: '16px', fontWeight: 'bold', marginTop: '8px', cursor: 'pointer', border: 'none', transition: 'all 0.2s' }}
          >
            Daxil ol
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
          Hesabın yoxdur?{' '}
          <Link to="/login" style={{ color: '#e0820c', fontWeight: '600', textDecoration: 'none' }}>
            Qeydiyyatdan keç
          </Link>
        </div>

        <Link
          to="/"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '32px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#475569', fontSize: '14px', fontWeight: '500', textDecoration: 'none', transition: 'all 0.2s' }}
        >
          ← Lentə qayıt
        </Link>
      </div>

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
        <Link to="/login" style={{ textDecoration: 'none', color: '#e0820c', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '20px' }}>👤</span>
          <span style={{ fontSize: '12px', fontWeight: '500' }}>Profil</span>
        </Link>
      </nav>
    </div>
  )
}

export default Login
