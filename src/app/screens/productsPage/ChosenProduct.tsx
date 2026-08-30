import { useState } from "react";
import { Box, Button, Container, Rating, Stack } from "@mui/material";
import { useParams } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Classic Jacket",
    category: "JACKETS",
    price: 120,
    oldPrice: 150,
    discount: "20% OFF",
    rating: 4.8,
    reviews: 128,
    description:
      "Timeless jacket crafted from premium fabric. Comfortable fit with a clean and modern look.",
    images: [
      "/img/jacket.jpeg",
      "/img/jacket.jpeg",
      "/img/jacket.jpeg",
      "/img/jacket.jpeg",
    ],
  },
  {
    id: 2,
    name: "Modern T-Shirt",
    category: "T-SHIRTS",
    price: 45,
    rating: 4.6,
    reviews: 128,
    description:
      "Clean everyday t-shirt with a modern fit and soft comfortable fabric.",
    images: [
      "/img/t-shirt.jpeg",
      "/img/t-shirt.jpeg",
      "/img/t-shirt.jpeg",
      "/img/t-shirt.jpeg",
    ],
  },
  {
    id: 3,
    name: "Tailored Trousers",
    category: "TROUSERS",
    price: 85,
    rating: 4.9,
    reviews: 128,
    description:
      "Elegant tailored trousers designed for a clean and comfortable everyday style.",
    images: [
      "/img/shim.jpeg",
      "/img/shim.jpeg",
      "/img/shim.jpeg",
      "/img/shim.jpeg",
    ],
  },
  {
    id: 4,
    name: "Street Style",
    category: "HOODIES",
    price: 95,
    rating: 4.7,
    reviews: 128,
    description:
      "Modern streetwear hoodie designed for comfort and everyday style.",
    images: [
      "/img/hoodiee.jpeg",
      "/img/hoodiee.jpeg",
      "/img/hoodiee.jpeg",
      "/img/hoodiee.jpeg",
    ],
  },
  {
    id: 5,
    name: "Essential Fit",
    category: "SNEAKERS",
    price: 110,
    oldPrice: 135,
    discount: "20% OFF",
    rating: 4.5,
    reviews: 128,
    description:
      "Essential sneakers with a clean design and comfortable everyday fit.",
    images: [
      "/img/nike.jpeg",
      "/img/nike.jpeg",
      "/img/nike.jpeg",
      "/img/nike.jpeg",
    ],
  },
  {
    id: 6,
    name: "Modern Look",
    category: "ACCESSORIES",
    price: 60,
    oldPrice: 75,
    discount: "20% OFF",
    rating: 4.4,
    reviews: 128,
    description: "Minimal accessories designed to complete your everyday look.",
    images: [
      "/img/acses.jpeg",
      "/img/acses.jpeg",
      "/img/acses.jpeg",
      "/img/acses.jpeg",
    ],
  },
  {
    id: 7,
    name: "Modern Jeans",
    category: "JEANS",
    price: 75,
    oldPrice: 95,
    discount: "20% OFF",
    rating: 4.8,
    reviews: 128,
    description: "Modern jeans with a relaxed fit and timeless everyday style.",
    images: [
      "/img/jeans.jpeg",
      "/img/jeans.jpeg",
      "/img/jeans.jpeg",
      "/img/jeans.jpeg",
    ],
  },
];

