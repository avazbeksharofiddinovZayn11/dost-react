import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const orders = [
  {
    id: "#ZAYN-260831-001",
    date: "Aug 31, 2026",
    product: "Classic Jacket",
    category: "JACKETS",
    image: "/img/jacket.jpeg",
    price: 120,
    quantity: 1,
    total: 120,
  },
  {
    id: "#ZAYN-260830-002",
    date: "Aug 30, 2026",
    product: "Modern Jeans",
    category: "JEANS",
    image: "/img/jeans.jpeg",
    price: 75,
    quantity: 1,
    total: 75,
  },
];

export default function PausedOrders() {
  return (
    <TabPanel
      value="1"
      className="order-tab-panel"
    >
      <Stack className="orders-stack">
        {orders.map((order) => (
          <Box
            key={order.id}
            className="order-main-box"
          >
            <div className="order-card-top">
              <div>
                <span>ORDER</span>
                <strong>{order.id}</strong>
              </div>

              <div>
                <span>DATE</span>
                <strong>{order.date}</strong>
              </div>

              <div className="order-status pending">
                PENDING
              </div>
            </div>

            <div className="order-box-scroll">
              <Box className="orders-name-price">
                <img
                  src={order.image}
                  className="order-dish-img"
                  alt={order.product}
                />

                <div className="order-product-name">
                  <span>{order.category}</span>
                  <p>{order.product}</p>
                </div>

                <Box className="price-box">
                  <span>${order.price}</span>
                  <span>×</span>
                  <span>{order.quantity}</span>
                  <strong>
                    ${order.total}
                  </strong>
                </Box>
              </Box>
            </div>

            <Box className="total-price-box">
              <Box className="box-total">
                <div>
                  <span>PRODUCTS</span>
                  <strong>${order.total}</strong>
                </div>

                <div>
                  <span>DELIVERY</span>
                  <strong>$5</strong>
                </div>

                <div className="grand-total">
                  <span>TOTAL</span>
                  <strong>${order.total + 5}</strong>
                </div>
              </Box>

              <div className="order-buttons">
                <Button
                  className="cancel-button"
                >
                  CANCEL
                </Button>

                <Button
                  className="pay-button"
                >
                  PAYMENT
                  <ArrowForwardIcon />
                </Button>
              </div>
            </Box>
          </Box>
        ))}
      </Stack>
    </TabPanel>
  );
}
