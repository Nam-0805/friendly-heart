import { toast } from "sonner";
import { deletePost } from "@/api/posts";
import ConfirmDialog from "@/components/ConfirmDialog";

// ถามยืนยันแล้วลบบทความ ใช้ทั้งหน้ารายการและหน้าแก้ไข / onDeleted = ทำอะไรต่อหลังลบสำเร็จ
function DeleteArticleDialog({ post, open, onOpenChange, onDeleted }) {
  async function handleDelete() {
    try {
      await deletePost(post.id);
      toast.success("ลบบทความแล้ว", { description: post.title });
      onDeleted();
    } catch {
      toast.error("ลบไม่สำเร็จ", { description: "ลองใหม่อีกครั้งนะ" });
    }
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="ลบบทความนี้ไหม?"
      description={`“${post?.title}” จะหายไปจากหน้าเว็บด้วย`}
      confirmLabel="ลบ"
      onConfirm={handleDelete}
      isDanger
    />
  );
}

export default DeleteArticleDialog;
