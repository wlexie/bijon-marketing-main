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
import emailjs from "@emailjs/browser";

// PRODUCTS DATA
const products = [
  {
    id: "hoodie",
    name: "Hoodies",
    price: 3500,
    image: "/merch/ocs/hoodie.jpeg",
    sizes: ["Small (S)", "Medium (M)", "Large (L)", "XL", "XXL"],
    colors: [], // No color options for hoodie
    description:
      "Premium OCS branded hoodie. Stay warm and represent your pride.",
    badge: "New",
    sheetColumn: "Hoodies",
  },
  {
    id: "half-jacket",
    name: "Half Jackets",
    price: 3600,
    image: "/merch/ocs/half.jpeg",
    sizes: ["Small (S)", "Medium (M)", "Large (L)", "XL", "XXL"],
    colors: [], // No color options for half jacket
    description:
      "Classic OCS half jacket. Lightweight, stylish and built to last.",
    badge: "New",
    sheetColumn: "Half Jackets",
  },
  {
    id: "sweatshirt",
    name: "Sweatshirts (Round Neck)",
    price: 3500,
    image: "/merch/ocs/sweatshirt.jpeg",
    sizes: ["Small (S)", "Medium (M)", "Large (L)", "XL", "XXL"],
    colors: [
      {
        name: "Navy Blue",
        value: "#1a1a3e",
        image: "/merch/ocs/sweatshirt.jpeg",
      },
      {
        name: "Grey",
        value: "#808080",
        image: "/merch/ocs/grey-sweatshirt.jpeg",
      },
    ],
    description: "OCS round neck sweat shirt. Comfortable everyday wear.",
    badge: "New",
    sheetColumn: "Sweatshirts (Round Neck)",
  },
  {
    id: "thermal-cup",
    name: "Thermal Cups",
    price: 2500,
    image: "/merch/ocs/flask.jpeg",
    sizes: [],
    colors: [], // No color options for thermal cup
    description:
      "Official OCS branded thermal cup. Keep your drinks hot or cold.",
    badge: "New",
    sheetColumn: "Thermal Cups",
  },
  {
    id: "cap",
    name: "Caps",
    price: 500,
    image: "/merch/ocs/cap.jpeg",
    sizes: [],
    colors: [
      { name: "Navy Blue", value: "#1a1a3e", image: "/merch/ocs/cap.jpeg" },
      { name: "Beige", value: "#d4b895", image: "/merch/ocs/beige-cap.jpeg" },
    ],
    description: "Classic OCS branded cap. One size fits all.",
    badge: "New",
    sheetColumn: "Caps",
  },
  {
    id: "keyring",
    name: "Key Holders",
    price: 350,
    image: "/merch/ocs/key.jpeg",
    sizes: [],
    colors: [], // No color options for keyring
    description: "Official OCS key ring. Carry the crest wherever you go.",
    badge: "New",
    sheetColumn: "Key Holders",
  },
  {
    id: "a3",
    name: "A3 non-woven carrier bag",
    price: 200,
    image: "/merch/ocs/a3.jpeg",
    sizes: [],
    colors: [],
    description:
      "Large A3 non-woven carrier bag. Perfect for shopping, events, and everyday carry.",
    badge: "New",
    sheetColumn: "A4 bags",
  },
  {
    id: "a4",
    name: "A4 D-cut non-woven carrier bag",
    price: 200,
    image: "/merch/ocs/a4.jpeg",
    sizes: [],
    colors: [],
    description:
      "Compact A4 D-cut non-woven carrier bag. Lightweight, durable and easy to carry.",
    badge: "New",
    sheetColumn: "A4 bags",
  },
];

// TYPES
type Product = (typeof products)[0];

type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  sheetColumn: string;
};

type OrderForm = {
  name: string;
  email: string;
  phone: string;
  location: string;
  notes: string;
  preferredDate: string;
};

// EMAILJS & GOOGLE SHEETS CONFIG
const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_40gnm0i";
const EMAILJS_ORDER_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_ORDER_TEMPLATE_ID || "template_pjinz4i";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "msJSLhh0KjcBBhc-I";
const GOOGLE_SHEETS_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL ||
  "https://script.google.com/macros/s/AKfycby-UlUkI2GH3MbmXrQjaJuPcE5OBqSHx09lIOBBJNUKDMuBKBjryX4IJxDKmKf8KG4TwA/exec";

