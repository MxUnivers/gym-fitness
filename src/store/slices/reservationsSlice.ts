import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { reservationsService } from '../../api/services';
import type { Reservation } from '../../api/types';

interface State {
  items: Reservation[];
  selected: Reservation | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: State = { items: [], selected: null, status: 'idle', error: null };

export const fetchReservations = createAsyncThunk('reservations/fetchAll', async () => {
  return await reservationsService.list();
});

export const fetchReservationById = createAsyncThunk('reservations/fetchById', async (id: string) => {
  return await reservationsService.getById(id);
});

const slice = createSlice({
  name: 'reservations',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.pending, (s) => {
        s.status = 'loading';
        s.error = null;
      })
      .addCase(fetchReservations.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.items = a.payload;
      })
      .addCase(fetchReservations.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.error.message ?? 'Erreur réservations';
      })
      .addCase(fetchReservationById.pending, (s) => {
        s.status = 'loading';
      })
      .addCase(fetchReservationById.fulfilled, (s, a) => {
        s.status = 'succeeded';
        s.selected = a.payload;
      })
      .addCase(fetchReservationById.rejected, (s, a) => {
        s.status = 'failed';
        s.error = a.error.message ?? 'Réservation introuvable';
      });
  },
});

export default slice.reducer;
