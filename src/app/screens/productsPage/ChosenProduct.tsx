import { useEffect, useState } from "react";
import { Box, Container, Rating, Stack, Button } from "@mui/material";
import { useHistory, useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";
import { CartItem } from "../../../libs/types/search";

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct({
  onAdd,
}: ChosenProductProps) {
  const { productId } =
    useParams<{ productId: string }>();

  const history = useHistory();

  const [product, setProduct] =
    useState<Product | null>(null);

  const [image, setImage] = useState(0);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState("DETAILS");

  useEffect(() => {
    const productService = new ProductService();

    productService
      .getProduct(productId)
      .then((data: Product) => {
        setProduct(data);
      })
      .catch((err) => {
        console.log(
          "CHOSEN PRODUCT ERROR:",
          err,
        );
      });
  }, [productId]);

  useEffect(() => {
    setImage(0);
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return (
      <Box className="chosen-product-empty">
        Product not found
      </Box>
    );
  }

  const images =
    product.productImages &&
    product.productImages.length > 0
      ? product.productImages
      : [];

  const currentImage =
    images[image] || images[0];

  const imagePath = currentImage
    ? `${serverApi}/${currentImage}`
    : "";

const cartItem: CartItem = {
  _id: product._id,
  productId: product._id,
  name: product.productName,
  price: product.productPrice,
  quantity,
  image: currentImage || "",
  category: product.productCollection,
};

  const handleAddToCart = () => {
    onAdd(cartItem);
  };

  const handleBuyNow = () => {
    history.push("/orders", {
      cartItems: [cartItem],
    });
  };

  return (
    <div className="chosen-product">
      <Container className="chosen-container">
        <Box className="chosen-gallery">
          <Box className="chosen-main">
            <img
              src={imagePath}
              alt={product.productName}
            />

            {product.isSale &&
              product.productDiscount &&
              product.productDiscount > 0 && (
                <Box className="chosen-badge">
                  {product.productDiscount}% OFF
                </Box>
              )}
          </Box>

          <Box className="chosen-thumbnails">
            {images.map(
              (
                item: string,
                index: number,
              ) => (
                <button
                  key={index}
                  type="button"
                  className={
                    image === index
                      ? "chosen-thumb active"
                      : "chosen-thumb"
                  }
                  onClick={() =>
                    setImage(index)
                  }
                >
                  <img
                    src={`${serverApi}/${item}`}
                    alt={product.productName}
                  />
                </button>
              ),
            )}
          </Box>
        </Box>

        <Box className="chosen-info">
          <Box className="chosen-category">
            {product.productCollection}
          </Box>

          <Box className="chosen-name">
            {product.productName}
          </Box>

          <Box className="chosen-rating">
            <Rating
              value={
                product.productRating || 0
              }
              precision={0.1}
              readOnly
            />

            <span>
              {product.productRating || 0}
            </span>
          </Box>

          <Box className="chosen-price">
            <strong>
              ${product.productPrice}
            </strong>

            {product.productOldPrice && (
              <span>
                ${product.productOldPrice}
              </span>
            )}

            {product.productDiscount &&
              product.productDiscount > 0 && (
                <b>
                  -{product.productDiscount}%
                </b>
              )}
          </Box>

          <Box className="chosen-description">
            {product.productDesc}
          </Box>

          <Box className="chosen-option">
            <Box className="chosen-option-title">
              SIZE:
            </Box>

            <Box className="chosen-sizes">
              {[
                "S",
                "M",
                "L",
                "XL",
                "XXL",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={
                    size === item
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setSize(item)
                  }
                >
                  {item}
                </button>
              ))}
            </Box>

            <Box className="size-guide">
              SIZE GUIDE
            </Box>
          </Box>

          <Box className="chosen-option">
            <Box className="chosen-option-title">
              QUANTITY:
            </Box>

            <Box className="chosen-quantity">
              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    Math.max(
                      1,
                      quantity - 1,
                    ),
                  )
                }
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(
                    quantity + 1,
                  )
                }
              >
                +
              </button>
            </Box>
          </Box>

          <Stack
            className="product-buttons"
            direction="row"
          >
            <Button
              className="cart-button"
              onClick={handleAddToCart}
            >
              ADD TO CART
            </Button>

            <Button
              className="buy-button"
              onClick={handleBuyNow}
            >
              BUY NOW
            </Button>
          </Stack>

          <Box className="chosen-benefits">
            <Box>
              <strong>
                FREE SHIPPING
              </strong>

              <span>
                For orders over $200
              </span>
            </Box>

            <Box>
              <strong>
                EASY RETURNS
              </strong>

              <span>
                30-day return policy
              </span>
            </Box>

            <Box>
              <strong>
                SECURE PAYMENT
              </strong>

              <span>
                100% secure checkout
              </span>
            </Box>
          </Box>
        </Box>
      </Container>

      <Container className="chosen-details">
        <Box className="details-tabs">
          {[
            "DETAILS",
            "DESCRIPTION",
            "SIZE & FIT",
            "SHIPPING & RETURNS",
          ].map((item) => (
            <button
              key={item}
              type="button"
              className={
                tab === item
                  ? "active"
                  : ""
              }
              onClick={() =>
                setTab(item)
              }
            >
              {item}
            </button>
          ))}
        </Box>

        <Box className="details-content">
          {tab === "DETAILS" && (
            <>
              <Box>
                <ul>
                  <li>
                    Premium quality
                    fabric
                  </li>

                  <li>
                    Modern and
                    comfortable fit
                  </li>

                  <li>
                    Durable
                    construction
                  </li>

                  <li>
                    Designed for
                    everyday wear
                  </li>
                </ul>
              </Box>

              <Box className="details-info">
                <p>
                  <strong>
                    CATEGORY
                  </strong>

                  {product.productCollection}
                </p>

                <p>
                  <strong>
                    MATERIAL
                  </strong>

                  Premium Fabric
                </p>

                <p>
                  <strong>
                    CARE
                  </strong>

                  Dry clean only
                </p>
              </Box>
            </>
          )}

          {tab === "DESCRIPTION" && (
            <Box>
              <p>
                {product.productDesc}
              </p>
            </Box>
          )}

          {tab === "SIZE & FIT" && (
            <Box>
              <p>
                Regular fit designed
                for everyday comfort.
              </p>
            </Box>
          )}

          {tab === "SHIPPING & RETURNS" && (
            <Box>
              <p>
                Free shipping for
                orders over $200
              </p>

              <p>
                30-day easy return
                policy.
              </p>
            </Box>
          )}
        </Box>
      </Container>
    </div>
  );
}
