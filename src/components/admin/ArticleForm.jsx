import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { createPost, updatePost } from "@/api/posts";
import { useAuth } from "@/auth/AuthContext";
import FormField from "@/components/auth/FormField";
import AdminHeader from "./AdminHeader";
import { primaryButton, secondaryButton } from "./buttonStyles";
import DeleteArticleDialog from "./DeleteArticleDialog";
import OptionSelect from "./OptionSelect";
import ThumbnailPicker from "./ThumbnailPicker";
import { useLanguage } from "@/language/LanguageContext";

const MAX_DESCRIPTION = 120;

// ข้อความแจ้งเตือนหลังบันทึก แยกตามสถานะ
const savedMessages = {
  draft: ["บันทึกฉบับร่างแล้ว", "ยังไม่แสดงบนหน้าเว็บ จนกว่าจะเผยแพร่"],
  pending: ["ส่งให้แอดมินตรวจแล้ว", "ผ่านแล้วจะขึ้นที่หน้าบทความนะ"],
  returned: ["ส่งกลับให้ผู้เขียนแล้ว", "ผู้เขียนจะเห็นข้อความของคุณ"],
  published: ["เผยแพร่บทความแล้ว", "ทุกคนอ่านได้ที่หน้าบทความเลย"],
};

// ฉบับร่าง: มีแค่ชื่อเรื่องก็เก็บได้ / ส่งตรวจหรือเผยแพร่: ต้องกรอกให้ครบ เพราะคนอื่นจะได้อ่าน
// ส่งกลับให้ปรับ: ต้องบอกผู้เขียนด้วยว่าให้ปรับตรงไหน
function validateArticle(form, status) {
  const errors = {};
  if (status === "returned") {
    if (!form.reviewNote.trim()) errors.reviewNote = "บอกผู้เขียนหน่อยว่าอยากให้ปรับตรงไหน";
    return errors;
  }
  const isPublishing = status === "published" || status === "pending";
  if (isPublishing && !form.category) errors.category = "เลือกหมวดหมู่ก่อนนะ";
  if (!form.title.trim()) errors.title = "กรอกชื่อเรื่องก่อนนะ";
  if (isPublishing && !form.description.trim()) errors.description = "กรอกคำโปรยก่อนนะ";
  if (isPublishing && !form.content.trim()) errors.content = "กรอกเนื้อหาก่อนนะ";
  return errors;
}

