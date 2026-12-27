import { getPosts } from "@/api/posts";
import { getStories } from "@/api/stories";
import { animals } from "@/data/companions";
import { flowers, getFlowerImage } from "@/data/flowers";
import { useLanguage } from "@/language/LanguageContext";
import { useLoad } from "@/lib/useLoad";

const ONE_POST = { limit: 1 }; // อยากรู้แค่จำนวนทั้งหมด (totalPosts) จึงขอมาเรื่องเดียวพอ

// แถบตัวเลขใต้ Hero: ทุกตัวนับจากข้อมูลที่มีจริงในเว็บ ไม่ใส่ตัวเลขที่ยังนับไม่ได้ (เช่น จำนวนผู้ใช้)
function GardenNumbers() {
  const { t } = useLanguage();
  const { data } = useLoad(getPosts, ONE_POST);

  const numbers = [
    { flower: "daisy", value: getStories().length, label: "เรื่องดี ๆ ในสวน" },
    { flower: "tulip", value: data?.totalPosts ?? "–", label: "บทความพักใจ" },
    { flower: "cosmos", value: flowers.length, label: "ดอกไม้ให้เลือกปลูก" },
    { flower: "sunflower", value: animals.length, label: "เพื่อนสัตว์ในมุมพักใจ" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 pt-10">
      <dl className="grid grid-cols-2 gap-y-7 rounded-[2rem] bg-surface px-4 py-8 text-center shadow-sm md:grid-cols-4">
        {numbers.map(({ flower, value, label }) => (
          // ในโค้ดชื่อมาก่อนตัวเลข (ให้โปรแกรมอ่านหน้าจออ่านรู้เรื่อง) แล้วสลับด้วย flex-col-reverse
          <div key={label} className="flex flex-col-reverse items-center">
            <dt className="mt-1 text-[15px] font-medium text-cocoa-soft">{t(label)}</dt>
            <dd className="font-hand text-4xl leading-tight font-bold md:text-5xl">
              <img src={getFlowerImage(flower)} alt="" className="mx-auto mb-1 size-9" />
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default GardenNumbers;
