import { Box, Button } from "@mui/material";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function PaymentPage() {
  return (
    <Box className="order-main-box">
      <div className="order-box-heading">
        <span>STEP 2</span>

        <h2>PAYMENT METHOD</h2>
      </div>

      <div className="payment-card active">
        <div className="payment-card-icon">
          <CreditCardOutlinedIcon />
        </div>

        <div className="payment-card-info">
          <strong>
            DEBIT / CREDIT CARD
          </strong>

          <span>
            Secure card payment
          </span>
        </div>

        <div className="payment-check">
          ✓
        </div>
      </div>

      <div className="payment-form">
        <div className="payment-field full">
          <label>CARD NUMBER</label>

          <input
            type="text"
            value="•••• •••• •••• 4090"
            readOnly
          />
        </div>

        <div className="payment-field">
          <label>EXPIRY DATE</label>

          <input
            type="text"
            value="12 / 28"
            readOnly
          />
        </div>

        <div className="payment-field">
          <label>CVV</label>

          <input
            type="text"
            value="123"
            readOnly
          />
        </div>

        <div className="payment-field full">
          <label>CARDHOLDER NAME</label>

          <input
            type="text"
            value="USERNAME"
            readOnly
          />
        </div>
      </div>

      <div className="payment-secure">
        <CreditCardOutlinedIcon />

        <div>
          <strong>
            SECURE PAYMENT
          </strong>

          <span>
            Your payment information is protected
            and encrypted.
          </span>
        </div>
      </div>

      <div className="order-page-button dual">
        <Button className="order-back-button">
          <ArrowBackIcon />
          BACK
        </Button>

        <Button className="order-next-button">
          REVIEW ORDER

          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}
