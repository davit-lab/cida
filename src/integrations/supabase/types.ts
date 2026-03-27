export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_date: string
          booking_time: string
          client_email: string | null
          client_name: string
          client_phone: string
          client_user_id: string | null
          created_at: string
          id: string
          medic_id: string | null
          notes: string | null
          service_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          booking_date: string
          booking_time: string
          client_email?: string | null
          client_name: string
          client_phone: string
          client_user_id?: string | null
          created_at?: string
          id?: string
          medic_id?: string | null
          notes?: string | null
          service_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          booking_date?: string
          booking_time?: string
          client_email?: string | null
          client_name?: string
          client_phone?: string
          client_user_id?: string | null
          created_at?: string
          id?: string
          medic_id?: string | null
          notes?: string | null
          service_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_medic_id_fkey"
            columns: ["medic_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_records: {
        Row: {
          created_at: string
          diagnosis: string | null
          id: string
          medic_id: string | null
          notes: string | null
          patient_user_id: string | null
          prescriptions: string[] | null
          record_date: string
          tooth_statuses: Json | null
          treatment: string | null
        }
        Insert: {
          created_at?: string
          diagnosis?: string | null
          id?: string
          medic_id?: string | null
          notes?: string | null
          patient_user_id?: string | null
          prescriptions?: string[] | null
          record_date?: string
          tooth_statuses?: Json | null
          treatment?: string | null
        }
        Update: {
          created_at?: string
          diagnosis?: string | null
          id?: string
          medic_id?: string | null
          notes?: string | null
          patient_user_id?: string | null
          prescriptions?: string[] | null
          record_date?: string
          tooth_statuses?: Json | null
          treatment?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patient_records_medic_id_fkey"
            columns: ["medic_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          specialty: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          specialty?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          specialty?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string
          description_en: string | null
          description_ka: string | null
          duration_minutes: number | null
          icon_url: string | null
          id: string
          is_active: boolean | null
          long_description_en: string | null
          long_description_ka: string | null
          price: number | null
          price_from: number | null
          price_to: number | null
          sort_order: number | null
          title_en: string
          title_ka: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_en?: string | null
          description_ka?: string | null
          duration_minutes?: number | null
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          long_description_en?: string | null
          long_description_ka?: string | null
          price?: number | null
          price_from?: number | null
          price_to?: number | null
          sort_order?: number | null
          title_en: string
          title_ka: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string | null
          description_ka?: string | null
          duration_minutes?: number | null
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          long_description_en?: string | null
          long_description_ka?: string | null
          price?: number | null
          price_from?: number | null
          price_to?: number | null
          sort_order?: number | null
          title_en?: string
          title_ka?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          content_en: string | null
          content_ka: string | null
          id: string
          image_url: string | null
          metadata: Json | null
          page: string
          section_key: string
          updated_at: string
        }
        Insert: {
          content_en?: string | null
          content_ka?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          page: string
          section_key: string
          updated_at?: string
        }
        Update: {
          content_en?: string | null
          content_ka?: string | null
          id?: string
          image_url?: string | null
          metadata?: Json | null
          page?: string
          section_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      team_members: {
        Row: {
          bio_en: string | null
          bio_ka: string | null
          created_at: string
          department_en: string | null
          department_ka: string | null
          education: string | null
          email: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          name_en: string
          name_ka: string
          phone: string | null
          role_en: string | null
          role_ka: string | null
          sort_order: number | null
          specialties: string[] | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          bio_en?: string | null
          bio_ka?: string | null
          created_at?: string
          department_en?: string | null
          department_ka?: string | null
          education?: string | null
          email?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name_en: string
          name_ka: string
          phone?: string | null
          role_en?: string | null
          role_ka?: string | null
          sort_order?: number | null
          specialties?: string[] | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bio_en?: string | null
          bio_ka?: string | null
          created_at?: string
          department_en?: string | null
          department_ka?: string | null
          education?: string | null
          email?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name_en?: string
          name_ka?: string
          phone?: string | null
          role_en?: string | null
          role_ka?: string | null
          sort_order?: number | null
          specialties?: string[] | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vacancies: {
        Row: {
          created_at: string
          description_en: string | null
          description_ka: string | null
          id: string
          is_active: boolean | null
          location_en: string | null
          location_ka: string | null
          requirements_en: string | null
          requirements_ka: string | null
          title_en: string
          title_ka: string
          type: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_en?: string | null
          description_ka?: string | null
          id?: string
          is_active?: boolean | null
          location_en?: string | null
          location_ka?: string | null
          requirements_en?: string | null
          requirements_ka?: string | null
          title_en: string
          title_ka: string
          type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string | null
          description_ka?: string | null
          id?: string
          is_active?: boolean | null
          location_en?: string | null
          location_ka?: string | null
          requirements_en?: string | null
          requirements_ka?: string | null
          title_en?: string
          title_ka?: string
          type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      xray_images: {
        Row: {
          created_at: string
          description: string | null
          file_name: string
          file_url: string
          id: string
          medic_id: string | null
          patient_user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          file_name: string
          file_url: string
          id?: string
          medic_id?: string | null
          patient_user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          file_name?: string
          file_url?: string
          id?: string
          medic_id?: string | null
          patient_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "xray_images_medic_id_fkey"
            columns: ["medic_id"]
            isOneToOne: false
            referencedRelation: "team_members"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "medic" | "client"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "medic", "client"],
    },
  },
} as const
