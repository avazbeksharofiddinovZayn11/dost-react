import { Box, Button } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveReviewPage } from "./selector";
import { Product } from "../../../libs/types/product";
import {
  Order,
  OrderItem,
} from "../../../libs/types/order";
import { serverApi } from "../../../libs/config";

const reviewPageRetriever = createSelector(
  retrieveReviewPage,
  (ReviewPage) => ({ ReviewPage }),
);

interface ReviewPageProps {
  onNext: () => void;
  onBack: () => void;
}

export default function ReviewPage({
  onNext,
  onBack,
}: ReviewPageProps) {
  const { ReviewPage } = useSelector(
    reviewPageRetriever,
  );

  const orders = ReviewPage;

  const order = orders[0];

  const productPrice = order
    ? order.orderTotal - order.orderDelivery
    : 0;

  const delivery = order
    ? order.orderDelivery
    : 0;

  const total = order
    ? order.orderTotal
    : 0;

  return (
    <Box className="order-main-box">
      <div className="order-box-heading">
        <span>STEP 3</span>

        <h2>REVIEW YOUR ORDER</h2>
      </div>

      <div className="review-products">
        {order?.orderItems?.map(
          (item: OrderItem) => {
            const product = order.productData.find(
              (element: Product) =>
                element._id === item.productId,
            );

            if (!product) return null;

            return (
              <div
                className="review-product"
                key={item._id}
              >
                <img
                  src={`${serverApi}/${product.productImages[0]}`}
                  alt={product.productName}
                />

                <div className="review-product-info">
                  <span>PRODUCT</span>

                  <strong>
                    {product.productName}
                  </strong>

                  <p>
                    Quantity:{" "}
                    {item.itemQuantity}
                  </p>
                </div>

                <strong>
                  $
                  {(
                    item.itemPrice *
                    item.itemQuantity
                  ).toFixed(2)}
                </strong>
              </div>
            );
          },
        )}
      </div>

      <div className="review-details">
        <div className="review-detail">
          <LocationOnOutlinedIcon />

          <div>
            <span>
              SHIPPING ADDRESS
            </span>

            <strong>
              Your shipping address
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
              DEBIT / CREDIT CARD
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

        <strong>
          ${total.toFixed(2)}
        </strong>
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
          PLACE ORDER
          <ArrowForwardIcon />
        </Button>
      </div>
    </Box>
  );
}