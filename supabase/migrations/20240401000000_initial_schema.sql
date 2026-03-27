-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create roles enum
CREATE TYPE public.app_role AS ENUM ('admin', 'medic', 'client');

-- 1. Create Profiles table (extending Auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  avatar_url TEXT,
  specialty TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- 2. Create User Roles for access control
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role DEFAULT 'client' NOT NULL,
  UNIQUE(user_id, role)
);

-- Security definer function for role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

-- 3. Services and Pricing
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_ka TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ka TEXT,
  description_en TEXT,
  long_description_ka TEXT,
  long_description_en TEXT,
  price DECIMAL(10,2),
  price_from DECIMAL(10,2),
  price_to DECIMAL(10,2),
  duration_minutes INTEGER,
  icon_url TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Team Members (Doctors/Staff)
CREATE TABLE public.team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name_ka TEXT NOT NULL,
  name_en TEXT NOT NULL,
  role_ka TEXT,
  role_en TEXT,
  department_ka TEXT,
  department_en TEXT,
  bio_ka TEXT,
  bio_en TEXT,
  image_url TEXT,
  email TEXT,
  phone TEXT,
  specialties TEXT[], -- Array of strings
  education TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Bookings (Appointments)
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'completed', 'cancelled');
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_user_id UUID REFERENCES auth.users(id),
  service_id UUID REFERENCES public.services(id),
  medic_id UUID REFERENCES public.team_members(id),
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  client_email TEXT,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status booking_status DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Medical Records
CREATE TABLE public.patient_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_user_id UUID REFERENCES auth.users(id) NOT NULL,
  medic_id UUID REFERENCES public.team_members(id),
  diagnosis TEXT,
  treatment TEXT,
  notes TEXT,
  prescriptions TEXT[], -- Array of strings
  tooth_statuses JSONB DEFAULT '{}',
  record_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. X-Ray Images
CREATE TABLE public.xray_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  medic_id UUID REFERENCES public.team_members(id) ON DELETE SET NULL,
  patient_user_id UUID REFERENCES auth.users(id) NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Vacancies (Careers)
CREATE TABLE public.vacancies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_ka TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ka TEXT,
  description_en TEXT,
  requirements_ka TEXT,
  requirements_en TEXT,
  location_ka TEXT,
  location_en TEXT,
  type TEXT, -- e.g. Full-time, Part-time
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Site Content (for inline editing)
CREATE TABLE public.site_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page TEXT NOT NULL,
  section_key TEXT NOT NULL,
  content_ka TEXT,
  content_en TEXT,
  image_url TEXT,
  metadata JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(page, section_key)
);

-- 10. Site Settings
CREATE TABLE public.site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS) for all public tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patient_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xray_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vacancies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES --

-- Profiles/Roles
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage profiles" ON public.profiles FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Public Viewable Content
CREATE POLICY "Services viewable by everyone" ON public.services FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Team viewable by everyone" ON public.team_members FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Vacancies viewable by everyone" ON public.vacancies FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Content viewable by everyone" ON public.site_content FOR SELECT USING (true);
CREATE POLICY "Settings viewable by everyone" ON public.site_settings FOR SELECT USING (true);

-- Restricted Admin Management
CREATE POLICY "Admins manage services" ON public.services FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage team" ON public.team_members FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage vacancies" ON public.vacancies FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage content" ON public.site_content FOR ALL USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage settings" ON public.site_settings FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Bookings
CREATE POLICY "Anyone can create bookings" ON public.bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view own bookings" ON public.bookings FOR SELECT USING (auth.uid() = client_user_id);
CREATE POLICY "Medics view assigned bookings" ON public.bookings FOR SELECT USING (EXISTS (SELECT 1 FROM public.team_members WHERE user_id = auth.uid() AND id = medic_id));
CREATE POLICY "Medics update assigned bookings" ON public.bookings FOR UPDATE USING (EXISTS (SELECT 1 FROM public.team_members WHERE user_id = auth.uid() AND id = medic_id));
CREATE POLICY "Admins manage bookings" ON public.bookings FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Medical Data
CREATE POLICY "Patients view own records" ON public.patient_records FOR SELECT USING (auth.uid() = patient_user_id);
CREATE POLICY "Medics manage records" ON public.patient_records FOR ALL USING (EXISTS (SELECT 1 FROM public.team_members WHERE user_id = auth.uid()) OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Patients view own xrays" ON public.xray_images FOR SELECT USING (auth.uid() = patient_user_id);
CREATE POLICY "Medics manage xrays" ON public.xray_images FOR ALL USING (EXISTS (SELECT 1 FROM public.team_members WHERE user_id = auth.uid()) OR public.has_role(auth.uid(), 'admin'));

-- STORAGE BUCKET SETUP --
INSERT INTO storage.buckets (id, name, public) VALUES ('xrays', 'xrays', true) ON CONFLICT (id) DO NOTHING;
CREATE POLICY "Medics can upload xrays" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'xrays' AND (EXISTS (SELECT 1 FROM public.team_members WHERE team_members.user_id = auth.uid()) OR public.has_role(auth.uid(), 'admin')));
CREATE POLICY "Authenticated users can view xrays" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'xrays');

-- Function to handle new user signup and create profile/role automatically
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, email, phone)
  VALUES (
    NEW.id, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email), 
    NEW.email,
    NEW.raw_user_meta_data->>'phone'
  );

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'client');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger to call the function after a user is created in auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger logic
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_team_members_updated_at BEFORE UPDATE ON public.team_members FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_vacancies_updated_at BEFORE UPDATE ON public.vacancies FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_site_content_updated_at BEFORE UPDATE ON public.site_content FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to invoke the Edge Function for new bookings
CREATE OR REPLACE FUNCTION public.notify_new_booking()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    -- Use your project's live URL
    'https://xyzabc.supabase.co/functions/v1/send-booking-email',
    '{}', -- Headers (can be empty for now, or include auth if needed)
    json_build_object('record', NEW)::text -- Pass the new booking record as JSON
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function after a new booking is inserted
CREATE TRIGGER on_new_booking_created
AFTER INSERT ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.notify_new_booking();