"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LogIn, LayoutDashboard, User } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AuthButton() {
  const [state, setState] = useState<"loading" | "out" | "staff" | "customer">(
    "loading",
  );

  useEffect(() => {
    const check = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setState("out");
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();
      setState(
        profile && ["super_admin", "brand_admin"].includes(profile.role)
          ? "staff"
          : "customer",
      );
    };

    check();
    const { data: sub } = supabase.auth.onAuthStateChange(() => check());
    return () => sub.subscription.unsubscribe();
  }, []);

  if (state === "loading") return null;

  const href = state === "out" ? "/login" : state === "staff" ? "/admin" : "/";
  const label =
    state === "out"
      ? "Sign in"
      : state === "staff"
        ? "Dashboard"
        : "My account";
  const Icon =
    state === "out" ? LogIn : state === "staff" ? LayoutDashboard : User;

  return (
    <>
      <Link href={href} className="auth-btn">
        <Icon size={16} />
        {label}
      </Link>

      <style>{`
        .auth-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          color: #1a1000;
          background: linear-gradient(135deg, #ff8a1f, #ffb347);
          box-shadow: 0 10px 24px -8px rgba(255, 138, 31, 0.6);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .auth-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px -8px rgba(255, 138, 31, 0.75);
        }
      `}</style>
    </>
  );
}
