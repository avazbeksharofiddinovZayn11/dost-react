import React from "react";
import {
  Badge,
  Box,
  IconButton,
  Menu,
  Stack,
} from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../libs/types/search";
import { serverApi } from "../../../libs/config";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
  } = props;

  const history = useHistory();

  const [anchorEl, setAnchorEl] =
    React.useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    handleClose();

    history.push("/orders", {
      cartItems,
    });
  };

  const subtotal = cartItems.reduce(
    (total: number, item: CartItem) =>
      total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal < 100 ? 5 : 0;

  const total = subtotal + shipping;

  const itemCount = cartItems.reduce(
    (total: number, item: CartItem) =>
      total + item.quantity,
    0,
  );

  return (
    <Box className="basket">
      <IconButton
        className="basket-trigger"
        onClick={handleClick}
        aria-label="Shopping bag"
      >
        <Badge
          badgeContent={itemCount}
          className="basket-badge"
        >
          <ShoppingBagOutlinedIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        className="basket-menu"
        MenuListProps={{
          disablePadding: true,
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Box className="basket-panel">
          <Box className="basket-header">
            <Box>
              <span>YOUR BAG</span>
              <h2>SHOPPING BAG</h2>
            </Box>

            <button
              type="button"
              className="basket-close"
              onClick={handleClose}
            >
              <CloseIcon />
            </button>
          </Box>

          <Box className="basket-line" />

          {cartItems.length === 0 ? (
            <Box className="basket-empty">
              YOUR BAG IS EMPTY
            </Box>
          ) : (
            <>
              <Box className="basket-products">
                {cartItems.map((item: CartItem) => {
                  const imagePath =
                    `${serverApi}/${item.image}`;

                  return (
                    <Box
                      className="basket-product"
                      key={item.productId}
                    >
                      <Box className="basket-product-image">
                        <img
                          src={imagePath}
                          alt={item.name}
                        />
                      </Box>

                      <Box className="basket-product-info">
                        <span className="basket-category">
                          {item.category}
                        </span>

                        <h3>{item.name}</h3>

                        <span className="basket-product-price">
                          ${item.price}.00
                        </span>
                      </Box>

                      <Box className="basket-product-actions">
                        <Box className="basket-quantity">
                          <button
                            type="button"
                            onClick={() =>
                              onRemove(item)
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              onAdd(item)
                            }
                          >
                            +
                          </button>
                        </Box>

                        <strong>
                          $
                          {item.price *
                            item.quantity}
                          .00
                        </strong>
                      </Box>

                      <button
                        type="button"
                        className="basket-remove"
                        onClick={() =>
                          onDelete(item)
                        }
                        aria-label="Remove product"
                      >
                        <DeleteOutlineIcon />
                      </button>
                    </Box>
                  );
                })}
              </Box>

              <Box className="basket-summary">
                <Box className="basket-subtotal">
                  <Box>
                    <span>SUBTOTAL</span>

                    <p>
                      Taxes and shipping calculated
                      at checkout
                    </p>
                  </Box>

                  <strong>
                    ${subtotal}.00
                  </strong>
                </Box>

                <Box className="basket-total">
                  <span>DELIVERY</span>

                  <strong>
                    ${shipping}.00
                  </strong>
                </Box>

                <Box className="basket-total">
                  <span>TOTAL</span>

                  <strong>
                    ${total}.00
                  </strong>
                </Box>

                <Stack
                  direction="row"
                  className="basket-buttons"
                >
                  <button
                    type="button"
                    className="basket-view-button"
                    onClick={handleClose}
                  >
                    VIEW BAG
                  </button>

                  <button
                    type="button"
                    className="basket-checkout-button"
                    onClick={handleCheckout}
                  >
                    CHECKOUT
                    <span>→</span>
                  </button>
                </Stack>

                <button
                  type="button"
                  className="basket-delete-all"
                  onClick={onDeleteAll}
                >
                  CLEAR BAG
                </button>
              </Box>

              <Box className="basket-shipping">
                <ShoppingBagOutlinedIcon />

                <span>
                  FREE SHIPPING ON ORDERS OVER{" "}
                  <strong>$100</strong>
                </span>
              </Box>
            </>
          )}
        </Box>
      </Menu>
    </Box>
  );
}