import { useLanguage } from '@/context/LanguageContext';
import { BookingWithDetails } from '@/hooks/useData';
import type { Tables } from '@/lib/supabase/types';

type Service = Tables<'services'>;
type TeamMember = Tables<'team_members'>;
type Booking = BookingWithDetails;

interface OverviewTabProps {
  bookings: Booking[];
  services: Service[];
  team: TeamMember[];
}

export function OverviewTab({ bookings, services, team }: OverviewTabProps) {
  const { t } = useLanguage();
  const pending = bookings.filter((b) => b.status === 'pending').length;
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-display font-bold text-foreground">{t('Admin Dashboard', 'ადმინ პანელი')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: t('Total Bookings', 'ჯავშნები'), value: bookings.length },
          { label: t('Pending', 'მომლოდინე'), value: pending },
          { label: t('Services', 'სერვისები'), value: services.length },
          { label: t('Team Members', 'გუნდის წევრები'), value: team.length },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl bg-card border border-border">
            <div className="text-3xl font-display font-bold text-foreground">{stat.value}</div>
            <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}