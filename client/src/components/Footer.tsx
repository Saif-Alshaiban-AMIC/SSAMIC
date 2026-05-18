import { Lang, translations } from '../translations';

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <div style={{
      textAlign: 'center',
      color: '#F2F2F2',
      paddingTop: 40,
      borderTop: '1px solid rgba(242,178,155,0.3)',
    }}>
      <p style={{ opacity: 0.9 }}>{translations[lang].footer}</p>
    </div>
  );
}
