import ArticleSection from "@/components/ArticleSection";
import FlowerScatter from "@/components/garden/FlowerScatter";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าบทความทั้งหมด: ค้นหา กรองหมวด และกด View more ได้
function ArticlesListPage() {
  const { t } = useLanguage();
  usePageTitle(t("บทความ"));

  return (
    <main className="relative overflow-hidden bg-articles">
      {/* ดอกไม้โปรยบาง ๆ ตามขอบซ้าย-ขวา (เฉพาะจอกว้างที่มีที่ว่างข้างการ์ด) */}
      <FlowerScatter count={26} seed={6} className="inset-y-10 left-0 hidden w-18 xl:block 2xl:w-36" />
      <FlowerScatter count={26} seed={7} className="inset-y-10 right-0 hidden w-18 xl:block 2xl:w-36" />
      <ArticleSection />
    </main>
  );
}

export default ArticlesListPage;
