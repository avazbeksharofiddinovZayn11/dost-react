import { Box, Container, Rating } from "@mui/material";

const products = [
  {
    id: 1,
    name: "Classic Jacket",
    category: "JACKETS",
    price: 120,
    rating: 4.8,
    image: "/img/jacket.jpeg",
    label: "NEW",
  },
  {
    id: 2,
    name: "Modern T-Shirt",
    category: "T-SHIRTS",
    price: 45,
    rating: 4.6,
    image: "/img/t-shirt.jpeg",
    label: "NEW",
  },
  {
    id: 3,
    name: "Tailored Trousers",
    category: "TROUSERS",
    price: 85,
    rating: 4.9,
    image: "/img/shim.jpeg",
    label: "BESTSELLER",
  },
  {
    id: 4,
    name: "Street Style",
    category: "NEW COLLECTION",
    price: 95,
    rating: 4.7,
    image: "/img/hoodiee.jpeg",
    label: "NEW",
  },
  {
    id: 5,
    name: "Essential Fit",
    category: "EVERYDAY",
    price: 110,
    oldPrice: 135,
    rating: 4.5,
    image: "/img/nike.jpeg",
    label: "SALE",
  },
  {
    id: 6,
    name: "Modern Look",
    category: "ACCESSORIES",
    price: 60,
    oldPrice: 75,
    rating: 4.4,
    image: "/img/acses.jpeg",
    label: "SALE",
  },
  {
    id: 7,
    name: "Modern Jeans",
    category: "JEANS",
    price: 75,
    oldPrice: 95,
    rating: 4.8,
    image: "/img/jeans.jpeg",
    label: "SALE",
  },
  {
    id: 8,
    name: "Smart Set",
    category: "SETS",
    price: 150,
    rating: 4.7,
    image: "/img/smart-set.jpeg",
    label: "NEW",
  },
  {
    id: 9,
    name: "Street Set",
    category: "SETS",
    price: 140,
    rating: 4.6,
    image: "/img/street-set.jpeg",
    label: "NEW",
  },
  {
    id: 10,
    name: "Casual Set",
    category: "SETS",
    price: 125,
    rating: 4.5,
    image: "/img/casual-set.jpeg",
    label: "NEW",
  },
  {
    id: 11,
    name: "Sweatpants Set",
    category: "SETS",
    price: 110,
    oldPrice: 135,
    rating: 4.3,
    image: "/img/sweatpants-set.jpeg",
    label: "SALE",
  },
  {
    id: 12,
    name: "Linen Shirt",
    category: "SHIRTS",
    price: 80,
    rating: 4.7,
    image: "/img/linen.jpeg",
    label: "NEW",
  },
];

export default function Products() {
  return (
    <div className="products">
      <Container className="products-container">
        <Box className="products-header">
          <Box className="products-label">
            ZAYN COLLECTION
          </Box>

          <Box className="products-subtitle">
            Discover your everyday style
          </Box>
        </Box>

        <Box className="products-categories">
          <button type="button">ALL</button>
          <button type="button">NEW COLLECTION</button>
          <button type="button">SUITS</button>
          <button type="button">T-SHIRTS</button>
          <button type="button">TROUSERS</button>
          <button type="button">ACCESSORIES</button>
        </Box>

        <Box className="products-toolbar">
          <Box className="products-count">
            {products.length} PRODUCTS
          </Box>

          <Box className="products-tools">
            <Box className="products-search">
              <input
                type="text"
                placeholder="Search products..."
                readOnly
              />

              <span>⌕</span>
            </Box>

            <Box className="products-sort">
              <span>SORT BY:</span>

              <select defaultValue="newest">
                <option value="newest">Newest</option>
                <option value="price-low">Price Low</option>
                <option value="price-high">Price High</option>
              </select>
            </Box>
          </Box>
        </Box>

        <Box className="products-grid">
          {products.map((product) => (
            <Box
              className="products-card"
              key={product.id}
            >
              <Box className="products-image">
                <img
                  src={product.image}
                  alt={product.name}
                />

                <Box className="products-label-badge">
                  {product.label}
                </Box>

                <button
                  type="button"
                  className="products-wishlist"
                  aria-label="Wishlist"
                >
                  ♡
                </button>
              </Box>

              <Box className="products-info">
                <Box className="products-category">
                  {product.category}
                </Box>

                <Box className="products-name">
                  {product.name}
                </Box>

                <Box className="products-rating">
                  <Rating
                    value={product.rating}
                    precision={0.1}
                    readOnly
                  />

                  <span>{product.rating}</span>
                </Box>

                <Box className="products-price">
                  {product.oldPrice && (
                    <span>
                      ${product.oldPrice}
                    </span>
                  )}

                  ${product.price}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </div>
  );
}