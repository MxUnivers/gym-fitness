import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../../api/types';

interface CartState {
  productCart: CartItem[]; // /cart + /boutique (lié à Product)
  reservationCart: Record<string, unknown>[]; // /reservation-cart (lié à Reservation)
}

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible */
  }
};

const initialState: CartState = {
  productCart: load<CartItem[]>('productCart', []),
  reservationCart: load<Record<string, unknown>[]>('reservationCart', []),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProduct(state, action: PayloadAction<{ product: Product; quantity?: number }>) {
      const { product, quantity = 1 } = action.payload;
      if (product.stock <= 0) return; // affichage conditionnel : pas d'ajout si rupture
      const existing = state.productCart.find((i) => i.id === product.id);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, product.stock);
      } else {
        state.productCart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: Math.min(quantity, product.stock),
        });
      }
      save('productCart', state.productCart);
    },
    updateProductQty(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const item = state.productCart.find((i) => i.id === action.payload.id);
      if (item && action.payload.quantity >= 1) {
        item.quantity = action.payload.quantity;
        save('productCart', state.productCart);
      }
    },
    removeProduct(state, action: PayloadAction<number>) {
      state.productCart = state.productCart.filter((i) => i.id !== action.payload);
      save('productCart', state.productCart);
    },
    clearProductCart(state) {
      state.productCart = [];
      save('productCart', state.productCart);
    },
    addReservation(state, action: PayloadAction<Record<string, unknown>>) {
      state.reservationCart.push(action.payload);
      save('reservationCart', state.reservationCart);
    },
    removeReservation(state, action: PayloadAction<unknown>) {
      state.reservationCart = state.reservationCart.filter((r) => (r as { id?: unknown }).id !== action.payload);
      save('reservationCart', state.reservationCart);
    },
    clearReservationCart(state) {
      state.reservationCart = [];
      save('reservationCart', state.reservationCart);
    },
  },
});

export const {
  addProduct,
  updateProductQty,
  removeProduct,
  clearProductCart,
  addReservation,
  removeReservation,
  clearReservationCart,
} = cartSlice.actions;
export default cartSlice.reducer;
