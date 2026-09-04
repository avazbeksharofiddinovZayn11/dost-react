import { createSlice } from "@reduxjs/toolkit";
import { OrderPageState } from "../../../libs/types/screen";

const initialState: OrderPageState = {
  ShippingPage: [],
  PaymentPage: [],
  ReviewPage: [],
  Confirmation: [],
};

const ordersPageSlice = createSlice({
  name: "ordersPage",
  initialState,
  reducers: {
    setShippingPage: (state, action) => {
      state.ShippingPage = action.payload;
    },

    setPaymentPage: (state, action) => {
      state.PaymentPage = action.payload;
    },

    setReviewPage: (state, action) => {
      state.ReviewPage = action.payload;
    },

    setConfirmation: (state, action) => {
      state.Confirmation = action.payload;
    },
  },
});

export const {
  setShippingPage,
  setPaymentPage,
  setReviewPage,
  setConfirmation,
} = ordersPageSlice.actions;

export default ordersPageSlice.reducer;
