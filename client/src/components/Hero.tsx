import { Lang, translations } from '../translations';

interface HeroProps {
  lang: Lang;
  onScrollToForm: () => void;
}

export default function Hero({ lang, onScrollToForm }: HeroProps) {
  const t = translations[lang].hero;
  const isRTL = lang === 'ar';

  return (
    <section id="home" style={{ marginBottom: 60 }}>
      <div style={{
        width: '100%',
        display: 'flex',
        flexDirection: isRTL ? 'row-reverse' : 'row',
        gap: 24,
        alignItems: 'center',
        padding: 40,
        borderRadius: 12,
        background: 'linear-gradient(90deg, rgba(41,57,64,0.9), rgba(62,81,89,0.7))',
        boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
      }}>
        <div style={{ flex: 1, textAlign: isRTL ? 'right' : 'left' }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 700,
            margin: '0 0 12px 0',
            color: '#F2B29B',
            lineHeight: 1.05,
            textShadow: '2px 2px 6px rgba(0,0,0,0.4)',
          }}>
            {t.title1}<br />{t.title2}
          </h1>
          <p style={{ fontSize: '1.125rem', opacity: 0.95, color: '#F2F2F2', marginBottom: 18 }}>
            {t.subtitle}
          </p>
          <button
            onClick={onScrollToForm}
            style={{
              background: '#F2B29B',
              color: '#293940',
              border: 'none',
              padding: '12px 28px',
              borderRadius: 8,
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseOver={e => (e.currentTarget.style.background = '#e09880')}
            onMouseOut={e => (e.currentTarget.style.background = '#F2B29B')}
          >
            {translations[lang].nav.form}
          </button>
        </div>
      </div>
    </section>
  );
}
