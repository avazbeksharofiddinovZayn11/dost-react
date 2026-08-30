import { Box, Container } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

const products = [
  {
    id: 1,
    name: "Classic Jacket",
    category: "JACKETS",
    price: 120,
    image: "/img/jacket.jpeg",
  },
  {
    id: 2,
    name: "Modern T-Shirt",
    category: "T-SHIRTS",
    price: 45,
    image: "/img/t-shirt.jpeg",
  },
  {
    id: 3,
    name: "Tailored Trousers",
    category: "TROUSERS",
    price: 85,
    image: "/img/shim.jpeg",
  },
  {
    id: 4,
    name: "Street Style",
    category: "NEW COLLECTION",
    price: 95,
    image: "/img/hoodiee.jpeg",
  },
  {
    id: 5,
    name: "Essential Fit",
    category: "EVERYDAY",
    price: 110,
    image: "/img/nike.jpeg",
  },
  {
    id: 6,
    name: "Modern Look",
    category: "ACCESSORIES",
    price: 60,
    image: "/img/acses.jpeg",
  },
];

export default function WishlistPage() {
  return (
    <div className="wishlist-page">
      <Container className="wishlist-container">
        <Box className="wishlist-header">
          <span>ZAYN COLLECTION</span>

          <h1>WISHLIST</h1>

          <p>6 products likes</p>
        </Box>

        <Box className="wishlist-grid">
          {products.map((product) => (
            <Box
              className="wishlist-card"
              key={product.id}
            >
              <div className="wishlist-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <Box className="wishlist-info">
                <span>{product.category}</span>

                <div className="wishlist-name">
                  {product.name}
                </div>

                <strong>${product.price}</strong>

                <Box className="wishlist-actions">
                  <button type="button">
                    <ShoppingBagOutlinedIcon />
                    ADD TO CART
                  </button>

                  <button
                    type="button"
                    aria-label="Remove"
                  >
                    <DeleteOutlineIcon />
                  </button>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </div>
  );
}