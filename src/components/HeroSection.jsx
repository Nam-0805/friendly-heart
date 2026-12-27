import { ArrowRight, Moon } from "lucide-react";
import { Link } from "react-router";
import { getFlowerImage } from "@/data/flowers";
import { useLanguage } from "@/language/LanguageContext";
import FieldBreeze from "./garden/FieldBreeze";
import NightSky from "./garden/NightSky";

// ดอกไม้ที่ลอยช้า ๆ ใน Hero: delay ไม่เท่ากัน จะได้ไม่ขยับพร้อมกัน
const floatingFlowers = [
  { id: "daisy", place: "top-[12%] left-[3%] size-9", delay: "0s" },
  { id: "buttercup", place: "top-[30%] right-[16%] size-8", delay: "-1.6s" },
  { id: "sunflower", place: "top-[42%] right-[27%] size-9 hidden sm:block", delay: "-3.1s" },
  { id: "cosmos", place: "bottom-[14%] left-[46%] size-10 hidden md:block", delay: "-2.2s" },
  { id: "rainlily", place: "right-[14%] bottom-[16%] size-11", delay: "-4s" },
];

function isLateNight() {
  const hour = new Date().getHours();
  return hour >= 22 || hour < 5;
}

function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-butter-light md:min-h-[min(720px,calc(100svh-4rem))]">
      {/* ภาพทุ่งเดียวกับหน้าสวน แต่กลับซ้าย-ขวา ฝั่งข้อความจะได้โล่งกว่า */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/garden/meadow-mobile.webp" />
        <img
          src="/images/garden/meadow.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full -scale-x-100 object-cover object-bottom"
        />
      </picture>
      <NightSky className="-z-10" />
      {/* สีครีมจาง ๆ หลังข้อความให้อ่านง่าย / ด้านล่างจางเป็นสีพื้นหน้า */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-butter-light/90 via-butter-light/65 to-butter-light/25 md:via-butter-light/45 md:to-transparent md:to-75%"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-linear-to-b from-paper/0 to-paper" />

      <FieldBreeze />
      {floatingFlowers.map(({ id, place, delay }) => (
        <img
          key={id}
          src={getFlowerImage(id)}
          alt=""
          className={`pointer-events-none absolute drop-shadow-[0_2px_4px_rgb(59_46_38/0.3)] motion-safe:animate-floaty ${place}`}
          style={{ animationDelay: delay }}
        />
      ))}

      {/* ข้อความ */}
      <div className="relative mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap gap-2">
          <p className="rounded-full bg-surface/80 px-4 py-1.5 text-sm font-medium md:text-base">
            {t("พื้นที่พักใจ · a soft place for your feelings")}
          </p>
          {isLateNight() && (
            <p className="flex items-center gap-1.5 rounded-full bg-sage-light px-4 py-1.5 text-sm font-medium md:text-base">
              <Moon className="size-4" aria-hidden="true" /> {t("ดึกแล้ว พักผ่อนบ้างนะ")}
            </p>
          )}
        </div>

        <h1 className="mt-5 font-hand text-[40px] leading-[1.3] font-bold sm:text-6xl sm:leading-[1.25] lg:text-7xl lg:leading-[1.25]">
          take a deep
          <br />
          breath,
          <br />
          <span className="-ml-2 rounded-2xl bg-blush px-2">good things</span> are
          <br />
          growing
        </h1>

        <p className="mt-5 text-lg font-medium md:text-xl">
          {t("สูดหายใจเข้าลึก ๆ นะ สิ่งดี ๆ กำลังค่อย ๆ เติบโต")}
        </p>

        {/* ปุ่ม */}
        <div className="mt-6 flex max-w-[280px] flex-col gap-3 sm:max-w-none sm:flex-row">
          <Link
            to="/break"
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-fern px-7 font-bold text-white transition hover:bg-fern-dark motion-safe:hover:-translate-y-0.5"
          >
            {t("พักใจ 1 นาที")} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href="#mood"
            className="flex min-h-12 items-center justify-center rounded-full bg-surface/90 px-7 font-bold transition hover:bg-surface motion-safe:hover:-translate-y-0.5"
          >
            {t("เลือกตามความรู้สึก")}
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
