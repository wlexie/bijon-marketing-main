import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import BrandForm from "@/app/components/admin/BrandForm";
import BrandToggle from "@/app/components/admin/BrandToggle";

export default async function BrandsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user!.id)
    .single();

  // brand admins don't manage brands
  if (profile?.role !== "super_admin") redirect("/admin");

  const { data: brands } = await supabase
    .from("brands")
    .select("id, name, slug, active, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1
        style={{
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "-0.8px",
          color: "var(--dark)",
          margin: "0 0 6px",
        }}
      >
        Brands
      </h1>
      <p style={{ color: "var(--muted)", margin: "0 0 28px", fontSize: 15 }}>
        Brands that sell through the platform. Switching a brand off hides it
        and its products from shoppers.
      </p>

      <BrandForm />

      <div style={{ display: "grid", gap: 12 }}>
        {(brands ?? []).length === 0 && (
          <div
            className="glass"
            style={{ borderRadius: 18, padding: 24, color: "var(--muted)" }}
          >
            No brands yet. Add the first one above.
          </div>
        )}

        {(brands ?? []).map((b) => (
          <div
            key={b.id}
            className="glass"
            style={{
              borderRadius: 18,
              padding: "18px 22px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 200px" }}>
              <div
                style={{ fontSize: 17, fontWeight: 700, color: "var(--dark)" }}
              >
                {b.name}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>
                /{b.slug}
              </div>
            </div>

            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                padding: "5px 12px",
                borderRadius: 100,
                color: b.active ? "#1b8a4b" : "#ff8a1f",
                background: b.active
                  ? "rgba(27,138,75,0.14)"
                  : "rgba(255,138,31,0.16)",
              }}
            >
              {b.active ? "Active" : "Off"}
            </span>

            <BrandToggle id={b.id} active={b.active} />
          </div>
        ))}
      </div>
    </div>
  );
}
