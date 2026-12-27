import { createContext, useContext } from "react";

// กล่องกลางเก็บภาษาที่เลือก หน้าไหนมีข้อความให้แปล เรียก useLanguage() แล้วใช้ t("ข้อความไทย") ได้เลย
export const LanguageContext = createContext(null);

export function useLanguage() {
  return useContext(LanguageContext);
}
