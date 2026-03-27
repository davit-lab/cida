
-- Create xray_images table
CREATE TABLE public.xray_images (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  medic_id UUID REFERENCES public.team_members(id),
  patient_user_id UUID NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.xray_images ENABLE ROW LEVEL SECURITY;

-- Medics and admins can manage
CREATE POLICY "Medics can manage xrays" ON public.xray_images
FOR ALL TO authenticated
USING (
  EXISTS (SELECT 1 FROM public.team_members WHERE team_members.user_id = auth.uid())
  OR public.has_role(auth.uid(), 'admin')
);

-- Patients can view their own
CREATE POLICY "Patients can view own xrays" ON public.xray_images
FOR SELECT TO authenticated
USING (auth.uid() = patient_user_id);

-- Create storage bucket for xrays
INSERT INTO storage.buckets (id, name, public) VALUES ('xrays', 'xrays', true);

-- Storage policies: medics can upload
CREATE POLICY "Medics can upload xrays" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'xrays' AND
  (EXISTS (SELECT 1 FROM public.team_members WHERE team_members.user_id = auth.uid())
   OR public.has_role(auth.uid(), 'admin'))
);

-- Anyone authenticated can view xrays
CREATE POLICY "Authenticated can view xrays" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'xrays');
