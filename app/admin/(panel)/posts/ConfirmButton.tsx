"use client";
/** Submit button that asks for confirmation before a destructive action. */
export default function ConfirmButton({ message }: { message: string }) {
  return <button className="border border-red px-2 py-1 text-xs text-red hover:bg-red hover:text-white" onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>Delete</button>;
}
