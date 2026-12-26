import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  PRODUCTS,
  PHOTOCARDS,
  TICKET_EVENTS,
  INITIAL_TICKETS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
} from "../data/idolData";

const AppDataContext = createContext();

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
};

export const AppDataProvider = ({ children }) => {
  const [user, setUser] = useState(() =>
    readStorage("h5-user", {
      name: "Reza Pratama",
      email: "fan@h5revolution.id",
      phone: "081298765432",
      memberId: "REV-892109",
      tier: "VIP TIER 3",
      wallet: 120.0,
      points: 2450,
      isLoggedIn: true,
    })
  );

  const [addresses, setAddresses] = useState(() => readStorage("h5-addresses", INITIAL_ADDRESSES));

  const [wishlistItems, setWishlistItems] = useState(() =>
    readStorage("h5-wishlist", [PRODUCTS[0], PRODUCTS[2], PRODUCTS[3], PRODUCTS[5]])
  );

  const [orders, setOrders] = useState(() => readStorage("h5-order-history", INITIAL_ORDERS));

  const [myTickets, setMyTickets] = useState(() => readStorage("h5-my-tickets", INITIAL_TICKETS));

  const [photocards, setPhotocards] = useState(() => readStorage("h5-photocards", PHOTOCARDS));

  const [notifications, setNotifications] = useState(() =>
    readStorage("h5-notifications", INITIAL_NOTIFICATIONS)
  );

  // Sync changes to localStorage
  useEffect(() => writeStorage("h5-user", user), [user]);
  useEffect(() => writeStorage("h5-addresses", addresses), [addresses]);
  useEffect(() => writeStorage("h5-wishlist", wishlistItems), [wishlistItems]);
  useEffect(() => writeStorage("h5-order-history", orders), [orders]);
  useEffect(() => writeStorage("h5-my-tickets", myTickets), [myTickets]);
  useEffect(() => writeStorage("h5-photocards", photocards), [photocards]);
  useEffect(() => writeStorage("h5-notifications", notifications), [notifications]);

  // Auth helpers
  const loginUser = useCallback(({ name, email }) => {
    setUser((prev) => ({
      ...prev,
      name: name || prev.name,
      email: email || prev.email,
      isLoggedIn: true,
    }));
  }, []);

  const logoutUser = useCallback(() => {
    setUser((prev) => ({ ...prev, isLoggedIn: false }));
  }, []);

  // Address helpers
  const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0];

  const addAddress = useCallback((addr) => {
    setAddresses((prev) => {
      const next = { ...addr, id: Date.now(), isDefault: prev.length === 0 };
      return [...prev, next];
    });
  }, []);

  const setDefaultAddress = useCallback((id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  const deleteAddress = useCallback((id) => {
    setAddresses((prev) => {
      const filtered = prev.filter((a) => a.id !== id);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      return filtered;
    });
  }, []);

  // Wishlist helpers
  const isInWishlist = useCallback(
    (id) => wishlistItems.some((item) => String(item.id) === String(id)),
    [wishlistItems]
  );

  const toggleWishlist = useCallback((item) => {
    setWishlistItems((prev) => {
      const exists = prev.some((x) => String(x.id) === String(item.id));
      if (exists) {
        return prev.filter((x) => String(x.id) !== String(item.id));
      }
      return [item, ...prev];
    });
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setWishlistItems((prev) => prev.filter((item) => String(item.id) !== String(id)));
  }, []);

  // Notification helpers
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const pushNotification = useCallback((notif) => {
    const newItem = {
      id: `notif-${Date.now()}`,
      time: "Baru saja",
      isRead: false,
      ...notif,
    };
    setNotifications((prev) => [newItem, ...prev]);
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  const deleteNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Order & Auto E-Ticket issuance
  const createOrder = useCallback((newOrder) => {
    writeStorage("h5-current-order", newOrder);
    setOrders((prev) => [newOrder, ...prev.filter((o) => o.orderId !== newOrder.orderId)]);
  }, []);

  const markOrderPaid = useCallback(
    (orderObj) => {
      const updatedOrder = {
        ...orderObj,
        status: "IN_TRANSIT",
        paidAt: new Date().toISOString(),
      };
      writeStorage("h5-current-order", updatedOrder);
      setOrders((prev) => {
        const exists = prev.some((o) => o.orderId === updatedOrder.orderId);
        return exists
          ? prev.map((o) => (o.orderId === updatedOrder.orderId ? updatedOrder : o))
          : [updatedOrder, ...prev];
      });

      // Automatically mint E-Tickets for any ticket items in this order
      const ticketItems = (updatedOrder.items || []).filter(
        (it) => it.category === "Ticket" || String(it.id).startsWith("ticket-")
      );

      if (ticketItems.length > 0) {
        const newlyMinted = [];
        ticketItems.forEach((tItem, idx) => {
          const eventIdMatch = String(tItem.id).match(/^ticket-(\d+)-/);
          const ev = eventIdMatch
            ? TICKET_EVENTS.find((e) => e.id === parseInt(eventIdMatch[1], 10))
            : null;
          const tierMatch = tItem.name?.match(/\(([^)]+)\)$/);
          const tierName = tierMatch ? tierMatch[1] : "OFFICIAL PASS";
          const matchingTier = ev?.tiers?.find((tr) => tr.name === tierName);

          const qty = tItem.quantity || 1;
          for (let q = 0; q < qty; q++) {
            const ticketCode = `TKT-${updatedOrder.orderId}-${idx + 1}${q + 1}`;
            newlyMinted.push({
              ticketId: ticketCode,
              eventTitle: (ev?.title || tItem.name || "H5-REVOLUTION LIVE").toUpperCase(),
              eventType: (ev?.type || "LIVE EVENT").toUpperCase(),
              date: ev?.date || "28 Desember 2026",
              time: ev?.time || "19:00 WIB",
              venue: ev?.venue || "H5 Official Arena",
              city: ev?.venueCity || "Jakarta / Tokyo",
              tier: tierName.toUpperCase(),
              section: tierName.toLowerCase().includes("vip") ? "VIP FRONT" : "ARENA SECTION",
              seat: `ROW ${String.fromCharCode(65 + q)} - SEAT ${10 + idx + q}`,
              gate: tierName.toLowerCase().includes("vip") ? "GATE 1 VIP" : "GATE 3",
              holderName: updatedOrder.shippingAddress?.name || user.name,
              identityId: "31710*********0002",
              price: tItem.price || "$80.00",
              status: "ACTIVE",
              barcodeValue: `${Math.floor(1000000000000000 + Math.random() * 8999999999999999)}`,
              perks: matchingTier?.perks || [
                "Akses Resmi Venue & Scan QR Gate",
                "Official Digital Commemorative Pass",
              ],
            });
          }
        });

        setMyTickets((prev) => [...newlyMinted, ...prev]);
        pushNotification({
          type: "EVENT",
          title: `${newlyMinted.length} E-Ticket Digital Baru Diterbitkan!`,
          message: `Tiket dari pesanan #${updatedOrder.orderId} telah aktif dan siap dipindai di pintu venue.`,
          link: "/my-tickets",
          linkText: "Lihat E-Ticket",
        });
      }

      pushNotification({
        type: "SHIPPING",
        title: `Pembayaran Pesanan #${updatedOrder.orderId} Terverifikasi`,
        message: `Pesanan Anda sedang disiapkan oleh fulfillment hub untuk dikirim via ${updatedOrder.courier?.name || "Idol Express"}.`,
        link: `/order-shipping/${updatedOrder.orderId}`,
        linkText: "Lacak Pengiriman",
      });

      // Earn Fan Points
      const earnedPts = Math.round((updatedOrder.pricing?.total || 20) * 10);
      setUser((prev) => ({ ...prev, points: (prev.points || 0) + earnedPts }));

      return updatedOrder;
    },
    [pushNotification, user.name]
  );

  // Photocard Binder helpers
  const unlockPhotocard = useCallback((id) => {
    setPhotocards((prev) => prev.map((c) => (c.id === id ? { ...c, isOwned: true } : c)));
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        user,
        loginUser,
        logoutUser,
        addresses,
        defaultAddress,
        addAddress,
        setDefaultAddress,
        deleteAddress,
        wishlistItems,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        orders,
        createOrder,
        markOrderPaid,
        myTickets,
        photocards,
        unlockPhotocard,
        notifications,
        unreadCount,
        pushNotification,
        markAllNotificationsRead,
        deleteNotification,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
};
