import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ordersService } from '../../api/services';
import type { Order } from '../../api/types';

interface State {
  items: Order[];
  lastOrder: Order | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: State = { items: [], lastOrder: null, status: 'idle', error: null };

export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => {
  return await ordersService.list();
});

export const createOrder = createAsyncThunk('orders/create', async (payload: Partial<Order>) => {
  return await ordersService.create(payload);
});

const slice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (s) => {
        s.status = 'loading';
      })
      .addCase(fetchOrders.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.items = a.payload;
      })
      .addCase(fetchOrders.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.error.message ?? 'Erreur commandes';
      })
      .addCase(createOrder.pending, (s) => {
        s.status = 'loading';
      })
      .addCase(createOrder.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.lastOrder = a.payload;
        s.items.unshift(a.payload);
      })
      .addCase(createOrder.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.error.message ?? 'Création commande impossible';
      });
  },
});

export default slice.reducer;
