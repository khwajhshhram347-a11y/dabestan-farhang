// supabase-client.js
// اتصال مرکزی به Supabase - دبستان فرهنگ

const SUPABASE_URL = "https://inolbtctndoejmxxkima.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hCh5Y38so3zGZuPLXlhQ9w_sfm6tr4N";

if (!window.supabase) {
  console.error("❌ کتابخانه Supabase لود نشده است.");
  window.sbClient = null;
} else {
  window.sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  window.sbClient.from('exams').select('id').limit(1).then(({ error }) => {
    if (error) {
      console.error("❌ خطای اتصال به Supabase:", error.message);
    } else {
      console.log("✅ اتصال به Supabase برقرار است.");
    }
  });
}