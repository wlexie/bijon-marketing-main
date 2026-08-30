"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X, ArrowRight } from "lucide-react";

export default function MerchandisePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const popupSeen = sessionStorage.getItem("ocs-merch-popup-seen");
    if (!popupSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        setTimeout(() => setVisible(true), 50);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      setIsOpen(false);
      sessionStorage.setItem("ocs-merch-popup-seen", "true");
    }, 350);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        backgroundColor: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.35s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 680,
          borderRadius: 24,
          overflow: "hidden",
          backgroundColor: "var(--bg)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          transform: visible
            ? "translateY(0) scale(1)"
            : "translateY(24px) scale(0.97)",
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
          position: "relative",
        }}
        className="popup-grid"
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            zIndex: 10,
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "none",
            backgroundColor: "rgba(0,0,0,0.3)",
            backdropFilter: "blur(8px)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "background-color 0.2s",
          }}
          className="btn"
        >
          <X size={16} />
        </button>

        {/* LEFT: Image */}
        <div
          style={{ position: "relative", minHeight: 420, overflow: "hidden" }}
        >
          <img
            src="/merch/ocs/half.jpeg"
            alt="OCS Branded Half Jacket"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          {/* Gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
            }}
          />

          {/* Badge */}
          <div
            style={{
              position: "absolute",
              bottom: 20,
              left: 20,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "var(--accent)",
              }}
            />
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              OCS Official Merchandise
            </span>
          </div>
        </div>

        {/* RIGHT: Content - Made greyer */}
        <div
          style={{
            padding: "40px 36px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 24,
            backgroundColor: "#F5F5F7", // Greyer background
          }}
        >
          {/* Top */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Tag */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "rgba(137,65,0,0.08)",
                border: "1px solid rgba(137,65,0,0.15)",
                padding: "5px 12px",
                borderRadius: 100,
                width: "fit-content",
              }}
            >
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  backgroundColor: "var(--accent)",
                }}
              />
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                }}
              >
                New Collection
              </span>
            </div>

            {/* Headline */}
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 700,
                letterSpacing: "-1.2px",
                lineHeight: 1.05,
                color: "var(--dark)",
                margin: 0,
              }}
            >
              The OCS
              <br />
              <span style={{ color: "var(--primary)" }}>Collection.</span>
            </h2>

            {/* Divider */}
            <div
              style={{
                width: 48,
                height: 3,
                background:
                  "linear-gradient(to right, var(--primary), var(--accent))",
                borderRadius: 2,
              }}
            />

            {/* Description */}
            <p
              style={{
                fontSize: 14,
                color: "var(--text)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Official OCS branded merchandise. Carry the identity beyond the
              brand — built for those who represent.
            </p>
          </div>

          {/* Bottom: CTAs */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "var(--muted)",
                margin: 0,
              }}
            >
              Explore the drop
            </p>

            <Link
              href="/merchandise"
              onClick={handleClose}
              className="btn"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "var(--primary)",
                color: "#fff",
                padding: "14px 20px",
                borderRadius: 12,
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.5px",
                boxShadow: "0 8px 24px -4px rgba(0,74,198,0.4)",
              }}
            >
              <span>Shop Now</span>
              <ArrowRight size={16} />
            </Link>

            <button
              onClick={handleClose}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "transparent",
                border: "1px solid var(--border)",
                color: "var(--muted)",
                padding: "13px 20px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s",
                width: "100%",
              }}
              className="btn"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .popup-grid {
            grid-template-columns: 1fr !important;
            max-height: 80vh !important;
            overflow-y: auto !important;
          }
          .popup-grid > div:first-child {
            min-height: 180px !important;
            max-height: 200px !important;
          }
          .popup-grid > div:last-child {
            padding: 20px 20px 24px !important;
            gap: 16px !important;
          }
          .popup-grid > div:last-child > div:first-child {
            gap: 10px !important;
          }
          .popup-grid > div:last-child h2 {
            font-size: 24px !important;
          }
          .popup-grid > div:last-child p {
            font-size: 13px !important;
          }
          .popup-grid > div:last-child .btn {
            padding: 12px 16px !important;
            font-size: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
