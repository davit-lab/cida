import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase/client';
import type { Tables } from '@/lib/supabase/types';

export type BookingWithDetails = Tables<'bookings'> & {
  services: Pick<Tables<'services'>, 'title_ka' | 'title_en'> | null;
  team_members: Pick<Tables<'team_members'>, 'name_ka' | 'name_en'> | null;
};

export type PatientRecordWithDetails = Tables<'patient_records'> & {
  medic?: Pick<Tables<'team_members'>, 'name_ka' | 'name_en'>;
  patient?: { full_name: string };
};

export const useServices = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('sort_order');
      if (error) throw error;
      return data;
    },
  });
  return { services: data || [], loading: isLoading };
};

export const useTeamMembers = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['team_members'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .eq('is_active', true)
        .order('sort_order');
      if (error) throw error;
      return data;
    },
  });
  return { team: data || [], loading: isLoading };
};

export const useVacancies = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['vacancies'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vacancies')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  return { vacancies: data || [], loading: isLoading };
};

export const useSiteContent = (page: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ['site_content', page],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_content')
        .select('*')
        .eq('page', page);
      if (error) throw error;
      const contentMap: Record<string, any> = {};
      (data || []).forEach(item => {
        contentMap[item.section_key] = item;
      });
      return contentMap;
    },
  });
  return { content: data || {}, loading: isLoading };
};

export const useBookings = (medicTeamId?: string) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['bookings', medicTeamId],
    queryFn: async () => {
      let query = supabase.from('bookings').select('*, services(title_ka, title_en), team_members(name_ka, name_en)').order('booking_date', { ascending: false });
      
      if (medicTeamId) {
        query = query.eq('medic_id', medicTeamId);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data as BookingWithDetails[];
    },
  });
  return { bookings: data || [], loading: isLoading, refetch };
};

export const usePatientRecords = (medicTeamId?: string) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['patient_records', medicTeamId],
    queryFn: async () => {
      let query = supabase.from('patient_records').select('*').order('created_at', { ascending: false });
      if (medicTeamId) {
        query = query.eq('medic_id', medicTeamId);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
  return { records: data || [], loading: isLoading, refetch };
};
