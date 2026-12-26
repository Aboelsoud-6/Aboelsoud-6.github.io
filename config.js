const CONFIG = {
  name: "أكاديمية أبوالسعود",          // غيّر اسمك هنا
  tagline: "بشرح الكمبيوتر والبرمجة بالعربي، واحدة واحدة ومن غير تعقيد. اتفرّج، وبعدين جرّب بإيدك.",
  youtube: "https://www.youtube.com/@MohamedAboElsoudd", // رابط قناتك
  url: "https://kdbkimvluxbthtgdydij.supabase.co",
  key: "sb_publishable_BiaSHUTFvC_nNJARaVA3OA_wDy4Ee4z"
};
const db = CONFIG.url && window.supabase ? supabase.createClient(CONFIG.url, CONFIG.key) : null;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
CONFIG.about = "عملت المكان ده علشان تلاقي دروسي مترتبة في كورسات، وتبدأ من أول درس وتكمل على مهلك.";
CONFIG.photo = "me.jpg";   // اسم ملف صورتك، مثلاً me.jpg
CONFIG.join = "";    // رابط الانتساب للقناة
CONFIG.sections = [["💻","لغات البرمجة"],["🌐","كورسات الويب"],["📱","تطبيقات الهاتف"],["🗄️","قواعد البيانات"],["🖥️","كمبيوتر وويندوز"],["🤖","الذكاء الاصطناعي"],["⭐","كورسات الأعضاء"]];
CONFIG.motto = "اتعلّم وطبّق بإيدك";
CONFIG.tips = ["اسأل نفسك الأول: عايز تعمل إيه؟ موقع، تطبيق، ولا برنامج.","ابدأ بكورس واحد وكمّله للآخر.","اكتب الكود بنفسك وانت بتتفرج."];
CONFIG.social = [["يوتيوب", CONFIG.youtube], ["فيسبوك", ""], ["تويتر / X", ""]];  // حط روابطك
// قايمة انضمام
CONFIG.word = "أهلاً بيك. ابدأ من أول درس، وطبّق كل حاجة بإيدك، وماتستعجلش.";
CONFIG.support = "";  // رابط PayPal للدعم
CONFIG.signup = "";   // رابط بديل إنشاء الحساب
