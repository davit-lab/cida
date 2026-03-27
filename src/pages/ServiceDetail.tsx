import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useServices } from '@/hooks/useData';

export default function ServiceDetail() {
  const { id } = useParams();
  const { t, format } = useLanguage();
  const { services, loading } = useServices();
  const service = services.find(s => s.id === id);

  if (loading) return <div className="min-h-screen pt-32 flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  if (!service) return (
    <div className="min-h-screen pt-32 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-display font-bold">{t('Service not found', 'სერვისი ვერ მოიძებნა')}</h1>
        <Link to="/services" className="text-primary font-display font-bold flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> {t('Back to Services', 'სერვისებზე დაბრუნება')}
        </Link>
      </div>
    </div>
  );

  return (
    <main className="pt-24">
      <section className="section-padding">
        <div className="container-max max-w-4xl space-y-8">
          <Link to="/services" className="inline-flex items-center gap-2 text-primary font-display font-bold text-sm uppercase tracking-widest hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" /> {t('Back', 'უკან')}
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight">
                  {format(service, 'title')}
                </h1>
                {service.duration_minutes && (
                  <div className="flex items-center gap-2 mt-3 text-muted-foreground">
                    <Clock className="w-4 h-4" /> {service.duration_minutes} {t('minutes', 'წუთი')}
                  </div>
                )}
              </div>
              {(service.price || service.price_from) && (
                <div className="text-right flex-shrink-0">
                  {service.price ? (
                    <span className="text-3xl font-display font-bold text-primary">{Number(service.price)}₾</span>
                  ) : (
                    <span className="text-2xl font-display font-bold text-primary">
                      {Number(service.price_from)}₾ — {Number(service.price_to)}₾
                    </span>
                  )}
                </div>
              )}
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {format(service, 'long_description') || format(service, 'description')}
            </p>

            <div className="pt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90 transition-opacity"
              >
                {t('Book This Service', 'ამ სერვისის დაჯავშნა')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
