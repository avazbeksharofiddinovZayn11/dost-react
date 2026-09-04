import { Box, Container, Stack } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import ShippingPage from "./ShippingPage";
import PaymentPage from "./PaymentPage";
import ReviewPage from "./ReviewPage";
import Confirmation from "./Confirmation";
import "../../../css/order.css";
import { CartItem } from "../../../libs/types/search";

interface OrdersLocationState {
  cartItems?: CartItem[];
}

export default function OrdersPage() {
  const location = useLocation<OrdersLocationState>();

  const cartItems = location.state?.cartItems || [];

  const [activeStep, setActiveStep] = useState(1);

  const handleNext = () => {
    setActiveStep((prev) =>
      Math.min(prev + 1, 4),
    );
  };

  const handleBack = () => {
    setActiveStep((prev) =>
      Math.max(prev - 1, 1),
    );
  };

  const subtotal = cartItems.reduce(
    (total: number, item: CartItem) =>
      total + item.price * item.quantity,
    0,
  );

  const delivery =
    cartItems.length === 0
      ? 0
      : subtotal > 200
        ? 0
        : 5;

  const total = subtotal + delivery;

  return (
    <div className="order-page">
      <Container className="order-container">
        <Stack className="order-left">
          <div className="order-heading">
            <span>ZAYN ORDER</span>

            <h1>CHECKOUT</h1>

            <p>
              Complete your order step by step
            </p>
          </div>

          <div className="order-steps">
            <div
              className={`order-step ${
                activeStep >= 1
                  ? "active"
                  : ""
              }`}
            >
              <div className="order-step-number">
                1
              </div>

              <span>SHIPPING</span>
            </div>

            <div
              className={`order-step ${
                activeStep >= 2
                  ? "active"
                  : ""
              }`}
            >
              <div className="order-step-number">
                2
              </div>

              <span>PAYMENT</span>
            </div>

            <div
              className={`order-step ${
                activeStep >= 3
                  ? "active"
                  : ""
              }`}
            >
              <div className="order-step-number">
                3
              </div>

              <span>REVIEW</span>
            </div>

            <div
              className={`order-step ${
                activeStep >= 4
                  ? "active"
                  : ""
              }`}
            >
              <div className="order-step-number">
                4
              </div>

              <span>CONFIRMATION</span>
            </div>
          </div>

          {activeStep === 1 && (
            <ShippingPage
              onNext={handleNext}
            />
          )}

          {activeStep === 2 && (
            <PaymentPage
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {activeStep === 3 && (
            <ReviewPage
              onNext={handleNext}
              onBack={handleBack}
              cartItems={cartItems}
            />
          )}

          {activeStep === 4 && (
            <Confirmation />
          )}
        </Stack>

        <Stack className="order-right">
          <Box className="order-info-box">
            <div className="order-box-heading">
              <span>ORDER</span>

              <h2>ORDER SUMMARY</h2>
            </div>

            <div className="summary-products">
              {cartItems.length === 0 ? (
                <div className="summary-empty">
                  YOUR BAG IS EMPTY
                </div>
              ) : (
                cartItems.map(
                  (item: CartItem) => (
                    <div
                      className="summary-product"
                      key={item.productId}
                    >
                      <img
                        src={`${item.image.startsWith("http") ? item.image : item.image}`}
                        alt={item.name}
                      />

                      <div>
                        <span>
                          {item.category}
                        </span>

                        <strong>
                          {item.name}
                        </strong>

                        <small>
                          {item.quantity} × $
                          {item.price}
                        </small>
                      </div>

                      <b>
                        $
                        {(
                          item.price *
                          item.quantity
                        ).toFixed(2)}
                      </b>
                    </div>
                  ),
                )
              )}
            </div>

            <div className="order-summary-row">
              <span>SUBTOTAL</span>

              <strong>
                ${subtotal.toFixed(2)}
              </strong>
            </div>

            <div className="order-summary-row">
              <span>DELIVERY</span>

              <strong>
                {delivery === 0
                  ? "FREE"
                  : `$${delivery.toFixed(2)}`}
              </strong>
            </div>

            <div className="order-summary-row">
              <span>DISCOUNT</span>

              <strong className="discount-text">
                $0.00
              </strong>
            </div>

            <div className="order-summary-line" />

            <div className="order-summary-total">
              <span>TOTAL</span>

              <strong>
                ${total.toFixed(2)}
              </strong>
            </div>

            <div className="order-delivery-message">
              {delivery === 0
                ? "FREE DELIVERY APPLIED"
                : "FREE DELIVERY ON ORDERS OVER $200"}
            </div>
          </Box>

          <Box className="order-info-box">
            <div className="order-box-heading">
              <span>DELIVERY</span>

              <h2>
                DELIVERY DETAILS
              </h2>
            </div>

            <div className="order-side-info">
              <span>
                SHIPPING ADDRESS
              </span>

              <strong>
                Your delivery address
              </strong>
            </div>

            <div className="order-side-info">
              <span>
                DELIVERY METHOD
              </span>

              <strong>
                STANDARD DELIVERY
              </strong>

              <small>
                3–5 DAYS
              </small>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}