import { Box, Container, Rating } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "reselect";
import { Dispatch } from "@reduxjs/toolkit";

import ProductService from "../../services/ProductService";
import FavoriteService from "../../services/FavoriteService";

import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";
import { ProductCollection } from "../../../libs/enums/product.enum";

import { retrieveProducts } from "./selector";
import { setProducts } from "./slice";
import { CartItem } from "../../../libs/types/search";

const productsRetriever = createSelector(
  retrieveProducts,
  (products) => ({
    products,
  }),
);

const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) =>
    dispatch(setProducts(data)),
});

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({
  onAdd,
}: ProductsProps) {
  const { products } = useSelector(productsRetriever);

  const { setProducts } = actionDispatch(
    useDispatch(),
  );

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("ALL");
  const [sort, setSort] = useState("createdAt");
  const [favoriteIds, setFavoriteIds] = useState<string[]>(
    [],
  );

  const loadProducts = async (
    category: string,
    searchValue: string,
    sortValue: string,
  ) => {
    try {
      const productService = new ProductService();

      const data = await productService.getProducts({
        page: 1,
        limit: 50,
        order: sortValue,
        ...(category !== "ALL" && {
          productCollection:
            category as ProductCollection,
        }),
        ...(searchValue.trim() && {
          search: searchValue.trim(),
        }),
      });

      setProducts(data);
    } catch (err) {
      console.log("PRODUCTS ERROR:", err);
    }
  };

  const loadFavorites = async () => {
    try {
      const favoriteService = new FavoriteService();

      const data =
        await favoriteService.getFavorites();

      const ids = data
        .map((item) => {
          if (
            item.productId &&
            typeof item.productId === "object"
          ) {
            return item.productId._id;
          }

          return item.productId;
        })
        .filter(Boolean);

      setFavoriteIds(ids);
    } catch (err) {
      console.log("FAVORITES ERROR:", err);
    }
  };

  useEffect(() => {
    loadProducts(
      selectedCategory,
      search,
      sort,
    );

    loadFavorites();
  }, []);

  const handleCategory = (category: string) => {
    setSelectedCategory(category);

    loadProducts(
      category,
      search,
      sort,
    );
  };

  const handleSearch = (value: string) => {
    setSearch(value);

    loadProducts(
      selectedCategory,
      value,
      sort,
    );
  };

  const handleSort = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setSort(value);

    loadProducts(
      selectedCategory,
      search,
      value,
    );
  };

  const toggleFavorite = async (
    event: React.MouseEvent,
    productId: string,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      const favoriteService =
        new FavoriteService();

      const isFavorite =
        favoriteIds.includes(productId);

      if (isFavorite) {
        await favoriteService.removeFavorite(
          productId,
        );

        setFavoriteIds((current) =>
          current.filter(
            (id) => id !== productId,
          ),
        );
      } else {
        await favoriteService.addFavorite(
          productId,
        );

        setFavoriteIds((current) => [
          ...current,
          productId,
        ]);
      }
    } catch (err) {
      console.log(
        "TOGGLE FAVORITE ERROR:",
        err,
      );
    }
  };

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
          <button
            type="button"
            className={
              selectedCategory === "ALL"
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory("ALL")
            }
          >
            ALL
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.T_SHIRT
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.T_SHIRT,
              )
            }
          >
            T-SHIRTS
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.PANTS
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.PANTS,
              )
            }
          >
            PANTS
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.JEANS
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.JEANS,
              )
            }
          >
            JEANS
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.SHOES
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.SHOES,
              )
            }
          >
            SHOES
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.COAT
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.COAT,
              )
            }
          >
            COAT
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.SET
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.SET,
              )
            }
          >
            SET
          </button>

          <button
            type="button"
            className={
              selectedCategory ===
              ProductCollection.ACCESSORIES
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategory(
                ProductCollection.ACCESSORIES,
              )
            }
          >
            ACCESSORIES
          </button>
        </Box>

        <Box className="products-toolbar">
          <Box className="products-count">
            {products.length} PRODUCTS
          </Box>

          <Box className="products-tools">
            <Box className="products-search">
              <input
                type="text"
                value={search}
                onChange={(event) =>
                  handleSearch(
                    event.target.value,
                  )
                }
                placeholder="Search products..."
              />

              <span>⌕</span>
            </Box>

            <Box className="products-sort">
              <span>SORT BY:</span>

              <select
                value={sort}
                onChange={handleSort}
              >
                <option value="createdAt">
                  New
                </option>

                <option value="productPrice">
                  Price 
                </option>
              </select>
            </Box>
          </Box>
        </Box>

        <Box className="products-grid">
          {products.length !== 0 ? (
            products.map(
              (product: Product) => {
                const imagePath =
                  product.productImages &&
                  product.productImages.length > 0
                    ? `${serverApi}/${product.productImages[0]}`
                    : "";

                const isFavorite =
                  favoriteIds.includes(
                    product._id,
                  );

                return (
                  <Link
                    to={`/products/${product._id}`}
                    className="products-card"
                    key={product._id}
                  >
                    <Box className="products-image">
                      <img
                        src={imagePath}
                        alt={product.productName}
                      />

                      {product.isSale && (
                        <Box className="products-label-badge">
                          SALE
                        </Box>
                      )}

                      <button
                        type="button"
                        className={
                          isFavorite
                            ? "products-wishlist liked"
                            : "products-wishlist"
                        }
                        aria-label={
                          isFavorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                        onClick={(event) =>
                          toggleFavorite(
                            event,
                            product._id,
                          )
                        }
                      >
                        {isFavorite ? (
                          <FavoriteIcon />
                        ) : (
                          <FavoriteBorderIcon />
                        )}
                      </button>
                    </Box>

                    <Box className="products-info">
                      <Box className="products-category">
                        {
                          product.productCollection
                        }
                      </Box>

                      <Box className="products-name">
                        {product.productName}
                      </Box>

                      <Box className="products-rating">
                        <Rating
                          value={
                            product.productRating ||
                            0
                          }
                          precision={0.1}
                          readOnly
                        />

                        <span>
                          {
                            product.productRating ||
                            0
                          }
                        </span>
                      </Box>

                      <Box className="products-price">
                        {product.productOldPrice && (
                          <span>
                            $
                            {
                              product.productOldPrice
                            }
                          </span>
                        )}

                        $
                        {
                          product.productPrice
                        }

                        {product.isSale &&
                          product.productDiscount >
                            0 && (
                            <b>
                              -
                              {
                                product.productDiscount
                              }
                              %
                            </b>
                          )}
                      </Box>
                    </Box>
                  </Link>
                );
              },
            )
          ) : (
            <Box className="no-data">
              Products are not available!
            </Box>
          )}
        </Box>
      </Container>
    </div>
  );
}