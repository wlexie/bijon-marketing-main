"use client";
import { useTransition } from "react";
import { setBrandActive } from "@/app/admin/brands/actions";

export default function BrandToggle({
  id,
  active,
}: {
  id: string;
  active: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await setBrandActive(id, !active);
        })
      }
      style={{
        padding: "8px 14px",
        borderRadius: 10,
        border: "1px solid var(--border)",
        background: "rgba(255,255,255,0.08)",
        color: "var(--text)",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {active ? "Switch off" : "Switch on"}
    </button>
  );
}
