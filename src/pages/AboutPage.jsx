import { BookOpen, Flower2, Lock, Phone, Wind } from "lucide-react";
import { Link } from "react-router";
import logo from "@/assets/logo-full.webp";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

const things = [
  { icon: Wind, title: "พักใจ 1 นาที", text: "หายใจช้า ๆ หรือกลับมาอยู่กับตอนนี้", to: "/break", label: "ไปมุมพักใจ" },
  { icon: BookOpen, title: "อ่านบทความ", text: "เรื่องอ่านง่าย ๆ สำหรับวันที่ใจล้า", to: "/articles", label: "ไปอ่านบทความ" },
  { icon: Flower2, title: "ปลูกเรื่องดี ๆ", text: "เล่าเรื่องเล็ก ๆ ที่ทำให้ยิ้มได้ แล้วเป็นดอกไม้หนึ่งดอก", to: "/garden", label: "ไปที่สวน" },
];

// หน้าเกี่ยวกับเรา: เขียนเฉพาะเรื่องที่เป็นจริงตอนนี้ มี Backend แล้วต้องกลับมาแก้ข้อ "ข้อมูลของคุณ"
function AboutPage() {
  const { t } = useLanguage();
  usePageTitle(t("เกี่ยวกับเรา"));

  return (
    <main className="bg-stories px-6 py-12 md:py-20">
      <div className="mx-auto max-w-3xl">
        <img src={logo} alt="" className="h-28 w-auto glow-at-night" />
        <h1 className="mt-6 font-hand text-3xl leading-snug font-bold md:text-4xl">
          {t("ที่เล็ก ๆ ให้ใจได้นั่งพัก")}
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          {t("Friendly Heart ทำไว้สำหรับวันที่เหนื่อย กังวล เหงา หรือแค่อยากหยุดหายใจสักนาที แวะมาแค่นาทีเดียวก็ได้ มุมพักใจ บทความ และสวน เปิดใช้ได้เลยโดยไม่ต้องสมัครสมาชิก")}
        </p>

        <h2 className="mt-12 font-hand text-2xl font-bold">{t("ทำอะไรในนี้ได้บ้าง")}</h2>
        <ul className="mt-4 divide-y divide-cocoa/10 rounded-3xl bg-surface px-5 shadow-sm md:px-6">
          {things.map(({ icon: Icon, title, text, to, label }) => (
            <li key={title} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-4">
              <Icon className="size-6 shrink-0 text-leaf" strokeWidth={1.75} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{t(title)}</h3>
                <p className="text-sm text-cocoa-soft">{t(text)}</p>
              </div>
              <Link
                to={to}
                className="flex min-h-11 items-center pl-10 text-sm font-semibold text-leaf underline underline-offset-4 hover:text-cocoa sm:pl-0"
              >
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-hand text-2xl font-bold">{t("เรื่องที่อยากบอกให้ชัด")}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <section className="rounded-3xl bg-surface p-5 shadow-sm md:p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <Lock className="size-5 text-leaf" aria-hidden="true" /> {t("ข้อมูลของคุณ")}
            </h3>
            <p className="mt-2 leading-relaxed text-cocoa-soft">
              {t("ความรู้สึกที่เลือกไม่ถูกบันทึก ส่วนบัญชี เรื่องในสวน และความคิดเห็นยังเป็นระบบทดลอง อยู่แค่ในเบราว์เซอร์ของคุณ และหายไปเมื่อรีเฟรช")}
            </p>
          </section>
          <section className="rounded-3xl bg-surface p-5 shadow-sm md:p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <Phone className="size-5 text-leaf" aria-hidden="true" /> {t("เราไม่ใช่ผู้เชี่ยวชาญ")}
            </h3>
            <p className="mt-2 leading-relaxed text-cocoa-soft">
              {t("ที่นี่ให้กำลังใจได้ แต่ไม่ได้แทนการปรึกษาผู้เชี่ยวชาญ วันไหนหนักเกินไป โทร")}{" "}
              <a href="tel:1323" className="font-semibold text-leaf underline underline-offset-4">
                {t("สายด่วนสุขภาพจิต 1323")}
              </a>{" "}
              {t("ได้ตลอด 24 ชั่วโมง")}
            </p>
          </section>
        </div>

        <h2 className="mt-12 font-hand text-2xl font-bold">{t("ใครทำ")}</h2>
        <p className="mt-3 leading-relaxed">
          {t("Nami ทำเว็บนี้ขึ้นระหว่างเรียน React และตั้งใจทำต่อให้คนใช้ได้จริง")}
        </p>
      </div>
    </main>
  );
}

export default AboutPage;