// MAIN COMPONENT
export default function MerchandisePage() {
  // State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<
    "cart" | "form" | "confirmation"
  >("cart");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState<OrderForm>({
    name: "",
    email: "",
    phone: "",
    location: "",
    notes: "",
    preferredDate: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<"warning" | "error">("warning");
  const [loadingMessage, setLoadingMessage] = useState("Placing your order...");
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Add to cart
  const addToCart = () => {
    if (!selectedProduct) return;

    const selectedProductColor = selectedProduct.colors.find(
      (c) => c.name === selectedColor,
    );
    const imageToUse = selectedProductColor?.image || selectedProduct.image;

    const existingItem = cart.find(
      (item) =>
        item.productId === selectedProduct.id &&
        item.size === selectedSize &&
        item.color === selectedColor,
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === selectedProduct.id &&
          item.size === selectedSize &&
          item.color === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          productId: selectedProduct.id,
          name: `${selectedProduct.name}${selectedColor ? ` (${selectedColor})` : ""}`,
          price: selectedProduct.price,
          image: imageToUse,
          size: selectedSize || "N/A",
          color: selectedColor || "N/A",
          quantity: quantity,
          sheetColumn: selectedProduct.sheetColumn,
        },
      ]);
    }

    setSelectedProduct(null);
    setSelectedSize("");
    setSelectedColor("");
    setQuantity(1);
    document.body.style.overflow = "";
    setShowCart(true);
    setCheckoutStep("cart");
  };

  // Remove from cart
  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
    if (cart.length === 1) {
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

  // Calculate totals
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Open add to cart modal
  const openOrderModal = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize("");
    setSelectedColor(product.colors.length > 0 ? product.colors[0].name : "");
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

  // Generate unique order ID
  const generateOrderId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `OCS-${timestamp}-${random}`;
  };

  const formatOrderForSheet = (orderData: any) => {
    // Format dates properly
    const formatDate = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    // Format date for display (if user selected one)
    const formatDisplayDate = (dateStr: string) => {
      if (!dateStr) return "";
      try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return dateStr;
        return formatDate(date);
      } catch (e) {
        return dateStr;
      }
    };

    const row = {
      timestamp: formatDate(new Date()),
      fullName: orderData.customer.name,
      phone: orderData.customer.phone,
      email: orderData.customer.email,
      location: orderData.customer.location,
      thermalCups: "",
      halfJackets: "",
      hoodies: "",
      caps: "",
      poloCotton: "",
      poloDryFit: "",
      sweatshirts: "",
      tShirts: "",
      carBadges: "",
      woolenScarfs: "",
      keyHolders: "",
      specialInstructions: orderData.customer.notes || "",
      preferredDate: formatDisplayDate(orderData.customer.preferredDate || ""),
      orderSummary: "",
    };

    // Map cart items to their respective columns
    orderData.items.forEach((item: any) => {
      const colorInfo = item.color !== "N/A" ? ` (${item.color})` : "";
      const quantityWithSize =
        item.size !== "N/A"
          ? `${item.size}${colorInfo} (${item.quantity})`
          : `${item.quantity}${colorInfo}`;

      switch (item.sheetColumn) {
        case "Thermal Cups":
          row.thermalCups = quantityWithSize;
          break;
        case "Half Jackets":
          row.halfJackets = quantityWithSize;
          break;
        case "Hoodies":
          row.hoodies = quantityWithSize;
          break;
        case "Caps":
          row.caps = quantityWithSize;
          break;
        case "Polo Shirts (Cotton)":
          row.poloCotton = quantityWithSize;
          break;
        case "Polo Shirts (Dry Fit Breathable)":
          row.poloDryFit = quantityWithSize;
          break;
        case "Sweatshirts (Round Neck)":
          row.sweatshirts = quantityWithSize;
          break;
        case "T-Shirts":
          row.tShirts = quantityWithSize;
          break;
        case "Car Badges":
          row.carBadges = quantityWithSize;
          break;
        case "Woolen Scarfs":
          row.woolenScarfs = quantityWithSize;
          break;
        case "Key Holders":
          row.keyHolders = quantityWithSize;
          break;
        default:
          break;
      }
    });

    // Create order summary
    row.orderSummary = orderData.items
      .map(
        (item: any) =>
          `${item.quantity} ${item.name}${item.size !== "N/A" ? ` (${item.size})` : ""}${item.color !== "N/A" ? ` [${item.color}]` : ""}`,
      )
      .join(", ");

    return row;
  };

  const sendToGoogleSheets = async (orderData: any) => {
    try {
      const formattedData = formatOrderForSheet(orderData);

      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedData),
      });
      return { success: true };
    } catch (error) {
      console.error("Error sending to Google Sheets:", error);
      throw error;
    }
  };

  // EMAILJS - SEND EMAILS

  const sendOrderEmails = async (orderData: any) => {
    try {
      const itemsList = orderData.items
        .map(
          (item: any) =>
            `${item.quantity} × ${item.name}${item.size !== "N/A" ? ` (Size: ${item.size})` : ""}${item.color !== "N/A" ? ` [Color: ${item.color}]` : ""} — KSh ${(item.price * item.quantity).toLocaleString()}`,
        )
        .join("\n");

      const baseParams = {
        order_id: orderData.orderId,
        customer_name: orderData.customer.name,
        customer_email: orderData.customer.email,
        customer_phone: orderData.customer.phone,
        customer_location: orderData.customer.location,
        items: itemsList,
        total: `KSh ${orderData.total.toLocaleString()}`,
        notes: orderData.customer.notes || "None",
        order_date: new Date().toLocaleDateString("en-KE", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      };

      // Send to admin
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_ORDER_TEMPLATE_ID,
        {
          ...baseParams,
          to_email: "info@bijonmarketing.co.ke",
          to_name: "Bijon Marketing Team",
        },
        EMAILJS_PUBLIC_KEY,
      );

      // Send to customer
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_ORDER_TEMPLATE_ID,
        {
          ...baseParams,
          to_email: orderData.customer.email,
          to_name: orderData.customer.name,
        },
        EMAILJS_PUBLIC_KEY,
      );

      return { success: true };
    } catch (error) {
      console.error("EmailJS error:", error);
      throw error;
    }
  };

  // HANDLE FORM SUBMISSION

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setLoadingMessage("🔄 Preparing your order...");
    setLoadingProgress(10);

    // Set timeout to prevent infinite loading
    const timeout = setTimeout(() => {
      if (loading) {
        setLoading(false);
        setErrorType("warning");
        setError(
          "The request is taking longer than expected. Your order may have been submitted. " +
            "Please check your email for confirmation. Our team will contact you shortly.",
        );
        // Still show confirmation
        setSent(true);
        setCheckoutStep("confirmation");
        setCart([]);
      }
    }, 15000);

    try {
      const orderId = generateOrderId();

      const orderData = {
        orderId: orderId,
        customer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          location: form.location,
          notes: form.notes,
          preferredDate: form.preferredDate || "Not specified",
        },
        items: cart,
        total: cartTotal,
        orderDate: new Date().toISOString(),
      };

      setLoadingMessage("📤 Saving your order...");
      setLoadingProgress(30);

      // Send to Google Sheets
      await sendToGoogleSheets(orderData);

      setLoadingProgress(60);
      setLoadingMessage("✉️ Sending confirmation email...");

      // Send emails
      await sendOrderEmails(orderData);

      setLoadingProgress(90);
      setLoadingMessage("✅ Almost done...");

      // Small delay for UX
      await new Promise((resolve) => setTimeout(resolve, 500));
      setLoadingProgress(100);

      // Clear timeout
      clearTimeout(timeout);

      // Success!
      setLoading(false);
      setSent(true);
      setCheckoutStep("confirmation");
      setCart([]);
    } catch (error) {
      console.error("Error placing order:", error);
      setLoading(false);
      clearTimeout(timeout);

      setErrorType("warning");
      setError(
        "Your order was saved but there was an issue sending the confirmation email. " +
          "Our team will contact you shortly to confirm your order.",
      );

      // Still show confirmation after 2 seconds
      setTimeout(() => {
        setSent(true);
        setCheckoutStep("confirmation");
        setCart([]);
      }, 2000);
    }
  };

  const continueShopping = () => {
    setShowCart(false);
    setCheckoutStep("cart");
    setSent(false);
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

  // Get the current product's image based on selected color
  const getCurrentProductImage = () => {
    if (!selectedProduct) return "";
    const colorOption = selectedProduct.colors.find(
      (c) => c.name === selectedColor,
    );
    return colorOption?.image || selectedProduct.image;
  };

  return (
    <>
      {/* HERO SECTION */}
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

      {/* PRODUCTS GRID*/}
      <section
        style={{
          backgroundColor: "var(--bg)",
          padding: "80px 32px 120px",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Section header with cart button */}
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

            {/* Cart Button */}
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

          {/* Products Grid */}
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

                  {/* Color indicator on product card */}
                  {product.colors.length > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: 14,
                        right: 14,
                        display: "flex",
                        gap: 6,
                      }}
                    >
                      {product.colors.map((color) => (
                        <div
                          key={color.name}
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            backgroundColor: color.value,
                            border: "2px solid rgba(255,255,255,0.8)",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                          }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  )}

                  {/* Overlay */}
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

                  {/* Sizes */}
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

                  {/* Colors preview on card */}
                  {product.colors.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginTop: 4,
                      }}
                    >
                      {product.colors.map((color) => (
                        <span
                          key={color.name}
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
                          {color.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Add to Cart Button */}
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

      {/* 
          ADD TO CART MODAL
           */}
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
              {/* Product Preview with color preview */}
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <img
                  src={getCurrentProductImage()}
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
                  {selectedColor && (
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        marginTop: 2,
                      }}
                    >
                      Color: {selectedColor}
                    </div>
                  )}
                </div>
              </div>

              {/* Size Selection */}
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

              {/* Color Selection - NEW */}
              {selectedProduct.colors.length > 0 && (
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
                    Select Color{" "}
                    <span style={{ color: "var(--accent)" }}>*</span>
                  </label>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    {selectedProduct.colors.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "6px 14px 6px 6px",
                          borderRadius: 10,
                          border: `2px solid ${selectedColor === color.name ? "var(--primary)" : "var(--border)"}`,
                          backgroundColor:
                            selectedColor === color.name
                              ? "rgba(0,74,198,0.08)"
                              : "var(--bg-section)",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            backgroundColor: color.value,
                            border: "2px solid rgba(255,255,255,0.8)",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          }}
                        />
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight:
                              selectedColor === color.name ? 600 : 400,
                            color:
                              selectedColor === color.name
                                ? "var(--primary)"
                                : "var(--text)",
                          }}
                        >
                          {color.name}
                        </span>
                        {selectedColor === color.name && (
                          <span style={{ color: "var(--primary)" }}>✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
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

              {/* Add to Cart Button */}
              <button
                onClick={addToCart}
                disabled={
                  (selectedProduct.sizes.length > 0 && !selectedSize) ||
                  (selectedProduct.colors.length > 0 && !selectedColor)
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  backgroundColor:
                    (selectedProduct.sizes.length > 0 && !selectedSize) ||
                    (selectedProduct.colors.length > 0 && !selectedColor)
                      ? "rgba(0,74,198,0.5)"
                      : "var(--primary)",
                  color: "#fff",
                  border: "none",
                  padding: "14px",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor:
                    (selectedProduct.sizes.length > 0 && !selectedSize) ||
                    (selectedProduct.colors.length > 0 && !selectedColor)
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

      {/* ============================================
          CART DRAWER WITH CHECKOUT FLOW
          ============================================ */}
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
            {/* Header */}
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

            {/* STEP 1: CART VIEW */}
            {checkoutStep === "cart" && (
              <>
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
                            {item.color !== "N/A" && ` • Color: ${item.color}`}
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

            {/* STEP 2: CHECKOUT FORM*/}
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
                        {item.color !== "N/A" && ` (${item.color})`}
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

                {/* In the checkout form section */}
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
                    Preferred Delivery Date/Time (optional)
                  </label>
                  <input
                    type="datetime-local"
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm({ ...form, preferredDate: e.target.value })
                    }
                    style={{
                      ...inputStyle("preferredDate"),
                      color: "var(--text)",
                      padding: "13px 16px",
                      borderRadius: 10,
                      border: `1.5px solid ${focus === "preferredDate" ? "var(--primary)" : "var(--border)"}`,
                      backgroundColor: "var(--bg-section)",
                      fontSize: 15,
                      outline: "none",
                      transition: "border-color 0.2s, box-shadow 0.2s",
                      boxShadow:
                        focus === "preferredDate"
                          ? "0 0 0 3px rgba(0,74,198,0.1)"
                          : "none",
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      width: "100%",
                    }}
                    onFocus={() => setFocus("preferredDate")}
                    onBlur={() => setFocus("")}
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
                  {/* In the form buttons section */}
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      flex: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      backgroundColor: loading
                        ? "var(--primary)"
                        : "var(--primary)",
                      color: "#fff",
                      border: "none",
                      padding: "14px",
                      borderRadius: 12,
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: loading ? "default" : "pointer",
                      boxShadow: "0 8px 24px -4px rgba(0,74,198,0.35)",
                      opacity: loading ? 0.9 : 1,
                      transition: "all 0.3s ease",
                      minHeight: "52px",
                    }}
                  >
                    {loading ? (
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
                            gap: 8,
                          }}
                        >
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
                          <span>{loadingMessage || "Processing..."}</span>
                        </div>
                        {/* Optional: Progress bar */}
                        <div
                          style={{
                            width: "100%",
                            height: 3,
                            backgroundColor: "rgba(255,255,255,0.2)",
                            borderRadius: 2,
                            overflow: "hidden",
                            marginTop: 4,
                          }}
                        >
                          <div
                            style={{
                              width: `${loadingProgress}%`,
                              height: "100%",
                              backgroundColor: "#fff",
                              borderRadius: 2,
                              transition: "width 0.5s ease",
                            }}
                          />
                        </div>
                      </div>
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

            {/* STEP 3: CONFIRMATION*/}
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
