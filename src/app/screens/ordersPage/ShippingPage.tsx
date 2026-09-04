import { Box, Button } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { useState } from "react";
import { retrieveShippingPage } from "./selector";
import { setShippingPage } from "./slice";
import { Order } from "../../../libs/types/order";

const actionDispatch = (dispatch: Dispatch) => ({
  setShippingPage: (data: Order[]) =>
    dispatch(setShippingPage(data)),
});

export default function ShippingPage({
  onNext,
}: {
  onNext: () => void;
}) {
  const { setShippingPage } = actionDispatch(useDispatch());

  const ShippingPage = useSelector(
    retrieveShippingPage,
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const handleNext = () => {
    setShippingPage(ShippingPage);
    onNext();
  };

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
          <strong>{fullName || "YOUR NAME"}</strong>
        </div>
      </div>

      <div className="shipping-form">
        <div className="shipping-field">
          <label>FULL NAME</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        <div className="shipping-field">
          <label>PHONE NUMBER</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="shipping-field full">
          <label>DELIVERY ADDRESS</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your delivery address"
          />
        </div>

        <div className="shipping-field">
          <label>CITY</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your city"
          />
        </div>

        <div className="shipping-field">
          <label>POSTAL CODE</label>
          <input
            type="text"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder="Enter postal code"
          />
        </div>
      </div>

      <div className="shipping-note">
        <LocationOnOutlinedIcon />
        <span>
          Your order will be delivered to this address.
        </span>
      </div>

      <div className="order-page-button">
        <Button
          className="order-next-button"
          onClick={handleNext}
        >
          CONTINUE TO PAYMENT
          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}
