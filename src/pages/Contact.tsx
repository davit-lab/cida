import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useServices, useTeamMembers } from '@/hooks/useData';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function Contact() {
  const { t, format } = useLanguage();
  const { services } = useServices();
  const { team } = useTeamMembers();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: null as string | null, medic: null as string | null, date: '', time: '', notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error(t('Please fill required fields', 'გთხოვთ შეავსოთ სავალდებულო ველები'));
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.from('bookings').insert({
        client_name: form.name,
        client_phone: form.phone,
        client_email: form.email || null,
        client_user_id: user?.id || null,
        service_id: form.service || null,
        medic_id: form.medic || null,
        booking_date: form.date,
        booking_time: form.time,
        notes: form.notes || null,
      });
      if (error) throw error;
      toast.success(t('Appointment booked successfully!', 'ვიზიტი წარმატებით დაიჯავშნა!'));
      setForm({ name: '', phone: '', email: '', service: null, medic: null, date: '', time: '', notes: '' });
    } catch (err) {
      toast.error(t('Failed to book appointment', 'ვიზიტის დაჯავშნა ვერ მოხერხდა'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors";

  return (
    <main className="pt-24">
      <section className="section-padding bg-card">
        <div className="container-max text-center space-y-6">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-display font-bold text-sm uppercase tracking-widest">
            {t('Contact Us', 'კონტაქტი')}
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-foreground tracking-tight">
            {t('Book Your Visit', 'დაჯავშნეთ ვიზიტი')}
          </motion.h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold text-foreground">{t('Get in Touch', 'დაგვიკავშირდით')}</h2>
              <div className="space-y-4">
                <a href="tel:+995555123456" className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">{t('Phone', 'ტელეფონი')}</div>
                    <div className="font-medium text-foreground">+995 555 123 456</div>
                  </div>
                </a>
                <a href="mailto:info@dentalclinic.ge" className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">{t('Email', 'ელ-ფოსტა')}</div>
                    <div className="font-medium text-foreground">info@dentalclinic.ge</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground">{t('Address', 'მისამართი')}</div>
                    <div className="font-medium text-foreground">{t('Tbilisi, Chavchavadze Ave. 1', 'თბილისი, ჭავჭავაძის გამზ. 1')}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-3xl p-8 space-y-6">
                <h2 className="text-2xl font-display font-bold text-foreground">{t('Book an Appointment', 'დაჯავშნეთ ვიზიტი')}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder={`${t('Full Name', 'სახელი და გვარი')} *`} value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputClass} required />
                  <input type="tel" placeholder={`${t('Phone', 'ტელეფონი')} *`} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputClass} required />
                </div>
                
                <input type="email" placeholder={t('Email (optional)', 'ელ-ფოსტა (არასავალდებულო)')} value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputClass} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} className={inputClass}>
                    <option value="">{t('Select Service', 'აირჩიეთ სერვისი')}</option>
                    {services.map(s => (
                      <option key={s.id} value={s.id}>{format(s, 'title')}</option>
                    ))}
                  </select>
                  <select value={form.medic} onChange={e => setForm({...form, medic: e.target.value})} className={inputClass}>
                    <option value="">{t('Select Dentist', 'აირჩიეთ ექიმი')}</option>
                    {team.map(m => (
                      <option key={m.id} value={m.id}>{format(m, 'name')}</option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className={inputClass} required />
                  <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className={inputClass} required />
                </div>
                
                <textarea placeholder={t('Notes (optional)', 'შენიშვნები (არასავალდებულო)')} rows={3} value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className={inputClass} />
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                  {loading ? t('Booking...', 'იჯავშნება...') : t('Book Appointment', 'ვიზიტის დაჯავშნა')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
