import { Box, Button } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveConfirmation } from "./selector";

const confirmationRetriever = createSelector(
  retrieveConfirmation,
  (Confirmation) => ({ Confirmation }),
);

export default function Confirmation() {
  const { Confirmation } = useSelector(
    confirmationRetriever,
  );

  const order = Confirmation[0];

  return (
    <Box className="confirmation-card">
      <div className="confirmation-icon">
        <CheckIcon />
      </div>

      <span>ORDER CONFIRMATION</span>

      <h2>THANK YOU!</h2>

      <p>
        Your order has been placed successfully.
      </p>

      <div className="confirmation-info">
        <div>
          <span>ORDER ID</span>

          <strong>
            {order?._id || "ORDER ID"}
          </strong>
        </div>

        <div>
          <span>DELIVERY DATE</span>

          <strong>
            {order
              ? "SEP 03–05, 2026"
              : "DELIVERY DATE"}
          </strong>
        </div>

        <div>
          <span>PAYMENT METHOD</span>

          <strong>
            {order
              ? "DEBIT / CREDIT CARD"
              : "PAYMENT METHOD"}
          </strong>
        </div>

        <div>
          <span>TOTAL</span>

          <strong>
            ${order?.orderTotal?.toFixed(2) || "0.00"}
          </strong>
        </div>
      </div>

      <div className="confirmation-delivery">
        <LocalShippingOutlinedIcon />

        <div>
          <strong>STANDARD DELIVERY</strong>

          <span>
            Your order will be delivered to your
            selected address.
          </span>
        </div>
      </div>

      <div className="confirmation-address">
        <span>SHIPPING ADDRESS</span>

        <strong>
          Your shipping address
        </strong>
      </div>

      <div className="confirmation-buttons">
        <Button className="confirmation-back">
          BACK TO REVIEW
        </Button>

        <Button className="confirmation-shop">
          CONTINUE SHOPPING
        </Button>
      </div>
    </Box>
  );
}