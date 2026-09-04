import { Box, Button } from "@mui/material";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useState } from "react";

interface PaymentPageProps {
  onNext: () => void;
  onBack: () => void;
}

export default function PaymentPage({
  onNext,
  onBack,
}: PaymentPageProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholderName, setCardholderName] = useState("");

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
          <strong>DEBIT / CREDIT CARD</strong>

          <span>Secure card payment</span>
        </div>

        <div className="payment-check">✓</div>
      </div>

      <div className="payment-form">
        <div className="payment-field full">
          <label>CARD NUMBER</label>

          <input
            type="text"
            value={cardNumber}
            onChange={(e) =>
              setCardNumber(e.target.value)
            }
            placeholder="Enter card number"
          />
        </div>

        <div className="payment-field">
          <label>EXPIRY DATE</label>

          <input
            type="text"
            value={expiryDate}
            onChange={(e) =>
              setExpiryDate(e.target.value)
            }
            placeholder="MM / YY"
          />
        </div>

        <div className="payment-field">
          <label>CVV</label>

          <input
            type="password"
            value={cvv}
            onChange={(e) =>
              setCvv(e.target.value)
            }
            placeholder="Enter CVV"
          />
        </div>

        <div className="payment-field full">
          <label>CARDHOLDER NAME</label>

          <input
            type="text"
            value={cardholderName}
            onChange={(e) =>
              setCardholderName(e.target.value)
            }
            placeholder="Enter cardholder name"
          />
        </div>
      </div>

      <div className="payment-secure">
        <CreditCardOutlinedIcon />

        <div>
          <strong>SECURE PAYMENT</strong>

          <span>
            Your payment information is protected
            and encrypted.
          </span>
        </div>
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
          REVIEW ORDER
          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}
