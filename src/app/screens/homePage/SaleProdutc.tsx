import { useEffect, useState } from "react";
import { Box, Container } from "@mui/material";
import { Link } from "react-router-dom";

const saleProducts = [
  {
    id: 8,
    name: "Classic Jacket",
    oldPrice: 130,
    price: 91,
    discount: "30% OFF",
    image: "/img/jacket.jpeg",
  },
  {
    id: 9,
    name: "Polo Shirt",
    oldPrice: 80,
    price: 60,
    discount: "25% OFF",
    image: "/img/t-shirt.jpeg",
  },
  {
    id: 10,
    name: "Tailored Trousers",
    oldPrice: 85,
    price: 51,
    discount: "40% OFF",
    image: "/img/shim.jpeg",
  },
  {
    id: 11,
    name: "Classic Sneakers",
    oldPrice: 120,
    price: 96,
    discount: "20% OFF",
    image: "/img/nike.jpeg",
  },
  {
    id: 12,
    name: "Street Hoodie",
    oldPrice: 95,
    price: 70,
    discount: "25% OFF",
    image: "/img/hoodiee.jpeg",
  },
  {
    id: 13,
    name: "Modern Jeans",
    oldPrice: 75,
    price: 55,
    discount: "27% OFF",
    image: "/img/jeans.jpeg",
  },
  {
    id: 14,
    name: "Smart Set",
    oldPrice: 150,
    price: 105,
    discount: "30% OFF",
    image: "/img/smart-set.jpeg",
  },
  {
    id: 15,
    name: "Street Set",
    oldPrice: 140,
    price: 98,
    discount: "30% OFF",
    image: "/img/street-set.jpeg",
  },
  {
    id: 16,
    name: "Casual Set",
    oldPrice: 125,
    price: 88,
    discount: "30% OFF",
    image: "/img/casual-set.jpeg",
  },
  {
    id: 17,
    name: "Sweatpants Set",
    oldPrice: 110,
    price: 77,
    discount: "30% OFF",
    image: "/img/sweatpants-set.jpeg",
  },
  {
    id: 18,
    name: "Linen Shirt",
    oldPrice: 80,
    price: 56,
    discount: "30% OFF",
    image: "/img/linen.jpeg",
  },
  {
    id: 19,
    name: "Slim Fit Trousers",
    oldPrice: 90,
    price: 63,
    discount: "30% OFF",
    image: "/img/slim-trousers.jpeg",
  },
];

function SaleProdutc() {
  const shuffled = [...saleProducts].sort(() => Math.random() - 0.5);

  return shuffled.slice(0, 6);
}

export default function Sale() {
  const [products, setProducts] = useState(SaleProdutc);

  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(SaleProdutc());
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sale-frame">
      <Container>
        <Box className="sale-header">
          <Box>
            <Box className="sale-label">
              ZAYN COLLECTION
            </Box>

            <Box className="sale-title">
              SALE
            </Box>
          </Box>
        </Box>

        <Box className="sale-grid">
          {products.map((product) => (
            <Link
              to={`/products`}
              className="sale-card"
              key={product.id}
            >
              <Box className="sale-image">
                <img
                  src={product.image}
                  alt={product.name}
                />

                <Box className="sale-dark" />

                <Box className="sale-badge">
                  {product.discount}
                </Box>
              </Box>

              <Box className="sale-info">
                <Box className="sale-name">
                  {product.name}
                </Box>

                <Box className="sale-price">
                  <span>${product.oldPrice}</span>
                  ${product.price}
                </Box>
              </Box>
            </Link>
          ))}
        </Box>

        <Box className="sale-view-all-wrapper">
          <Link
            to="/products?sale=true"
            className="sale-view-all"
          >
            VIEW ALL
            <span>→</span>
          </Link>
        </Box>
      </Container>
    </div>
  );
}