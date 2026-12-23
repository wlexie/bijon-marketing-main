import { Building2, Package, ShoppingBag, Clock } from "lucide-react";
import { createClient } from "@/lib/supabase-server";

export default async function AdminOverview() {
  const supabase = await createClient();

  const [brands, products, orders, pending] = await Promise.all([
    supabase.from("brands").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
  ]);

  const cards = [
    {
      label: "Brands",
      value: brands.count ?? 0,
      Icon: Building2,
      tone: "blue",
    },
    {
      label: "Products",
      value: products.count ?? 0,
      Icon: Package,
      tone: "orange",
    },
    {
      label: "Orders",
      value: orders.count ?? 0,
      Icon: ShoppingBag,
      tone: "blue",
    },
    {
      label: "Pending orders",
      value: pending.count ?? 0,
      Icon: Clock,
      tone: "orange",
    },
  ];

  const tones = {
    blue: { bg: "rgba(0,74,198,0.14)", fg: "var(--primary)" },
    orange: { bg: "rgba(255,138,31,0.18)", fg: "#ff8a1f" },
  };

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
        Overview
      </h1>
      <p style={{ color: "var(--muted)", margin: "0 0 28px", fontSize: 15 }}>
        A quick look at the platform.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 18,
        }}
      >
        {cards.map(({ label, value, Icon, tone }) => (
          <div
            key={label}
            className="glass"
            style={{
              borderRadius: 22,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 14,
                display: "grid",
                placeItems: "center",
                background: tones[tone as "blue" | "orange"].bg,
                color: tones[tone as "blue" | "orange"].fg,
              }}
            >
              <Icon size={22} />
            </div>
            <div>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 700,
                  color: "var(--dark)",
                  lineHeight: 1,
                }}
              >
                {value}
              </div>
              <div
                style={{ fontSize: 14, color: "var(--muted)", marginTop: 6 }}
              >
                {label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
