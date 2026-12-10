// Redux Store Setup
import { configureStore, createSlice } from '@reduxjs/toolkit';

// Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('th_user') || 'null'),
    isAuthenticated: !!localStorage.getItem('th_user'),
  },
  reducers: {
    login(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('th_user', JSON.stringify(action.payload));
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('th_user');
    },
  },
});

// Wishlist Slice
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: JSON.parse(localStorage.getItem('th_wishlist') || '[]'),
  },
  reducers: {
    toggleWishlist(state, action) {
      const idx = state.items.findIndex(i => i.id === action.payload.id);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(action.payload);
      }
      localStorage.setItem('th_wishlist', JSON.stringify(state.items));
    },
    clearWishlist(state) {
      state.items = [];
      localStorage.removeItem('th_wishlist');
    },
  },
});

// Booking Slice
const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    currentBooking: null,
    step: 1,
  },
  reducers: {
    setCurrentBooking(state, action) {
      state.currentBooking = action.payload;
    },
    setStep(state, action) {
      state.step = action.payload;
    },
    clearBooking(state) {
      state.currentBooking = null;
      state.step = 1;
    },
  },
});

// Toast Slice
const toastSlice = createSlice({
  name: 'toast',
  initialState: { toasts: [] },
  reducers: {
    addToast(state, action) {
      state.toasts.push({ id: Date.now(), ...action.payload });
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter(t => t.id !== action.payload);
    },
  },
});

export const { login, logout } = authSlice.actions;
export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export const { setCurrentBooking, setStep, clearBooking } = bookingSlice.actions;
export const { addToast, removeToast } = toastSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    wishlist: wishlistSlice.reducer,
    booking: bookingSlice.reducer,
    toast: toastSlice.reducer,
  },
});

