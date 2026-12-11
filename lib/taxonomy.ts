export type Loc = { en: string; ar: string };
export type Role = "doctor" | "nurse";
export type Availability = "available" | "open" | "engaged";

export const cities = [
  { id: "cairo", en: "Cairo", ar: "القاهرة" },
  { id: "giza", en: "Giza", ar: "الجيزة" },
  { id: "alexandria", en: "Alexandria", ar: "الإسكندرية" },
  { id: "mansoura", en: "Mansoura", ar: "المنصورة" },
  { id: "tanta", en: "Tanta", ar: "طنطا" },
  { id: "assiut", en: "Assiut", ar: "أسيوط" },
  { id: "port-said", en: "Port Said", ar: "بورسعيد" },
  { id: "aswan", en: "Aswan", ar: "أسوان" },
] as const;

export const specialties = [
  { id: "cardiology", en: "Cardiology", ar: "القلب" },
  { id: "orthopedics", en: "Orthopedics", ar: "العظام" },
  { id: "pediatrics", en: "Pediatrics", ar: "الأطفال" },
  { id: "radiology", en: "Radiology", ar: "الأشعة" },
  { id: "dermatology", en: "Dermatology", ar: "الجلدية" },
  { id: "obgyn", en: "Obstetrics & gynecology", ar: "النساء والتوليد" },
  { id: "emergency", en: "Emergency medicine", ar: "الطوارئ" },
  { id: "anesthesia", en: "Anesthesia & ICU", ar: "التخدير والرعاية" },
  { id: "icu", en: "ICU nursing", ar: "تمريض رعاية مركزة" },
  { id: "theatre", en: "Theatre nursing", ar: "تمريض عمليات" },
  { id: "dialysis", en: "Dialysis nursing", ar: "تمريض غسيل كلى" },
  { id: "midwifery", en: "Midwifery", ar: "القبالة" },
] as const;

export type CityId = (typeof cities)[number]["id"];
export type SpecialtyId = (typeof specialties)[number]["id"];

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const img = (path: string) => `${basePath}${path}`;
