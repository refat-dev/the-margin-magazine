/** Edit (or create when id = "new") an article. */
import { notFound } from "next/navigation";
import { authors, categories, getPostById } from "@/lib/db";
import Editor from "./Editor";
export const dynamic = "force-dynamic";
export default function EditPost({ params }: { params: { id: string } }) {
  const isNew = params.id === "new";
  const post = isNew ? undefined : getPostById(Number(params.id));
  if (!isNew && !post) notFound();
  return <Editor post={post} cats={categories()} authors={authors()} />;
}
