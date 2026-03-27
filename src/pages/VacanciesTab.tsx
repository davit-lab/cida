import { useState } from 'react';
import { Plus, Edit, Trash2, Save } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import type { Tables } from '@/lib/supabase/types';
import { toast } from 'sonner';
import { QueryClient } from '@tanstack/react-query';

type Vacancy = Tables<'vacancies'>;

interface VacanciesTabProps {
  vacancies: Vacancy[];
  queryClient: QueryClient;
}

export function VacanciesTab({ vacancies, queryClient }: VacanciesTabProps) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState<Vacancy | 'new' | null>(null);
  const [form, setForm] = useState({ title_ka: '', title_en: '', description_ka: '', description_en: '', requirements_ka: '', requirements_en: '', location_ka: '', location_en: '', type: 'full-time' });

  const startEdit = (v?: Vacancy) => {
    if (v && typeof v !== 'string') {
      setForm({ title_ka: v.title_ka, title_en: v.title_en, description_ka: v.description_ka || '', description_en: v.description_en || '', requirements_ka: v.requirements_ka || '', requirements_en: v.requirements_en || '', location_ka: v.location_ka || '', location_en: v.location_en || '', type: v.type || 'full-time' });
      setEditing(v);
    } else {
      setForm({ title_ka: '', title_en: '', description_ka: '', description_en: '', requirements_ka: '', requirements_en: '', location_ka: '', location_en: '', type: 'full-time' });
      setEditing('new');
    }
  };

  const save = async () => {
    let error;
    if (editing === 'new') {
      ({ error } = await supabase.from('vacancies').insert(form));
    } else if (editing) {
      ({ error } = await supabase.from('vacancies').update(form).eq('id', editing.id));
    }
    if (error) toast.error(error.message);
    else { toast.success(t('Saved', 'შენახულია')); setEditing(null); queryClient.invalidateQueries({ queryKey: ['vacancies'] }); }
  };

  const remove = async (id: string) => {
    if (!confirm(t('Delete?', 'წავშალოთ?'))) return;
    const { error } = await supabase.from('vacancies').delete().eq('id', id);
    if (error) toast.error(error.message);
    else { toast.success(t('Deleted', 'წაიშალა')); queryClient.invalidateQueries({ queryKey: ['vacancies'] }); }
  };

  const inputClass = "w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-foreground">{t('Vacancies', 'ვაკანსიები')}</h1>
        <button onClick={() => startEdit()} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium text-sm"><Plus className="w-4 h-4" /> {t('Add', 'დამატება')}</button>
      </div>

      {editing && (
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="text-xs text-muted-foreground">{t('Title (KA)', 'სათაური (ქარ)')}</label><input value={form.title_ka} onChange={e => setForm({...form, title_ka: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Title (EN)', 'სათაური (EN)')}</label><input value={form.title_en} onChange={e => setForm({...form, title_en: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Description (KA)', 'აღწერა (ქარ)')}</label><textarea value={form.description_ka} onChange={e => setForm({...form, description_ka: e.target.value})} className={inputClass} rows={3} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Description (EN)', 'აღწერა (EN)')}</label><textarea value={form.description_en} onChange={e => setForm({...form, description_en: e.target.value})} className={inputClass} rows={3} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Location (KA)', 'ლოკაცია (ქარ)')}</label><input value={form.location_ka} onChange={e => setForm({...form, location_ka: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Type', 'ტიპი')}</label><select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className={inputClass}><option value="full-time">Full-time</option><option value="part-time">Part-time</option></select></div>
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium text-sm"><Save className="w-4 h-4" /> {t('Save', 'შენახვა')}</button>
            <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-muted text-foreground text-sm">{t('Cancel', 'გაუქმება')}</button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {vacancies.map((v) => (
          <div key={v.id} className="flex items-center justify-between p-5 rounded-xl bg-card border border-border">
            <div>
              <div className="font-medium text-foreground">{v.title_ka}</div>
              <div className="text-sm text-muted-foreground">{v.type} • {v.location_ka}</div>
            </div>
            <div className="flex gap-1">
              <button onClick={() => startEdit(v)} className="p-2 rounded-lg hover:bg-muted"><Edit className="w-4 h-4 text-muted-foreground" /></button>
              <button onClick={() => remove(v.id)} className="p-2 rounded-lg hover:bg-destructive/10"><Trash2 className="w-4 h-4 text-destructive" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}