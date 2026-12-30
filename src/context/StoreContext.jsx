import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext(null);

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
};

const INITIAL_TICKETS = [
  {
    id: "TKT-1042",
    subject: "Delivery time outside Dhaka",
    category: "Orders & Delivery",
    status: "Resolved",
    createdAt: "2026-12-18 11:20 AM",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "How many days does delivery usually take for Chattogram?",
        time: "2026-12-18 11:20 AM",
      },
      {
        id: "m2",
        sender: "admin",
        text: "Hello! Delivery outside Dhaka typically takes 2–4 business days via our courier partners. Cash on Delivery is available.",
        time: "2026-12-18 11:45 AM",
      },
    ],
  },
];

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage("cs_cart", []));
  const [wishlist, setWishlist] = useState(() =>
    readStorage("cs_wishlist", []),
  );
  const [orders, setOrders] = useState(() => readStorage("cs_orders", []));
  const [tickets, setTickets] = useState(() =>
    readStorage("cs_tickets", INITIAL_TICKETS),
  );
  const [user, setUser] = useState(() => readStorage("cs_user", null));
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(() =>
    readStorage("cs_newsletter", null),
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => writeStorage("cs_cart", cart), [cart]);
  useEffect(() => writeStorage("cs_wishlist", wishlist), [wishlist]);
  useEffect(() => writeStorage("cs_orders", orders), [orders]);
  useEffect(() => writeStorage("cs_tickets", tickets), [tickets]);
  useEffect(() => writeStorage("cs_user", user), [user]);
  useEffect(
    () => writeStorage("cs_newsletter", newsletterSubscribed),
    [newsletterSubscribed],
  );

  const showToast = (message, tone = "info") => {
    setToast({ message, tone, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (product, qty = 1, openDrawer = false) => {
    setCart((prev) => {
      const id = String(product.id);
      const existing = prev.find((item) => String(item.id) === id);
      if (existing) {
        return prev.map((item) =>
          String(item.id) === id ? { ...item, qty: item.qty + qty } : item,
        );
      }
      return [
        ...prev,
        {
          id,
          name: product.name,
          brand: product.brand || "COUNTRYSIDE BD",
          category: product.category || "Technology",
          price: Number(product.price || 0),
          old: product.old || null,
          image: product.image,
          sku: product.sku || `CS-${id}`,
          qty,
        },
      ];
    });
    showToast(`${product.name} added to cart`, "success");
    if (openDrawer) setCartOpen(true);
  };

  const addManyToCart = (items, openDrawer = false) => {
    setCart((prev) => {
      const next = [...prev];
      items.forEach((product) => {
        const id = String(product.id);
        const idx = next.findIndex((i) => String(i.id) === id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        } else {
          next.push({
            id,
            name: product.name,
            brand: product.brand || "COUNTRYSIDE BD",
            category: product.category || "PC Build Up",
            price: Number(product.price || 0),
            old: product.old || null,
            image: product.image,
            sku: product.sku || `BUILD-${id.toUpperCase()}`,
            qty: 1,
          });
        }
      });
      return next;
    });
    showToast(`${items.length} PC Builder components added to cart`, "success");
    if (openDrawer) setCartOpen(true);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => String(item.id) !== String(id)));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const id = String(product.id);
      const exists = prev.some((item) => String(item.id) === id);
      if (exists) {
        showToast(`Removed from wishlist`, "info");
        return prev.filter((item) => String(item.id) !== id);
      }
      showToast(`${product.name} saved to wishlist`, "success");
      return [
        ...prev,
        {
          id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.price,
          old: product.old || null,
          stock: product.stock || "In stock",
          badge: product.badge || null,
          image: product.image,
          description: product.description || "",
          specs: product.specs || [],
        },
      ];
    });
  };

  const isWishlisted = (id) =>
    wishlist.some((item) => String(item.id) === String(id));

  const placeOrder = (customer) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = customer.city === "Dhaka" ? 80 : 150;
    const order = {
      id: `CS-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      status: "Pending",
      paymentMethod: "Cash on Delivery",
      customer,
      items: cart,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    showToast(`Order ${order.id} placed successfully!`, "success");
    return order;
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: "Cancelled" } : order,
      ),
    );
    showToast(`Order ${orderId} cancelled`, "info");
  };

  const createTicket = ({ subject, category, message }) => {
    const now = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const ticket = {
      id: `TKT-${Math.floor(1100 + Math.random() * 8800)}`,
      subject,
      category,
      status: "Open",
      createdAt: now,
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: "customer",
          text: message,
          time: now,
        },
        {
          id: `m-${Date.now() + 1}`,
          sender: "admin",
          text: "Thanks for reaching out to COUNTRYSIDE BD Care! Your ticket has been recorded locally for this demo storefront. Our team is happy to assist you via WhatsApp at +880 1811-200115.",
          time: now,
        },
      ],
    };
    setTickets((prev) => [ticket, ...prev]);
    showToast(`Support ticket ${ticket.id} created`, "success");
    return ticket;
  };

  const replyToTicket = (ticketId, text) => {
    const now = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              messages: [
                ...t.messages,
                { id: `m-${Date.now()}`, sender: "customer", text, time: now },
              ],
            }
          : t,
      ),
    );
  };

  const signIn = (profile) => {
    setUser(profile);
    showToast(`Welcome, ${profile.name}!`, "success");
  };

  const signOut = () => {
    setUser(null);
    showToast("Signed out", "info");
  };

  const subscribeNewsletter = (email) => {
    setNewsletterSubscribed(email);
    showToast("Subscribed to COUNTRYSIDE BD updates!", "success");
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );

  const value = {
    cart,
    cartCount,
    cartSubtotal,
    wishlist,
    orders,
    tickets,
    user,
    newsletterSubscribed,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    checkoutOpen,
    setCheckoutOpen,
    quickViewProduct,
    setQuickViewProduct,
    searchQuery,
    setSearchQuery,
    addToCart,
    addManyToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    placeOrder,
    cancelOrder,
    createTicket,
    replyToTicket,
    signIn,
    signOut,
    subscribeNewsletter,
    showToast,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          key={toast.id}
          role="status"
          className={`fixed bottom-24 left-1/2 z-[120] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-xl animate-scale-in ${
            toast.tone === "success"
              ? "bg-[#041a43] text-white border border-[#f3c71b]"
              : "bg-[#102a43] text-white border border-white/15"
          }`}
        >
          {toast.message}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
};
