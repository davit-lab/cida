import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Globe, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { user, isAdmin, isMedic, signOut } = useAuth();
  const location = useLocation();

  const links = [
    { to: '/', label: t('Home', 'მთავარი') },
    { to: '/services', label: t('Services', 'სერვისები') },
    { to: '/dentists', label: t('Dentists', 'ექიმები') },
    { to: '/about', label: t('About', 'ჩვენ შესახებ') },
    { to: '/careers', label: t('Careers', 'ვაკანსიები') },
    { to: '/contact', label: t('Contact', 'კონტაქტი') },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="glass-card mx-4 mt-3 rounded-2xl">
        <div className="flex items-center justify-between h-16 px-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105" style={{ background: 'var(--gradient-primary)' }}>
              <span className="text-primary-foreground font-display font-bold text-base">DC</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-lg text-foreground leading-none">Dental</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-body font-medium">Clinic</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(link.to) 
                    ? 'text-primary bg-accent' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === 'ka' ? 'en' : 'ka')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <Globe className="w-4 h-4" />
              <span className="font-medium">{language === 'ka' ? 'EN' : 'ქარ'}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-1.5">
                {isAdmin && (
                  <Link to="/admin" className="px-3 py-2 rounded-xl text-sm font-medium text-primary hover:bg-accent transition-all">
                    {t('Admin', 'ადმინი')}
                  </Link>
                )}
                {isMedic && (
                  <Link to="/personal" className="px-3 py-2 rounded-xl text-sm font-medium text-primary hover:bg-accent transition-all">
                    {t('Dashboard', 'პანელი')}
                  </Link>
                )}
                {!isAdmin && !isMedic && (
                  <Link to="/patient" className="px-3 py-2 rounded-xl text-sm font-medium text-primary hover:bg-accent transition-all">
                    {t('My Account', 'ჩემი ანგარიში')}
                  </Link>
                )}
                <button onClick={signOut} className="px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all">
                  {t('Sign Out', 'გასვლა')}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link to="/login" className="px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all">
                  {t('Sign In', 'შესვლა')}
                </Link>
                <Link to="/register" className="btn-primary !px-5 !py-2.5 !text-sm !rounded-xl">
                  <User className="w-4 h-4" />
                  {t('Register', 'რეგისტრაცია')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-xl hover:bg-muted/50 transition-colors">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden glass-card mx-4 mt-2 rounded-2xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.to) ? 'bg-accent text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-border flex flex-wrap items-center gap-2">
                <button onClick={() => setLanguage(language === 'ka' ? 'en' : 'ka')} className="px-4 py-2 rounded-xl text-sm text-muted-foreground hover:bg-muted/50">
                  <Globe className="w-4 h-4 inline mr-1" /> {language === 'ka' ? 'EN' : 'ქარ'}
                </button>
                {user ? (
                  <>
                    {isAdmin && <Link to="/admin" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-primary font-medium">{t('Admin', 'ადმინი')}</Link>}
                    {isMedic && <Link to="/personal" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-primary font-medium">{t('Dashboard', 'პანელი')}</Link>}
                    {!isAdmin && !isMedic && <Link to="/patient" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-primary font-medium">{t('My Account', 'ჩემი ანგარიში')}</Link>}
                    <button onClick={signOut} className="px-4 py-2 text-sm text-muted-foreground">{t('Sign Out', 'გასვლა')}</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-muted-foreground">{t('Sign In', 'შესვლა')}</Link>
                    <Link to="/register" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                      {t('Register', 'რეგისტრაცია')}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
