import { createSlice } from '@reduxjs/toolkit';

// Korpa u Redux-u drži stanje; sinhronizuje se sa backendom preko API-ja
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // { productId, product: { _id, name, price, imageUrl }, quantity }
    totalItems: 0,
  },
  reducers: {
    setCart(state, action) {
      const cart = action.payload;
      state.items = (cart?.items || []).map((i) => ({
        productId: i.productId?.id ?? i.productId?._id ?? i.productId,
        product: i.productId,
        quantity: i.quantity,
      })).filter((i) => i.product);
      state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    },
    clearCart(state) {
      state.items = [];
      state.totalItems = 0;
    },
    updateCartFromResponse(state, action) {
      const cart = action.payload;
      state.items = (cart?.items || []).map((i) => ({
        productId: i.productId?.id ?? i.productId?._id ?? i.productId,
        product: i.productId,
        quantity: i.quantity,
      })).filter((i) => i.product);
      state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    },
  },
});

export const { setCart, clearCart, updateCartFromResponse } = cartSlice.actions;
export default cartSlice.reducer;
