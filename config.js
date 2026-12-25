const CONFIG = {
  name: "أكاديمية أبوالسعود",          // غيّر اسمك هنا
  tagline: "افهم الكود، وبعدين ابنِ بيه",
  youtube: "https://www.youtube.com/@MohamedAboElsoudd", // رابط قناتك
  url: "https://kdbkimvluxbthtgdydij.supabase.co",
  key: "sb_publishable_BiaSHUTFvC_nNJARaVA3OA_wDy4Ee4z"
};
const db = CONFIG.url && window.supabase ? supabase.createClient(CONFIG.url, CONFIG.key) : null;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
CONFIG.about = "أكاديمية أبوالسعود: شروحات البرمجة والكمبيوتر بالعربي مع المبرمج محمد أبوالسعود.";
CONFIG.photo = "";   // اسم ملف صورتك، مثلاً me.jpg
CONFIG.join = "";    // رابط الانتساب للقناة
