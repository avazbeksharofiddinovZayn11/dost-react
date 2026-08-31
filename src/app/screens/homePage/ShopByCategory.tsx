import { Box, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";

import { retrieveshopByCategory } from "./selector";
import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";
import React from "react";

const shopByCategoryRetriever = createSelector(
  retrieveshopByCategory,
  (shopByCategory) => ({
    shopByCategory,
  })
);

export default function ShopByCategory() {
  const { shopByCategory } = useSelector(
    shopByCategoryRetriever
  );

  const itemsPerPage = 4;

  const totalPages = Math.ceil(
    shopByCategory.length / itemsPerPage
  );

  const [page, setPage] = React.useState(0);

  const currentCategories = shopByCategory.slice(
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
            {currentCategories.length !== 0 ? (
              currentCategories.map((product: Product) => {
                const imagePath =
                  product.productImages &&
                  product.productImages.length > 0
                    ? `${serverApi}/${product.productImages[0]}`
                    : "";

                return (
                  <NavLink
                    to="/products"
                    className="category-card"
                    key={product._id}
                  >
                    <Box
                      className="category-card-image"
                      sx={{
                        backgroundImage: `url(${imagePath})`,
                      }}
                    />

                    <Box className="category-card-overlay">
                      <Box className="category-card-title">
                        {product.productCollection}
                      </Box>

                      <Box className="category-card-link">
                        SHOP NOW
                        <span>→</span>
                      </Box>
                    </Box>
                  </NavLink>
                );
              })
            ) : (
              <Box className="no-data">
                Categories are not available!
              </Box>
            )}
          </Box>

          <button
            type="button"
            className="category-arrow category-arrow-right"
            onClick={nextPage}
            disabled={
              page === totalPages - 1 ||
              totalPages === 0
            }
            aria-label="Next"
          >
            <ArrowForwardIosIcon />
          </button>
        </Box>
      </Container>
    </section>
  );
}