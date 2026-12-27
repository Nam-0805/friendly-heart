import BreakSection from "@/components/BreakSection";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าพักใจ: วงกลมหายใจ และการ์ดพักใจ
function BreakPage() {
  const { t } = useLanguage();
  usePageTitle(t("พักใจ"));

  return (
    <main>
      <BreakSection />
    </main>
  );
}

export default BreakPage;
