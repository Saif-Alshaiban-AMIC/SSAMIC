import { Lang, translations } from '../translations';

export default function FAQ({ lang }: { lang: Lang }) {
  const t = translations[lang].faq;

  return (
    <div id="faq" style={{ marginBottom: 60 }}>
      <h2 style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#F2B29B',
        marginBottom: '2rem',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
      }}>
        {t.title}
      </h2>
      {t.questions.map((faq, i) => (
        <details
          key={i}
          style={{
            background: '#F2F2F2',
            borderRadius: 12,
            padding: 20,
            marginBottom: '1rem',
            border: '1px solid rgba(242,178,155,0.3)',
          }}
        >
          <summary style={{ fontWeight: 600, fontSize: '1.125rem', cursor: 'pointer', color: '#293940' }}>
            {faq.q}
          </summary>
          <p style={{ marginTop: '1rem', color: '#3E5159', lineHeight: 1.6 }}>{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
