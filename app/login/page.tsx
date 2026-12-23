"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import "../glass.css";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, phone },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      setLoading(false);
      if (error) {
        setError(error.message);
        return;
      }
      if (data.session) {
        router.push("/");
        router.refresh();
      } else {
        setMessage(
          "Account created. Check your email and click the link to confirm.",
        );
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error || !data.user) {
        setLoading(false);
        setError(error?.message ?? "Could not sign in.");
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();
      setLoading(false);
      const isStaff =
        profile && ["super_admin", "brand_admin"].includes(profile.role);
      router.push(isStaff ? "/admin" : "/");
      router.refresh();
    }
  };

  return (
    <main
      className="glass-bg"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1.1fr 1fr",
        alignItems: "center",
        gap: 48,
        padding: "110px 6vw 60px",
      }}
    >
      {/* Brand panel */}
      <div className="login-hero" style={{ maxWidth: 520 }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#ff8a1f",
          }}
        >
          Bijon Marketing
        </span>
        <h1
          style={{
            fontSize: "clamp(34px, 4.4vw, 58px)",
            fontWeight: 700,
            letterSpacing: "-1.5px",
            lineHeight: 1.08,
            color: "var(--dark)",
            margin: "14px 0 18px",
          }}
        >
          One place for{" "}
          <span
            style={{
              background: "linear-gradient(135deg, var(--primary), #ff8a1f)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            brands, products and orders.
          </span>
        </h1>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.75,
            color: "var(--text)",
            margin: 0,
          }}
        >
          Shop brand merchandise, track your orders, or manage your brand. Sign
          in with the account you registered with.
        </p>
      </div>

      {/* Glass form */}
      <form
        onSubmit={submit}
        className="glass"
        style={{
          width: "100%",
          maxWidth: 440,
          justifySelf: "center",
          borderRadius: 24,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div>
          <h2
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "var(--dark)",
              margin: 0,
            }}
          >
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h2>
          <p style={{ fontSize: 14, color: "var(--muted)", margin: "6px 0 0" }}>
            {mode === "signin"
              ? "Sign in to continue."
              : "It only takes a minute."}
          </p>
        </div>

        {mode === "signup" && (
          <>
            <input
              className="glass-input"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <input
              className="glass-input"
              placeholder="Phone (e.g. 07XX XXX XXX)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </>
        )}

        <input
          className="glass-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="glass-input"
          type="password"
          placeholder="Password (8+ characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p style={{ color: "#d32f2f", fontSize: 14, margin: 0 }}>{error}</p>
        )}
        {message && (
          <p style={{ color: "var(--primary)", fontSize: 14, margin: 0 }}>
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="glass-btn"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading
            ? "Please wait..."
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setError("");
            setMessage("");
          }}
          style={{
            background: "none",
            border: "none",
            color: "var(--primary)",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {mode === "signin"
            ? "New here? Create an account"
            : "Already have an account? Sign in"}
        </button>
      </form>

      <style>{`
        @media (max-width: 900px) {
          main.glass-bg { grid-template-columns: 1fr !important; padding-top: 100px !important; }
          .login-hero { display: none; }
        }
      `}</style>
    </main>
  );
}
