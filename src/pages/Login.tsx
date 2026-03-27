import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

export default function Login() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { user, isAdmin, isMedic } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      if (isAdmin) navigate('/admin');
      else if (isMedic) navigate('/personal');
      else navigate('/patient');
    }
  }, [user, isAdmin, isMedic, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast.success(t('Signed in successfully', 'წარმატებით შეხვედით'));
    } catch (err: any) {
      toast.error(err instanceof Error ? err.message : String(err) || t('Login failed', 'შესვლა ვერ მოხერხდა'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors";

  return (
    <main className="pt-24 min-h-screen flex items-center">
      <div className="container-max px-6 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-3xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-display font-bold text-foreground">{t('Sign In', 'შესვლა')}</h1>
            <p className="text-sm text-muted-foreground">{t('Sign in to your account', 'შედით თქვენს ანგარიშში')}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" placeholder={t('Email', 'ელ-ფოსტა')} value={email} onChange={e => setEmail(e.target.value)} className={inputClass} required />
            <input type="password" placeholder={t('Password', 'პაროლი')} value={password} onChange={e => setPassword(e.target.value)} className={inputClass} required />
            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? t('Signing in...', 'შესვლა...') : t('Sign In', 'შესვლა')}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {t("Don't have an account?", 'არ გაქვთ ანგარიში?')}{' '}
            <Link to="/register" className="text-primary font-medium hover:underline">{t('Register', 'რეგისტრაცია')}</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
