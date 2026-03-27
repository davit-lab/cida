import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, XCircle, FileText, Bell, User, Image } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import type { Tables, Json } from '@/lib/supabase/types';

type BookingWithServiceAndMedic = Tables<'bookings'> & { services: Tables<'services'> | null; team_members: Tables<'team_members'> | null; };
type Booking = Tables<'bookings'>;
type PatientRecord = Tables<'patient_records'>;

export default function PatientDashboard() {
  const { user, loading: authLoading, roles } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'bookings' | 'records' | 'xrays' | 'notifications'>('bookings'); // Default to 'bookings'
  const [bookings, setBookings] = useState<BookingWithServiceAndMedic[]>([]);
  const [records, setRecords] = useState<PatientRecord[]>([]);
  const [xrays, setXrays] = useState<Tables<'xray_images'>[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate('/login');
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      setLoading(true);
      const [bookingsRes, recordsRes, xraysRes] = await Promise.all([ 
        // Explicitly type the select query to match BookingWithServiceAndMedic
        // The `services` and `team_members` are joined, so their types are included.
        // Supabase types generator usually creates `Tables<'bookings'> & { services: Tables<'services'> | null; team_members: Tables<'team_members'> | null; }`
        supabase.from('bookings').select('*, services(title_ka, title_en), team_members(name_ka, name_en)').eq('client_user_id', user.id).order('booking_date', { ascending: false }),
        supabase.from('patient_records').select('*').eq('patient_user_id', user.id).order('record_date', { ascending: false }),
        supabase.from('xray_images').select('*').eq('patient_user_id', user.id).order('created_at', { ascending: false }),
      ]);
      setBookings(bookingsRes.data || []);
      setRecords(recordsRes.data || []);
      setXrays(xraysRes.data || []); // Ensure xrays are typed correctly
      setLoading(false);
    };
    fetchData();
  }, [user]);

  if (authLoading || loading) return <div className="min-h-screen flex items-center justify-center pt-16"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  
  const statusColors = useMemo(() => ({
    pending: 'bg-amber-500/10 text-amber-600',
    confirmed: 'bg-primary/10 text-primary',
    completed: 'bg-emerald-500/10 text-emerald-600',
    cancelled: 'bg-destructive/10 text-destructive',
  }), []);

  const statusLabels = useMemo(() => ({
    pending: t('Pending', 'მომლოდინე'),
    confirmed: t('Confirmed', 'დადასტურებული'),
    completed: t('Completed', 'დასრულებული'),
    cancelled: t('Cancelled', 'გაუქმებული'),
  }), [t]);

  const upcomingBookings = bookings.filter(b => b.status !== 'completed' && b.status !== 'cancelled');
  const pastBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');
  
  const notifications = useMemo(() => bookings.map(b => ({
    id: b.id,
    date: b.updated_at,
    message: b.status === 'confirmed'
      ? t(`Your appointment on ${b.booking_date} at ${b.booking_time} has been confirmed`, `თქვენი ვიზიტი ${b.booking_date} ${b.booking_time}-ზე დადასტურებულია`)
      : b.status === 'completed'
      ? t(`Your appointment on ${b.booking_date} has been completed`, `თქვენი ვიზიტი ${b.booking_date}-ზე დასრულებულია`)
      : b.status === 'cancelled'
      ? t(`Your appointment on ${b.booking_date} has been cancelled`, `თქვენი ვიზიტი ${b.booking_date}-ზე გაუქმებულია`)
      : t(`Your appointment on ${b.booking_date} at ${b.booking_time} is pending`, `თქვენი ვიზიტი ${b.booking_date} ${b.booking_time}-ზე მომლოდინეა`),
    status: b.status,
  })), [bookings, t]);

  const tabs = [
    { id: 'bookings' as const, icon: Calendar, label: t('My Appointments', 'ჩემი ვიზიტები') },
    { id: 'records' as const, icon: FileText, label: t('Medical Records', 'სამედიცინო ჩანაწერები') },
    { id: 'xrays' as const, icon: Image, label: t('X-Rays', 'რენტგენი'), count: xrays.length },
    { id: 'notifications' as const, icon: Bell, label: t('Notifications', 'შეტყობინებები'), count: notifications.length },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container-max px-6 py-8 max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <User className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              {t('Welcome', 'მოგესალმებით')}, {user?.user_metadata?.full_name || user?.email}
            </h1>
            <p className="text-sm text-muted-foreground">{t('Manage your appointments and medical records', 'მართეთ თქვენი ვიზიტები და სამედიცინო ჩანაწერები')}</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border pb-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-xl transition-colors relative ${
                activeTab === tab.id
                  ? 'bg-card text-primary border border-border border-b-card -mb-px'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {'count' in tab && tab.count > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary text-primary-foreground text-xs">{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-8">
            {upcomingBookings.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-display font-bold text-foreground">{t('Upcoming', 'მომავალი')}</h2>
                {upcomingBookings.map(b => (
                  <motion.div key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-5 rounded-2xl bg-card border border-border space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span className="font-medium text-foreground">{b.booking_date}</span>
                          <Clock className="w-4 h-4 text-muted-foreground ml-2" />
                          <span className="text-muted-foreground">{b.booking_time}</span>
                        </div>
                        {b.services && <div className="text-sm text-muted-foreground">{b.services.title_ka}</div>}
                        {b.team_members && <div className="text-sm text-muted-foreground">{t('Doctor', 'ექიმი')}: {b.team_members.name_ka}</div>}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[b.status] || ''}`}>
                        {statusLabels[b.status] || b.status}
                      </span>
                    </div>
                    {b.notes && <div className="text-sm text-muted-foreground border-t border-border pt-2">{b.notes}</div>}
                  </motion.div>
                ))}
              </div>
            )}

            {pastBookings.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-display font-bold text-foreground">{t('Past', 'წარსული')}</h2>
                {pastBookings.map(b => (
                  <div key={b.id} className="p-4 rounded-2xl bg-card border border-border opacity-70">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{b.booking_date} {b.booking_time}</span>
                        </div>
                        {b.services && <div className="text-sm text-muted-foreground">{b.services.title_ka}</div>}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[b.status] || ''}`}>
                        {statusLabels[b.status] || b.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {bookings.length === 0 && (
              <div className="text-center py-16 space-y-4">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">{t('No appointments yet', 'ვიზიტები ჯერ არ გაქვთ')}</p>
                <a href="/#/contact" className="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90">
                  {t('Book Appointment', 'დაჯავშნეთ ვიზიტი')}
                </a>
              </div>
            )}
          </div>
        )}

        {/* Records */}
        {activeTab === 'records' && (
          <div className="space-y-4">
            {records.length === 0 ? (
              <div className="text-center py-16">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t('No medical records yet', 'სამედიცინო ჩანაწერები ჯერ არ არის')}</p>
              </div>
            ) : records.map(r => (
              <div key={r.id} className="p-5 rounded-2xl bg-card border border-border space-y-2">
                <div className="flex justify-between items-start">
                  <div className="font-medium text-foreground">{r.diagnosis || t('No diagnosis', 'დიაგნოზი არ არის')}</div>
                  <span className="text-sm text-muted-foreground">{r.record_date}</span>
                </div>
                {r.treatment && <div className="text-sm text-muted-foreground">{t('Treatment', 'მკურნალობა')}: {r.treatment}</div>}
                {r.notes && <div className="text-sm text-muted-foreground">{r.notes}</div>}
                {r.prescriptions && r.prescriptions.length > 0 && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">{t('Prescriptions', 'რეცეპტები')}: </span>
                    {r.prescriptions.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* X-Rays */}
        {activeTab === 'xrays' && (
          <div className="space-y-4">
            {xrays.length === 0 ? (
              <div className="text-center py-16">
                <Image className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t('No X-ray images yet', 'რენტგენის სურათები ჯერ არ არის')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {xrays.map(xray => (
                  <div key={xray.id} className="rounded-2xl bg-card border border-border overflow-hidden">
                    <img src={xray.file_url} alt={xray.description || xray.file_name} className="w-full h-56 object-cover bg-muted" />
                    <div className="p-4 space-y-2">
                      {xray.description && <div className="font-medium text-foreground text-sm">{xray.description}</div>}
                      <div className="text-xs text-muted-foreground">{xray.file_name}</div>
                      <div className="text-xs text-muted-foreground">{new Date(xray.created_at).toLocaleDateString('ka-GE')}</div>
                      <a href={xray.file_url} target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-primary hover:underline">
                        {t('View full size', 'სრულად ნახვა')}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Notifications */}
        {activeTab === 'notifications' && (
          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="text-center py-16">
                <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">{t('No notifications', 'შეტყობინებები არ არის')}</p>
              </div>
            ) : notifications.map(n => (
              <div key={n.id} className="p-4 rounded-2xl bg-card border border-border flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  n.status === 'confirmed' ? 'bg-primary' : n.status === 'completed' ? 'bg-emerald-500' : n.status === 'cancelled' ? 'bg-destructive' : 'bg-amber-500'
                }`} />
                <div className="space-y-1">
                  <p className="text-sm text-foreground">{n.message}</p>
                  <p className="text-xs text-muted-foreground">{new Date(n.date).toLocaleDateString('ka-GE')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
