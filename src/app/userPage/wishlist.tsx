import { useEffect, useState } from "react";
import { Box, Container } from "@mui/material";
import { Link } from "react-router-dom";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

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
  {
    id: 7,
    name: "Modern Jeans",
    category: "JEANS",
    price: 75,
    image: "/img/jeans.jpeg",
  },
  {
    id: 8,
    name: "Smart Set",
    category: "SETS",
    price: 150,
    image: "/img/smart-set.jpeg",
  },
  {
    id: 9,
    name: "Street Set",
    category: "SETS",
    price: 140,
    image: "/img/street-set.jpeg",
  },
  {
    id: 10,
    name: "Casual Set",
    category: "SETS",
    price: 125,
    image: "/img/casual-set.jpeg",
  },
  {
    id: 11,
    name: "Sweatpants Set",
    category: "SETS",
    price: 110,
    image: "/img/sweatpants-set.jpeg",
  },
  {
    id: 12,
    name: "Linen Shirt",
    category: "SHIRTS",
    price: 80,
    image: "/img/linen.jpeg",
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<number[]>(
    () => {
      try {
        const saved = localStorage.getItem(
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
        const saved = localStorage.getItem(
          "zayn-wishlist"
        );

        if (!saved) {
          setWishlist([]);
          return;
        }

        const parsed = JSON.parse(saved);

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

  const wishlistProducts = products.filter(
    (product) =>
      wishlist.includes(product.id)
  );

  const removeFromWishlist = (
    id: number
  ) => {
    setWishlist((current) => {
      const updated = current.filter(
        (productId) => productId !== id
      );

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

  const addToCart = (
    product: (typeof products)[number]
  ) => {
    try {
      const savedCart =
        localStorage.getItem("zayn-cart");

      const cart = savedCart
        ? JSON.parse(savedCart)
        : [];

      const exists = cart.some(
        (item: { id: number }) =>
          item.id === product.id
      );

      if (!exists) {
        localStorage.setItem(
          "zayn-cart",
          JSON.stringify([
            ...cart,
            product,
          ])
        );
      }
    } catch {
      localStorage.setItem(
        "zayn-cart",
        JSON.stringify([product])
      );
    }
  };

  return (
    <div className="wishlist-page">
      <Container className="wishlist-container">
        <Box className="wishlist-header">
          <span>ZAYN COLLECTION</span>

          <h1>WISHLIST</h1>

          <p>
            {wishlistProducts.length}{" "}
            {wishlistProducts.length === 1
              ? "product"
              : "products"}{" "}
            saved.
          </p>
        </Box>

        {wishlistProducts.length > 0 ? (
          <Box className="wishlist-grid">
            {wishlistProducts.map((product) => (
              <Box
                className="wishlist-card"
                key={product.id}
              >
                <Link
                  to={`/products/${product.id}`}
                  className="wishlist-image"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </Link>

                <Box className="wishlist-info">
                  <span>
                    {product.category}
                  </span>

                  <Link
                    to={`/products/${product.id}`}
                    className="wishlist-name"
                  >
                    {product.name}
                  </Link>

                  <strong>
                    ${product.price}
                  </strong>

                  <Box className="wishlist-actions">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(product)
                      }
                    >
                      <ShoppingBagOutlinedIcon />

                      ADD TO CART
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromWishlist(
                          product.id
                        )
                      }
                      aria-label="Remove from wishlist"
                    >
                      <DeleteOutlineIcon />
                    </button>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <Box className="wishlist-empty">
            <h2>
              YOUR WISHLIST IS EMPTY
            </h2>

            <p>
              Like a product to save it here.
            </p>

            <Link to="/products">
              EXPLORE PRODUCTS
            </Link>
          </Box>
        )}
      </Container>
    </div>
  );
}