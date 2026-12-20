import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { catalogService } from '../../api/services';
import type { Sport, Coach, Gym, GymEvent } from '../../api/types';

interface CatalogState {
  sports: Sport[];
  coaches: Coach[];
  gyms: Gym[];
  events: GymEvent[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CatalogState = { sports: [], coaches: [], gyms: [], events: [], status: 'idle', error: null };

// Charge tout le nécessaire pour la Home en 1 seul thunk (données liées ensemble)
export const fetchCatalog = createAsyncThunk('catalog/fetchAll', async () => {
  const [sports, coaches, gyms, events] = await Promise.all([
    catalogService.sports(),
    catalogService.coaches(),
    catalogService.gyms(),
    catalogService.events(),
  ]);
  return { sports, coaches, gyms, events };
});

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalog.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCatalog.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.sports = action.payload.sports;
        state.coaches = action.payload.coaches;
        state.gyms = action.payload.gyms;
        state.events = action.payload.events;
      })
      .addCase(fetchCatalog.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Erreur chargement catalogue';
      });
  },
});

export default catalogSlice.reducer;
