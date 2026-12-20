import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import catalogReducer from './slices/catalogSlice';
import cartReducer from './slices/cartSlice';
import reservationsReducer from './slices/reservationsSlice';
import ordersReducer from './slices/ordersSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    catalog: catalogReducer,
    cart: cartReducer,
    reservations: reservationsReducer,
    orders: ordersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
