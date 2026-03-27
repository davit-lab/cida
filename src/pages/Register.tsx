import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function Register() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error(t('Passwords do not match', 'პაროლები არ ემთხვევა'));
      return;
    }
    if (form.password.length < 6) {
      toast.error(t('Password must be at least 6 characters', 'პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს'));
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: { full_name: form.name, phone: form.phone },
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) throw error;
      toast.success(t('Registration successful! Please check your email to verify your account.', 'რეგისტრაცია წარმატებით დასრულდა! გთხოვთ შეამოწმოთ ელ-ფოსტა ანგარიშის დასადასტურებლად.'));
      navigate('/login');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : String(err) || t('Registration failed', 'რეგისტრაცია ვერ მოხერხდა'));
    } finally {
      setLoading(false);
    }
  };

  const fieldBaseStyles = "w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors";

  return (
    <main className="pt-24 min-h-screen flex items-center">
      <div className="container-max px-6 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-3xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-display font-bold text-foreground">{t('Create Account', 'ანგარიშის შექმნა')}</h1>
            <p className="text-sm text-muted-foreground">{t('Register as a patient', 'დარეგისტრირდით როგორც პაციენტი')}</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <input type="text" placeholder={`${t('Full Name', 'სახელი და გვარი')} *`} value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={fieldBaseStyles} required />
            <input type="email" placeholder={`${t('Email', 'ელ-ფოსტა')} *`} value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={fieldBaseStyles} required />
            <input type="tel" placeholder={t('Phone', 'ტელეფონი')} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={fieldBaseStyles} />
            <input type="password" placeholder={`${t('Password', 'პაროლი')} *`} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className={fieldBaseStyles} required minLength={6} />
            <input type="password" placeholder={`${t('Confirm Password', 'გაიმეორეთ პაროლი')} *`} value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} className={fieldBaseStyles} required />
            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? t('Registering...', 'რეგისტრაცია...') : t('Register', 'რეგისტრაცია')}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {t('Already have an account?', 'უკვე გაქვთ ანგარიში?')}{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">{t('Sign In', 'შესვლა')}</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
