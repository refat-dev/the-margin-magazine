/** Subscribers list with delete and CSV export. */
import { db, fmtDate } from "@/lib/db";
import { deleteSubscriber } from "../../actions";
export const dynamic = "force-dynamic";
export default function Subscribers() {
  const rows = db().prepare("SELECT * FROM subscribers ORDER BY id DESC").all() as { id: number; email: string; created_at: string }[];
  return (
    <div className="bg-white p-6">
      <div className="mb-4 flex items-end justify-between"><h1 className="font-display text-3xl font-black">Subscribers <span className="text-mute">({rows.length})</span></h1><a href="/api/admin/subscribers.csv" className="btn">Export CSV</a></div>
      {rows.length ? <table className="w-full text-left text-sm"><thead className="border-b border-ink text-xs uppercase tracking-wider text-mute"><tr><th className="py-2">Email</th><th>Joined</th><th /></tr></thead>
        <tbody>{rows.map((s) => <tr key={s.id} className="border-b border-rule"><td className="py-2">{s.email}</td><td>{fmtDate(s.created_at)}</td><td className="text-right"><form action={deleteSubscriber}><input type="hidden" name="id" value={s.id} /><button className="text-xs text-red hover:underline">Remove</button></form></td></tr>)}</tbody></table>
        : <p className="py-10 text-center text-mute">No subscribers yet — share the newsletter page!</p>}
    </div>
  );
}
