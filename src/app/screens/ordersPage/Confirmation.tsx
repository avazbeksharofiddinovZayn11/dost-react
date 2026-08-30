import { Box, Button } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";

export default function Confirmation() {
  return (
    <Box className="confirmation-card">
      <div className="confirmation-icon">
        <CheckIcon />
      </div>

      <span>
        ORDER CONFIRMATION
      </span>

      <h2>THANK YOU!</h2>

      <p>
        Your order has been placed successfully.
      </p>

      <div className="confirmation-info">
        <div>
          <span>ORDER ID</span>

          <strong>
            #ZAYN-260831-001
          </strong>
        </div>

        <div>
          <span>DELIVERY DATE</span>

          <strong>
            SEP 03–05, 2026
          </strong>
        </div>

        <div>
          <span>PAYMENT METHOD</span>

          <strong>
            •••• 4090
          </strong>
        </div>

        <div>
          <span>TOTAL</span>

          <strong>
            $170.00
          </strong>
        </div>
      </div>

      <div className="confirmation-delivery">
        <LocalShippingOutlinedIcon />

        <div>
          <strong>
            STANDARD DELIVERY
          </strong>

          <span>
            Your order will be delivered to your
            selected address.
          </span>
        </div>
      </div>

      <div className="confirmation-address">
        <span>
          SHIPPING ADDRESS
        </span>

        <strong>
          123 Main Street,
          <br />
          Busan, South Korea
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