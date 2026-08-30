import { useState, SyntheticEvent } from "react";
import { Container, Stack, Box } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import "../../../css/order.css";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";

export default function OrdersPage() {
  const [value, setValue] = useState("1");

  const handleChange = (
    event: SyntheticEvent,
    newValue: string
  ) => {
    setValue(newValue);
  };

  return (
    <div className="order-page">
      <Container className="order-container">
        <Stack className="order-left">
          <div className="order-heading">
            <span>ZAYN ACCOUNT</span>
            <h1>MY ORDERS</h1>
            <p>Track and manage your orders</p>
          </div>

          <TabContext value={value}>
            <Box className="order-nav-frame">
              <Tabs
                value={value}
                onChange={handleChange}
                className="table_list"
                variant="fullWidth"
              >
                <Tab
                  label="PENDING ORDERS"
                  value="1"
                />

                <Tab
                  label="PROCESSING ORDERS"
                  value="2"
                />

                <Tab
                  label="COMPLETED ORDERS"
                  value="3"
                />
              </Tabs>
            </Box>

            <Stack className="order-main-content">
              <PausedOrders />
              <ProcessOrders />
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        <Stack className="order-right">
          <Box className="order-info-box">
            <div className="order-box-heading">
              <span>ACCOUNT</span>
              <h2>DELIVERY DETAILS</h2>
            </div>

            <div className="member-box">
              <div className="order-user-img">
                <div className="order-user-avatar">
                  <PersonOutlineOutlinedIcon />
                </div>

                <div className="order-user-icon-box">
                  <span>Z</span>
                </div>
              </div>

              <span className="order-user-name">
                USERNAME
              </span>

              <span className="order-user-prof">
                ZAYN MEMBER
              </span>
            </div>

            <div className="liner" />

            <div className="order-user-address">
              <LocationOnOutlinedIcon />

              <div className="spec-address">
                <span>DELIVERY ADDRESS</span>

                <p>
                  No delivery address
                </p>
              </div>
            </div>
          </Box>

          <Box className="order-info-box payment-info-box">
            <div className="order-box-heading">
              <span>PAYMENT</span>
              <h2>PAYMENT METHOD</h2>
            </div>

            <div className="payment-method">
              <div className="payment-icon">
                <CreditCardOutlinedIcon />
              </div>

              <div>
                <span>DEBIT / CREDIT CARD</span>
                <p>•••• •••• •••• 4090</p>
              </div>
            </div>

            <div className="payment-row">
              <span>Payment status</span>
              <strong>READY</strong>
            </div>

            <div className="payment-row">
              <span>Delivery method</span>
              <strong>STANDARD</strong>
            </div>

            <div className="payment-row">
              <span>Estimated delivery</span>
              <strong>3–5 DAYS</strong>
            </div>

            <div className="delivery-note">
              <LocalShippingOutlinedIcon />

              <span>
                Your order will be delivered to
                your selected address.
              </span>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}