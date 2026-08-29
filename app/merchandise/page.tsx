"use client";
import { useState } from "react";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  ArrowRight,
  Trash2,
  ShoppingCart,
  ChevronRight,
} from "lucide-react";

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

type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
};

type OrderForm = {
  name: string;
  email: string;
  phone: string;
  location: string;
  notes: string;
};

export default function MerchandisePage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<
    "cart" | "form" | "confirmation"
  >("cart");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState<OrderForm>({
    name: "",
    email: "",
    phone: "",
    location: "",
    notes: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState("");

  // Add to cart
  const addToCart = () => {
    if (!selectedProduct) return;

    const existingItem = cart.find(
      (item) =>
        item.productId === selectedProduct.id && item.size === selectedSize,
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === selectedProduct.id && item.size === selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          productId: selectedProduct.id,
          name: selectedProduct.name,
          price: selectedProduct.price,
          image: selectedProduct.image,
          size: selectedSize || "N/A",
          quantity: quantity,
        },
      ]);
    }

    setSelectedProduct(null);
    setSelectedSize("");
    setQuantity(1);
    document.body.style.overflow = "";

    // Show cart with a subtle animation
    setShowCart(true);
    setCheckoutStep("cart");
  };

  // Remove from cart
  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
    if (cart.length === 1) {
      // If cart becomes empty, go back to cart step
      setCheckoutStep("cart");
    }
  };

  // Update quantity in cart
  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    const updatedCart = [...cart];
    updatedCart[index].quantity = newQuantity;
    setCart(updatedCart);
  };

  // Calculate total
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const openOrderModal = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize("");
    setQuantity(1);
    document.body.style.overflow = "hidden";
  };

  const closeOrderModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = "";
  };

  const toggleCart = () => {
    setShowCart(!showCart);
    if (!showCart) {
      setCheckoutStep("cart");
    }
  };

  const proceedToCheckout = () => {
    setCheckoutStep("form");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Prepare order data
    const orderData = {
      customer: form,
      items: cart,
      total: cartTotal,
      orderDate: new Date().toISOString(),
    };

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setCheckoutStep("confirmation");
    }, 1500);
  };

  const continueShopping = () => {
    setShowCart(false);
    setCheckoutStep("cart");
    setSent(false);
    setCart([]);
    document.body.style.overflow = "";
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

  return (
    <>
      {/* Hero Section */}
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

      {/* Products Grid */}
      <section
        style={{
          backgroundColor: "var(--bg)",
          padding: "80px 32px 120px",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 48,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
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

            <button
              onClick={toggleCart}
              className="btn"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: "var(--primary)",
                color: "#fff",
                border: "none",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                position: "relative",
                boxShadow: "0 4px 16px rgba(0,74,198,0.25)",
              }}
            >
              <ShoppingCart size={18} />
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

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
                onClick={() => openOrderModal(product)}
              >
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
                      <ShoppingBag size={18} /> Add to Cart
                    </div>
                  </div>
                </div>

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

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openOrderModal(product);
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
                    <span>Add to Cart</span>
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add to Cart Modal */}
      {selectedProduct && (
        <div
          onClick={closeOrderModal}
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
              maxWidth: 480,
              backgroundColor: "var(--card)",
              borderRadius: 24,
              overflow: "hidden",
              animation: "slideUp 0.3s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            <div
              style={{
                padding: "24px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "var(--dark)",
                  margin: 0,
                }}
              >
                Add to Cart
              </h3>
              <button
                onClick={closeOrderModal}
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

            <div
              style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 12,
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: "var(--dark)",
                    }}
                  >
                    {selectedProduct.name}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "var(--primary)",
                      fontWeight: 700,
                    }}
                  >
                    KSh {selectedProduct.price.toLocaleString()}
                  </div>
                </div>
              </div>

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
                        onClick={() => setSelectedSize(s)}
                        style={{
                          padding: "8px 16px",
                          borderRadius: 10,
                          border: `1.5px solid ${selectedSize === s ? "var(--primary)" : "var(--border)"}`,
                          backgroundColor:
                            selectedSize === s
                              ? "rgba(0,74,198,0.08)"
                              : "var(--bg-section)",
                          color:
                            selectedSize === s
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

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--text)",
                  }}
                >
                  Quantity
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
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
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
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
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <button
                onClick={addToCart}
                disabled={selectedProduct.sizes.length > 0 && !selectedSize}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  backgroundColor:
                    selectedProduct.sizes.length > 0 && !selectedSize
                      ? "rgba(0,74,198,0.5)"
                      : "var(--primary)",
                  color: "#fff",
                  border: "none",
                  padding: "14px",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor:
                    selectedProduct.sizes.length > 0 && !selectedSize
                      ? "not-allowed"
                      : "pointer",
                  width: "100%",
                  boxShadow: "0 8px 24px -4px rgba(0,74,198,0.35)",
                }}
              >
                <ShoppingBag size={17} />
                Add to Cart - KSh{" "}
                {(selectedProduct.price * quantity).toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer with Checkout Flow */}
      {showCart && (
        <div
          onClick={toggleCart}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            backgroundColor: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            animation: "fadeIn 0.2s ease",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 560,
              height: "100vh",
              backgroundColor: "var(--card)",
              animation: "slideLeft 0.3s cubic-bezier(0.16,1,0.3,1)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Header with Steps */}
            <div
              style={{
                padding: "20px 24px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "var(--dark)",
                    margin: 0,
                  }}
                >
                  {checkoutStep === "cart" && "Your Cart"}
                  {checkoutStep === "form" && "Checkout"}
                  {checkoutStep === "confirmation" && "Order Confirmation"}
                </h3>
                <button
                  onClick={toggleCart}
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

              {/* Step Indicator */}
              {checkoutStep !== "confirmation" && (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      color:
                        checkoutStep === "cart"
                          ? "var(--primary)"
                          : "var(--muted)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor:
                          checkoutStep === "cart"
                            ? "var(--primary)"
                            : "var(--bg-section)",
                        color:
                          checkoutStep === "cart" ? "#fff" : "var(--muted)",
                        fontSize: 11,
                      }}
                    >
                      1
                    </span>
                    Cart
                  </div>
                  <div
                    style={{
                      width: 24,
                      height: 1,
                      backgroundColor: "var(--border)",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      color:
                        checkoutStep === "form"
                          ? "var(--primary)"
                          : "var(--muted)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor:
                          checkoutStep === "form"
                            ? "var(--primary)"
                            : "var(--bg-section)",
                        color:
                          checkoutStep === "form" ? "#fff" : "var(--muted)",
                        fontSize: 11,
                      }}
                    >
                      2
                    </span>
                    Details
                  </div>
                  <div
                    style={{
                      width: 24,
                      height: 1,
                      backgroundColor: "var(--border)",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--muted)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor: "var(--bg-section)",
                        color: "var(--muted)",
                        fontSize: 11,
                      }}
                    >
                      3
                    </span>
                    Confirm
                  </div>
                </div>
              )}
            </div>

            {/* Content based on step */}
            {checkoutStep === "cart" && (
              <>
                {/* Cart Items */}
                <div
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "16px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  {cart.length === 0 ? (
                    <div
                      style={{
                        textAlign: "center",
                        padding: "60px 0",
                        color: "var(--muted)",
                      }}
                    >
                      <ShoppingBag
                        size={48}
                        style={{ marginBottom: 16, opacity: 0.5 }}
                      />
                      <p style={{ fontSize: 16, fontWeight: 500 }}>
                        Your cart is empty
                      </p>
                      <p style={{ fontSize: 14 }}>
                        Browse our collection and add items you love
                      </p>
                    </div>
                  ) : (
                    cart.map((item, index) => (
                      <div
                        key={index}
                        style={{
                          display: "flex",
                          gap: 12,
                          padding: "12px",
                          borderRadius: 12,
                          backgroundColor: "var(--bg-section)",
                          border: "1px solid var(--border)",
                          alignItems: "center",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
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
                            {item.name}
                          </div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>
                            Size: {item.size}
                          </div>
                          <div
                            style={{
                              fontSize: 13,
                              color: "var(--primary)",
                              fontWeight: 700,
                            }}
                          >
                            KSh {item.price.toLocaleString()}
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                            }}
                          >
                            <button
                              onClick={() =>
                                updateQuantity(index, item.quantity - 1)
                              }
                              style={{
                                width: 28,
                                height: 28,
                                borderRadius: 8,
                                border: "1px solid var(--border)",
                                backgroundColor: "var(--bg)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                color: "var(--text)",
                              }}
                            >
                              <Minus size={12} />
                            </button>
                            <span
                              style={{
                                fontSize: 14,
                                fontWeight: 600,
                                minWidth: 20,
                                textAlign: "center",
                              }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(index, item.quantity + 1)
                              }
                              style={{
                                width: 28,
                                height: 28,
                                borderRadius: 8,
                                border: "none",
                                backgroundColor: "var(--primary)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                color: "#fff",
                              }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(index)}
                            style={{
                              background: "none",
                              border: "none",
                              color: "var(--accent)",
                              fontSize: 11,
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Cart Footer */}
                {cart.length > 0 && (
                  <div
                    style={{
                      padding: "20px 24px 30px",
                      borderTop: "1px solid var(--border)",
                      backgroundColor: "var(--bg)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 16,
                      }}
                    >
                      <span style={{ fontSize: 14, color: "var(--text)" }}>
                        Total ({cartItemCount} items)
                      </span>
                      <span
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: "var(--primary)",
                        }}
                      >
                        KSh {cartTotal.toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={proceedToCheckout}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        backgroundColor: "var(--primary)",
                        color: "#fff",
                        border: "none",
                        padding: "14px",
                        borderRadius: 12,
                        fontSize: 15,
                        fontWeight: 600,
                        cursor: "pointer",
                        width: "100%",
                        boxShadow: "0 8px 24px -4px rgba(0,74,198,0.35)",
                      }}
                    >
                      Proceed to Checkout
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </>
            )}

            {checkoutStep === "form" && (
              <form
                onSubmit={handleSubmit}
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                {/* Order Summary */}
                <div
                  style={{
                    backgroundColor: "var(--bg-section)",
                    borderRadius: 12,
                    padding: "16px",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "var(--muted)",
                      marginBottom: 8,
                    }}
                  >
                    Order Summary
                  </div>
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 14,
                        padding: "4px 0",
                        color: "var(--text)",
                      }}
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>
                        KSh {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div
                    style={{
                      borderTop: "1px solid var(--border)",
                      marginTop: 8,
                      paddingTop: 8,
                      display: "flex",
                      justifyContent: "space-between",
                      fontWeight: 700,
                      fontSize: 16,
                      color: "var(--primary)",
                    }}
                  >
                    <span>Total</span>
                    <span>KSh {cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Customer Details */}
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

                {/* Buttons */}
                <div style={{ display: "flex", gap: 12 }}>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("cart")}
                    style={{
                      flex: 1,
                      padding: "14px",
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                      backgroundColor: "transparent",
                      color: "var(--text)",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Back to Cart
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      flex: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      backgroundColor: "var(--primary)",
                      color: "#fff",
                      border: "none",
                      padding: "14px",
                      borderRadius: 12,
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: loading ? "not-allowed" : "pointer",
                      boxShadow: "0 8px 24px -4px rgba(0,74,198,0.35)",
                      opacity: loading ? 0.7 : 1,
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
                </div>
              </form>
            )}

            {checkoutStep === "confirmation" && (
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "40px 32px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    backgroundColor: "rgba(0,74,198,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 40,
                    marginBottom: 24,
                  }}
                >
                  ✅
                </div>
                <h3
                  style={{
                    fontSize: 24,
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
                    margin: "12px 0 24px",
                    maxWidth: 360,
                    lineHeight: 1.65,
                  }}
                >
                  Thank you for your order! Our team will review your order and
                  contact you within 24 hours to confirm availability and
                  delivery details.
                </p>

                {/* Order Summary */}
                <div
                  style={{
                    backgroundColor: "var(--bg-section)",
                    borderRadius: 12,
                    padding: "16px",
                    border: "1px solid var(--border)",
                    width: "100%",
                    maxWidth: 400,
                    textAlign: "left",
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "var(--muted)",
                      marginBottom: 8,
                    }}
                  >
                    Order Summary
                  </div>
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 14,
                        padding: "4px 0",
                        color: "var(--text)",
                      }}
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>
                        KSh {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div
                    style={{
                      borderTop: "1px solid var(--border)",
                      marginTop: 8,
                      paddingTop: 8,
                      display: "flex",
                      justifyContent: "space-between",
                      fontWeight: 700,
                      fontSize: 16,
                      color: "var(--primary)",
                    }}
                  >
                    <span>Total</span>
                    <span>KSh {cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={continueShopping}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    backgroundColor: "var(--primary)",
                    color: "#fff",
                    border: "none",
                    padding: "14px 32px",
                    borderRadius: 12,
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    width: "100%",
                    maxWidth: 400,
                    boxShadow: "0 8px 24px -4px rgba(0,74,198,0.35)",
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .merch-img:hover { transform: scale(1.06); }
        .merch-overlay { opacity: 0; }
        .hover-lift:hover .merch-overlay { opacity: 1 !important; }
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
