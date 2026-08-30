import { Box, Button } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function ShippingPage() {
  return (
    <Box className="order-main-box">
      <div className="order-box-heading">
        <span>STEP 1</span>

        <h2>SHIPPING INFORMATION</h2>
      </div>

      <div className="shipping-user">
        <div className="shipping-icon">
          <LocationOnOutlinedIcon />
        </div>

        <div>
          <span>DELIVER TO</span>

          <strong>USERNAME</strong>
        </div>
      </div>

      <div className="shipping-form">
        <div className="shipping-field">
          <label>FULL NAME</label>

          <input
            type="text"
            value="USERNAME"
            readOnly
          />
        </div>

        <div className="shipping-field">
          <label>PHONE NUMBER</label>

          <input
            type="text"
            value="+82 10 1234 5678"
            readOnly
          />
        </div>

        <div className="shipping-field full">
          <label>DELIVERY ADDRESS</label>

          <input
            type="text"
            value="123 Main Street, Busan, South Korea"
            readOnly
          />
        </div>

        <div className="shipping-field">
          <label>CITY</label>

          <input
            type="text"
            value="BUSAN"
            readOnly
          />
        </div>

        <div className="shipping-field">
          <label>POSTAL CODE</label>

          <input
            type="text"
            value="48000"
            readOnly
          />
        </div>
      </div>

      <div className="shipping-note">
        <LocationOnOutlinedIcon />

        <span>
          Your order will be delivered to this
          address.
        </span>
      </div>

      <div className="order-page-button">
        <Button className="order-next-button">
          CONTINUE TO PAYMENT

          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}