// ฟอร์มบทความ ใช้ทั้งตอนสร้าง (ไม่มี post) และตอนแก้ไข (มี post)
// แอดมิน (isAdmin) เผยแพร่ได้เลย / สมาชิกส่งให้แอดมินตรวจก่อน
function ArticleForm({ post, categories, isAdmin }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    image: post?.image ?? "",
    category: post?.category ?? "",
    title: post?.title ?? "",
    description: post?.description ?? "",
    content: post?.content ?? "",
    reviewNote: post?.reviewNote ?? "",
  });
  const [errors, setErrors] = useState({});
  const [isDeleting, setIsDeleting] = useState(false);
  const author = post?.author ?? user.name;
  const title = post ? t("แก้ไขบทความ") : t("เขียนบทความ");
  const listPath = isAdmin ? "/admin/articles" : "/my-articles";
  // แอดมินกำลังดูบทความที่สมาชิกคนอื่นเขียน
  const isReviewing = Boolean(isAdmin && post?.authorEmail && post.authorEmail !== user.email);

  // ใช้ค่าล่าสุด (current) เพราะการเปิดรูปใช้เวลา ระหว่างนั้นอาจพิมพ์ช่องอื่นอยู่
  function setField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  const handleChange = (event) => setField(event.target.name, event.target.value);

  // status = สถานะใหม่ของบทความ ตามปุ่มที่กด (ดูทั้งหมดใน data/postStatuses.js)
  async function handleSave(status) {
    const newErrors = validateArticle(form, status);
    setErrors(newErrors);
    const firstError = Object.keys(newErrors)[0];
    if (firstError) return document.getElementById(firstError).focus();

    const data = {
      ...form,
      category: form.category || null,
      title: form.title.trim(),
      description: form.description.trim(),
      reviewNote: status === "returned" ? form.reviewNote.trim() : "", // ส่งใหม่หรือผ่านแล้ว ล้างข้อความเก่า
      author,
      status,
    };
    try {
      if (post) await updatePost(post.id, data);
      else await createPost({ ...data, authorEmail: user.email });
    } catch {
      return toast.error(t("บันทึกไม่สำเร็จ"), { description: t("ลองกดบันทึกอีกครั้งนะ") });
    }

    const [message, description] = savedMessages[status];
    toast.success(t(message), { description: t(description) });
    navigate(listPath);
  }

  const buttons = (
    <>
      <button
        type="button"
        onClick={() => handleSave(isReviewing ? "returned" : "draft")}
        className={secondaryButton}
      >
        {isReviewing ? t("ส่งกลับให้ปรับ") : t("บันทึกเป็นฉบับร่าง")}
      </button>
      <button
        type="button"
        onClick={() => handleSave(isAdmin ? "published" : "pending")}
        className={primaryButton}
      >
        {isAdmin ? t("บันทึกและเผยแพร่") : t("ส่งให้แอดมินตรวจ")}
      </button>
    </>
  );

  return (
    <>
      {/* แอดมิน: ปุ่มอยู่บนแถบหัวข้อ / สมาชิก: ปุ่มอยู่ท้ายฟอร์ม */}
      {isAdmin ? (
        <AdminHeader title={title}>{buttons}</AdminHeader>
      ) : (
        <h1 className="font-hand text-3xl font-bold">{title}</h1>
      )}

      <div className={`space-y-6 ${isAdmin ? "max-w-4xl px-6 py-8 lg:px-12" : "mt-6"}`}>
        {!isAdmin && post?.status === "returned" && (
          <p className="rounded-2xl bg-blush px-4 py-3 text-sm leading-relaxed break-words">
            <strong>{t("แอดมินขอให้ปรับ:")}</strong> {post.reviewNote}
          </p>
        )}
        {!isAdmin && post?.status === "published" && (
          <p className="rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
            {t("บทความนี้เผยแพร่แล้ว ถ้าบันทึกการแก้ไข จะซ่อนจากหน้าเว็บจนกว่าแอดมินจะตรวจอีกครั้ง")}
          </p>
        )}
        {isReviewing && (
          <FormField
            label={t("ข้อความถึงผู้เขียน (ใช้ตอนส่งกลับให้ปรับ)")}
            name="reviewNote"
            multiline
            rows={3}
            maxLength={300}
            placeholder={t("เช่น ชอบเรื่องนี้มาก อยากให้เล่าตอนจบเพิ่มอีกนิด")}
            value={form.reviewNote}
            onChange={handleChange}
            error={errors.reviewNote}
          />
        )}
        <ThumbnailPicker value={form.image} onChange={(url) => setField("image", url)} />

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="font-semibold">
              {t("หมวดหมู่")}
            </label>
            <OptionSelect
              id="category"
              value={form.category}
              onChange={(value) => setField("category", value)}
              options={categories.map(({ name }) => ({ value: name, label: name }))}
              placeholder={t("เลือกหมวดหมู่")}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? "category-error" : undefined}
              className={`mt-1.5 rounded-2xl px-4 ${errors.category ? "aria-invalid:border-rose aria-invalid:ring-0" : "border-cocoa/15"}`}
            />
            {errors.category && (
              <p id="category-error" className="mt-1.5 text-sm text-rose">
                {t(errors.category)}
              </p>
            )}
          </div>
          <FormField label={t("ผู้เขียน (แก้ไขไม่ได้)")} name="author" value={author} disabled />
        </div>

        <FormField
          label={t("ชื่อเรื่อง")}
          name="title"
          maxLength={100}
          placeholder={t("ชื่อบทความ")}
          value={form.title}
          onChange={handleChange}
          error={errors.title}
        />
        <FormField
          label={t("คำโปรย (ไม่เกิน {MAX_DESCRIPTION} ตัวอักษร)", { MAX_DESCRIPTION })}
          name="description"
          multiline
          rows={3}
          maxLength={MAX_DESCRIPTION}
          placeholder={t("เล่าสั้น ๆ ว่าบทความนี้เกี่ยวกับอะไร")}
          value={form.description}
          onChange={handleChange}
          error={errors.description}
        />
        <FormField
          label={t("เนื้อหา (ใช้ Markdown ได้ เช่น ## หัวข้อ)")}
          name="content"
          multiline
          rows={14}
          placeholder={t("ค่อย ๆ เล่าได้เลย")}
          value={form.content}
          onChange={handleChange}
          error={errors.content}
        />

        {!isAdmin && <div className="flex flex-wrap gap-2">{buttons}</div>}

        {post && (
          <button
            type="button"
            onClick={() => setIsDeleting(true)}
            className="flex min-h-11 items-center gap-2 font-semibold text-rose underline underline-offset-4 hover:text-cocoa"
          >
            <Trash2 className="size-4" aria-hidden="true" /> {t("ลบบทความ")}
          </button>
        )}
      </div>

      <DeleteArticleDialog
        post={post}
        open={isDeleting}
        onOpenChange={setIsDeleting}
        onDeleted={() => navigate(listPath)}
      />
    </>
  );
}

export default ArticleForm;
