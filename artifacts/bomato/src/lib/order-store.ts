import { useSyncExternalStore } from "react";

type OrderState = {
  restaurantId: string | null;
  quantities: Record<string, number>;
};

let state: OrderState = { restaurantId: null, quantities: {} };
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot() {
  return state;
}

export function setRestaurant(id: string) {
  if (state.restaurantId !== id) {
    state = { restaurantId: id, quantities: {} };
    emit();
  }
}

export function setQuantity(itemId: string, qty: number) {
  const next = Math.max(0, qty);
  const current = state.quantities[itemId] ?? 0;
  if (current === next) return;
  const quantities = { ...state.quantities };
  if (next === 0) {
    delete quantities[itemId];
  } else {
    quantities[itemId] = next;
  }
  state = { ...state, quantities };
  emit();
}

export function clearOrder() {
  state = { ...state, quantities: {} };
  emit();
}

export function useOrder() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useItemQuantity(itemId: string) {
  return useSyncExternalStore(
    subscribe,
    () => state.quantities[itemId] ?? 0,
    () => 0,
  );
}

export function totalCount(quantities: Record<string, number>) {
  return Object.values(quantities).reduce((sum, q) => sum + q, 0);
}
