"use client";
import { useRef, useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { createBrand } from "@/app/admin/brands/actions";

export default function BrandForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await createBrand(formData);
      if (result.error) {
        setError(result.error);
      } else {
        formRef.current?.reset();
      }
    });
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="glass"
      style={{
        borderRadius: 22,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        marginBottom: 24,
      }}
    >
      <div style={{ fontSize: 16, fontWeight: 700, color: "var(--dark)" }}>
        Add a brand
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <input
          name="name"
          className="glass-input"
          placeholder="Brand name, e.g. OCS"
          required
          style={{ flex: "1 1 240px", width: "auto" }}
        />
        <button
          type="submit"
          disabled={pending}
          className="glass-btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            opacity: pending ? 0.7 : 1,
          }}
        >
          <Plus size={16} />
          {pending ? "Adding..." : "Add brand"}
        </button>
      </div>
      {error && (
        <p style={{ color: "#d32f2f", fontSize: 14, margin: 0 }}>{error}</p>
      )}
    </form>
  );
}
