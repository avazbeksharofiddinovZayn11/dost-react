import React from "react";
import { Badge, Box, IconButton, Popover } from "@mui/material";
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

export default function Basket({
  cartItems,
  onAdd,
  onRemove,
  onDelete,
  onDeleteAll,
}: BasketProps) {
  const history = useHistory();

  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      return;
    }

    handleClose();

    history.push("/orders", {
      cartItems,
    });
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const delivery = cartItems.length === 0 ? 0 : subtotal > 200 ? 0 : 5;

  const total = subtotal + delivery;

  const itemCount = cartItems.length;

  return (
    <>
      <div className='basket'>
        <Badge
          className='basket-badge'
          badgeContent={itemCount}
          invisible={itemCount === 0}
        >
          <IconButton className='basket-trigger' onClick={handleOpen}>
            <ShoppingBagOutlinedIcon />
          </IconButton>
        </Badge>
      </div>

      <Popover
        className='basket-menu'
        open={anchorEl !== null}
        anchorEl={anchorEl}
        onClose={handleClose}
        keepMounted={false}
        disableRestoreFocus
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <div className='basket-panel'>
          <div className='basket-header'>
            <div>
              <span>YOUR SELECTION</span>
              <h2>SHOPPING BAG</h2>
            </div>

            <button
              type='button'
              className='basket-close'
              onClick={handleClose}
            >
              <CloseIcon />
            </button>
          </div>

          <div className='basket-line' />

          {cartItems.length === 0 ? (
            <div className='basket-products'>
              <div className='basket-empty'>YOUR BAG IS EMPTY</div>
            </div>
          ) : (
            <>
              <div className='basket-products'>
                {cartItems.map((item) => (
                  <div className='basket-product' key={item.productId}>
                    <div className='basket-product-image'>
                      <img
                        src={
                          item.image.startsWith("http")
                            ? item.image
                            : `${serverApi}/${item.image}`
                        }
                        alt={item.name}
                      />
                    </div>

                    <div className='basket-product-info'>
                      <span className='basket-category'>{item.category}</span>

                      <h3>{item.name}</h3>

                      <div className='basket-product-price'>
                        ${item.price.toFixed(2)}
                      </div>
                    </div>

                    <div className='basket-product-actions'>
                      <div className='basket-quantity'>
                        <button type='button' onClick={() => onRemove(item)}>
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button type='button' onClick={() => onAdd(item)}>
                          +
                        </button>
                      </div>

                      <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>

                    <button
                      type='button'
                      className='basket-remove'
                      onClick={() => onDelete(item)}
                    >
                      <DeleteOutlineIcon />
                    </button>
                  </div>
                ))}
              </div>

              <div className='basket-summary'>
                <div className='basket-subtotal'>
                  <div>
                    <span>SUBTOTAL</span>

                    <p>
                      {delivery === 0
                        ? "Free delivery applied"
                        : "Free delivery on orders over $200"}
                    </p>
                  </div>

                  <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <div className='basket-delivery-row'>
                  <span>DELIVERY</span>

                  <strong>
                    {delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`}
                  </strong>
                </div>

                <div className='basket-total-row'>
                  <span>TOTAL</span>

                  <strong>${total.toFixed(2)}</strong>
                </div>

                <div className='basket-buttons'>
                  <button
                    type='button'
                    className='basket-view-button'
                    onClick={onDeleteAll}
                  >
                    CLEAR BAG
                  </button>

                  <button
                    type='button'
                    className='basket-checkout-button'
                    onClick={handleCheckout}
                  >
                    CHECKOUT
                    <span>→</span>
                  </button>
                </div>
              </div>

              <div className='basket-shipping'>
                <span>
                  {delivery === 0 ? (
                    <>
                      YOU QUALIFY FOR <strong>FREE DELIVERY</strong>
                    </>
                  ) : (
                    <>
                      FREE DELIVERY ON ORDERS OVER <strong>$200</strong>
                    </>
                  )}
                </span>
              </div>
            </>
          )}
        </div>
      </Popover>
    </>
  );
}
