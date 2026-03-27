import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Calendar, Users, Stethoscope, FileText, Settings,
  Clock, CheckCircle, XCircle, AlertCircle, ChevronRight, Menu, X, Upload, Image
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useBookings, usePatientRecords, BookingWithDetails } from '@/hooks/useData';
import { supabase } from '@/lib/supabase/client';
import type { Tables } from '@/lib/supabase/types';
import { toast } from 'sonner';

type Booking = BookingWithDetails;
type PatientRecord = Tables<'patient_records'>;
type XrayImage = Tables<'xray_images'>;

export default function MedicDashboard() {
  const { user, isMedic, loading: authLoading, profile } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'patients' | 'records' | 'xrays'>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [teamMemberId, setTeamMemberId] = useState<string | null>(null);

  // Find the team_member linked to this user
  useEffect(() => {
    if (!user) return;
    supabase.from('team_members').select('id').eq('user_id', user.id).single()
      .then(({ data }) => { if (data) setTeamMemberId(data.id); });
  }, [user]);

  const { bookings, refetch: refetchBookings } = useBookings(teamMemberId || undefined);
  const { records } = usePatientRecords(teamMemberId || undefined);

  useEffect(() => {
    if (!authLoading && !isMedic) navigate('/login');
  }, [authLoading, isMedic, navigate]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  const updateBookingStatus = useCallback(async (id: string, status: string) => {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id);
    if (error) toast.error(t('Failed to update', 'განახლება ვერ მოხერხდა'));
    else { toast.success(t('Updated', 'განახლდა')); refetchBookings(); }
  }, [t, refetchBookings]);

  const tabs = [
    { id: 'overview' as const, icon: LayoutDashboard, label: t('Overview', 'მიმოხილვა') },
    { id: 'appointments' as const, icon: Calendar, label: t('Appointments', 'ვიზიტები') },
    { id: 'patients' as const, icon: Users, label: t('Patients', 'პაციენტები') },
    { id: 'records' as const, icon: FileText, label: t('Records', 'ჩანაწერები') },
    { id: 'xrays' as const, icon: Image, label: t('X-Rays', 'რენტგენი') },
  ];

  const statusBadge = useCallback((status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-brand-warning/10 text-brand-warning',
      confirmed: 'bg-primary/10 text-primary',
      completed: 'bg-brand-success/10 text-brand-success',
      cancelled: 'bg-destructive/10 text-destructive',
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || 'bg-muted text-muted-foreground'}`}>{status}</span>;
  }, []);

  const sidebarItemStyles = useCallback((isActive: boolean) => 
    `w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
      isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    }`, []);

  return (
    <div className="min-h-screen bg-background flex pt-16">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 72 }}
        className="bg-card border-r border-border flex flex-col sticky top-16 h-[calc(100vh-4rem)] z-20"
      >
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-primary" />
              <span className="font-display font-bold text-foreground">{t('Doctor Panel', 'ექიმის პანელი')}</span>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-muted transition-colors">
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={sidebarItemStyles(activeTab === tab.id)}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{tab.label}</span>}
            </button>
          ))}
        </nav>

        {sidebarOpen && profile && (
          <div className="p-4 border-t border-border">
            <div className="text-sm font-medium text-foreground">{profile.full_name}</div>
            <div className="text-xs text-muted-foreground">{profile.email}</div>
          </div>
        )}
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {activeTab === 'overview' && (
          <>
          <div className="space-y-8">
            <h1 className="text-3xl font-display font-bold text-foreground">
              {t('Welcome back', 'მოგესალმებით')}, {profile?.full_name}
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[ // These stats are now passed to OverviewTab
                { label: t("Today's Appointments", 'დღევანდელი ვიზიტები'), value: bookings.filter(b => b.booking_date === new Date().toISOString().split('T')[0]).length, icon: Calendar, color: 'text-primary' },
                { label: t('Pending', 'მომლოდინე'), value: bookings.filter(b => b.status === 'pending').length, icon: Clock, color: 'text-brand-warning' },
                { label: t('Completed', 'დასრულებული'), value: bookings.filter(b => b.status === 'completed').length, icon: CheckCircle, color: 'text-brand-success' },
                { label: t('Total Records', 'ჩანაწერები'), value: records.length, icon: FileText, color: 'text-primary' },
              ].map((stat, i) => (
                <div key={i} className="p-6 rounded-2xl bg-card border border-border">
                  <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
                  <div className="text-3xl font-display font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Today's appointments */}
            <div className="space-y-4">
              <h2 className="text-xl font-display font-bold text-foreground">{t("Today's Schedule", 'დღევანდელი გრაფიკი')}</h2>
              {bookings.filter(b => b.booking_date === new Date().toISOString().split('T')[0]).length === 0 ? (
                <p className="text-muted-foreground p-4">{t('No appointments today', 'დღეს ვიზიტები არ არის')}</p>
              ) : (
                <div className="space-y-2">
                  {bookings.filter(b => b.booking_date === new Date().toISOString().split('T')[0]).map(booking => (
                    <div key={booking.id} className="flex items-center justify-between p-4 rounded-xl bg-card border border-border">
                      <div>
                        <div className="font-medium text-foreground">{booking.client_name}</div>
                        <div className="text-sm text-muted-foreground">{booking.booking_time} • {booking.services?.title_ka || ''}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {statusBadge(booking.status)}
                        {booking.status === 'pending' && (
                          <>
                            <button onClick={() => updateBookingStatus(booking.id, 'confirmed')} className="p-2 rounded-lg bg-brand-success/10 text-brand-success hover:bg-brand-success/20 transition-colors">
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button onClick={() => updateBookingStatus(booking.id, 'cancelled')} className="p-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        {booking.status === 'confirmed' && (
                          <button onClick={() => updateBookingStatus(booking.id, 'completed')} className="p-2 rounded-lg bg-brand-success/10 text-brand-success hover:bg-brand-success/20 transition-colors">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          </>
        )}

        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-foreground">{t('All Appointments', 'ყველა ვიზიტი')}</h1>
            <div className="space-y-2">
              {bookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between p-5 rounded-xl bg-card border border-border">
                  <div className="space-y-1">
                    <div className="font-medium text-foreground">{booking.client_name}</div>
                    <div className="text-sm text-muted-foreground">
                      {booking.booking_date} • {booking.booking_time}
                      {booking.services?.title_ka && ` • ${booking.services.title_ka}`}
                    </div>
                    {booking.client_phone && <div className="text-xs text-muted-foreground">{booking.client_phone}</div>}
                  </div>
                  <div className="flex items-center gap-2">
                    {statusBadge(booking.status)}
                    {booking.status === 'pending' && (
                      <>
                        <button onClick={() => updateBookingStatus(booking.id, 'confirmed')} className="p-2 rounded-lg bg-brand-success/10 text-brand-success hover:bg-brand-success/20"><CheckCircle className="w-4 h-4" /></button>
                        <button onClick={() => updateBookingStatus(booking.id, 'cancelled')} className="p-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"><XCircle className="w-4 h-4" /></button>
                      </>
                    )}
                    {booking.status === 'confirmed' && (
                      <button onClick={() => updateBookingStatus(booking.id, 'completed')} className="p-2 rounded-lg bg-brand-success/10 text-brand-success hover:bg-brand-success/20"><CheckCircle className="w-4 h-4" /></button>
                    )}
                  </div>
                </div>
              ))}
              {bookings.length === 0 && <p className="text-muted-foreground p-4">{t('No appointments', 'ვიზიტები არ არის')}</p>}
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-foreground">{t('Patients', 'პაციენტები')}</h1>
            <div className="space-y-2">
              {Array.from(new Set(bookings.map(b => b.client_name))).map(name => {
                const patientBookings = bookings.filter(b => b.client_name === name);
                return (
                  <div key={name} className="p-5 rounded-xl bg-card border border-border">
                    <div className="font-medium text-foreground">{name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {patientBookings.length} {t('appointments', 'ვიზიტი')} • {patientBookings[0]?.client_phone}
                    </div>
                  </div>
                );
              })}
              {bookings.length === 0 && <p className="text-muted-foreground p-4">{t('No patients yet', 'პაციენტები ჯერ არ არის')}</p>}
            </div>
          </div>
        )}

        {activeTab === 'records' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-foreground">{t('Medical Records', 'სამედიცინო ჩანაწერები')}</h1>
            <div className="space-y-2">
              {records.map(record => (
                <div key={record.id} className="p-5 rounded-xl bg-card border border-border space-y-2">
                  <div className="flex justify-between">
                    <div className="font-medium text-foreground">{record.diagnosis || t('No diagnosis', 'დიაგნოზი არ არის')}</div>
                    <div className="text-sm text-muted-foreground">{record.record_date}</div>
                  </div>
                  {record.treatment && <div className="text-sm text-muted-foreground">{t('Treatment', 'მკურნალობა')}: {record.treatment}</div>}
                  {record.notes && <div className="text-sm text-muted-foreground">{record.notes}</div>}
                </div>
              ))}
              {records.length === 0 && <p className="text-muted-foreground p-4">{t('No records yet', 'ჩანაწერები ჯერ არ არის')}</p>}
            </div>
          </div>
        )}

        {activeTab === 'xrays' && (
          <XrayTab teamMemberId={teamMemberId} bookings={bookings} />
        )}
      </main>
    </div>
  );
}

// --- X-Ray Tab ---
function XrayTab({ teamMemberId, bookings }: { teamMemberId: string | null; bookings: BookingWithDetails[] }) {
  const { t } = useLanguage();
  const [xrays, setXrays] = useState<XrayImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);

  // Get unique patients from bookings
  const patients = useMemo(() => {
    const uniquePatients = new Map<string, { id: string; name: string }>();
    bookings.forEach(b => {
      if (b.client_user_id && !uniquePatients.has(b.client_user_id)) {
        uniquePatients.set(b.client_user_id, { id: b.client_user_id, name: b.client_name });
      }
    });
    return Array.from(uniquePatients.values());
  }, [bookings]);

  const fetchXrays = async () => {
    const { data } = await supabase.from('xray_images').select('*').order('created_at', { ascending: false });
    setXrays(data || []);
  };

  useEffect(() => { fetchXrays(); }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !selectedPatient || !teamMemberId) {
      toast.error(t('Please select a patient and file', 'გთხოვთ აირჩიოთ პაციენტი და ფაილი'));
      return;
    }
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `${teamMemberId}/${selectedPatient}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage.from('xrays').upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from('xrays').getPublicUrl(filePath);

      const { error: dbError } = await supabase.from('xray_images').insert({
        medic_id: teamMemberId,
        patient_user_id: selectedPatient,
        file_url: publicUrl,
        file_name: file.name,
        description: description || null,
      });
      if (dbError) throw dbError;

      toast.success(t('X-ray uploaded and sent to patient', 'რენტგენი აიტვირთა და გაეგზავნა პაციენტს'));
      setFile(null);
      setDescription('');
      setSelectedPatient(''); // Reset selected patient after successful upload
      fetchXrays();
    } catch (err: any) {
      toast.error(err.message || t('Upload failed', 'ატვირთვა ვერ მოხერხდა'));
    } finally {
      setUploading(false);
    }
  };

  const deleteXray = async (id: string, fileUrl: string) => {
    if (!confirm(t('Delete this X-ray?', 'წავშალოთ ეს რენტგენი?'))) return;
    // Extract path from URL
    const urlParts = fileUrl.split('/xrays/').filter(Boolean); // Filter out empty strings
    if (urlParts[1]) {
      await supabase.storage.from('xrays').remove([urlParts[1]]);
    }
    await supabase.from('xray_images').delete().eq('id', id);
    toast.success(t('Deleted', 'წაიშალა'));
    fetchXrays();
  };

  const medicInputStyles = "w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow";

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display font-bold text-foreground">{t('X-Ray Images', 'რენტგენის სურათები')}</h1>

      {/* Upload Form */}
      <form onSubmit={handleUpload} className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <h3 className="font-display font-bold text-foreground">{t('Upload & Send X-Ray', 'რენტგენის ატვირთვა და გაგზავნა')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground">{t('Patient', 'პაციენტი')} *</label>
            <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)} className={medicInputStyles} required>
              <option value="">{t('Select patient', 'აირჩიეთ პაციენტი')}</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">{t('Description', 'აღწერა')}</label>
            <input value={description} onChange={e => setDescription(e.target.value)} className={medicInputStyles} placeholder={t('e.g. Upper jaw panoramic', 'მაგ. ზედა ყბის პანორამული')} />
          </div>
        </div>
        <div>
          <label className="text-xs text-muted-foreground">{t('X-Ray Image', 'რენტგენის სურათი')} *</label>
          <div className="mt-1">
            <label className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors">
              <Upload className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{file ? file.name : t('Choose file...', 'აირჩიეთ ფაილი...')}</span>
              <input type="file" accept="image/*" className="hidden" onChange={e => setFile(e.target.files?.[0] || null)} />
            </label>
          </div>
        </div>
        <button type="submit" disabled={uploading} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90 disabled:opacity-50">
          <Upload className="w-4 h-4" />
          {uploading ? t('Uploading...', 'იტვირთება...') : t('Upload & Send', 'ატვირთვა და გაგზავნა')}
        </button>
      </form>

      {/* Existing X-Rays */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-foreground">{t('Sent X-Rays', 'გაგზავნილი რენტგენები')}</h3>
        {xrays.length === 0 ? (
          <p className="text-muted-foreground p-4">{t('No X-rays uploaded yet', 'რენტგენები ჯერ არ აიტვირთა')}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {xrays.map(xray => (
              <div key={xray.id} className="group relative rounded-3xl bg-white border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="aspect-square bg-slate-100 overflow-hidden">
                  <img src={xray.file_url} alt={xray.description} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="p-5">
                  <div className="font-bold text-slate-900 text-sm truncate">{xray.file_name}</div>
                  {xray.description && <div className="text-xs text-muted-foreground">{xray.description}</div>}
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{new Date(xray.created_at).toLocaleDateString('ka-GE')}</span>
                    <a href={xray.file_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">{t('View full', 'სრულად ნახვა')}</a>
                  </div>
                </div>
                <button onClick={() => deleteXray(xray.id, xray.file_url)} className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <XCircle className="w-4 h-4 text-destructive" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
