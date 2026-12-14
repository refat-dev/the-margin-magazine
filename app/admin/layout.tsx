/** Admin root: no-index metadata. The sidebar shell lives in the (panel) route group so /admin/login stays clean. */
export const metadata = { title: "Editor", robots: { index: false, follow: false } };
export default function AdminRoot({ children }: { children: React.ReactNode }) { return <div className="min-h-[70vh] bg-[#EFECE5] py-6">{children}</div>; }
