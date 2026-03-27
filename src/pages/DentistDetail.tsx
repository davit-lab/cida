import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTeamMembers } from '@/hooks/useData';

export default function DentistDetail() {
  const { id } = useParams();
  const { t, format } = useLanguage();
  const { team, loading } = useTeamMembers();
  const dentist = team.find(m => m.id === id);

  if (loading) return <div className="min-h-screen pt-32 flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  if (!dentist) return (
    <div className="min-h-screen pt-32 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-display font-bold">{t('Dentist not found', 'ექიმი ვერ მოიძებნა')}</h1>
        <Link to="/dentists" className="text-primary font-display font-bold flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> {t('Back', 'უკან')}
        </Link>
      </div>
    </div>
  );

  return (
    <main className="pt-24">
      <section className="section-padding">
        <div className="container-max">
          <Link to="/dentists" className="inline-flex items-center gap-2 text-primary font-display font-bold text-sm uppercase tracking-widest hover:gap-3 transition-all mb-12">
            <ArrowLeft className="w-4 h-4" /> {t('Back to Team', 'გუნდში დაბრუნება')}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden">
                <img
                  src={dentist.image_url || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600'}
                  className="w-full h-full object-cover"
                  alt={format(dentist, 'name')}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {dentist.email && (
                  <a href={`mailto:${dentist.email}`} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium">{t('Email', 'ელ-ფოსტა')}</span>
                  </a>
                )}
                {dentist.phone && (
                  <a href={`tel:${dentist.phone}`} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium">{t('Call', 'დარეკვა')}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-primary font-display font-bold text-sm uppercase tracking-widest">{format(dentist, 'role')}</span>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight mt-2">
                  {format(dentist, 'name')}
                </h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">{format(dentist, 'bio')}</p>

              {dentist.specialties && dentist.specialties.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-foreground">
                    <Award className="w-5 h-5 text-primary" />
                    <h3 className="font-display font-bold">{t('Specialties', 'სპეციალობები')}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dentist.specialties.map((s, i) => (
                      <span key={i} className="px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {dentist.education && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-foreground">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <h3 className="font-display font-bold">{t('Education', 'განათლება')}</h3>
                  </div>
                  <p className="text-muted-foreground">{dentist.education}</p>
                </div>
              )}

              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90 transition-opacity"
                >
                  {t('Book with this dentist', 'დაჯავშნეთ ამ ექიმთან')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
