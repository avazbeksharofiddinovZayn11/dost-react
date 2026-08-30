import { Box, Button } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const products = [
  {
    id: 1,
    name: "Classic Jacket",
    category: "JACKETS",
    image: "/img/jacket.jpeg",
    price: 120,
    quantity: 1,
  },
  {
    id: 2,
    name: "Modern T-Shirt",
    category: "T-SHIRTS",
    image: "/img/t-shirt.jpeg",
    price: 45,
    quantity: 1,
  },
];

export default function ReviewPage() {
  return (
    <Box className="order-main-box">
      <div className="order-box-heading">
        <span>STEP 3</span>

        <h2>REVIEW YOUR ORDER</h2>
      </div>

      <div className="review-products">
        {products.map((product) => (
          <div
            className="review-product"
            key={product.id}
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="review-product-info">
              <span>
                {product.category}
              </span>

              <strong>
                {product.name}
              </strong>

              <p>
                Quantity: {product.quantity}
              </p>
            </div>

            <strong>
              $
              {product.price *
                product.quantity}
            </strong>
          </div>
        ))}
      </div>

      <div className="review-details">
        <div className="review-detail">
          <LocationOnOutlinedIcon />

          <div>
            <span>
              SHIPPING ADDRESS
            </span>

            <strong>
              123 Main Street,
              <br />
              Busan, South Korea
            </strong>
          </div>
        </div>

        <div className="review-detail">
          <CreditCardOutlinedIcon />

          <div>
            <span>
              PAYMENT METHOD
            </span>

            <strong>
              •••• •••• •••• 4090
            </strong>
          </div>
        </div>
      </div>

      <div className="review-delivery">
        <LocalShippingOutlinedIcon />

        <div>
          <strong>
            STANDARD DELIVERY
          </strong>

          <span>
            Estimated delivery: 3–5 days
          </span>
        </div>
      </div>

      <div className="review-total">
        <span>ORDER TOTAL</span>

        <strong>$170.00</strong>
      </div>

      <div className="order-page-button dual">
        <Button className="order-back-button">
          <ArrowBackIcon />
          BACK
        </Button>

        <Button className="order-next-button">
          PLACE ORDER

          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}
