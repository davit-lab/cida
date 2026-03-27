import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { QueryClient } from '@tanstack/react-query';

interface CreateMedicTabProps {
  queryClient: QueryClient;
}

export function CreateMedicTab({ queryClient }: CreateMedicTabProps) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ email: '', password: '', name: '', specialty: '' });
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('create-medic', {
        body: { email: form.email, password: form.password, name: form.name, specialty: form.specialty }
      });
      if (error) throw error;
      toast.success(t('Doctor account created!', 'ექიმის ანგარიში შეიქმნა!'));
      setForm({ email: '', password: '', name: '', specialty: '' });
      queryClient.invalidateQueries({ queryKey: ['team_members'] });
    } catch (err: any) {
      toast.error(err instanceof Error ? err.message : String(err) || t('Failed to create account', 'ანგარიშის შექმნა ვერ მოხერხდა'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-6 max-w-lg">
      <h1 className="text-3xl font-display font-bold text-foreground">{t('Create Doctor Account', 'ექიმის ანგარიშის შექმნა')}</h1>
      <p className="text-muted-foreground text-sm">{t('Only admins can create doctor accounts. The doctor will be able to log in and manage their appointments.', 'მხოლოდ ადმინისტრატორს შეუძლია ექიმის ანგარიშის შექმნა. ექიმი შეძლებს შესვლას და ვიზიტების მართვას.')}</p>

      <form onSubmit={handleCreate} className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <div><label className="text-xs text-muted-foreground">{t('Full Name', 'სახელი და გვარი')}</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputClass} required /></div>
        <div><label className="text-xs text-muted-foreground">{t('Email', 'ელ-ფოსტა')}</label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputClass} required /></div>
        <div><label className="text-xs text-muted-foreground">{t('Password', 'პაროლი')}</label><input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className={inputClass} required minLength={6} /></div>
        <div><label className="text-xs text-muted-foreground">{t('Specialty', 'სპეციალობა')}</label><input value={form.specialty} onChange={e => setForm({...form, specialty: e.target.value})} className={inputClass} /></div>
        <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90 disabled:opacity-50">
          <UserPlus className="w-5 h-5" />
          {loading ? t('Creating...', 'იქმნება...') : t('Create Doctor Account', 'ექიმის ანგარიშის შექმნა')}
        </button>
      </form>
    </div>
  );
}