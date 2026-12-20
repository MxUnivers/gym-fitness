import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { productsService } from '../../api/services';
import type { Product, PaginatedParams } from '../../api/types';

interface ProductsState {
  items: Product[];
  selected: Product | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed'; // pour affichage conditionnel + Splash
  error: string | null;
}

const initialState: ProductsState = { items: [], selected: null, status: 'idle', error: null };

export const fetchProducts = createAsyncThunk('products/fetchAll', async (params: PaginatedParams | undefined) => {
  return await productsService.list(params);
});

export const fetchProductById = createAsyncThunk('products/fetchById', async (id: number) => {
  return await productsService.getById(id);
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Erreur chargement produits';
      })
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action: PayloadAction<Product>) => {
        state.status = 'succeeded';
        state.selected = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Produit introuvable';
      });
  },
});

export const { clearSelected } = productsSlice.actions;
export default productsSlice.reducer;
