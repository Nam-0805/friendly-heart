import { useEffect, useState } from "react";
import { en } from "./en";
import { LanguageContext } from "./LanguageContext";

const STORAGE_KEY = "language";

// จำภาษาที่เลือกไว้ในเบราว์เซอร์ เปิดเว็บครั้งหน้าจะได้ภาษาเดิม
// (try เพราะบางเบราว์เซอร์ปิดไม่ให้เว็บเก็บข้อมูล ถ้าเก็บไม่ได้ก็ใช้ภาษาไทย)
function readLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "th";
  } catch {
    return "th";
  }
}

function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // เก็บไม่ได้ไม่เป็นไร ภาษายังเปลี่ยนตามปกติ แค่ไม่ถูกจำไว้
  }
}

function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readLanguage);

  // บอกเบราว์เซอร์และโปรแกรมอ่านหน้าจอว่าหน้านี้เป็นภาษาอะไร จะได้อ่านออกเสียงถูก
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function changeLanguage(newLang) {
    setLang(newLang);
    saveLanguage(newLang);
  }

  // t("บทความ") → "Articles" ถ้าเลือกภาษาอังกฤษ
  // ไม่มีคำแปลใน en.js (เช่น ข้อความที่คนอื่นพิมพ์เอง) จะแสดงตามต้นฉบับ
  // ใส่ค่าลงในข้อความได้: t("รอบที่ {round}", { round: 2 })
  function t(text, values = {}) {
    let result = lang === "en" ? (en[text] ?? text) : text;
    for (const [name, value] of Object.entries(values)) {
      result = result.replaceAll(`{${name}}`, () => t(value));
    }
    return result;
  }

  return <LanguageContext value={{ lang, changeLanguage, t }}>{children}</LanguageContext>;
}

export default LanguageProvider;
