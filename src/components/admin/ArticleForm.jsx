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

const MAX_DESCRIPTION = 120;

// ฉบับร่าง: มีแค่ชื่อเรื่องก็เก็บได้ / เผยแพร่: ต้องกรอกให้ครบ เพราะคนอื่นจะได้อ่าน
function validateArticle(form, status) {
  const errors = {};
  const isPublishing = status === "published";
  if (isPublishing && !form.category) errors.category = "เลือกหมวดหมู่ก่อนนะ";
  if (!form.title.trim()) errors.title = "กรอกชื่อเรื่องก่อนนะ";
  if (isPublishing && !form.description.trim()) errors.description = "กรอกคำโปรยก่อนนะ";
  if (isPublishing && !form.content.trim()) errors.content = "กรอกเนื้อหาก่อนนะ";
  return errors;
}

// ฟอร์มบทความ ใช้ทั้งตอนสร้าง (ไม่มี post) และตอนแก้ไข (มี post)
function ArticleForm({ post, categories }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    image: post?.image ?? "",
    category: post?.category ?? "",
    title: post?.title ?? "",
    description: post?.description ?? "",
    content: post?.content ?? "",
  });
  const [errors, setErrors] = useState({});
  const [isDeleting, setIsDeleting] = useState(false);
  const author = post?.author ?? user.name;

  // ใช้ค่าล่าสุด (current) เพราะการเปิดรูปใช้เวลา ระหว่างนั้นอาจพิมพ์ช่องอื่นอยู่
  function setField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  const handleChange = (event) => setField(event.target.name, event.target.value);

  // status = "draft" หรือ "published" ตามปุ่มที่กด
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
      author,
      status,
    };
    try {
      if (post) await updatePost(post.id, data);
      else await createPost(data);
    } catch {
      return toast.error("บันทึกไม่สำเร็จ", { description: "ลองกดบันทึกอีกครั้งนะ" });
    }

    if (status === "published") {
      toast.success("เผยแพร่บทความแล้ว", { description: "ทุกคนอ่านได้ที่หน้าแรกเลย" });
    } else {
      toast.success("บันทึกฉบับร่างแล้ว", { description: "ยังไม่แสดงบนหน้าเว็บ จนกว่าจะเผยแพร่" });
    }
    navigate("/admin/articles");
  }

  return (
    <>
      <AdminHeader title={post ? "แก้ไขบทความ" : "สร้างบทความ"}>
        <button type="button" onClick={() => handleSave("draft")} className={secondaryButton}>
          บันทึกเป็นฉบับร่าง
        </button>
        <button type="button" onClick={() => handleSave("published")} className={primaryButton}>
          บันทึกและเผยแพร่
        </button>
      </AdminHeader>

      <div className="max-w-4xl space-y-6 px-6 py-8 lg:px-12">
        <ThumbnailPicker value={form.image} onChange={(url) => setField("image", url)} />

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="font-semibold">
              หมวดหมู่
            </label>
            <OptionSelect
              id="category"
              value={form.category}
              onChange={(value) => setField("category", value)}
              options={categories.map(({ name }) => ({ value: name, label: name }))}
              placeholder="เลือกหมวดหมู่"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? "category-error" : undefined}
              className={`mt-1.5 rounded-2xl px-4 ${errors.category ? "aria-invalid:border-rose aria-invalid:ring-0" : "border-cocoa/15"}`}
            />
            {errors.category && (
              <p id="category-error" className="mt-1.5 text-sm text-rose">
                {errors.category}
              </p>
            )}
          </div>
          <FormField label="ผู้เขียน (แก้ไขไม่ได้)" name="author" value={author} disabled />
        </div>

        <FormField
          label="ชื่อเรื่อง"
          name="title"
          maxLength={100}
          placeholder="ชื่อบทความ"
          value={form.title}
          onChange={handleChange}
          error={errors.title}
        />
        <FormField
          label={`คำโปรย (ไม่เกิน ${MAX_DESCRIPTION} ตัวอักษร)`}
          name="description"
          multiline
          rows={3}
          maxLength={MAX_DESCRIPTION}
          placeholder="เล่าสั้น ๆ ว่าบทความนี้เกี่ยวกับอะไร"
          value={form.description}
          onChange={handleChange}
          error={errors.description}
        />
        <FormField
          label="เนื้อหา (ใช้ Markdown ได้ เช่น ## หัวข้อ)"
          name="content"
          multiline
          rows={14}
          placeholder="ค่อย ๆ เล่าได้เลย"
          value={form.content}
          onChange={handleChange}
          error={errors.content}
        />

        {post && (
          <button
            type="button"
            onClick={() => setIsDeleting(true)}
            className="flex min-h-11 items-center gap-2 font-semibold text-rose underline underline-offset-4 hover:text-cocoa"
          >
            <Trash2 className="size-4" aria-hidden="true" /> ลบบทความ
          </button>
        )}
      </div>

      <DeleteArticleDialog
        post={post}
        open={isDeleting}
        onOpenChange={setIsDeleting}
        onDeleted={() => navigate("/admin/articles")}
      />
    </>
  );
}

export default ArticleForm;
