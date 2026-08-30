import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

const orders = [
  {
    id: "#ZAYN-260810-009",
    date: "Aug 10, 2026",
    product: "Essential Fit",
    category: "EVERYDAY",
    image: "/img/nike.jpeg",
    price: 110,
    quantity: 1,
    total: 110,
  },
  {
    id: "#ZAYN-260801-012",
    date: "Aug 1, 2026",
    product: "Modern Look",
    category: "ACCESSORIES",
    image: "/img/acses.jpeg",
    price: 60,
    quantity: 1,
    total: 60,
  },
];

export default function FinishedOrders() {
  return (
    <TabPanel
      value="3"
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

              <div className="order-status completed">
                COMPLETED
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
                  <strong>FREE</strong>
                </div>

                <div className="grand-total">
                  <span>TOTAL</span>
                  <strong>${order.total}</strong>
                </div>
              </Box>

              <div className="completed-info">
                <CheckCircleOutlineOutlinedIcon />

                <span>
                  Delivered successfully
                </span>
              </div>

              <Button className="buy-again-button">
                BUY AGAIN
              </Button>
            </Box>
          </Box>
        ))}
      </Stack>
    </TabPanel>
  );
}
