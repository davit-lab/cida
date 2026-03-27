import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Calendar, Settings, Users, Briefcase, X, Menu, DollarSign, UserPlus, Shield
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useServices, useTeamMembers, useVacancies, useBookings, BookingWithDetails } from '@/hooks/useData';
import type { Tables } from '@/lib/supabase/types';
import { useQueryClient } from '@tanstack/react-query';

import { OverviewTab } from '@/components/admin/OverviewTab';
import { BookingsTab } from '@/components/admin/BookingsTab';
import { ServicesTab } from '@/components/admin/ServicesTab';
import { TeamTab } from '@/components/admin/TeamTab';
import { VacanciesTab } from '@/components/admin/VacanciesTab';
import { CreateMedicTab } from '@/components/admin/CreateMedicTab';
import { SettingsTab } from '@/components/admin/SettingsTab';

type Service = Tables<'services'>;
type TeamMember = Tables<'team_members'>;
type Vacancy = Tables<'vacancies'>;
type Booking = BookingWithDetails;

type Tab = 'overview' | 'bookings' | 'services' | 'team' | 'vacancies' | 'medics' | 'settings';

export default function AdminDashboard() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const { services } = useServices();
  const { team } = useTeamMembers();
  const { vacancies } = useVacancies();
  const { bookings } = useBookings();

  useEffect(() => {
    if (!authLoading && !isAdmin) navigate('/login');
  }, [authLoading, isAdmin, navigate]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  const tabs = [
    { id: 'overview' as const, icon: LayoutDashboard, label: t('Overview', 'მიმოხილვა') },
    { id: 'bookings' as const, icon: Calendar, label: t('Bookings', 'ჯავშნები') },
    { id: 'services' as const, icon: DollarSign, label: t('Services & Prices', 'სერვისები და ფასები') },
    { id: 'team' as const, icon: Users, label: t('Team', 'გუნდი') },
    { id: 'vacancies' as const, icon: Briefcase, label: t('Vacancies', 'ვაკანსიები') },
    { id: 'medics' as const, icon: UserPlus, label: t('Create Doctor', 'ექიმის შექმნა') },
    { id: 'settings' as const, icon: Settings, label: t('Settings', 'პარამეტრები') },
  ];

  return (
    <div className="min-h-screen bg-background flex pt-16">
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 72 }}
        className="bg-card border-r border-border flex flex-col sticky top-16 h-[calc(100vh-4rem)] z-20"
      >
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-display font-bold text-foreground">{t('Admin Panel', 'ადმინ პანელი')}</span>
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
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === tab.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{tab.label}</span>}
            </button>
          ))}
        </nav>
      </motion.aside>

      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {activeTab === 'overview' && <OverviewTab bookings={bookings} services={services} team={team} />}
        {activeTab === 'bookings' && <BookingsTab bookings={bookings} />}
        {activeTab === 'services' && <ServicesTab services={services} queryClient={queryClient} />}
        {activeTab === 'team' && <TeamTab team={team} queryClient={queryClient} />}
        {activeTab === 'vacancies' && <VacanciesTab vacancies={vacancies} queryClient={queryClient} />}
        {activeTab === 'medics' && <CreateMedicTab queryClient={queryClient} />}
        {activeTab === 'settings' && <SettingsTab />}
      </main>
    </div>
  );
}
