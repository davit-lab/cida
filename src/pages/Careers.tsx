import { motion } from 'framer-motion';
import { MapPin, Clock, Briefcase } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useVacancies } from '@/hooks/useData';

export default function Careers() {
  const { t, format } = useLanguage();
  const { vacancies, loading } = useVacancies();

  if (loading) return <div className="min-h-screen pt-32 flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <main className="pt-24">
      <section className="section-padding bg-card">
        <div className="container-max text-center space-y-6">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-display font-bold text-sm uppercase tracking-widest">
            {t('Careers', 'კარიერა')}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight">
            {t('Join Our Team', 'შემოგვიერთდით')}
          </motion.h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max max-w-4xl space-y-6">
          {vacancies.map((vacancy, i) => (
            <motion.div
              key={vacancy.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-border hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-display font-bold text-foreground mb-2">{format(vacancy, 'title')}</h3>
              <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                {vacancy.type && (
                  <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {vacancy.type}</span>
                )}
                {format(vacancy, 'location') && (
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {format(vacancy, 'location')}</span>
                )}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">{format(vacancy, 'description')}</p>
              {format(vacancy, 'requirements') && (
                <div>
                  <h4 className="font-display font-bold text-sm text-foreground mb-2">{t('Requirements', 'მოთხოვნები')}</h4>
                  <p className="text-sm text-muted-foreground">{format(vacancy, 'requirements')}</p>
                </div>
              )}
            </motion.div>
          ))}
          {vacancies.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              {t('No open positions at the moment.', 'ამჟამად ვაკანსიები არ არის.')}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
