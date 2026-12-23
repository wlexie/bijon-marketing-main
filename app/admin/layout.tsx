import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import SignOutButton from "@/app/components/admin/SignOutButton";
import AdminNav from "@/app/components/admin/AdminNav";
import "../glass.css";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user!.id)
    .single();

  const isSuperAdmin = profile?.role === "super_admin";

  const links = [
    { href: "/admin", label: "Overview", icon: "overview" as const },
    ...(isSuperAdmin
      ? [{ href: "/admin/brands", label: "Brands", icon: "brands" as const }]
      : []),
    { href: "/admin/products", label: "Products", icon: "products" as const },
    { href: "/admin/orders", label: "Orders", icon: "orders" as const },
  ];

  return (
    <div
      className="glass-bg"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        gap: 20,
        padding: 20,
        overflow: "auto",
      }}
    >
      <aside
        className="glass"
        style={{
          width: 250,
          flexShrink: 0,
          borderRadius: 24,
          padding: 22,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          position: "sticky",
          top: 0,
          alignSelf: "flex-start",
          minHeight: "calc(100vh - 40px)",
        }}
      >
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "var(--dark)" }}>
            Bijon <span style={{ color: "#ff8a1f" }}>Admin</span>
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Platform dashboard
          </div>
        </div>

        <AdminNav links={links} />

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              padding: 12,
              borderRadius: 14,
              border: "1px solid var(--border)",
              fontSize: 13,
              color: "var(--text)",
            }}
          >
            <div style={{ fontWeight: 600, color: "var(--dark)" }}>
              {profile?.full_name}
            </div>
            <div style={{ color: "var(--muted)", textTransform: "capitalize" }}>
              {profile?.role?.replace("_", " ")}
            </div>
          </div>
          <SignOutButton />
          <Link
            href="/"
            style={{
              fontSize: 13,
              color: "var(--primary)",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            ← Back to website
          </Link>
        </div>
      </aside>

      <main style={{ flex: 1, minWidth: 0, padding: "12px 12px 40px" }}>
        {children}
      </main>
    </div>
  );
}
