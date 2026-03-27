import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@1.1.0"; // Using a specific version for stability

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { record } = await req.json(); // 'record' contains the new booking data

    if (!record) {
      throw new Error("No booking record found in request body.");
    }

    // Initialize Supabase client with anon key for public reads
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!
    );

    // Fetch service details
    const { data: serviceData, error: serviceError } = await supabaseClient
      .from('services')
      .select('title_ka, title_en')
      .eq('id', record.service_id)
      .single();

    if (serviceError) console.error("Error fetching service:", serviceError);

    // Fetch medic details
    const { data: medicData, error: medicError } = await supabaseClient
      .from('team_members')
      .select('name_ka, name_en, email')
      .eq('id', record.medic_id)
      .single();

    if (medicError) console.error("Error fetching medic:", medicError);

    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

    const clientEmail = record.client_email;
    const medicEmail = medicData?.email;

    const serviceTitle = serviceData?.title_en || serviceData?.title_ka || 'N/A';
    const medicName = medicData?.name_en || medicData?.name_ka || 'N/A';

    const bookingDetailsHtml = `
      <p><strong>Client Name:</strong> ${record.client_name}</p>
      <p><strong>Client Phone:</strong> ${record.client_phone}</p>
      <p><strong>Client Email:</strong> ${record.client_email || 'N/A'}</p>
      <p><strong>Service:</strong> ${serviceTitle}</p>
      <p><strong>Medic:</strong> ${medicName}</p>
      <p><strong>Date:</strong> ${record.booking_date}</p>
      <p><strong>Time:</strong> ${record.booking_time}</p>
      <p><strong>Status:</strong> ${record.status}</p>
      <p><strong>Notes:</strong> ${record.notes || 'N/A'}</p>
    `;

    // Send email to client
    if (clientEmail) {
      await resend.emails.send({
        from: 'onboarding@resend.dev', // IMPORTANT: Replace with your verified Resend domain
        to: clientEmail,
        subject: `Your Appointment Confirmation - ${record.booking_date} at ${record.booking_time}`,
        html: `
          <p>Dear ${record.client_name},</p>
          <p>Your appointment has been successfully booked!</p>
          ${bookingDetailsHtml}
          <p>We look forward to seeing you.</p>
          <p>Best regards,</p>
          <p>The Clinic Team</p>
        `,
      });
    }

    // Send email to medic (if email is available)
    if (medicEmail) {
      await resend.emails.send({
        from: 'onboarding@resend.dev', // IMPORTANT: Replace with your verified Resend domain
        to: medicEmail,
        subject: `New Appointment Booked for You - ${record.booking_date} at ${record.booking_time}`,
        html: `
          <p>Dear ${medicName},</p>
          <p>A new appointment has been booked for you:</p>
          ${bookingDetailsHtml}
          <p>Please check your dashboard for more details.</p>
          <p>Best regards,</p>
          <p>The Clinic Admin</p>
        `,
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Edge Function Error:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});