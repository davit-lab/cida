import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
      <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-primary/10 blur-3xl" />
      <div className="container-max px-6 py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                <span className="text-white font-display font-bold text-base">DC</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white leading-none">Dental</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-body font-medium">Clinic</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              {t('Expert dental care for your perfect smile. Modern technology, experienced professionals.', 'ექსპერტული სტომატოლოგიური მოვლა თქვენი იდეალური ღიმილისთვის.')}
            </p>
          </div>

          <div className="space-y-5">
            <h3 className="font-display font-bold text-white">{t('Quick Links', 'ბმულები')}</h3>
            <div className="space-y-3">
              {[
                { to: '/services', label: t('Services', 'სერვისები') },
                { to: '/dentists', label: t('Dentists', 'ექიმები') },
                { to: '/about', label: t('About', 'ჩვენ შესახებ') },
                { to: '/contact', label: t('Contact', 'კონტაქტი') },
                { to: '/careers', label: t('Careers', 'ვაკანსიები') },
              ].map(link => (
                <Link key={link.to} to={link.to} className="block text-sm text-white/50 hover:text-primary transition-colors duration-200">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="font-display font-bold text-white">{t('Contact', 'კონტაქტი')}</h3>
            <div className="space-y-4">
              <a href="tel:+995555123456" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                +995 555 123 456
              </a>
              <a href="mailto:info@dentalclinic.ge" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors group">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                info@dentalclinic.ge
              </a>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                {t('Tbilisi, Chavchavadze Ave. 1', 'თბილისი, ჭავჭავაძის გამზ. 1')}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="font-display font-bold text-white">{t('Working Hours', 'სამუშაო საათები')}</h3>
            <div className="space-y-3">
              {[
                { day: t('Mon – Fri', 'ორშ – პარ'), time: '09:00 – 19:00' },
                { day: t('Saturday', 'შაბათი'), time: '10:00 – 16:00' },
                { day: t('Sunday', 'კვირა'), time: t('Closed', 'დაკეტილი'), closed: true },
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-white/50">{row.day}</span>
                  <span className={row.closed ? 'text-primary font-medium' : 'text-white/70 font-medium'}>{row.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} Dental Clinic. {t('All rights reserved.', 'ყველა უფლება დაცულია.')}
          </p>
          <div className="flex items-center gap-4 text-sm text-white/30">
            <span>Powered by <span className="text-primary">Codezero.ge</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
