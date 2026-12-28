"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { EnquiryItem } from "@/lib/types";

export type BagItem = EnquiryItem & { key: string };

export type SavedOrder = {
  id: string;
  ref: string;
  createdAt: string;
  total: number;
  items: EnquiryItem[];
  waUrl: string;
};

export type StoreInfo = { storeName: string; whatsapp: string; phone: string };

type Ctx = {
  ready: boolean;
  store: StoreInfo;
  items: BagItem[];
  count: number;
  subtotal: number;
  bump: number;
  add: (item: EnquiryItem) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  enquiry: { open: boolean; items: EnquiryItem[]; fromBag: boolean };
  openEnquiry: (items?: EnquiryItem[]) => void;
  closeEnquiry: () => void;
  orders: SavedOrder[];
  saveOrder: (o: SavedOrder) => void;
  removeOrder: (id: string) => void;
};

const BagContext = createContext<Ctx | null>(null);

const BAG_KEY = "tumbi:bag";
const ORDERS_KEY = "tumbi:orders";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function BagProvider({ children, store }: { children: ReactNode; store: StoreInfo }) {
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<BagItem[]>([]);
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [enquiry, setEnquiry] = useState<Ctx["enquiry"]>({ open: false, items: [], fromBag: false });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage after mount
    setItems(load(BAG_KEY, []));
    setOrders(load(ORDERS_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(BAG_KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders, ready]);

  const add = useCallback((item: EnquiryItem) => {
    const key = `${item.productId}|${item.size}|${item.color}`;
    setItems((prev) => {
      const hit = prev.find((p) => p.key === key);
      if (hit) return prev.map((p) => (p.key === key ? { ...p, qty: Math.min(20, p.qty + item.qty) } : p));
      return [...prev, { ...item, key }];
    });
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) => prev.map((p) => (p.key === key ? { ...p, qty: Math.max(1, Math.min(20, qty)) } : p)));
  }, []);

  const remove = useCallback((key: string) => setItems((prev) => prev.filter((p) => p.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const openEnquiry = useCallback(
    (direct?: EnquiryItem[]) => {
      setDrawerOpen(false);
      setEnquiry({ open: true, items: direct ?? items, fromBag: !direct });
    },
    [items],
  );
  const closeEnquiry = useCallback(() => setEnquiry((e) => ({ ...e, open: false })), []);

  const saveOrder = useCallback((o: SavedOrder) => setOrders((prev) => [o, ...prev.filter((p) => p.id !== o.id)]), []);
  const removeOrder = useCallback((id: string) => setOrders((prev) => prev.filter((p) => p.id !== id)), []);

  const value = useMemo<Ctx>(
    () => ({
      ready,
      store,
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.qty * i.price, 0),
      bump,
      add,
      setQty,
      remove,
      clear,
      drawerOpen,
      setDrawerOpen,
      enquiry,
      openEnquiry,
      closeEnquiry,
      orders,
      saveOrder,
      removeOrder,
    }),
    [ready, store, items, bump, add, setQty, remove, clear, drawerOpen, enquiry, openEnquiry, closeEnquiry, orders, saveOrder, removeOrder],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
