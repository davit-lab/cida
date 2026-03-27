import { useState } from 'react';
import { Plus, Edit, Trash2, Save } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import type { Tables } from '@/lib/supabase/types';
import { toast } from 'sonner';
import { QueryClient } from '@tanstack/react-query';

type TeamMember = Tables<'team_members'>;

interface TeamTabProps {
  team: TeamMember[];
  queryClient: QueryClient;
}

export function TeamTab({ team, queryClient }: TeamTabProps) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState<TeamMember | 'new' | null>(null);
  const [form, setForm] = useState({ name_ka: '', name_en: '', role_ka: '', role_en: '', department_ka: '', department_en: '', bio_ka: '', bio_en: '', image_url: '', phone: '', email: '', sort_order: '0' });

  const startEdit = (m?: TeamMember) => {
    if (m && typeof m !== 'string') {
      setForm({ name_ka: m.name_ka, name_en: m.name_en, role_ka: m.role_ka || '', role_en: m.role_en || '', department_ka: m.department_ka || '', department_en: m.department_en || '', bio_ka: m.bio_ka || '', bio_en: m.bio_en || '', image_url: m.image_url || '', phone: m.phone || '', email: m.email || '', sort_order: m.sort_order?.toString() || '0' });
      setEditing(m);
    } else {
      setForm({ name_ka: '', name_en: '', role_ka: '', role_en: '', department_ka: '', department_en: '', bio_ka: '', bio_en: '', image_url: '', phone: '', email: '', sort_order: '0' });
      setEditing('new');
    }
  };

  const save = async () => {
    const data: any = { ...form, sort_order: parseInt(form.sort_order) || 0 };
    let error;
    if (editing === 'new') {
      ({ error } = await supabase.from('team_members').insert(data as Tables<'team_members'>)); // Cast to Tables<'team_members'> for insert
    } else if (editing) {
      ({ error } = await supabase.from('team_members').update(data).eq('id', editing.id));
    }
    if (error) toast.error(error.message);
    else { toast.success(t('Saved', 'შენახულია')); setEditing(null); queryClient.invalidateQueries({ queryKey: ['team_members'] }); }
  };

  const remove = async (id: string) => {
    if (!confirm(t('Delete?', 'წავშალოთ?'))) return;
    const { error } = await supabase.from('team_members').delete().eq('id', id);
    if (error) toast.error(error.message);
    else { toast.success(t('Deleted', 'წაიშალა')); queryClient.invalidateQueries({ queryKey: ['team_members'] }); }
  };

  const inputClass = "w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-foreground">{t('Team Management', 'გუნდის მართვა')}</h1>
        <button onClick={() => startEdit()} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium text-sm"><Plus className="w-4 h-4" /> {t('Add Member', 'წევრის დამატება')}</button>
      </div>

      {editing && (
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="text-xs text-muted-foreground">{t('Name (KA)', 'სახელი (ქარ)')}</label><input value={form.name_ka} onChange={e => setForm({...form, name_ka: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Name (EN)', 'სახელი (EN)')}</label><input value={form.name_en} onChange={e => setForm({...form, name_en: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Role (KA)', 'თანამდებობა (ქარ)')}</label><input value={form.role_ka} onChange={e => setForm({...form, role_ka: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Role (EN)', 'თანამდებობა (EN)')}</label><input value={form.role_en} onChange={e => setForm({...form, role_en: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Department (KA)', 'განყოფილება (ქარ)')}</label><input value={form.department_ka} onChange={e => setForm({...form, department_ka: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Department (EN)', 'განყოფილება (EN)')}</label><input value={form.department_en} onChange={e => setForm({...form, department_en: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Image URL', 'სურათის URL')}</label><input value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Phone', 'ტელეფონი')}</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Email', 'ელ-ფოსტა')}</label><input value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputClass} /></div>
            <div><label className="text-xs text-muted-foreground">{t('Sort Order', 'რიგითობა')}</label><input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: e.target.value})} className={inputClass} /></div>
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium text-sm"><Save className="w-4 h-4" /> {t('Save', 'შენახვა')}</button>
            <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-muted text-foreground text-sm">{t('Cancel', 'გაუქმება')}</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {team.map((m) => (
          <div key={m.id} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <img src={m.image_url || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100'} className="w-14 h-14 rounded-full object-cover" alt="" />
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground truncate">{m.name_ka}</div>
              <div className="text-sm text-muted-foreground truncate">{m.role_ka}</div>
            </div>
            <div className="flex gap-1">
              <button onClick={() => startEdit(m)} className="p-2 rounded-lg hover:bg-muted"><Edit className="w-4 h-4 text-muted-foreground" /></button>
              <button onClick={() => remove(m.id)} className="p-2 rounded-lg hover:bg-destructive/10"><Trash2 className="w-4 h-4 text-destructive" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}