export default function ChosenProduct() {
  const { productId } = useParams<{ productId: string }>();
  const [image, setImage] = useState(0);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState("DETAILS");

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return <Box className='chosen-product-empty'>Product not found</Box>;
  }

  return (
    <div className='chosen-product'>
      <Container className='chosen-container'>
        <Box className='chosen-gallery'>
          <Box className='chosen-main'>
            <img src={product.images[image]} alt={product.name} />

            {product.discount && (
              <Box className='chosen-badge'>{product.discount}</Box>
            )}
          </Box>

          <Box className='chosen-thumbnails'>
            {product.images.map((item, index) => (
              <button
                key={index}
                className={
                  image === index ? "chosen-thumb active" : "chosen-thumb"
                }
                onClick={() => setImage(index)}
              >
                <img src={item} alt={product.name} />
              </button>
            ))}
          </Box>
        </Box>

        <Box className='chosen-info'>
          <Box className='chosen-category'>{product.category}</Box>

          <Box className='chosen-name'>{product.name}</Box>

          <Box className='chosen-rating'>
            <Rating value={product.rating} precision={0.1} readOnly />
            <span>
              {product.rating} ({product.reviews} reviews)
            </span>
          </Box>

          <Box className='chosen-price'>
            <strong>${product.price}</strong>

            {product.oldPrice && <span>${product.oldPrice}</span>}

            {product.discount && <b>{product.discount}</b>}
          </Box>

          <Box className='chosen-description'>{product.description}</Box>

          <Box className='chosen-option'>
            <Box className='chosen-option-title'>COLOR:</Box>

            <Box className='chosen-colors'>
              <button className='color black'></button>
              <button className='color gray'></button>
              <button className='color beige'></button>
            </Box>
          </Box>

          <Box className='chosen-option'>
            <Box className='chosen-option-title'>SIZE:</Box>

            <Box className='chosen-sizes'>
              {["S", "M", "L", "XL", "XXL"].map((item) => (
                <button
                  key={item}
                  className={size === item ? "active" : ""}
                  onClick={() => setSize(item)}
                >
                  {item}
                </button>
              ))}
            </Box>

            <Box className='size-guide'>SIZE GUIDE</Box>
          </Box>

          <Box className='chosen-option'>
            <Box className='chosen-option-title'>QUANTITY:</Box>

            <Box className='chosen-quantity'>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                −
              </button>

              <span>{quantity}</span>

              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </Box>
          </Box>

         <Stack
  className="product-buttons"
  direction="row"
>
  <Button className="cart-button">
    ADD TO CART
  </Button>

  <Button className="buy-button">
    BUY NOW
  </Button>
</Stack>

          <Box className='chosen-benefits'>
            <Box>
              <strong>FREE SHIPPING</strong>
              <span>For orders over $100</span>
            </Box>

            <Box>
              <strong>EASY RETURNS</strong>
              <span>30-day return policy</span>
            </Box>

            <Box>
              <strong>SECURE PAYMENT</strong>
              <span>100% secure checkout</span>
            </Box>
          </Box>
        </Box>
      </Container>

      <Container className='chosen-details'>
        <Box className='details-tabs'>
          {["DETAILS", "DESCRIPTION", "SIZE & FIT", "SHIPPING & RETURNS"].map(
            (item) => (
              <button
                key={item}
                className={tab === item ? "active" : ""}
                onClick={() => setTab(item)}
              >
                {item}
              </button>
            ),
          )}
        </Box>

        <Box className='details-content'>
          {tab === "DETAILS" && (
            <>
              <Box>
                <ul>
                  <li>Premium quality fabric</li>
                  <li>Modern and comfortable fit</li>
                  <li>Durable construction</li>
                  <li>Designed for everyday wear</li>
                </ul>
              </Box>

              <Box className='details-info'>
                <p>
                  <strong>SKU</strong>
                  ZYN-{product.id.toString().padStart(3, "0")}
                </p>
                <p>
                  <strong>CATEGORY</strong>
                  {product.category}
                </p>
                <p>
                  <strong>MATERIAL</strong>
                  Premium Fabric
                </p>
                <p>
                  <strong>CARE</strong>
                  Dry clean only
                </p>
              </Box>
            </>
          )}

          {tab === "DESCRIPTION" && (
            <Box>
              <p>{product.description}</p>
            </Box>
          )}

          {tab === "SIZE & FIT" && (
            <Box>
              <p>Regular fit designed for everyday comfort.</p>
            </Box>
          )}

          {tab === "SHIPPING & RETURNS" && (
            <Box>
              <p>Free shipping for orders over $100.</p>
              <p>30-day easy return policy.</p>
            </Box>
          )}
        </Box>
      </Container>
    </div>
  );
}
