import { Calendar } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { BookingWithDetails } from '@/hooks/useData';

type Booking = BookingWithDetails;

interface BookingsTabProps {
  bookings: Booking[];
}

export function BookingsTab({ bookings }: BookingsTabProps) {
  const { t } = useLanguage();
  const queryClient = useQueryClient();

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id);
    if (error) toast.error('Error');
    else { toast.success(t('Updated', 'განახლდა')); queryClient.invalidateQueries({ queryKey: ['bookings'] }); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display font-bold text-foreground">{t('All Bookings', 'ყველა ჯავშანი')}</h1>
      <div className="space-y-2">
        {bookings.map((b) => (
          <div key={b.id} className="flex items-center justify-between p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div>
              <div className="font-bold text-slate-900">{b.client_name} <span className="font-normal text-slate-400 mx-2">|</span> {b.client_phone}</div>
              <div className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                <Calendar className="w-3 h-3" /> {b.booking_date} {b.booking_time}
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="font-medium text-primary">{b.services?.title_ka || ''}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={b.status}
                onChange={e => updateStatus(b.id, e.target.value)}
                className="px-4 py-2 rounded-xl bg-slate-50 border-none text-xs font-bold uppercase tracking-wider text-slate-600 focus:ring-2 focus:ring-primary/20"
              >
                <option value="pending">{t('Pending', 'მომლოდინე')}</option>
                <option value="confirmed">{t('Confirmed', 'დადასტურებული')}</option>
                <option value="completed">{t('Completed', 'დასრულებული')}</option>
                <option value="cancelled">{t('Cancelled', 'გაუქმებული')}</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}