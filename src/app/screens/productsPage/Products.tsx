import { useEffect, useState } from "react";
import { Box, Container, Rating } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SearchIcon from "@mui/icons-material/Search";
import { useHistory } from "react-router-dom";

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

const categories = [
  "ALL",
  "NEW COLLECTION",
  "SUITS",
  "T-SHIRTS",
  "TROUSERS",
  "ACCESSORIES",
];

export default function Products() {
  const history = useHistory();

  const [activeCategory, setActiveCategory] =
    useState("ALL");

  const [sort, setSort] =
    useState("newest");

  const [search, setSearch] =
    useState("");

  const [wishlist, setWishlist] = useState<number[]>(
    () => {
      try {
        const saved =
          localStorage.getItem(
            "zayn-wishlist"
          );

        if (!saved) {
          return [];
        }

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed)
          ? parsed
          : [];
      } catch {
        return [];
      }
    }
  );

  useEffect(() => {
    const updateWishlist = () => {
      try {
        const saved =
          localStorage.getItem(
            "zayn-wishlist"
          );

        const parsed = saved
          ? JSON.parse(saved)
          : [];

        setWishlist(
          Array.isArray(parsed)
            ? parsed
            : []
        );
      } catch {
        setWishlist([]);
      }
    };

    window.addEventListener(
      "wishlistUpdated",
      updateWishlist
    );

    window.addEventListener(
      "storage",
      updateWishlist
    );

    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        updateWishlist
      );

      window.removeEventListener(
        "storage",
        updateWishlist
      );
    };
  }, []);

  const toggleWishlist = (
    event: React.MouseEvent<HTMLButtonElement>,
    productId: number
  ) => {
    event.preventDefault();
    event.stopPropagation();

    setWishlist((current) => {
      const exists =
        current.includes(productId);

      const updated = exists
        ? current.filter(
            (id) => id !== productId
          )
        : [...current, productId];

      localStorage.setItem(
        "zayn-wishlist",
        JSON.stringify(updated)
      );

      window.dispatchEvent(
        new Event("wishlistUpdated")
      );

      return updated;
    });
  };

  const filteredProducts = products
    .filter((product) => {
      const categoryMatch =
        activeCategory === "ALL" ||
        product.category ===
          activeCategory;

      const searchValue =
        search.toLowerCase().trim();

      const searchMatch =
        product.name
          .toLowerCase()
          .includes(searchValue) ||
        product.category
          .toLowerCase()
          .includes(searchValue);

      return (
        categoryMatch &&
        searchMatch
      );
    })
    .sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price;
      }

      return a.id - b.id;
    });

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
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                activeCategory ===
                category
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveCategory(
                  category
                )
              }
            >
              {category}
            </button>
          ))}
        </Box>

        <Box className="products-toolbar">
          <Box className="products-count">
            {filteredProducts.length}{" "}
            PRODUCTS
          </Box>

          <Box className="products-tools">
            <Box className="products-search">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
              />

              <SearchIcon />
            </Box>

            <Box className="products-sort">
              <span>SORT BY:</span>

              <select
                value={sort}
                onChange={(event) =>
                  setSort(
                    event.target.value
                  )
                }
              >
                <option value="newest">
                  Newest
                </option>

                <option value="price-low">
                  Price Low
                </option>

                <option value="price-high">
                  Price High
                </option>
              </select>
            </Box>
          </Box>
        </Box>

        <Box className="products-grid">
          {filteredProducts.map(
            (product) => {
              const liked =
                wishlist.includes(
                  product.id
                );

              return (
                <Box
                  className="products-card"
                  key={product.id}
                  onClick={() =>
                    history.push(
                      `/products/${product.id}`
                    )
                  }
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
                      className={`products-wishlist ${
                        liked
                          ? "liked"
                          : ""
                      }`}
                      onClick={(event) =>
                        toggleWishlist(
                          event,
                          product.id
                        )
                      }
                      aria-label={
                        liked
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      {liked ? (
                        <FavoriteIcon />
                      ) : (
                        <FavoriteBorderIcon />
                      )}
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
                        value={
                          product.rating
                        }
                        precision={0.1}
                        readOnly
                      />

                      <span>
                        {product.rating}
                      </span>
                    </Box>

                    <Box className="products-price">
                      {product.oldPrice && (
                        <span>
                          $
                          {
                            product.oldPrice
                          }
                        </span>
                      )}

                      ${product.price}
                    </Box>
                  </Box>
                </Box>
              );
            }
          )}
        </Box>

        {filteredProducts.length ===
          0 && (
          <Box className="products-empty">
            No products found.
          </Box>
        )}
      </Container>
    </div>
  );
}