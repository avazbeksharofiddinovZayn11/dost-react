import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";

const orders = [
  {
    id: "#ZAYN-260825-004",
    date: "Aug 25, 2026",
    product: "Street Style",
    category: "NEW COLLECTION",
    image: "/img/hoodiee.jpeg",
    price: 95,
    quantity: 1,
    total: 95,
  },
  {
    id: "#ZAYN-260820-007",
    date: "Aug 20, 2026",
    product: "Tailored Trousers",
    category: "TROUSERS",
    image: "/img/shim.jpeg",
    price: 85,
    quantity: 1,
    total: 85,
  },
];

export default function ProcessOrders() {
  return (
    <TabPanel
      value="2"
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

              <div className="order-status processing">
                PROCESSING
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

              <div className="process-info">
                <LocalShippingOutlinedIcon />

                <span>
                  Your order is being prepared
                  for shipment.
                </span>
              </div>

              <Button className="verify-button">
                TRACK ORDER
              </Button>
            </Box>
          </Box>
        ))}
      </Stack>
    </TabPanel>
  );
}
