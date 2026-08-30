import { useEffect, useRef } from "react";
import { Box, Container, Stack } from "@mui/material";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Link } from "react-router-dom";

const list = [
  {
    id: 1,
    productName: "Classic Jacket",
    category: "JACKETS",
    price: 120,
    rating: 4.5,
    imagePath: "/img/jacket.jpeg",
  },
  {
    id: 2,
    productName: "Modern T-Shirt",
    category: "T-SHIRTS",
    price: 45,
    rating: 4,
    imagePath: "/img/t-shirt.jpeg",
  },
  {
    id: 3,
    productName: "Tailored Trousers",
    category: "TROUSERS",
    price: 85,
    rating: 4.5,
    imagePath: "/img/shim.jpeg",
  },
  {
    id: 4,
    productName: "Street Style",
    category: "NEW COLLECTION",
    price: 95,
    rating: 5,
    imagePath: "/img/hoodiee.jpeg",
  },
  {
    id: 5,
    productName: "Essential Fit",
    category: "EVERYDAY",
    price: 110,
    rating: 4,
    imagePath: "/img/nike.jpeg",
  },
  {
    id: 6,
    productName: "Modern Look",
    category: "ACCESSORIES",
    price: 60,
    rating: 4.5,
    imagePath: "/img/acses.jpeg",
  },
  {
    id: 7,
    productName: "Modern Jeans",
    category: "JEANS",
    price: 75,
    rating: 4,
    imagePath: "/img/jeans.jpeg",
  },
];

export default function FeaturedStyles() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => {
    sliderRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  const previousSlide = () => {
    sliderRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return;

      const slider = sliderRef.current;

      if (
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 10
      ) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: 320,
          behavior: "smooth",
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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
              className="featured-arrow featured-arrow-left"
              aria-label="Previous"
              onClick={previousSlide}
            >
              <ArrowBackIosNewIcon />
            </button>

            <Box
              className="featured-cards"
              ref={sliderRef}
            >
              {list.map((item) => (
                <Link
                  to={`/products`}
                  className="featured-card"
                  key={item.id}
                >
                  <Box className="featured-image">
                    <img
                      src={item.imagePath}
                      alt={item.productName}
                    />
                  </Box>

                  <Box className="featured-info">
                    <Box className="featured-category">
                      {item.category}
                    </Box>

                    <Box className="featured-name">
                      {item.productName}
                    </Box>

                    <Box className="featured-rating">
                      <Rating
                        value={item.rating}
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

                      <span>{item.rating}</span>
                    </Box>

                    <Box className="featured-price">
                      ${item.price}
                    </Box>
                  </Box>
                </Link>
              ))}
            </Box>

            <button
              className="featured-arrow featured-arrow-right"
              aria-label="Next"
              onClick={nextSlide}
            >
              <ArrowForwardIosIcon />
            </button>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}