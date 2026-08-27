import { Box, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

const categories = [
  {
    title: "SUITS",
    image: "/img/suit.jpeg",
  },
  {
    title: "T-SHIRTS",
    image: "/img/shirt.jpeg",
  },
  {
    title: "TROUSERS",
    image: "/img/panst.jpeg",
  },
  {
    title: "ACCESSORIES",
    image: "/img/acses.jpeg",
  },
];

export default function ShopByCategory() {
  return (
    <section className="shop-category">
      <Container>
        <Stack className="shop-category-header">
          <Box className="category-label">
            ZAYN COLLECTION
          </Box>

          <Box className="category-title">
            SHOP BY CATEGORY
          </Box>
        </Stack>

        <Box className="category-grid">
          {categories.map((category) => (
            <NavLink
              to="/products"
              className="category-card"
              key={category.title}
            >
              <Box
                className="category-card-image"
                sx={{
                  backgroundImage: `url(${category.image})`,
                }}
              />

              <Box className="category-card-overlay">
                <Box className="category-card-title">
                  {category.title}
                </Box>

                <Box className="category-card-link">
                  SHOP NOW
                  <span>→</span>
                </Box>
              </Box>
            </NavLink>
          ))}
        </Box>
      </Container>
    </section>
  );
}