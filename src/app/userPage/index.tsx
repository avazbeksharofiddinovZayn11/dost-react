import { Container } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function UserPage() {
  return (
    <div className="user-page">
      <Container className="user-page-container">
        <div className="account-heading">
          <span>ZAYN ACCOUNT</span>

          <h1>MY ACCOUNT</h1>

          <p>
            Manage your profile, orders and preferences
          </p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="sidebar-profile">
              <div className="sidebar-avatar">
                <span>Z</span>
              </div>

              <h2>USERNAME</h2>

              <span className="sidebar-role">
                USER
              </span>

              <div className="sidebar-profile-info">
                <div className="sidebar-profile-field">
                  <span>PHONE NUMBER</span>
                  <p>No phone number</p>
                </div>

                <div className="sidebar-profile-field">
                  <span>ADDRESS</span>
                  <p>No address</p>
                </div>

                <div className="sidebar-profile-field">
                  <span>ABOUT YOU</span>
                  <p>No description</p>
                </div>
              </div>
            </div>

            <nav className="sidebar-menu">
              <button
                type="button"
                className="sidebar-menu-item active"
              >
                <PersonOutlineOutlinedIcon />
                <span>Profile</span>
              </button>

              <button
                type="button"
                className="sidebar-menu-item"
              >
                <ShoppingBagOutlinedIcon />
                <span>My Orders</span>
              </button>

              <button
                type="button"
                className="sidebar-menu-item"
              >
                <FavoriteBorderOutlinedIcon />
                <span>Wishlist</span>
              </button>

              <button
                type="button"
                className="sidebar-menu-item"
              >
                <SettingsOutlinedIcon />
                <span>Account Settings</span>
              </button>

              <button
                type="button"
                className="sidebar-menu-item"
              >
                <SecurityOutlinedIcon />
                <span>Privacy & Security</span>
              </button>

              <div className="sidebar-divider" />

              <button
                type="button"
                className="sidebar-menu-item logout-item"
              >
                <LogoutOutlinedIcon />
                <span>Sign Out</span>
              </button>
            </nav>
          </aside>

          <main className="account-main">
            <div className="account-summary">
              <button
                type="button"
                className="summary-card"
              >
                <div className="summary-icon">
                  <ShoppingBagOutlinedIcon />
                </div>

                <div className="summary-content">
                  <span>MY ORDERS</span>

                  <strong>0</strong>

                  <p>
                    View your order history
                  </p>
                </div>

                <ChevronRightIcon className="summary-arrow" />
              </button>

              <button
                type="button"
                className="summary-card"
              >
                <div className="summary-icon">
                  <FavoriteBorderOutlinedIcon />
                </div>

                <div className="summary-content">
                  <span>WISHLIST</span>

                  <strong>0</strong>

                  <p>Items saved</p>
                </div>

                <ChevronRightIcon className="summary-arrow" />
              </button>
            </div>

            <div className="personal-card">
              <div className="personal-header">
                <div>
                  <h2>
                    PERSONAL INFORMATION
                  </h2>

                  <span>ZAYN PROFILE</span>
                </div>

                <strong>ZAYN</strong>
              </div>

              <div className="settings">
                <div className="profile-image-section">
                  <div className="settings-avatar">
                    <span>U</span>
                  </div>

                  <div className="profile-image-info">
                    <span className="field-title">
                      PROFILE IMAGE
                    </span>

                    <p>
                      JPG, JPEG, PNG formats only
                    </p>

                    <button
                      type="button"
                      className="change-profile-button"
                    >
                      CHANGE PROFILE
                    </button>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label>USERNAME</label>

                    <input
                      type="text"
                      value="USERNAME"
                      readOnly
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>PHONE NUMBER</label>

                    <input
                      type="text"
                      value="No phone number"
                      readOnly
                    />
                  </div>

                  <div className="form-group">
                    <label>ADDRESS</label>

                    <input
                      type="text"
                      value="No address"
                      readOnly
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label>ABOUT YOU</label>

                    <textarea
                      value="No description"
                      readOnly
                    />
                  </div>
                </div>

                <div className="save-box">
                  <button
                    type="button"
                    className="save-button"
                  >
                    SAVE CHANGES
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </Container>
    </div>
  );
}