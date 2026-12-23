"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Building2, Package, ShoppingBag } from "lucide-react";

const icons = {
  overview: LayoutDashboard,
  brands: Building2,
  products: Package,
  orders: ShoppingBag,
};

export default function AdminNav({
  links,
}: {
  links: { href: string; label: string; icon: keyof typeof icons }[];
}) {
  const pathname = usePathname();

  return (
    <nav style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {links.map((l) => {
        const Icon = icons[l.icon];
        const active =
          l.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "11px 14px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              textDecoration: "none",
              color: active ? "#fff" : "var(--text)",
              background: active
                ? "linear-gradient(135deg, var(--primary), #2a74ff)"
                : "transparent",
              boxShadow: active
                ? "0 10px 24px -10px rgba(0,74,198,0.6)"
                : "none",
              transition: "all 0.2s",
            }}
          >
            <Icon size={18} />
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
