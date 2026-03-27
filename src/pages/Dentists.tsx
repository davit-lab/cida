import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useTeamMembers } from '@/hooks/useData';

export default function Dentists() {
  const { t, format } = useLanguage();
  const { team, loading } = useTeamMembers();

  if (loading) return <div className="min-h-screen pt-32 flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  // Group by department
  const departments = Array.from(new Set(team.map(m => format(m, 'department') || t('General', 'ზოგადი'))));

  return (
    <main className="pt-24">
      <section className="section-padding bg-card">
        <div className="container-max text-center space-y-6">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-display font-bold text-sm uppercase tracking-widest">
            {t('Our Team', 'ჩვენი გუნდი')}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight">
            {t('Meet the Experts', 'გაიცანით ექსპერტები')}
          </motion.h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max space-y-16">
          {departments.map(dept => (
            <div key={dept} className="space-y-8">
              <div className="flex items-center gap-6">
                <h2 className="text-2xl font-display font-bold text-foreground">{dept}</h2>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {team.filter(m => (format(m, 'department') || t('General', 'ზოგადი')) === dept).map((member, i) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Link to={`/dentists/${member.id}`} className="block group">
                      <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-muted">
                        <img
                          src={member.image_url || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          alt={format(member, 'name')}
                        />
                      </div>
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {format(member, 'name')}
                      </h3>
                      <p className="text-sm text-muted-foreground">{format(member, 'role')}</p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
          {team.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              {t('Team members coming soon.', 'გუნდის წევრები მალე დაემატება.')}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
