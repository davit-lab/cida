import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useServices } from '@/hooks/useData';
import { Clock, ArrowRight } from 'lucide-react';

export default function Services() {
  const { t, format } = useLanguage();
  const { services, loading } = useServices();

  if (loading) return <div className="min-h-screen pt-32 flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <main className="pt-24">
      {/* Header */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/30" />
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl" />
        <div className="container-max text-center space-y-6 relative">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
            {t('Our Services', 'ჩვენი სერვისები')}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight">
            {t('Services &', 'სერვისები და')}{' '}
            <span className="gradient-text">{t('Pricing', 'ფასები')}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('We offer a comprehensive range of dental services at transparent prices.', 'ჩვენ გთავაზობთ სტომატოლოგიური სერვისების სრულ სპექტრს გამჭვირვალე ფასებით.')}
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding">
        <div className="container-max">
          <div className="space-y-4">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/services/${service.id}`}
                  className="card-elevated flex items-center justify-between p-6 md:p-8 group cursor-pointer"
                >
                  <div className="flex items-center gap-6 flex-1 min-w-0">
                    {service.icon_url ? (
                      <img src={service.icon_url} className="w-12 h-12 flex-shrink-0" alt="" />
                    ) : (
                      <div className="w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center" style={{ background: 'var(--gradient-warm)' }}>
                        <span className="text-primary font-display font-bold text-lg">{format(service, 'title').charAt(0)}</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors truncate">
                        {format(service, 'title')}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                        {format(service, 'description')}
                      </p>
                      {service.duration_minutes && (
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" /> {service.duration_minutes} {t('min', 'წთ')}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                    <div className="text-right">
                      {service.price ? (
                        <span className="text-2xl font-display font-bold text-primary">{Number(service.price)}₾</span>
                      ) : service.price_from ? (
                        <span className="text-lg font-display font-bold text-primary">
                          {Number(service.price_from)}₾ — {Number(service.price_to)}₾
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground">{t('Contact us', 'დაგვიკავშირდით')}</span>
                      )}
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {services.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              {t('No services available yet.', 'სერვისები ჯერ არ არის დამატებული.')}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
