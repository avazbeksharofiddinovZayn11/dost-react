import { useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const categories = [
  { title: "SUITS", image: "/img/suit.jpeg" },
  { title: "T-SHIRTS", image: "/img/shirt.jpeg" },
  { title: "TROUSERS", image: "/img/panst.jpeg" },
  { title: "ACCESSORIES", image: "/img/acses.jpeg" },
  { title: "HOODIES", image: "/img/hoodiee.jpeg" },
  { title: "COATS", image: "/img/coat.jpeg" },
  { title: "LEATHER JACKETS", image: "/img/leather-jacket.jpeg" },
  { title: "SNEAKERS", image: "/img/nike.jpeg" },
  { title: "JACKETS", image: "/img/jacket.jpeg" },
  { title: "SHOES", image: "/img/shoes.jpeg" },
  { title: "SWEATPANTS", image: "/img/sweatpants.jpeg" },
  { title: "LONG COATS", image: "/img/long-coat.jpeg" },
];

export default function ShopByCategory() {
  const [page, setPage] = useState(0);

  const itemsPerPage = 4;
  const totalPages = Math.ceil(
    categories.length / itemsPerPage
  );

  const currentCategories = categories.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  const previousPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  const nextPage = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
    }
  };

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

        <Box className="category-slider">
          <button
            type="button"
            className="category-arrow category-arrow-left"
            onClick={previousPage}
            disabled={page === 0}
            aria-label="Previous"
          >
            <ArrowBackIosNewIcon />
          </button>

          <Box className="category-grid">
            {currentCategories.map((category) => (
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

          <button
            type="button"
            className="category-arrow category-arrow-right"
            onClick={nextPage}
            disabled={page === totalPages - 1}
            aria-label="Next"
          >
            <ArrowForwardIosIcon />
          </button>
        </Box>
      </Container>
    </section>
  );
}