export async function GET() {
  return Response.json({
    supabaseUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseKey: !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    assemblyai: !!process.env.ASSEMBLYAI_API_KEY,
    gemini: !!process.env.GEMINI_API_KEY,
  });
}