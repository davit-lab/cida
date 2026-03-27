import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useTeamMembers } from '@/hooks/useData';

export default function About() {
  const { t } = useLanguage();
  const { team } = useTeamMembers();

  return (
    <main className="pt-24">
      <section className="section-padding bg-card">
        <div className="container-max text-center space-y-6">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-display font-bold text-sm uppercase tracking-widest">
            {t('About Us', 'ჩვენ შესახებ')}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight">
            {t('Our Story', 'ჩვენი ისტორია')}
          </motion.h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
              <h2 className="text-3xl font-display font-bold text-foreground">
                {t('Modern Dental Care You Can Trust', 'თანამედროვე სტომატოლოგიური მოვლა, რომელსაც ენდობით')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  'We are a modern dental clinic dedicated to providing high-quality care in a comfortable environment. Our team of experts uses the latest technology to ensure your smile stays healthy and beautiful.',
                  'ჩვენ ვართ თანამედროვე სტომატოლოგიური კლინიკა, რომელიც ორიენტირებულია მაღალი ხარისხის მომსახურებაზე კომფორტულ გარემოში. ჩვენი ექსპერტთა გუნდი იყენებს უახლეს ტექნოლოგიებს.'
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  'With years of experience and a patient-first approach, we strive to make every visit pleasant and effective. From routine check-ups to complex procedures, we are here for you.',
                  'მრავალწლიანი გამოცდილებით და პაციენტზე ორიენტირებული მიდგომით, ჩვენ ვცდილობთ ყველა ვიზიტი სასიამოვნო და ეფექტური გავხადოთ.'
                )}
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="aspect-[4/3] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
                  className="w-full h-full object-cover"
                  alt="Dental clinic"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-primary">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '15+', label: t('Years Experience', 'წლიანი გამოცდილება') },
              { num: `${team.length || 10}+`, label: t('Specialists', 'სპეციალისტი') },
              { num: '5000+', label: t('Happy Patients', 'კმაყოფილი პაციენტი') },
              { num: '20+', label: t('Services', 'სერვისი') },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">{stat.num}</div>
                <div className="text-sm text-primary-foreground/70 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
