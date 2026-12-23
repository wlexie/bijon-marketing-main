"use client";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function SignOutButton() {
  const router = useRouter();

  const signOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      onClick={signOut}
      style={{
        width: "100%",
        padding: "11px 14px",
        borderRadius: 12,
        border: "1px solid var(--border)",
        background: "rgba(255,255,255,0.08)",
        color: "var(--text)",
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      Sign out
    </button>
  );
}
