import {useSyncExternalStore} from 'react';

/**
 * Shopping-bag store: product id → quantity, shared by every card.
 * Falls back to local-only behaviour when env vars are empty.
 * Keeps the same hooks (useBag, useBagOpen, useFlash) as the original demo.
 */

type Bag = Record<string, number>;

let bag: Bag = {};
let open = false;
let flash: {id: string; at: number} | null = null;
let cartId: string | null = null;

try {
  const stored = localStorage.getItem('bag_cart_id');
  cartId = stored || null;
} catch {}

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const bagStore = {
  add(id: string, qty = 1) {
    bag = {...bag, [id]: (bag[id] ?? 0) + qty};
    emit();
  },
  set(id: string, qty: number) {
    const next = {...bag};
    if (qty <= 0) delete next[id];
    else next[id] = qty;
    bag = next;
    emit();
  },
  setOpen(v: boolean) {
    open = v;
    emit();
  },
  flash(id: string) {
    flash = {id, at: Date.now()};
    emit();
  },
  getCartId() {
    return cartId;
  },
};

export const useBag = () => useSyncExternalStore(subscribe, () => bag);
export const useBagOpen = () => useSyncExternalStore(subscribe, () => open);
export const useFlash = () => useSyncExternalStore(subscribe, () => flash);
export const bagCount = (b: Bag) => Object.values(b).reduce((a, n) => a + n, 0);
