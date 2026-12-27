import { toast } from "sonner";
import { deletePost } from "@/api/posts";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useLanguage } from "@/language/LanguageContext";

// ถามยืนยันแล้วลบบทความ ใช้ทั้งหน้ารายการและหน้าแก้ไข / onDeleted = ทำอะไรต่อหลังลบสำเร็จ
function DeleteArticleDialog({ post, open, onOpenChange, onDeleted }) {
  const { t } = useLanguage();
  async function handleDelete() {
    try {
      await deletePost(post.id);
      toast.success(t("ลบบทความแล้ว"), { description: post.title });
      onDeleted();
    } catch {
      toast.error(t("ลบไม่สำเร็จ"), { description: t("ลองใหม่อีกครั้งนะ") });
    }
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("ลบบทความนี้ไหม?")}
      description={t("“{title}” จะหายไปจากหน้าเว็บด้วย", { title: post?.title })}
      confirmLabel={t("ลบ")}
      onConfirm={handleDelete}
      isDanger
    />
  );
}

export default DeleteArticleDialog;
