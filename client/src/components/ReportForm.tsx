import { useState, useRef } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Lang, translations, sites, departments } from '../translations';

interface FormData {
  name: string;
  email: string;
  site: string;
  department: string;
  message: string;
  file: File | null;
}

interface Props {
  lang: Lang;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function validate(field: string, value: string | File | null, t: typeof translations['en']['errors']): string {
  if (field === 'email') {
    const v = (value as string) || '';
    if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return t.invalidEmail;
  }
  if (field === 'message') {
    if (!((value as string) || '').trim()) return t.required;
  }
  if (field === 'site') {
    if (!(value as string)) return t.selectLocation;
  }
  if (field === 'file') {
    const f = value instanceof File ? value : null;
    if (f && f.size > MAX_FILE_SIZE) return t.fileTooLarge;
  }
  return '';
}

export default function ReportForm({ lang }: Props) {
  const t = translations[lang];
  const isRTL = lang === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormData>({
    name: '', email: '', site: '', department: '', message: '', file: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);

  const touch = (field: string) => setTouched(prev => new Set(prev).add(field));

  const handleChange = (field: keyof FormData, value: string | File | null) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (touched.has(field)) {
      const err = validate(field, value, t.errors);
      setErrors(prev => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (field: string, value: string | File | null) => {
    touch(field);
    const err = validate(field, value, t.errors);
    setErrors(prev => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fields = ['email', 'message', 'site', 'file'];
    const newErrors: Record<string, string> = {};
    const newTouched = new Set(touched);
    fields.forEach(f => {
      newTouched.add(f);
      const val = f === 'file' ? form.file : form[f as keyof FormData] as string;
      const err = validate(f, val, t.errors);
      if (err) newErrors[f] = err;
    });
    setTouched(newTouched);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('site', form.site);
      fd.append('department', form.department);
      fd.append('message', form.message);
      fd.append('language', lang);
      if (form.file) fd.append('file', form.file);

      await axios.post('/api/reports', fd);

      toast.success(t.success, { position: 'top-center' });
      setForm({ name: '', email: '', site: '', department: '', message: '', file: null });
      setErrors({});
      setTouched(new Set());
    } catch {
      toast.error(t.errorSubmit, { position: 'top-center' });
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    padding: 12,
    border: `1px solid ${errors[field] ? '#ef4444' : '#8C8979'}`,
    borderRadius: 8,
    fontSize: '1rem',
    background: 'white',
    transition: 'border 0.3s ease',
    outline: 'none',
    fontFamily: 'Roboto, sans-serif',
    ...(isRTL ? { direction: 'rtl', textAlign: 'right' as const } : {}),
  });

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 500,
    color: '#293940',
  };

  const errorStyle: React.CSSProperties = {
    color: '#ef4444',
    fontSize: '0.875rem',
    marginTop: '0.5rem',
  };

  return (
    <div id="form" style={{
      background: '#F2F2F2',
      borderRadius: 16,
      padding: 40,
      boxShadow: '0 20px 60px rgba(41,57,64,0.5)',
      marginBottom: 60,
      border: '1px solid rgba(242,178,155,0.2)',
    }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center', color: '#293940' }}>
        {t.form.title}
      </h2>
      <p style={{ textAlign: 'center', color: '#8C8979', marginBottom: '2rem' }}>{t.form.subtitle}</p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={labelStyle}>{t.form.name}</label>
          <input
            type="text"
            value={form.name}
            placeholder={t.form.namePlaceholder}
            onChange={e => handleChange('name', e.target.value)}
            onBlur={e => handleBlur('name', e.target.value)}
            style={inputStyle('name')}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={labelStyle}>{t.form.email}</label>
          <input
            type="email"
            value={form.email}
            placeholder={t.form.emailPlaceholder}
            onChange={e => handleChange('email', e.target.value)}
            onBlur={e => handleBlur('email', e.target.value)}
            style={inputStyle('email')}
          />
          {errors.email && <p style={errorStyle}>{errors.email}</p>}
        </div>

        {/* Department */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={labelStyle}>{t.form.department}</label>
          <select
            value={form.department}
            onChange={e => handleChange('department', e.target.value)}
            onBlur={e => handleBlur('department', e.target.value)}
            style={inputStyle('department')}
          >
            <option value="">{t.form.select}</option>
            {departments[lang].map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        {/* Site */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={labelStyle}>{t.form.location}</label>
          <select
            value={form.site}
            onChange={e => handleChange('site', e.target.value)}
            onBlur={e => handleBlur('site', e.target.value)}
            style={inputStyle('site')}
          >
            <option value="">{t.form.select}</option>
            {sites[lang].map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          {errors.site && <p style={errorStyle}>{errors.site}</p>}
        </div>

        {/* Message */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={labelStyle}>{t.form.message}</label>
          <textarea
            value={form.message}
            rows={6}
            placeholder={t.form.messagePlaceholder}
            onChange={e => handleChange('message', e.target.value)}
            onBlur={e => handleBlur('message', e.target.value)}
            style={{ ...inputStyle('message'), resize: 'vertical' }}
          />
          {errors.message && <p style={errorStyle}>{errors.message}</p>}
        </div>

        {/* File */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={labelStyle}>{t.form.file}</label>
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: 'none' }}
            onChange={e => {
              const file = e.target.files?.[0] ?? null;
              handleChange('file', file);
              touch('file');
            }}
          />
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                padding: '12px 16px',
                background: '#0078D4',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'background 0.2s',
              }}
              onMouseOver={e => (e.currentTarget.style.background = '#005A9E')}
              onMouseOut={e => (e.currentTarget.style.background = '#0078D4')}
            >
              {form.file ? t.form.changeFile : t.form.chooseFile}
            </button>

            {form.file && (
              <>
                <span style={{ fontSize: '0.95rem', color: '#293940', flex: 1, wordBreak: 'break-word' }}>
                  {form.file.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    handleChange('file', null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  style={{
                    padding: '6px 10px',
                    background: 'transparent',
                    color: '#ef4444',
                    border: '1px solid #ef4444',
                    borderRadius: 4,
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={e => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = 'white'; }}
                  onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ef4444'; }}
                >
                  ✕
                </button>
              </>
            )}
          </div>
          <p style={{ color: '#8C8979', fontSize: '0.875rem', marginTop: '0.5rem' }}>{t.form.fileHelp}</p>
          {errors.file && <p style={errorStyle}>{errors.file}</p>}
        </div>

        {/* Submit */}
        <button type="submit" disabled={submitting} className="submit-btn">
          {submitting ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span className="spinner" />
              {t.form.submitting}
            </span>
          ) : (
            t.form.submitBtn
          )}
        </button>
      </form>
    </div>
  );
}
