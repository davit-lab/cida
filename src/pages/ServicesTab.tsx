import { useState } from 'react';
import { Plus, Edit, Trash2, Save } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import type { Tables } from '@/lib/supabase/types';
import { toast } from 'sonner';
import { QueryClient } from '@tanstack/react-query';

type Service = Tables<'services'>;

interface ServicesTabProps {
  services: Service[];
  queryClient: QueryClient;
}

export function ServicesTab({ services, queryClient }: ServicesTabProps) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState<Service | 'new' | null>(null);
  const [form, setForm] = useState({ title_ka: '', title_en: '', description_ka: '', description_en: '', price: '', price_from: '', price_to: '', duration_minutes: '', sort_order: '0' });

  const startEdit = (s?: Service) => {
    if (s && typeof s !== 'string') {
      setForm({ title_ka: s.title_ka, title_en: s.title_en, description_ka: s.description_ka || '', description_en: s.description_en || '', price: s.price?.toString() || '', price_from: s.price_from?.toString() || '', price_to: s.price_to?.toString() || '', duration_minutes: s.duration_minutes?.toString() || '', sort_order: s.sort_order?.toString() || '0' });
      setEditing(s);
    } else {
      setForm({ title_ka: '', title_en: '', description_ka: '', description_en: '', price: '', price_from: '', price_to: '', duration_minutes: '', sort_order: '0' });
      setEditing('new');
    }
  };

  const save = async () => {
    const data: any = {
      title_ka: form.title_ka, title_en: form.title_en,
      description_ka: form.description_ka, description_en: form.description_en,
      price: form.price ? parseFloat(form.price) : null,
      price_from: form.price_from ? parseFloat(form.price_from) : null,
      price_to: form.price_to ? parseFloat(form.price_to) : null,
      duration_minutes: form.duration_minutes ? parseInt(form.duration_minutes) : null,
      sort_order: parseInt(form.sort_order) || 0,
    };
    let error: Error | null = null;
    if (editing === 'new') {
      ({ error } = await supabase.from('services').insert(data));
    } else if (editing) {
      ({ error } = await supabase.from('services').update(data).eq('id', editing.id));
    }
    if (error) toast.error(error.message);
    else { toast.success(t('Saved', 'შენახულია')); setEditing(null); queryClient.invalidateQueries({ queryKey: ['services'] }); }
  };

  const remove = async (id: string) => {
    if (!confirm(t('Delete this service?', 'წავშალოთ ეს სერვისი?'))) return;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) toast.error(error.message);
    else { toast.success(t('Deleted', 'წაიშალა')); queryClient.invalidateQueries({ queryKey: ['services'] }); }
  };

  const inputClass = "w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-foreground">{t('Services & Prices', 'სერვისები და ფასები')}</h1>
        <button onClick={() => startEdit()} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90">
          <Plus className="w-4 h-4" /> {t('Add Service', 'სერვისის დამატება')}
        </button>
      </div>

      {editing && (
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <h3 className="font-display font-bold text-foreground">{editing === 'new' ? t('New Service', 'ახალი სერვისი') : t('Edit Service', 'სერვისის რედაქტირება')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="text-xs text-muted-foreground">{t('Title (KA)', 'სათაური (ქარ)')}</label><input value={form.title_ka} onChange={e => setForm({...form, title_ka: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Title (EN)', 'სათაური (EN)')}</label><input value={form.title_en} onChange={e => setForm({...form, title_en: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Description (KA)', 'აღწერა (ქარ)')}</label><textarea value={form.description_ka} onChange={e => setForm({...form, description_ka: e.target.value})} className={inputClass} rows={2} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Description (EN)', 'აღწერა (EN)')}</label><textarea value={form.description_en} onChange={e => setForm({...form, description_en: e.target.value})} className={inputClass} rows={2} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Fixed Price (₾)', 'ფიქსირებული ფასი (₾)')}</label><input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className={inputClass} /></div>
            <div className="grid grid-cols-2 gap-2">
              <div><label className="text-xs text-muted-foreground">{t('Price From', 'ფასი დან')}</label><input type="number" value={form.price_from} onChange={e => setForm({...form, price_from: e.target.value})} className={inputClass} /></div>
              <div><label className="text-xs text-muted-foreground">{t('Price To', 'ფასი მდე')}</label><input type="number" value={form.price_to} onChange={e => setForm({...form, price_to: e.target.value})} className={inputClass} /></div>
            </div>
            <div><label className="text-xs text-muted-foreground">{t('Duration (min)', 'ხანგრძლივობა (წთ)')}</label><input type="number" value={form.duration_minutes} onChange={e => setForm({...form, duration_minutes: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Sort Order', 'რიგითობა')}</label><input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: e.target.value})} className={inputClass} /></div>
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium text-sm"><Save className="w-4 h-4" /> {t('Save', 'შენახვა')}</button>
            <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-muted text-foreground text-sm">{t('Cancel', 'გაუქმება')}</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {services.map((s) => (
          <div key={s.id} className="flex items-center justify-between p-5 rounded-xl bg-card border border-border">
            <div>
              <div className="font-medium text-foreground">{s.title_ka}</div>
              <div className="text-sm text-muted-foreground">{s.title_en}</div>
              <div className="text-sm text-primary font-bold mt-1">
                {s.price ? `${Number(s.price)}₾` : s.price_from ? `${Number(s.price_from)}₾ - ${Number(s.price_to)}₾` : t('No price', 'ფასი არ არის')}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(s)} className="p-2 rounded-lg hover:bg-muted transition-colors"><Edit className="w-4 h-4 text-muted-foreground" /></button>
              <button onClick={() => remove(s.id)} className="p-2 rounded-lg hover:bg-destructive/10 transition-colors"><Trash2 className="w-4 h-4 text-destructive" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}