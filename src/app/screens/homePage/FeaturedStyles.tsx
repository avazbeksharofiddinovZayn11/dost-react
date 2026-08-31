import { Box, Container, Stack } from "@mui/material";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useEffect, useState } from "react";

import { retrievefeaturedStyles } from "./selector";
import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";

const featuredStylesRetriever = createSelector(
  retrievefeaturedStyles,
  (featuredStyles) => ({
    featuredStyles,
  })
);

export default function FeaturedStyles() {
  const { featuredStyles } = useSelector(
    featuredStylesRetriever
  );

  const itemsPerPage = 4;
  const [startIndex, setStartIndex] = useState(0);

  const nextPage = () => {
    setStartIndex((current) => {
      if (current >= featuredStyles.length - itemsPerPage) {
        return 0;
      }

      return current + 1;
    });
  };

  const previousPage = () => {
    setStartIndex((current) => {
      if (current <= 0) {
        return Math.max(
          featuredStyles.length - itemsPerPage,
          0
        );
      }

      return current - 1;
    });
  };

  useEffect(() => {
    if (featuredStyles.length <= itemsPerPage) {
      return;
    }

    const interval = setInterval(() => {
      nextPage();
    }, 3000);

    return () => clearInterval(interval);
  }, [featuredStyles.length]);

  const currentProducts = featuredStyles.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="featured-frame">
      <Container>
        <Stack className="featured-section">
          <Box className="featured-header">
            <Box>
              <Box className="featured-label">
                ZAYN COLLECTION
              </Box>

              <Box className="featured-title">
                Featured Styles
              </Box>
            </Box>
          </Box>

          <Box className="featured-slider">
            <button
              type="button"
              className="featured-arrow featured-arrow-left"
              onClick={previousPage}
              disabled={featuredStyles.length <= itemsPerPage}
              aria-label="Previous"
            >
              <ArrowBackIosNewIcon />
            </button>

            <Box className="featured-cards">
              {currentProducts.length !== 0 ? (
                currentProducts.map((product: Product) => {
                  const imagePath =
                    product.productImages &&
                    product.productImages.length > 0
                      ? `${serverApi}/${product.productImages[0]}`
                      : "";

                  return (
                    <Link
                      to={`/product/${product._id}`}
                      className="featured-card"
                      key={product._id}
                    >
                      <Box className="featured-image">
                        <img
                          src={imagePath}
                          alt={product.productName}
                        />
                      </Box>

                      <Box className="featured-info">
                        <Box className="featured-category">
                          {product.productCollection}
                        </Box>

                        <Box className="featured-name">
                          {product.productName}
                        </Box>

                        <Box className="featured-rating">
                          <Rating
                            value={product.productRating || 0}
                            precision={0.5}
                            readOnly
                            size="small"
                            icon={
                              <StarIcon fontSize="inherit" />
                            }
                            emptyIcon={
                              <StarIcon fontSize="inherit" />
                            }
                          />

                          <span>
                            {product.productRating || 0}
                          </span>
                        </Box>

                        <Box className="featured-price">
                          ${product.productPrice}
                        </Box>
                      </Box>
                    </Link>
                  );
                })
              ) : (
                <Box className="no-data">
                  Featured styles are not available!
                </Box>
              )}
            </Box>

            <button
              type="button"
              className="featured-arrow featured-arrow-right"
              onClick={nextPage}
              disabled={featuredStyles.length <= itemsPerPage}
              aria-label="Next"
            >
              <ArrowForwardIosIcon />
            </button>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
