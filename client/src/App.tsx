import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Lang } from './translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ReportForm from './components/ReportForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const isRTL = lang === 'ar';

  const scrollToForm = () => {
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} style={{ minHeight: '100vh' }}>
      <ToastContainer />
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '40px 20px' }}>
        <Navbar lang={lang} onToggleLang={() => setLang(l => l === 'en' ? 'ar' : 'en')} />
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Hero lang={lang} onScrollToForm={scrollToForm} />
          <ReportForm lang={lang} />
          <FAQ lang={lang} />
          <Footer lang={lang} />
        </div>
      </div>
    </div>
  );
}
