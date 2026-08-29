"use client";
import { useState } from "react";
import { X, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";

const products = [
  {
    id: "hoodie",
    name: "OCS Hoodie",
    price: 3500,
    image: "/merch/ocs/hoodie.jpeg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Premium OCS branded hoodie. Stay warm and represent your pride.",
    badge: "New",
  },
  {
    id: "half-jacket",
    name: "OCS Half Jacket",
    price: 3600,
    image: "/merch/ocs/half.jpeg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Classic OCS half jacket. Lightweight, stylish and built to last.",
    badge: "New",
  },
  {
    id: "sweatshirt",
    name: "OCS Sweat Shirt",
    price: 3500,
    image: "/merch/ocs/sweatshirt.jpeg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "OCS round neck sweat shirt. Comfortable everyday wear.",
    badge: "New",
  },
  {
    id: "thermal-cup",
    name: "OCS Thermal Cup",
    price: 2500,
    image: "/merch/ocs/flask.jpeg",
    sizes: [],
    description:
      "Official OCS branded thermal cup. Keep your drinks hot or cold.",
    badge: "New",
  },
  {
    id: "cap",
    name: "OCS Cap",
    price: 500,
    image: "/merch/ocs/cap.jpeg",
    sizes: [],
    description: "Classic OCS branded cap. One size fits all.",
    badge: "New",
  },
  {
    id: "keyring",
    name: "OCS Key Ring",
    price: 350,
    image: "/merch/ocs/key.jpeg",
    sizes: [],
    description: "Official OCS key ring. Carry the crest wherever you go.",
    badge: "New",
  },
];

type Product = (typeof products)[0];

type OrderForm = {
  name: string;
  email: string;
  phone: string;
  location: string;
  size: string;
  quantity: number;
  notes: string;
};

export default function MerchandisePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<OrderForm>({
    name: "",
    email: "",
    phone: "",
    location: "",
    size: "",
    quantity: 1,
    notes: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState("");

  const openOrder = (product: Product) => {
    setSelectedProduct(product);
    setForm({
      name: "",
      email: "",
      phone: "",
      location: "",
      size: "",
      quantity: 1,
      notes: "",
    });
    setSent(false);
    document.body.style.overflow = "hidden";
  };

  const closeOrder = () => {
    setSelectedProduct(null);
    document.body.style.overflow = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // EmailJS will be wired here later
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  const inputStyle = (name: string): React.CSSProperties => ({
    width: "100%",
    backgroundColor: "var(--bg-section)",
    border: `1.5px solid ${focus === name ? "var(--primary)" : "var(--border)"}`,
    borderRadius: 10,
    padding: "13px 16px",
    fontSize: 15,
    color: "var(--dark)",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxShadow: focus === name ? "0 0 0 3px rgba(0,74,198,0.1)" : "none",
    fontFamily: "'Bricolage Grotesque', sans-serif",
  });

  const total = selectedProduct ? selectedProduct.price * form.quantity : 0;

  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(150deg, #131b2e 0%, #1e3a8a 100%)",
          padding: "140px 32px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "-5%",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(0,74,198,0.2) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "-5%",
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, rgba(137,65,0,0.15) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* OCS badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              padding: "8px 16px",
              borderRadius: 100,
              marginBottom: 24,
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
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.8)",
              }}
            >
              OCS Official Merchandise
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 800,
              letterSpacing: "-2px",
              color: "#fff",
              lineHeight: 1.05,
              marginBottom: 20,
              maxWidth: 700,
            }}
          >
            Wear Your <span style={{ color: "var(--accent)" }}>Pride.</span>
          </h1>

          <p
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.75,
              maxWidth: 520,
              marginBottom: 0,
            }}
          >
            Official OCS branded merchandise. Every piece carries the crest —
            built for those who represent.
          </p>
        </div>
      </section>

      {/* Products grid */}
      <section
        style={{
          backgroundColor: "var(--bg)",
          padding: "80px 32px 120px",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Section header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 48,
            }}
          >
            <div
              style={{
                width: 40,
                height: 2,
                backgroundColor: "var(--accent)",
                borderRadius: 2,
              }}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}
            >
              The Collection
            </span>
          </div>

          {/* Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 28,
            }}
            className="merch-grid"
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="hover-lift"
                style={{
                  backgroundColor: "var(--card)",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onClick={() => openOrder(product)}
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "1/1",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                    className="merch-img"
                  />

                  {/* Badge */}
                  {product.badge && (
                    <div
                      style={{
                        position: "absolute",
                        top: 14,
                        left: 14,
                        backgroundColor: "var(--accent)",
                        color: "#fff",
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        padding: "4px 12px",
                        borderRadius: 100,
                      }}
                    >
                      {product.badge}
                    </div>
                  )}

                  {/* Quick order overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,74,198,0.85)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "opacity 0.3s ease",
                    }}
                    className="merch-overlay"
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        color: "#fff",
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      <ShoppingBag size={18} /> Order Now
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div
                  style={{
                    padding: "20px 24px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 8,
                    }}
                  >
                    <h3
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "var(--dark)",
                        margin: 0,
                        lineHeight: 1.2,
                      }}
                    >
                      {product.name}
                    </h3>
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: "var(--primary)",
                        flexShrink: 0,
                      }}
                    >
                      KSh {product.price.toLocaleString()}
                    </span>
                  </div>

                  <p
                    style={{
                      fontSize: 13,
                      color: "var(--text)",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {product.description}
                  </p>

                  {/* Sizes preview */}
                  {product.sizes.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginTop: 4,
                      }}
                    >
                      {product.sizes.map((s) => (
                        <span
                          key={s}
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: "var(--muted)",
                            backgroundColor: "var(--bg-section)",
                            border: "1px solid var(--border)",
                            padding: "2px 8px",
                            borderRadius: 6,
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openOrder(product);
                    }}
                    className="btn"
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: "var(--primary)",
                      color: "#fff",
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: 10,
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      boxShadow: "0 6px 20px -4px rgba(0,74,198,0.35)",
                      width: "100%",
                    }}
                  >
                    <span>Place Order</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Modal */}
      {selectedProduct && (
        <div
          onClick={closeOrder}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            backgroundColor: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            animation: "fadeIn 0.2s ease",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 560,
              backgroundColor: "var(--card)",
              borderRadius: 24,
              overflow: "hidden",
              maxHeight: "90vh",
              overflowY: "auto",
              animation: "slideUp 0.3s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {/* Modal header */}
            <div
              style={{
                position: "sticky",
                top: 0,
                zIndex: 2,
                backgroundColor: "var(--card)",
                padding: "20px 24px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "var(--dark)",
                    margin: 0,
                  }}
                >
                  {selectedProduct.name}
                </h3>
                <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
                  KSh {selectedProduct.price.toLocaleString()} per item
                </p>
              </div>
              <button
                onClick={closeOrder}
                className="btn"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  backgroundColor: "var(--bg-section)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "var(--text)",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {sent ? (
              <div
                style={{
                  padding: "60px 24px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    backgroundColor: "rgba(0,74,198,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                  }}
                >
                  ✅
                </div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "var(--dark)",
                    margin: 0,
                  }}
                >
                  Order Sent!
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "var(--text)",
                    margin: 0,
                    maxWidth: 320,
                    lineHeight: 1.65,
                  }}
                >
                  Thank you! Our team will review your order and contact you
                  within 24 hours to confirm availability and delivery details.
                </p>
                <button
                  onClick={closeOrder}
                  className="btn"
                  style={{
                    backgroundColor: "var(--primary)",
                    color: "#fff",
                    border: "none",
                    padding: "13px 32px",
                    borderRadius: 12,
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 8px 20px -4px rgba(0,74,198,0.35)",
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                {/* Product summary */}
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "center",
                    backgroundColor: "var(--bg-section)",
                    borderRadius: 12,
                    padding: "14px 16px",
                    border: "1px solid var(--border)",
                  }}
                >
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 10,
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--dark)",
                      }}
                    >
                      {selectedProduct.name}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--primary)",
                        fontWeight: 700,
                      }}
                    >
                      KSh {selectedProduct.price.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Size selection */}
                {selectedProduct.sizes.length > 0 && (
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 8 }}
                  >
                    <label
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--text)",
                      }}
                    >
                      Select Size{" "}
                      <span style={{ color: "var(--accent)" }}>*</span>
                    </label>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {selectedProduct.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, size: s })}
                          style={{
                            padding: "8px 16px",
                            borderRadius: 10,
                            border: `1.5px solid ${form.size === s ? "var(--primary)" : "var(--border)"}`,
                            backgroundColor:
                              form.size === s
                                ? "rgba(0,74,198,0.08)"
                                : "var(--bg-section)",
                            color:
                              form.size === s
                                ? "var(--primary)"
                                : "var(--text)",
                            fontSize: 13,
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 8 }}
                >
                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--text)",
                    }}
                  >
                    Quantity
                  </label>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          quantity: Math.max(1, form.quantity - 1),
                        })
                      }
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        border: "1.5px solid var(--border)",
                        backgroundColor: "var(--bg-section)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "var(--dark)",
                      }}
                      className="btn"
                    >
                      <Minus size={14} />
                    </button>
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: "var(--dark)",
                        minWidth: 32,
                        textAlign: "center",
                      }}
                    >
                      {form.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({ ...form, quantity: form.quantity + 1 })
                      }
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        border: "none",
                        backgroundColor: "var(--primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "#fff",
                      }}
                      className="btn"
                    >
                      <Plus size={14} />
                    </button>
                    <span style={{ fontSize: 14, color: "var(--muted)" }}>
                      × KSh {selectedProduct.price.toLocaleString()} ={" "}
                      <strong
                        style={{ color: "var(--primary)", marginLeft: 6 }}
                      >
                        KSh {total.toLocaleString()}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: 1, backgroundColor: "var(--border)" }} />

                {/* Customer details */}
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 4 }}
                >
                  <p
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      margin: 0,
                    }}
                  >
                    Your Details
                  </p>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                  className="form-row"
                >
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 7 }}
                  >
                    <label
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: "var(--text)",
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      onFocus={() => setFocus("name")}
                      onBlur={() => setFocus("")}
                      style={inputStyle("name")}
                    />
                  </div>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 7 }}
                  >
                    <label
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: "var(--text)",
                      }}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="john@email.com"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      onFocus={() => setFocus("email")}
                      onBlur={() => setFocus("")}
                      style={inputStyle("email")}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                  className="form-row"
                >
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 7 }}
                  >
                    <label
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: "var(--text)",
                      }}
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="+254 700 000 000"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      onFocus={() => setFocus("phone")}
                      onBlur={() => setFocus("")}
                      style={inputStyle("phone")}
                    />
                  </div>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 7 }}
                  >
                    <label
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: "var(--text)",
                      }}
                    >
                      Delivery Location *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Nairobi, Westlands"
                      required
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      onFocus={() => setFocus("location")}
                      onBlur={() => setFocus("")}
                      style={inputStyle("location")}
                    />
                  </div>
                </div>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: 7 }}
                >
                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "var(--text)",
                    }}
                  >
                    Additional Notes (optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any special requests or instructions..."
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    onFocus={() => setFocus("notes")}
                    onBlur={() => setFocus("")}
                    style={{ ...inputStyle("notes"), resize: "vertical" }}
                  />
                </div>

                {/* Total + Submit */}
                <div
                  style={{
                    backgroundColor: "var(--bg-section)",
                    borderRadius: 12,
                    padding: "16px 20px",
                    border: "1px solid var(--border)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginBottom: 2,
                      }}
                    >
                      Order Total
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: "var(--primary)",
                      }}
                    >
                      KSh {total.toLocaleString()}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--muted)",
                      textAlign: "right",
                      maxWidth: 160,
                      lineHeight: 1.5,
                    }}
                  >
                    Our team will confirm availability
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn"
                  disabled={
                    loading || (selectedProduct.sizes.length > 0 && !form.size)
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    backgroundColor:
                      loading ||
                      (selectedProduct.sizes.length > 0 && !form.size)
                        ? "rgba(0,74,198,0.5)"
                        : "var(--primary)",
                    color: "#fff",
                    border: "none",
                    padding: "16px",
                    borderRadius: 12,
                    fontSize: 15,
                    fontWeight: 600,
                    cursor:
                      loading ||
                      (selectedProduct.sizes.length > 0 && !form.size)
                        ? "not-allowed"
                        : "pointer",
                    boxShadow: "0 8px 24px -4px rgba(0,74,198,0.35)",
                    width: "100%",
                  }}
                >
                  {loading ? (
                    <>
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          border: "2px solid rgba(255,255,255,0.3)",
                          borderTop: "2px solid #fff",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                        }}
                      />
                      Sending Order...
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={17} />
                      Place Order
                    </>
                  )}
                </button>

                {selectedProduct.sizes.length > 0 && !form.size && (
                  <p
                    style={{
                      fontSize: 12,
                      color: "var(--accent)",
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    Please select a size before placing your order
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      )}

      <style>{`
        .merch-img:hover { transform: scale(1.06); }
        .merch-card:hover .merch-overlay { opacity: 1 !important; }
        .merch-overlay { opacity: 0; }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .merch-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .merch-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
