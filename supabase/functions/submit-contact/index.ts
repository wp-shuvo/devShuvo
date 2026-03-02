import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation constraints
const CONSTRAINTS = {
  name: { min: 1, max: 100 },
  email: { min: 5, max: 255 },
  subject: { min: 1, max: 200 },
  message: { min: 1, max: 1000 },
};

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function validateInput(data: unknown): { valid: true; data: ContactFormData } | { valid: false; error: string } {
  if (!data || typeof data !== "object") {
    return { valid: false, error: "Invalid request body" };
  }

  const { name, email, subject, message } = data as Record<string, unknown>;

  // Check required fields
  if (typeof name !== "string" || typeof email !== "string" || 
      typeof subject !== "string" || typeof message !== "string") {
    return { valid: false, error: "All fields are required and must be strings" };
  }

  // Trim and validate
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedSubject = subject.trim();
  const trimmedMessage = message.trim();

  // Validate name
  if (trimmedName.length < CONSTRAINTS.name.min) {
    return { valid: false, error: "Name is required" };
  }
  if (trimmedName.length > CONSTRAINTS.name.max) {
    return { valid: false, error: `Name must be less than ${CONSTRAINTS.name.max} characters` };
  }

  // Validate email
  if (trimmedEmail.length < CONSTRAINTS.email.min) {
    return { valid: false, error: "Email is required" };
  }
  if (trimmedEmail.length > CONSTRAINTS.email.max) {
    return { valid: false, error: `Email must be less than ${CONSTRAINTS.email.max} characters` };
  }
  if (!emailRegex.test(trimmedEmail)) {
    return { valid: false, error: "Please enter a valid email address" };
  }

  // Validate subject
  if (trimmedSubject.length < CONSTRAINTS.subject.min) {
    return { valid: false, error: "Subject is required" };
  }
  if (trimmedSubject.length > CONSTRAINTS.subject.max) {
    return { valid: false, error: `Subject must be less than ${CONSTRAINTS.subject.max} characters` };
  }

  // Validate message
  if (trimmedMessage.length < CONSTRAINTS.message.min) {
    return { valid: false, error: "Message is required" };
  }
  if (trimmedMessage.length > CONSTRAINTS.message.max) {
    return { valid: false, error: `Message must be less than ${CONSTRAINTS.message.max} characters` };
  }

  return {
    valid: true,
    data: {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
    },
  };
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const body = await req.json();

    // Validate input server-side
    const validation = validateInput(body);
    if (!validation.valid) {
      return new Response(
        JSON.stringify({ error: validation.error }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Use service role to insert (bypasses RLS)
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        name: validation.data.name,
        email: validation.data.email,
        subject: validation.data.subject,
        message: validation.data.message,
      });

    if (insertError) {
      console.error("Database insert error:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to submit message. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Message sent successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Server error:", error);
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred. Please try again." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
