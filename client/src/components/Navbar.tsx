import { useState } from 'react';
import { Lang, translations } from '../translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

export default function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang].nav;
  const isRTL = lang === 'ar';

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <nav style={{
      width: '100%',
      background: 'rgba(140, 137, 121, 0.15)',
      borderBottom: '1px solid rgba(242, 178, 155, 0.3)',
      borderRadius: 8,
      marginBottom: 40,
      backdropFilter: 'blur(10px)',
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: 64,
        direction: 'ltr',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src="/logo-bg.png"
            alt="AMIC Logo"
            style={{
              height: 50,
              margin: 0,
              display: 'block',
              border: '1px solid rgba(242,178,155,0.2)',
              borderRadius: 12,
              boxShadow: '0 12px 30px rgba(41,57,64,0.35)',
              background: '#F2F2F2',
            }}
          />
        </div>

        <div className="desktop-nav" style={{ display: 'none', gap: 20 }}>
          <button className="nav-btn" onClick={() => scrollTo('home')}>{t.home}</button>
          <button className="nav-btn" onClick={() => scrollTo('form')}>{t.form}</button>
          <button className="nav-btn" onClick={() => scrollTo('faq')}>{t.faq}</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={onToggleLang}
            style={{
              background: '#8C8979',
              color: '#F2F2F2',
              padding: '6px 12px',
              borderRadius: 4,
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <button
            className="mobile-only"
            onClick={() => setMenuOpen(o => !o)}
            style={{
              color: '#F2F2F2',
              background: 'transparent',
              border: 'none',
              fontSize: 24,
              cursor: 'pointer',
            }}
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="mobile-only"
          style={{
            background: 'rgba(140,137,121,0.15)',
            padding: 20,
            textAlign: 'center',
            borderTop: '1px solid rgba(242,178,155,0.3)',
            direction: 'ltr',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <img src="/logo-bg.png" alt="Logo" style={{ height: 40, borderRadius: 10, background: '#F2F2F2' }} />
          </div>
          {[['home', t.home], ['form', t.form], ['faq', t.faq]].map(([id, label]) => (
            <button
              key={id}
              className="nav-btn"
              onClick={() => scrollTo(id)}
              style={{ display: 'block', width: '100%', textAlign: 'center', margin: '10px 0' }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
