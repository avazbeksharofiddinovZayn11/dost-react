import { createSelector } from "reselect";
import { AppRootState } from "../../../libs/types/screen";

const selectOrdersPage = (state: AppRootState) =>
  state.ordersPage;

export const retrieveShippingPage = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.ShippingPage,
);

export const retrievePaymentPage = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.PaymentPage,
);

export const retrieveReviewPage = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.ReviewPage,
);

export const retrieveConfirmation = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.Confirmation,
);