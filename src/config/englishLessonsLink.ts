import type { InterfaceLanguage } from "../translations";
import type { LanguageCode } from "../types/keyboard";

/**
 * Link to A2Z Language, our partner school with online English lessons, below the keyboard.
 * Shown only to people learning English: they practice English in an interface of another
 * language. /en/en is left out, most of those visitors already know English.
 */
const CAMPAIGN = "utm_source=blind_typing_tutor&utm_medium=referral&utm_campaign=below_keyboard";

const TEXTS: Record<Exclude<InterfaceLanguage, "en">, { title: string; note: string }> = {
  ar: { title: "دروس إنجليزية مع معلّم", note: "درس تجريبي مجاني 15 دقيقة · شريكنا" },
  cs: { title: "Lekce angličtiny s učitelem", note: "15minutová ukázka zdarma · Náš partner" },
  da: { title: "Engelsktimer med en lærer", note: "Gratis prøvetime på 15 minutter · Vores partner" },
  de: { title: "Englischunterricht mit Lehrkraft", note: "Kostenlose Probestunde, 15 Minuten · Unser Partner" },
  el: { title: "Μαθήματα αγγλικών με δάσκαλο", note: "Δωρεάν δοκιμαστικό 15 λεπτών · Συνεργάτης μας" },
  es: { title: "Clases de inglés con profesor", note: "Demo gratuita de 15 minutos · Nuestro socio" },
  fi: { title: "Englannin tunteja opettajan kanssa", note: "Ilmainen 15 minuutin kokeilutunti · Kumppanimme" },
  fr: { title: "Cours d’anglais avec un professeur", note: "Démo gratuite de 15 minutes · Notre partenaire" },
  he: { title: "שיעורי אנגלית עם מורה", note: "שיעור היכרות חינם של 15 דקות · השותף שלנו" },
  hi: { title: "शिक्षक के साथ अंग्रेज़ी की कक्षाएँ", note: "15 मिनट का मुफ़्त डेमो · हमारा पार्टनर" },
  hu: { title: "Angolórák tanárral", note: "Ingyenes 15 perces bemutató · Partnerünk" },
  id: { title: "Les bahasa Inggris dengan guru", note: "Demo gratis 15 menit · Mitra kami" },
  it: { title: "Lezioni di inglese con insegnante", note: "Demo gratuita di 15 minuti · Nostro partner" },
  ja: { title: "講師と学ぶ英語レッスン", note: "15分の無料体験 · 提携先" },
  kk: { title: "Мұғаліммен ағылшын сабақтары", note: "15 минуттық тегін демо · Біздің серіктес" },
  ko: { title: "선생님과 함께하는 영어 수업", note: "15분 무료 체험 · 제휴사" },
  ms: { title: "Kelas bahasa Inggeris dengan guru", note: "Demo percuma 15 minit · Rakan kami" },
  nl: { title: "Engelse les met een docent", note: "Gratis demo van 15 minuten · Onze partner" },
  no: { title: "Engelsktimer med lærer", note: "Gratis prøvetime på 15 minutter · Vår partner" },
  pl: { title: "Lekcje angielskiego z nauczycielem", note: "Bezpłatne demo, 15 minut · Nasz partner" },
  pt: { title: "Aulas de inglês com professor", note: "Demonstração gratuita de 15 minutos · Nosso parceiro" },
  ro: { title: "Lecții de engleză cu profesor", note: "Demo gratuit de 15 minute · Partenerul nostru" },
  ru: { title: "Уроки английского с преподавателем", note: "Бесплатное демо, 15 минут · Наш партнёр" },
  sv: { title: "Engelsklektioner med lärare", note: "Gratis provlektion på 15 minuter · Vår partner" },
  th: { title: "เรียนภาษาอังกฤษกับครู", note: "ทดลองเรียนฟรี 15 นาที · พาร์ตเนอร์ของเรา" },
  tr: { title: "Öğretmenle İngilizce dersleri", note: "15 dakikalık ücretsiz demo · İş ortağımız" },
  uk: { title: "Уроки англійської з викладачем", note: "Безкоштовне демо, 15 хвилин · Наш партнер" },
  vi: { title: "Học tiếng Anh với giáo viên", note: "Buổi học thử miễn phí 15 phút · Đối tác của chúng tôi" },
  zh: { title: "老师授课的英语课程", note: "15分钟免费试听 · 合作伙伴" },
};

export function getEnglishLessonsLink(
  interfaceLanguage: LanguageCode,
  learningLanguage: LanguageCode,
): { href: string; title: string; note: string } | null {
  if (learningLanguage !== "en" || !(interfaceLanguage in TEXTS)) return null;
  // The school's site is in English and Ukrainian; the Ukrainian demo form is on its home page.
  const href =
    interfaceLanguage === "uk"
      ? `https://a2zlanguage.com/uk/?${CAMPAIGN}#demo`
      : `https://a2zlanguage.com/book-demo/?${CAMPAIGN}`;
  return { href, ...TEXTS[interfaceLanguage as keyof typeof TEXTS] };
}
