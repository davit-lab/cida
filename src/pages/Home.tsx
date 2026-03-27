import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Award, Users, Sparkles, Heart, Star } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useServices, useTeamMembers } from '@/hooks/useData';

export default function Home() {
  const { t, format } = useLanguage();
  const { services } = useServices();
  const { team } = useTeamMembers();

  const featuresList = [
    { icon: Shield, title: t('Bespoke Technology', 'თანამედროვე აპარატურა'), desc: t('Precision diagnostics utilizing the latest clinical hardware.', 'უახლესი ტექნოლოგია ზუსტი დიაგნოსტიკისა და მკურნალობისთვის.') },
    { icon: Clock, title: t('Fluid Scheduling', 'მოქნილი გრაფიკი'), desc: t('Seamless booking designed around your lifestyle.', 'დაჯავშნეთ ვიზიტი თქვენთვის მოსახერხებელ დროს.') },
    { icon: Award, title: t('Master Clinicians', 'ექსპერტთა გუნდი'), desc: t('World-class professionals dedicated to your health.', 'მაღალკვალიფიციური პროფესიონალები მრავალწლიანი გამოცდილებით.') },
    { icon: Heart, title: t('Patient-First Ethos', 'პაციენტზე ზრუნვა'), desc: t('Care plans tailored to your unique biological profile.', 'ინდივიდუალური მკურნალობის გეგმა ყველა პაციენტისთვის.') },
  ];

  const actionButtonStyles = "px-8 py-4 rounded-full font-bold transition-all shadow-xl";
  const secondaryButtonStyles = "px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-bold hover:border-primary transition-all";

  return (
    <main className="overflow-x-hidden">
      {/* Modern Asymmetric Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0 bg-[#f8fafc]">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 clip-path-hero hidden lg:block" />
        </div>

        <div className="container-max relative z-10 px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  {t('Next-Gen Dental Care', 'უახლესი სტომატოლოგია')}
                </div>
                <h1 className="text-6xl lg:text-8xl font-display font-black text-slate-900 leading-[0.9] tracking-tighter">
                  DENTAL<br />
                  <span className="text-primary italic">PRECISION.</span>
                </h1>
              </motion.div>

              <p className="text-xl text-slate-600 max-w-xl font-light leading-relaxed">
                {t('Revolutionizing your dental experience with AI-driven diagnostics and master craftsmanship.', 'სტომატოლოგიური გამოცდილების რევოლუცია AI დიაგნოსტიკითა და ოსტატობით.')}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/contact" className={`${actionButtonStyles} bg-slate-900 text-white hover:bg-primary hover:shadow-primary/20`}>
                  {t('Get Started', 'დაიწყეთ')}
                </Link>
                <Link to="/services" className={secondaryButtonStyles}>
                  {t('View Catalog', 'კატალოგი')}
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-5 relative">
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
                   <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Modern clinic" />
                </div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary rounded-full z-0 flex items-center justify-center text-white font-bold text-center leading-tight p-4 transform rotate-12">
                  {t('Est. 2009', '2009 წლიდან')}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-card relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-accent/50 blur-3xl" />
        <div className="container-max relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuresList.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card-elevated p-8 group"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110" style={{ background: 'var(--gradient-warm)' }}>
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      {services.length > 0 && (
        <section className="section-padding relative">
          <div className="container-max space-y-16">
            <div className="text-center space-y-5">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium"
              >
                {t('Our Services', 'ჩვენი სერვისები')}
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight text-balance"
              >
                {t('Comprehensive Dental', 'სრული სტომატოლოგიური')}<br/>
                <span className="gradient-text">{t('Care Solutions', 'მოვლის გადაწყვეტა')}</span>
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to={`/services/${service.id}`}
                    className="card-elevated block p-8 group cursor-pointer"
                  >
                    {service.icon_url && <img src={service.icon_url} className="w-12 h-12 mb-5" alt="" />}
                    <h3 className="font-display font-bold text-lg text-foreground mb-3 group-hover:text-primary transition-colors">
                      {format(service, 'title')}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {format(service, 'description')}
                    </p>
                    {(service.price || service.price_from) && (
                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <span className="text-primary font-display font-bold text-xl">
                          {service.price ? `${service.price}₾` : `${service.price_from}₾ – ${service.price_to}₾`}
                        </span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Link to="/services" className="inline-flex items-center gap-2 text-primary font-display font-bold text-lg hover:gap-3 transition-all">
                {t('View All Services', 'ყველა სერვისი')} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Team Preview */}
      {team.length > 0 && (
        <section className="section-padding bg-card relative overflow-hidden">
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="container-max space-y-16 relative">
            <div className="text-center space-y-5">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium"
              >
                {t('Our Team', 'ჩვენი გუნდი')}
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-display font-bold text-foreground tracking-tight"
              >
                {t('Meet the', 'გაიცანით')}{' '}
                <span className="gradient-text">{t('Experts', 'ექსპერტები')}</span>
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.slice(0, 4).map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/dentists/${member.id}`} className="block group">
                    <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-5 shadow-lg">
                      <img
                        src={member.image_url || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        alt={format(member, 'name')}
                      />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                      {format(member, 'name')}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{format(member, 'role')}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <div className="rounded-[2rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
            <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight text-balance">
                {t('Ready to Book', 'მზად ხართ')}{' '}
                <span className="gradient-text">{t('Your Visit?', 'ვიზიტის დასაჯავშნად?')}</span>
              </h2>
              <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
                {t('Schedule your appointment today and take the first step towards a healthier, more beautiful smile.', 'დაჯავშნეთ ვიზიტი დღესვე და გადადგით პირველი ნაბიჯი ჯანსაღი ღიმილისკენ.')}
              </p>
              <Link
                to="/contact"
                className="btn-primary !bg-white !text-foreground hover:!shadow-xl"
              >
                {t('Book Now', 'დაჯავშნე ახლა')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
