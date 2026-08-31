import { Box, Container, Stack } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { retrieveshopByCategory } from "./selector";
import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";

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
  const [startIndex, setStartIndex] = useState(0);

  const uniqueCategories = Array.from(
    new Map(
      shopByCategory.map((product: Product) => [
        product.productCollection,
        product,
      ])
    ).values()
  );

  const nextPage = () => {
    setStartIndex((current) => {
      if (
        current >=
        uniqueCategories.length - itemsPerPage
      ) {
        return 0;
      }

      return current + 1;
    });
  };

  const previousPage = () => {
    setStartIndex((current) => {
      if (current <= 0) {
        return Math.max(
          uniqueCategories.length - itemsPerPage,
          0
        );
      }

      return current - 1;
    });
  };

  useEffect(() => {
    if (uniqueCategories.length <= itemsPerPage) {
      return;
    }

    const interval = setInterval(() => {
      setStartIndex((current) => {
        if (
          current >=
          uniqueCategories.length - itemsPerPage
        ) {
          return 0;
        }

        return current + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [uniqueCategories.length]);

  const currentCategories = uniqueCategories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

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
            disabled={
              uniqueCategories.length <= itemsPerPage
            }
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
                  <Link
                    to={`/products?category=${product.productCollection}`}
                    className="category-card"
                    key={product.productCollection}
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
                  </Link>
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
              uniqueCategories.length <= itemsPerPage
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