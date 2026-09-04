import { Box, Container } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import FavoriteService from "../services/FavoriteService";
import { Product } from "../../libs/types/product";
import { CartItem } from "../../libs/types/search";
import { serverApi } from "../../libs/config";

interface FavoriteItem {
  _id: string;
  memberId: string;
  productId: Product;
}

interface FavoritesPageProps {
  onAdd: (item: CartItem) => void;
}

export default function FavoritesPage({
  onAdd,
}: FavoritesPageProps) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  const getFavorites = async () => {
    try {
      const favoriteService = new FavoriteService();

      const data = await favoriteService.getFavorites();

      setFavorites(data);
    } catch (err) {
      console.log("GET FAVORITES ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (
    productId: string,
  ) => {
    try {
      const favoriteService = new FavoriteService();

      await favoriteService.removeFavorite(
        productId,
      );

      setFavorites((current) =>
        current.filter(
          (favorite) =>
            favorite.productId._id !== productId,
        ),
      );
    } catch (err) {
      console.log(
        "REMOVE FAVORITE ERROR:",
        err,
      );
    }
  };

  const handleAddToCart = (
    product: Product,
  ) => {
    const image =
      product.productImages &&
      product.productImages.length > 0
        ? product.productImages[0]
        : "";

    const cartItem: CartItem = {
      _id: product._id,
      productId: product._id,
      name: product.productName,
      price: product.productPrice,
      quantity: 1,
      image,
      category: product.productCollection,
    };

    onAdd(cartItem);
  };

  useEffect(() => {
    getFavorites();
  }, []);

  if (loading) {
    return (
      <div className="wishlist-page">
        <Container className="wishlist-container">
          <Box className="wishlist-empty">
            Loading...
          </Box>
        </Container>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <Container className="wishlist-container">
        <Box className="wishlist-header">
          <span>ZAYN COLLECTION</span>

          <h1>WISHLIST</h1>

          <p>
            {favorites.length} products likes
          </p>
        </Box>

        {favorites.length !== 0 ? (
          <Box className="wishlist-grid">
            {favorites.map((favorite) => {
              const product = favorite.productId;

              const imagePath =
                product.productImages &&
                product.productImages.length > 0
                  ? `${serverApi}/${product.productImages[0]}`
                  : "";

              return (
                <Box
                  className="wishlist-card"
                  key={favorite._id}
                >
                  <Link
                    to={`/products/${product._id}`}
                    className="wishlist-image"
                  >
                    <img
                      src={imagePath}
                      alt={product.productName}
                    />
                  </Link>

                  <Box className="wishlist-info">
                    <span>
                      {product.productCollection}
                    </span>

                    <Link
                      to={`/products/${product._id}`}
                      className="wishlist-name"
                    >
                      {product.productName}
                    </Link>

                    <strong>
                      ${product.productPrice}
                    </strong>

                    <Box className="wishlist-actions">
                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(product)
                        }
                      >
                        <ShoppingBagOutlinedIcon />

                        ADD TO CART
                      </button>

                      <button
                        type="button"
                        aria-label="Remove"
                        onClick={() =>
                          removeFavorite(
                            product._id,
                          )
                        }
                      >
                        <DeleteOutlineIcon />
                      </button>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        ) : (
          <Box className="wishlist-empty">
            Your wishlist is empty
          </Box>
        )}
      </Container>
    </div>
  );
}