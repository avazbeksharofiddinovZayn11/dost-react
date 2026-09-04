import { Box, Button } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { CartItem } from "../../../libs/types/search";

interface ReviewPageProps {
  onNext: () => void;
  onBack: () => void;
  cartItems: CartItem[];
}

export default function ReviewPage({
  onNext,
  onBack,
  cartItems,
}: ReviewPageProps) {
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0,
  );

  const delivery = subtotal < 100 ? 5 : 0;

  const total = subtotal + delivery;

  return (
    <Box className="order-main-box">
      <div className="order-box-heading">
        <span>STEP 3</span>

        <h2>REVIEW YOUR ORDER</h2>
      </div>

      <div className="review-products">
        {cartItems.map((item) => (
          <div
            className="review-product"
            key={item.productId}
          >
            <img
              src={item.image}
              alt={item.name}
            />

            <div className="review-product-info">
              <span>{item.category}</span>

              <strong>{item.name}</strong>

              <p>
                Quantity: {item.quantity}
              </p>
            </div>

            <strong>
              $
              {(
                item.price *
                item.quantity
              ).toFixed(2)}
            </strong>
          </div>
        ))}
      </div>

      <div className="review-details">
        <div className="review-detail">
          <LocationOnOutlinedIcon />

          <div>
            <span>SHIPPING ADDRESS</span>

            <strong>
              Your shipping address
            </strong>
          </div>
        </div>

        <div className="review-detail">
          <CreditCardOutlinedIcon />

          <div>
            <span>PAYMENT METHOD</span>

            <strong>
              Debit / Credit Card
            </strong>
          </div>
        </div>
      </div>

      <div className="review-delivery">
        <LocalShippingOutlinedIcon />

        <div>
          <strong>
            STANDARD DELIVERY
          </strong>

          <span>
            Estimated delivery: 3–5 days
          </span>
        </div>
      </div>

      <div className="review-total">
        <span>ORDER TOTAL</span>

        <strong>
          ${total.toFixed(2)}
        </strong>
      </div>

      <div className="order-page-button dual">
        <Button
          className="order-back-button"
          onClick={onBack}
        >
          <ArrowBackIcon />
          BACK
        </Button>

        <Button
          className="order-next-button"
          onClick={onNext}
        >
          PLACE ORDER
          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}